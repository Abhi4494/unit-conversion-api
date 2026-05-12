/**
 * Seed data extracted from Unit_Conversions_Reference_1.xlsx
 *
 * Base units per category (the "pivot"):
 *   MASS   -> kg
 *   VOLUME -> L  (1 m^3 = 1000 L; 1 kl = 1000 L)
 *   ENERGY -> GJ
 *   AREA   -> m2
 *   TIME   -> day
 *   COUNT  -> piece
 *
 * `toBaseFactor` for every unit answers:
 *   "How many base units in 1 of this unit?"
 *   e.g. MT.toBaseFactor = 1000 (1 MT = 1000 kg)
 *        lb.toBaseFactor = 0.45359237 (1 lb = 0.45359237 kg)
 */

const categories = [
  { code: 'MASS',   name: 'Mass / Weight',      baseUnitCode: 'kg',    description: 'Mass and weight units. Base: kilogram.' },
  { code: 'VOLUME', name: 'Volume',             baseUnitCode: 'L',     description: 'Liquid & dry volume. Base: litre.' },
  { code: 'ENERGY', name: 'Energy',             baseUnitCode: 'GJ',    description: 'Energy/heat content. Base: gigajoule.' },
  { code: 'AREA',   name: 'Area & Lumber',      baseUnitCode: 'm2',    description: 'Area units + paper/lumber trade units. Base: square metre.' },
  { code: 'TIME',   name: 'Time',               baseUnitCode: 'day',   description: 'Time units. Base: day (24 h).' },
  { code: 'COUNT',  name: 'Count / Discrete',   baseUnitCode: 'piece', description: 'Discrete counting. Base: piece.' },
];

