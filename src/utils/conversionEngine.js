const { Unit, Category, Chemical } = require('../models');

/**
 * Convert within the same category using the toBaseFactor pivot:
 *   value_in_to = value_in_from * (from.toBaseFactor / to.toBaseFactor)
 *
 * Cross category (Mass <-> Volume) uses density rho (kg/L):
 *   Mass (kg)    = Volume (L) * rho
 *   Volume (L)   = Mass (kg) / rho
 * For other unit pairs we go via base units (kg / L).
 */

async function convert({ value, fromCode, toCode, chemicalCode }) {
  if (value === null || value === undefined || isNaN(Number(value))) {
    throw new ApiError(400, 'value must be a number');
  }
  const v = Number(value);

  if (!fromCode || !toCode) {
    throw new ApiError(400, 'fromCode and toCode are required');
  }

  const [fromUnit, toUnit] = await Promise.all([
    findUnitByCode(fromCode),
    findUnitByCode(toCode),
  ]);

  // Same category: simple factor math
  if (fromUnit.categoryId === toUnit.categoryId) {
    const result = sameCategoryConvert(v, fromUnit, toUnit);
    return buildResponse({
      value: v,
      from: fromUnit,
      to: toUnit,
      result,
      method: 'same-category',
      formula: `${toUnit.code} = ${fromUnit.code} * (${fromUnit.toBaseFactor} / ${toUnit.toBaseFactor})`,
    });
  }

  // Cross category: only Mass <-> Volume supported, requires density
  const fromCat = fromUnit.category.code;
  const toCat = toUnit.category.code;
  const pair = `${fromCat}->${toCat}`;

  if (pair === 'MASS->VOLUME' || pair === 'VOLUME->MASS') {
    if (!chemicalCode) {
      throw new ApiError(
        400,
        'Cross-category Mass<->Volume conversion requires "chemicalCode" (e.g. ETHANOL_100, WATER_20C). See GET /api/chemicals'
      );
    }
    const chemical = await Chemical.findOne({
      where: { code: chemicalCode, isActive: true },
    });
    if (!chemical) {
      throw new ApiError(404, `Chemical "${chemicalCode}" not found`);
    }
    const rho = Number(chemical.densityKgPerL); // kg/L

    const result = massVolumeConvert(v, fromUnit, toUnit, rho, pair);
    return buildResponse({
      value: v,
      from: fromUnit,
      to: toUnit,
      result,
      method: pair === 'MASS->VOLUME' ? 'mass-to-volume' : 'volume-to-mass',
      chemical: { code: chemical.code, name: chemical.name, rho },
      formula:
        pair === 'MASS->VOLUME'
          ? `Volume(L) = Mass(kg) / rho ; rho(${chemical.code})=${rho} kg/L`
          : `Mass(kg) = Volume(L) * rho ; rho(${chemical.code})=${rho} kg/L`,
    });
  }

  throw new ApiError(
    400,
    `Cannot convert across categories ${fromCat} -> ${toCat}. Only MASS<->VOLUME (via density) is supported.`
  );
}

function sameCategoryConvert(value, fromUnit, toUnit) {
  const from = Number(fromUnit.toBaseFactor);
  const to = Number(toUnit.toBaseFactor);
  if (!to) throw new ApiError(500, `Bad data: ${toUnit.code} toBaseFactor is 0`);
  return (value * from) / to;
}

function massVolumeConvert(value, fromUnit, toUnit, rho, pair) {
  // Step 1: bring `value` to base of source category (kg or L)
  const fromBase = Number(fromUnit.toBaseFactor);
  const toBase = Number(toUnit.toBaseFactor);
  const inSourceBase = value * fromBase; // kg if MASS, L if VOLUME

  let inTargetBase; // kg if MASS, L if VOLUME
  if (pair === 'MASS->VOLUME') {
    // kg -> L
    if (!rho) throw new ApiError(400, 'Density rho must be > 0');
    inTargetBase = inSourceBase / rho;
  } else {
    // L -> kg
    inTargetBase = inSourceBase * rho;
  }

  // Step 2: convert base of target category into target unit
  return inTargetBase / toBase;
}

async function findUnitByCode(code) {
  const unit = await Unit.findOne({
    where: { code, isActive: true },
    include: [{ model: Category, as: 'category' }],
  });
  if (!unit) throw new ApiError(404, `Unit "${code}" not found`);
  return unit;
}

function buildResponse({ value, from, to, result, method, formula, chemical }) {
  return {
    input: { value, fromCode: from.code, toCode: to.code },
    output: {
      value: roundNice(result),
      raw: result,
      unit: to.code,
    },
    category: {
      from: from.category.code,
      to: to.category ? to.category.code : null,
    },
    method,
    formula,
    chemical: chemical || null,
  };
}

function roundNice(x) {
  if (!isFinite(x)) return x;
  // 10 significant digits is plenty for trade conversions
  const abs = Math.abs(x);
  if (abs === 0) return 0;
  const digits = 10;
  return Number(x.toPrecision(digits));
}

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/**
 * %Vol/hl alcohol helper:
 *   Pure alcohol volume (L) = ABV * Beverage volume (hl)
 *   Pure alcohol mass (kg)  = Pure alcohol volume (L) * rho(ethanol)
 */
async function alcoholFromAbvHl({ abvPercent, volumeHl, ethanolCode = 'ETHANOL_100' }) {
  if (abvPercent == null || volumeHl == null) {
    throw new ApiError(400, 'abvPercent and volumeHl are required');
  }
  const abv = Number(abvPercent);
  const hl = Number(volumeHl);
  if (isNaN(abv) || isNaN(hl)) throw new ApiError(400, 'abvPercent and volumeHl must be numeric');

  const ethanol = await Chemical.findOne({ where: { code: ethanolCode, isActive: true } });
  if (!ethanol) throw new ApiError(404, `Ethanol record "${ethanolCode}" not found`);
  const rho = Number(ethanol.densityKgPerL);

  const pureAlcoholLitres = abv * hl;
  const pureAlcoholMassKg = pureAlcoholLitres * rho;

  return {
    input: { abvPercent: abv, volumeHl: hl, ethanolCode },
    rhoEthanol: rho,
    pureAlcoholLitres: roundNice(pureAlcoholLitres),
    pureAlcoholMassKg: roundNice(pureAlcoholMassKg),
    pureAlcoholMassMT: roundNice(pureAlcoholMassKg / 1000),
    hlpa: roundNice(pureAlcoholLitres / 100),
    formula:
      'Pure alcohol L = ABV(%Vol/hl) * Volume(hl); Mass(kg) = L * rho(ethanol)',
  };
}

module.exports = { convert, alcoholFromAbvHl, ApiError };