// Each unit: { categoryCode, code, name, symbol, toBaseFactor, isBase, notes }
const units = [
  // ---------- MASS (base: kg) ----------
  { categoryCode: 'MASS', code: 'kg',         name: 'Kilogram',           symbol: 'kg',     toBaseFactor: 1,                isBase: true,  notes: 'SI base mass unit' },
  { categoryCode: 'MASS', code: 'MT',         name: 'Metric Ton (tonne)', symbol: 'MT',     toBaseFactor: 1000,             isBase: false, notes: '1 MT = 1000 kg' },
  { categoryCode: 'MASS', code: 'q100kg',     name: '100 kg (quintal)',   symbol: '100 kg', toBaseFactor: 100,              isBase: false, notes: 'Common in agri trade' },
  { categoryCode: 'MASS', code: 'lb',         name: 'Pound (avdp)',       symbol: 'lb',     toBaseFactor: 0.45359237,       isBase: false, notes: '1 lb = 0.45359237 kg (exact)' },
  { categoryCode: 'MASS', code: 'short_ton',  name: 'Short ton (US)',     symbol: 'sh ton', toBaseFactor: 907.18474,        isBase: false, notes: '2000 lb' },
  { categoryCode: 'MASS', code: 'long_ton',   name: 'Long ton (UK)',      symbol: 'lg ton', toBaseFactor: 1016.0469088,     isBase: false, notes: '2240 lb' },
  { categoryCode: 'MASS', code: 'troy_oz',    name: 'Troy ounce',         symbol: 'oz t',   toBaseFactor: 0.0311034768,     isBase: false, notes: 'Precious metals' },
  { categoryCode: 'MASS', code: 'oz',         name: 'Ounce (avdp)',       symbol: 'oz',     toBaseFactor: 0.028349523125,   isBase: false, notes: '1/16 lb' },
  { categoryCode: 'MASS', code: 'g',          name: 'Gram',               symbol: 'g',      toBaseFactor: 0.001,            isBase: false },

  // ---------- VOLUME (base: L) ----------
  { categoryCode: 'VOLUME', code: 'L',           name: 'Litre',                symbol: 'L',     toBaseFactor: 1,             isBase: true,  notes: 'SI volume unit' },
  { categoryCode: 'VOLUME', code: 'm3',          name: 'Cubic metre',          symbol: 'm³',    toBaseFactor: 1000,          isBase: false, notes: '1 m³ = 1000 L' },
  { categoryCode: 'VOLUME', code: 'kl',          name: 'Kilolitre',            symbol: 'kl',    toBaseFactor: 1000,          isBase: false, notes: '1 kl = 1 m³' },
  { categoryCode: 'VOLUME', code: 'hl',          name: 'Hectolitre',           symbol: 'hl',    toBaseFactor: 100,           isBase: false, notes: 'Used for %Vol/hl alcohol' },
  { categoryCode: 'VOLUME', code: 'bbl_oil',     name: 'Barrel (oil)',         symbol: 'bbl',   toBaseFactor: 158.987295,    isBase: false, notes: 'API standard 42 US gal' },
  { categoryCode: 'VOLUME', code: 'bbl_us_fluid',name: 'Barrel (US fluid)',    symbol: 'bbl',   toBaseFactor: 119.240471,    isBase: false, notes: 'Alternate' },
  { categoryCode: 'VOLUME', code: 'bbl_us_dry',  name: 'Barrel (US dry)',      symbol: 'bbl',   toBaseFactor: 115.627124,    isBase: false, notes: 'Dry goods' },
  { categoryCode: 'VOLUME', code: 'bbl_uk_beer', name: 'Barrel (UK beer)',     symbol: 'bbl',   toBaseFactor: 163.659,       isBase: false, notes: 'UK brewing' },
  { categoryCode: 'VOLUME', code: 'us_gal',      name: 'US gallon',            symbol: 'US gal',toBaseFactor: 3.785411784,   isBase: false },
  { categoryCode: 'VOLUME', code: 'uk_gal',      name: 'Imperial gallon (UK)', symbol: 'UK gal',toBaseFactor: 4.54609,       isBase: false },
  { categoryCode: 'VOLUME', code: 'ft3',         name: 'Cubic foot',           symbol: 'ft³',   toBaseFactor: 28.316846592,  isBase: false },
  { categoryCode: 'VOLUME', code: 'ml',          name: 'Millilitre',           symbol: 'mL',    toBaseFactor: 0.001,         isBase: false },

  // ---------- ENERGY (base: GJ) ----------
  { categoryCode: 'ENERGY', code: 'GJ',    name: 'Gigajoule',     symbol: 'GJ',    toBaseFactor: 1,             isBase: true },
  { categoryCode: 'ENERGY', code: 'MJ',    name: 'Megajoule',     symbol: 'MJ',    toBaseFactor: 0.001,         isBase: false },
  { categoryCode: 'ENERGY', code: 'kWh',   name: 'Kilowatt-hour', symbol: 'kWh',   toBaseFactor: 0.0036,        isBase: false, notes: '1 kWh = 3.6 MJ' },
  { categoryCode: 'ENERGY', code: 'MWh',   name: 'Megawatt-hour', symbol: 'MWh',   toBaseFactor: 3.6,           isBase: false, notes: 'Workbook treats lower-case "mWh" as MWh' },
  { categoryCode: 'ENERGY', code: 'MMBtu', name: 'MMBtu',         symbol: 'MMBtu', toBaseFactor: 1.05505585,    isBase: false, notes: '1 MMBtu = 1,000,000 Btu (IT)' },
  { categoryCode: 'ENERGY', code: 'MBtu',  name: 'MBtu',          symbol: 'MBtu',  toBaseFactor: 0.00105505585, isBase: false, notes: '1000 Btu (different convention)' },

  // ---------- AREA & LUMBER (base: m2) ----------
  // Note: 1000 board-ft and board-ft are VOLUME units; we keep them in Volume too.
  { categoryCode: 'AREA', code: 'm2',       name: 'Square metre',           symbol: 'm²',    toBaseFactor: 1,             isBase: true },
  { categoryCode: 'AREA', code: 'acre',     name: 'Acre (international)',   symbol: 'acre',  toBaseFactor: 4046.8564224,  isBase: false },
  { categoryCode: 'AREA', code: 'hectare',  name: 'Hectare',                symbol: 'ha',    toBaseFactor: 10000,         isBase: false },
  { categoryCode: 'AREA', code: 'ft2',      name: 'Square foot',            symbol: 'ft²',   toBaseFactor: 0.09290304,    isBase: false },
  { categoryCode: 'AREA', code: 'yd2',      name: 'Square yard',            symbol: 'yd²',   toBaseFactor: 0.83612736,    isBase: false },
  { categoryCode: 'AREA', code: 'MSF',      name: '1000 Square Feet (MSF)', symbol: 'MSF',   toBaseFactor: 92.90304,      isBase: false, notes: 'Paper/panel trade unit' },

  // Lumber volume units (under VOLUME category)
  { categoryCode: 'VOLUME', code: 'bf',  name: 'Board foot',         symbol: 'bf',  toBaseFactor: 2.359737,    isBase: false, notes: '1 bf = 144 in³ = 2.36 L' },
  { categoryCode: 'VOLUME', code: 'MBF', name: '1000 Board Feet',    symbol: 'MBF', toBaseFactor: 2359.737216, isBase: false, notes: 'Lumber industry standard' },

  // ---------- TIME (base: day) ----------
  { categoryCode: 'TIME', code: 'day',       name: 'Day',             symbol: 'd',   toBaseFactor: 1,        isBase: true },
  { categoryCode: 'TIME', code: 'hour',      name: 'Hour',            symbol: 'h',   toBaseFactor: 1 / 24,   isBase: false },
  { categoryCode: 'TIME', code: 'week',      name: 'Week',            symbol: 'wk',  toBaseFactor: 7,        isBase: false },
  { categoryCode: 'TIME', code: 'month_avg', name: 'Month (avg)',     symbol: 'mo',  toBaseFactor: 30.4375,  isBase: false, notes: '365.25 / 12' },
  { categoryCode: 'TIME', code: 'month_30',  name: 'Month (30-day)',  symbol: 'mo',  toBaseFactor: 30,       isBase: false },
  { categoryCode: 'TIME', code: 'month_31',  name: 'Month (31-day)',  symbol: 'mo',  toBaseFactor: 31,       isBase: false },
  { categoryCode: 'TIME', code: 'month_28',  name: 'Month (28-day)',  symbol: 'mo',  toBaseFactor: 28,       isBase: false },
  { categoryCode: 'TIME', code: 'annum',     name: 'Annum (year)',    symbol: 'yr',  toBaseFactor: 365.25,   isBase: false, notes: 'Julian year' },

  // ---------- COUNT (base: piece) ----------
  { categoryCode: 'COUNT', code: 'piece',       name: 'Piece',        symbol: 'pc',   toBaseFactor: 1,    isBase: true },
  { categoryCode: 'COUNT', code: 'dozen',       name: 'Dozen',        symbol: 'doz',  toBaseFactor: 12,   isBase: false },
  { categoryCode: 'COUNT', code: 'gross',       name: 'Gross',        symbol: 'gr',   toBaseFactor: 144,  isBase: false, notes: '12 dozen' },
  { categoryCode: 'COUNT', code: 'great_gross', name: 'Great Gross',  symbol: 'ggr',  toBaseFactor: 1728, isBase: false, notes: '12 gross (rare)' },
  { categoryCode: 'COUNT', code: 'k_cans',      name: '1000 Cans',    symbol: '1k cans', toBaseFactor: 1000, isBase: false, notes: 'Beverage / canned-goods packaging' },
];

/**
 * Direct factor pairs from the sheet (for admin listing + formula/example display).
 * value(toCode) = value(fromCode) * factor
 */
const conversions = [
  // Mass
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'kg',        factor: 1000,           formula: 'kg = MT x 1000',          example: '5 MT x 1000 = 5,000 kg' },
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'q100kg',    factor: 10,             formula: 'Quintal = MT x 10',       example: '5 MT x 10 = 50 quintals' },
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'lb',        factor: 2204.62262,     formula: 'lb = MT x 2204.62262',    example: '5 MT x 2204.62262 = 11,023.11 lb' },
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'short_ton', factor: 1.10231131,     formula: 'short ton = MT x 1.10231131', example: '5 MT x 1.10231131 = 5.5116 short tons' },
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'long_ton',  factor: 0.98420653,     formula: 'long ton = MT x 0.98420653',  example: '5 MT x 0.98420653 = 4.921 long tons' },
  { categoryCode: 'MASS', fromCode: 'MT',   toCode: 'troy_oz',   factor: 32150.7466,     formula: 'troy oz = MT x 32,150.7466',  example: '1 MT x 32,150.7466 = 32,150.75 troy oz' },
  { categoryCode: 'MASS', fromCode: 'kg',   toCode: 'lb',        factor: 2.20462262,     formula: 'lb = kg x 2.20462262',    example: '250 kg x 2.20462262 = 551.16 lb' },
  { categoryCode: 'MASS', fromCode: 'kg',   toCode: 'MT',        factor: 0.001,          formula: 'MT = kg / 1000',          example: '2,500 kg / 1000 = 2.5 MT' },
  { categoryCode: 'MASS', fromCode: 'kg',   toCode: 'q100kg',    factor: 0.01,           formula: 'Quintal = kg / 100',      example: '750 kg / 100 = 7.5 quintals' },
  { categoryCode: 'MASS', fromCode: 'kg',   toCode: 'troy_oz',   factor: 32.1507466,     formula: 'troy oz = kg x 32.1507466', example: '5 kg x 32.1507466 = 160.75 troy oz' },
  { categoryCode: 'MASS', fromCode: 'lb',   toCode: 'kg',        factor: 0.45359237,     formula: 'kg = lb x 0.45359237',    example: '1,000 lb x 0.45359237 = 453.59 kg' },
  { categoryCode: 'MASS', fromCode: 'lb',   toCode: 'short_ton', factor: 0.0005,         formula: 'short ton = lb / 2000',   example: '5,000 lb / 2000 = 2.5 short tons' },
  { categoryCode: 'MASS', fromCode: 'short_ton', toCode: 'kg',   factor: 907.18474,      formula: 'kg = short ton x 907.18474', example: '3 short tons x 907.18474 = 2,721.55 kg' },
  { categoryCode: 'MASS', fromCode: 'short_ton', toCode: 'MT',   factor: 0.90718474,     formula: 'MT = short ton x 0.90718474', example: '10 short tons x 0.90718474 = 9.072 MT' },
  { categoryCode: 'MASS', fromCode: 'short_ton', toCode: 'lb',   factor: 2000,           formula: 'lb = short ton x 2000',   example: '3 short tons x 2000 = 6,000 lb' },
  { categoryCode: 'MASS', fromCode: 'troy_oz',   toCode: 'g',    factor: 31.1034768,     formula: 'g = troy oz x 31.1034768',example: '100 troy oz x 31.1034768 = 3,110.35 g' },
  { categoryCode: 'MASS', fromCode: 'troy_oz',   toCode: 'kg',   factor: 0.0311034768,   formula: 'kg = troy oz x 0.0311034768', example: '1,000 troy oz x 0.0311034768 = 31.10 kg' },
  { categoryCode: 'MASS', fromCode: 'troy_oz',   toCode: 'oz',   factor: 1.09714286,     formula: 'avdp oz = troy oz x 1.09714286', example: '100 troy oz x 1.09714286 = 109.71 avdp oz' },

  // Volume
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'L',       factor: 1000,         formula: 'L = m³ x 1000',           example: '2.5 m³ x 1000 = 2,500 L' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'kl',      factor: 1,            formula: 'kl = m³ x 1',             example: '5 m³ = 5 kl' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'bbl_oil', factor: 6.28981077,   formula: 'bbl = m³ x 6.28981',      example: '10 m³ x 6.28981 = 62.90 bbl' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'us_gal',  factor: 264.172052,   formula: 'US gal = m³ x 264.172',   example: '1 m³ x 264.17 = 264.17 US gal' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'uk_gal',  factor: 219.969157,   formula: 'UK gal = m³ x 219.969',   example: '1 m³ x 219.97 = 219.97 UK gal' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'ft3',     factor: 35.3146667,   formula: 'ft³ = m³ x 35.3147',      example: '5 m³ x 35.3147 = 176.57 ft³' },
  { categoryCode: 'VOLUME', fromCode: 'm3', toCode: 'hl',      factor: 10,           formula: 'hl = m³ x 10',            example: '5 m³ x 10 = 50 hl' },
  { categoryCode: 'VOLUME', fromCode: 'kl', toCode: 'L',       factor: 1000,         formula: 'L = kl x 1000',           example: '3 kl x 1000 = 3,000 L' },
  { categoryCode: 'VOLUME', fromCode: 'kl', toCode: 'bbl_oil', factor: 6.28981077,   formula: 'bbl = kl x 6.28981',      example: '10 kl x 6.28981 = 62.90 bbl' },
  { categoryCode: 'VOLUME', fromCode: 'L',  toCode: 'm3',      factor: 0.001,        formula: 'm³ = L / 1000',           example: '5,000 L / 1000 = 5 m³' },
  { categoryCode: 'VOLUME', fromCode: 'L',  toCode: 'kl',      factor: 0.001,        formula: 'kl = L x 0.001',          example: '5,000 L x 0.001 = 5 kl' },
  { categoryCode: 'VOLUME', fromCode: 'L',  toCode: 'bbl_oil', factor: 0.00628981077,formula: 'bbl = L / 158.987',       example: '1,000 L / 158.987 = 6.29 bbl' },
  { categoryCode: 'VOLUME', fromCode: 'L',  toCode: 'hl',      factor: 0.01,         formula: 'hl = L / 100',            example: '500 L / 100 = 5 hl' },
  { categoryCode: 'VOLUME', fromCode: 'bbl_oil', toCode: 'L',      factor: 158.987295,formula: 'L = bbl x 158.987',       example: '100 bbl x 158.987 = 15,898.7 L' },
  { categoryCode: 'VOLUME', fromCode: 'bbl_oil', toCode: 'm3',     factor: 0.158987295, formula: 'm³ = bbl x 0.158987',  example: '100 bbl x 0.158987 = 15.90 m³' },
  { categoryCode: 'VOLUME', fromCode: 'bbl_oil', toCode: 'us_gal', factor: 42,        formula: 'US gal = bbl x 42',       example: '100 bbl x 42 = 4,200 US gal' },

  // Energy
  { categoryCode: 'ENERGY', fromCode: 'GJ',    toCode: 'kWh',  factor: 277.777778,    formula: 'kWh = GJ x 277.778',        example: '10 GJ x 277.778 = 2,777.78 kWh' },
  { categoryCode: 'ENERGY', fromCode: 'GJ',    toCode: 'MWh',  factor: 0.277777778,   formula: 'MWh = GJ / 3.6',            example: '10 GJ / 3.6 = 2.778 MWh' },
  { categoryCode: 'ENERGY', fromCode: 'GJ',    toCode: 'MMBtu',factor: 0.94781712,    formula: 'MMBtu = GJ x 0.947817',     example: '10 GJ x 0.947817 = 9.478 MMBtu' },
  { categoryCode: 'ENERGY', fromCode: 'kWh',   toCode: 'MJ',   factor: 3.6,           formula: 'MJ = kWh x 3.6',            example: '100 kWh x 3.6 = 360 MJ' },
  { categoryCode: 'ENERGY', fromCode: 'kWh',   toCode: 'GJ',   factor: 0.0036,        formula: 'GJ = kWh x 0.0036',         example: '100,000 kWh x 0.0036 = 360 GJ' },
  { categoryCode: 'ENERGY', fromCode: 'kWh',   toCode: 'MWh',  factor: 0.001,         formula: 'MWh = kWh / 1000',          example: '1,000 kWh / 1000 = 1 MWh' },
  { categoryCode: 'ENERGY', fromCode: 'kWh',   toCode: 'MMBtu',factor: 0.003412142,   formula: 'MMBtu = kWh x 0.003412',    example: '10,000 kWh x 0.003412 = 34.12 MMBtu' },
  { categoryCode: 'ENERGY', fromCode: 'MWh',   toCode: 'kWh',  factor: 1000,          formula: 'kWh = MWh x 1000',          example: '5 MWh x 1000 = 5,000 kWh' },
  { categoryCode: 'ENERGY', fromCode: 'MWh',   toCode: 'GJ',   factor: 3.6,           formula: 'GJ = MWh x 3.6',            example: '10 MWh x 3.6 = 36 GJ' },
  { categoryCode: 'ENERGY', fromCode: 'MWh',   toCode: 'MMBtu',factor: 3.41214163,    formula: 'MMBtu = MWh x 3.41214',     example: '10 MWh x 3.41214 = 34.12 MMBtu' },
  { categoryCode: 'ENERGY', fromCode: 'MMBtu', toCode: 'GJ',   factor: 1.05505585,    formula: 'GJ = MMBtu x 1.05505585',   example: '100 MMBtu x 1.055 = 105.51 GJ' },
  { categoryCode: 'ENERGY', fromCode: 'MMBtu', toCode: 'kWh',  factor: 293.07107,     formula: 'kWh = MMBtu x 293.071',     example: '100 MMBtu x 293.071 = 29,307.11 kWh' },
  { categoryCode: 'ENERGY', fromCode: 'MMBtu', toCode: 'MWh',  factor: 0.29307107,    formula: 'MWh = MMBtu x 0.293071',    example: '100 MMBtu x 0.293071 = 29.31 MWh' },
  { categoryCode: 'ENERGY', fromCode: 'MMBtu', toCode: 'MBtu', factor: 1000,          formula: 'MBtu = MMBtu x 1000',       example: '1 MMBtu x 1000 = 1,000 MBtu' },

  // Area
  { categoryCode: 'AREA', fromCode: 'acre',    toCode: 'm2',      factor: 4046.8564224, formula: 'm² = acre x 4046.8564',   example: '10 acres x 4046.86 = 40,468.56 m²' },
  { categoryCode: 'AREA', fromCode: 'acre',    toCode: 'hectare', factor: 0.40468564,   formula: 'ha = acre x 0.40468564',  example: '100 acres x 0.40469 = 40.47 ha' },
  { categoryCode: 'AREA', fromCode: 'acre',    toCode: 'ft2',     factor: 43560,        formula: 'ft² = acre x 43,560',     example: '5 acres x 43,560 = 217,800 ft²' },
  { categoryCode: 'AREA', fromCode: 'acre',    toCode: 'yd2',     factor: 4840,         formula: 'yd² = acre x 4840',       example: '5 acres x 4840 = 24,200 yd²' },
  { categoryCode: 'AREA', fromCode: 'm2',      toCode: 'acre',    factor: 0.000247105,  formula: 'acre = m² / 4046.86',     example: '10,000 m² x 0.000247 = 2.471 acres' },
  { categoryCode: 'AREA', fromCode: 'm2',      toCode: 'ft2',     factor: 10.7639104,   formula: 'ft² = m² x 10.7639',      example: '100 m² x 10.7639 = 1,076.39 ft²' },
  { categoryCode: 'AREA', fromCode: 'm2',      toCode: 'hectare', factor: 0.0001,       formula: 'ha = m² / 10,000',        example: '50,000 m² / 10,000 = 5 ha' },
  { categoryCode: 'AREA', fromCode: 'hectare', toCode: 'acre',    factor: 2.47105381,   formula: 'acre = ha x 2.47105',     example: '40 ha x 2.47105 = 98.84 acres' },
  { categoryCode: 'AREA', fromCode: 'hectare', toCode: 'm2',      factor: 10000,        formula: 'm² = ha x 10,000',        example: '5 ha x 10,000 = 50,000 m²' },
  { categoryCode: 'AREA', fromCode: 'MSF',     toCode: 'm2',      factor: 92.90304,     formula: 'm² = MSF x 92.90304',     example: '10 MSF x 92.903 = 929.03 m²' },
  { categoryCode: 'AREA', fromCode: 'MSF',     toCode: 'acre',    factor: 0.022956841,  formula: 'acre = MSF x 0.02296',    example: '100 MSF x 0.02296 = 2.296 acres' },
  { categoryCode: 'AREA', fromCode: 'ft2',     toCode: 'm2',      factor: 0.09290304,   formula: 'm² = ft² x 0.09290304',   example: '1,000 ft² x 0.09290 = 92.90 m²' },

  // Lumber (volume)
  { categoryCode: 'VOLUME', fromCode: 'bf',  toCode: 'm3',  factor: 0.002359737, formula: 'm³ = bf x 0.002359737', example: '1,000 bf x 0.002360 = 2.36 m³' },
  { categoryCode: 'VOLUME', fromCode: 'bf',  toCode: 'L',   factor: 2.359737,    formula: 'L = bf x 2.359737',     example: '1,000 bf x 2.3597 = 2,359.74 L' },
  { categoryCode: 'VOLUME', fromCode: 'MBF', toCode: 'm3',  factor: 2.359737216, formula: 'm³ = MBF x 2.359737',   example: '10 MBF x 2.3597 = 23.60 m³' },
  { categoryCode: 'VOLUME', fromCode: 'MBF', toCode: 'L',   factor: 2359.737216, formula: 'L = MBF x 2,359.737',   example: '10 MBF x 2,359.74 = 23,597.37 L' },
  { categoryCode: 'VOLUME', fromCode: 'MBF', toCode: 'ft3', factor: 83.333333,   formula: 'ft³ = MBF x 83.333',    example: '10 MBF x 83.333 = 833.33 ft³' },

  // Time
  { categoryCode: 'TIME', fromCode: 'annum',     toCode: 'month_avg', factor: 12,        formula: 'Months = Years x 12',     example: '5 years x 12 = 60 months' },
  { categoryCode: 'TIME', fromCode: 'annum',     toCode: 'day',       factor: 365.25,    formula: 'Days = Years x 365.25',   example: '5 years x 365.25 = 1,826.25 days' },
  { categoryCode: 'TIME', fromCode: 'annum',     toCode: 'week',      factor: 52.1429,   formula: 'Weeks = Years x 52.1429', example: '1 year x 52.14 = 52.14 weeks' },
  { categoryCode: 'TIME', fromCode: 'annum',     toCode: 'hour',      factor: 8766,      formula: 'Hours = Years x 8766',    example: '1 year x 8766 = 8,766 hours' },
  { categoryCode: 'TIME', fromCode: 'month_avg', toCode: 'day',       factor: 30.4375,   formula: 'Days = Months x 30.4375', example: '12 months x 30.4375 = 365.25 days' },
  { categoryCode: 'TIME', fromCode: 'month_avg', toCode: 'annum',     factor: 0.0833333, formula: 'Years = Months / 12',     example: '24 months / 12 = 2 years' },
  { categoryCode: 'TIME', fromCode: 'month_avg', toCode: 'hour',      factor: 730.5,     formula: 'Hours = Months x 730.5',  example: '6 months x 730.5 = 4,383 hours' },

  // Count
  { categoryCode: 'COUNT', fromCode: 'dozen',  toCode: 'piece', factor: 12,   formula: 'Pieces = Dozen x 12',         example: '5 dozen x 12 = 60 pieces' },
  { categoryCode: 'COUNT', fromCode: 'gross',  toCode: 'piece', factor: 144,  formula: 'Pieces = Gross x 144',        example: '5 gross x 144 = 720 pieces' },
  { categoryCode: 'COUNT', fromCode: 'gross',  toCode: 'dozen', factor: 12,   formula: 'Dozen = Gross x 12',          example: '5 gross x 12 = 60 dozen' },
  { categoryCode: 'COUNT', fromCode: 'great_gross', toCode: 'piece', factor: 1728, formula: 'Pieces = Great Gross x 1728', example: '2 great gross x 1728 = 3,456 pieces' },
  { categoryCode: 'COUNT', fromCode: 'k_cans', toCode: 'piece', factor: 1000, formula: 'Cans = (1000-Cans) x 1000',   example: '5 units x 1000 = 5,000 cans' },
  { categoryCode: 'COUNT', fromCode: 'k_cans', toCode: 'dozen', factor: 83.3333, formula: 'Dozen = (1000-Cans) x 1000 / 12', example: '5 x 1000 / 12 = 416.67 dozen' },
  { categoryCode: 'COUNT', fromCode: 'k_cans', toCode: 'gross', factor: 6.94444, formula: 'Gross = (1000-Cans) x 1000 / 144', example: '5 x 1000 / 144 = 34.72 gross' },
];

// Chemicals (density) - sheet 7
const chemicals = [
  { code: 'ETHANOL_100',          name: 'Ethanol (anhydrous, 100%)',       temperatureC: 20,  densityKgPerL: 0.78934,  notes: 'Pure ethanol; key for biofuel & beverage' },
  { code: 'ETHANOL_95',           name: 'Ethanol (95% v/v, azeotrope)',    temperatureC: 20,  densityKgPerL: 0.8045,   notes: 'Common technical grade' },
  { code: 'ETHANOL_DENAT',        name: 'Ethanol (denatured, ~95%)',       temperatureC: 20,  densityKgPerL: 0.81,     notes: 'Approximate; depends on denaturant' },
  { code: 'METHANOL',             name: 'Methanol (anhydrous, 100%)',      temperatureC: 20,  densityKgPerL: 0.7918,   notes: 'Used in biodiesel, formaldehyde, MTBE' },
  { code: 'WATER_20C',            name: 'Water (pure)',                    temperatureC: 20,  densityKgPerL: 0.99821,  notes: 'Reference fluid' },
  { code: 'WATER_4C',             name: 'Water (pure, 4°C)',               temperatureC: 4,   densityKgPerL: 1.0,      notes: 'Maximum density of water' },
  { code: 'ACETIC_ACID_GLACIAL',  name: 'Acetic acid (glacial, 100%)',     temperatureC: 20,  densityKgPerL: 1.0492 },
  { code: 'ACETONE',              name: 'Acetone',                         temperatureC: 20,  densityKgPerL: 0.7845 },
  { code: 'BENZENE',              name: 'Benzene',                         temperatureC: 20,  densityKgPerL: 0.8787 },
  { code: 'TOLUENE',              name: 'Toluene',                         temperatureC: 20,  densityKgPerL: 0.8668 },
  { code: 'XYLENE',               name: 'Xylene (mixed isomers)',          temperatureC: 20,  densityKgPerL: 0.864 },
  { code: 'IPA_100',              name: 'Isopropanol (IPA, 100%)',         temperatureC: 20,  densityKgPerL: 0.786 },
  { code: 'N_BUTANOL',            name: 'n-Butanol',                       temperatureC: 20,  densityKgPerL: 0.8098 },
  { code: 'ETHYLENE_GLYCOL',      name: 'Ethylene glycol',                 temperatureC: 20,  densityKgPerL: 1.1132,   notes: 'Antifreeze base' },
  { code: 'GLYCEROL_100',         name: 'Glycerol (glycerin, 100%)',       temperatureC: 20,  densityKgPerL: 1.261 },
  { code: 'FORMALIN_37',          name: 'Formaldehyde (37% aq, formalin)', temperatureC: 20,  densityKgPerL: 1.09 },
  { code: 'PHENOL_MOLTEN',        name: 'Phenol (molten)',                 temperatureC: 50,  densityKgPerL: 1.0576,   notes: 'Solid at room temp' },
  { code: 'HCL_37',               name: 'Hydrochloric acid (37% w/w)',     temperatureC: 20,  densityKgPerL: 1.19 },
  { code: 'H2SO4_98',             name: 'Sulfuric acid (98% w/w)',         temperatureC: 20,  densityKgPerL: 1.8403 },
  { code: 'HNO3_70',              name: 'Nitric acid (70% w/w)',           temperatureC: 20,  densityKgPerL: 1.413 },
  { code: 'H3PO4_85',             name: 'Phosphoric acid (85% w/w)',       temperatureC: 20,  densityKgPerL: 1.685 },
  { code: 'NAOH_50',              name: 'Sodium hydroxide (50% aq)',       temperatureC: 20,  densityKgPerL: 1.515,    notes: 'Caustic soda lye' },
  { code: 'NH3_28_AQ',            name: 'Ammonia (28% aq)',                temperatureC: 20,  densityKgPerL: 0.899 },
  { code: 'NH3_LIQ',              name: 'Ammonia (anhydrous, liquid)',     temperatureC: -33, densityKgPerL: 0.682,    notes: 'At boiling point' },
  { code: 'LNG',                  name: 'LNG (Liquefied Natural Gas)',     temperatureC: -162, densityKgPerL: 0.43,    notes: 'At atmospheric pressure' },
  { code: 'LPG_PROPANE',          name: 'LPG (propane, liquid)',           temperatureC: 20,  densityKgPerL: 0.493 },
  { code: 'LPG_BUTANE',           name: 'LPG (butane, liquid)',            temperatureC: 20,  densityKgPerL: 0.579 },
  { code: 'GASOLINE',             name: 'Gasoline / Petrol (typical)',     temperatureC: 15,  densityKgPerL: 0.74,     notes: 'Range 0.71-0.77' },
  { code: 'DIESEL',               name: 'Diesel (typical)',                temperatureC: 15,  densityKgPerL: 0.84,     notes: 'Range 0.82-0.86' },
  { code: 'JET_A1',               name: 'Jet A-1 / kerosene',              temperatureC: 15,  densityKgPerL: 0.8 },
  { code: 'CRUDE_LIGHT',          name: 'Crude oil (typical, light)',      temperatureC: 15,  densityKgPerL: 0.85,     notes: 'Highly variable: 0.78-0.95' },
  { code: 'HFO',                  name: 'Heavy fuel oil',                  temperatureC: 15,  densityKgPerL: 0.95 },
  { code: 'BIODIESEL',            name: 'Biodiesel (FAME)',                temperatureC: 15,  densityKgPerL: 0.88 },
  { code: 'EDIBLE_SOYBEAN',       name: 'Edible oil (soybean)',            temperatureC: 20,  densityKgPerL: 0.92 },
  { code: 'EDIBLE_PALM',          name: 'Edible oil (palm, liquid)',       temperatureC: 40,  densityKgPerL: 0.9,      notes: 'Solid at room temp' },
  { code: 'MILK_WHOLE',           name: 'Milk (whole)',                    temperatureC: 20,  densityKgPerL: 1.03 },
  { code: 'MERCURY',              name: 'Mercury',                         temperatureC: 20,  densityKgPerL: 13.546,   notes: 'Liquid metal; reference' },
];

module.exports = { categories, units, conversions, chemicals };
