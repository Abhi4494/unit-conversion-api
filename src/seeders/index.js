require('dotenv').config();
const { sequelize, User, Category, Unit, Conversion, Chemical } = require('../models');
const { categories, units, conversions, chemicals } = require('./data');

async function run() {
  try {
    console.log('→ Connecting to DB...');
    await sequelize.authenticate();

    console.log('→ Syncing schema (alter)...');
    await sequelize.sync({ alter: true });

    // ---- Admin user ----
    const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
    const adminName = process.env.SEED_ADMIN_NAME || 'Super Admin';
    const adminPass = process.env.SEED_ADMIN_PASSWORD || 'Admin@12345';
    let admin = await User.findOne({ where: { email: adminEmail } });
    if (!admin) {
      admin = await User.create({ name: adminName, email: adminEmail, password: adminPass, role: 'admin' });
      console.log(`✓ Created admin: ${adminEmail} / ${adminPass}`);
    } else {
      console.log(`• Admin exists: ${adminEmail}`);
    }

    // ---- Categories ----
    const catMap = {};
    for (const c of categories) {
      const [row] = await Category.findOrCreate({ where: { code: c.code }, defaults: c });
      if (!row.isNewRecord) await row.update({ name: c.name, baseUnitCode: c.baseUnitCode, description: c.description });
      catMap[c.code] = row.id;
    }
    console.log(`✓ Categories: ${Object.keys(catMap).length}`);

    // ---- Units ----
    const unitMap = {}; // code -> id
    for (const u of units) {
      const categoryId = catMap[u.categoryCode];
      if (!categoryId) {
        console.warn(`! Unknown category ${u.categoryCode} for unit ${u.code}`);
        continue;
      }
      const [row] = await Unit.findOrCreate({
        where: { categoryId, code: u.code },
        defaults: {
          categoryId,
          code: u.code,
          name: u.name,
          symbol: u.symbol,
          toBaseFactor: u.toBaseFactor,
          isBase: !!u.isBase,
          notes: u.notes || null,
        },
      });
      await row.update({
        name: u.name,
        symbol: u.symbol,
        toBaseFactor: u.toBaseFactor,
        isBase: !!u.isBase,
        notes: u.notes || null,
      });
      unitMap[u.code] = row.id;
    }
    console.log(`✓ Units: ${Object.keys(unitMap).length}`);

    // ---- Conversions ----
    let convCount = 0;
    for (const c of conversions) {
      const categoryId = catMap[c.categoryCode];
      const fromUnitId = unitMap[c.fromCode];
      const toUnitId = unitMap[c.toCode];
      if (!categoryId || !fromUnitId || !toUnitId) {
        console.warn(`! Skip conversion ${c.fromCode}->${c.toCode} (missing refs)`);
        continue;
      }
      const [row] = await Conversion.findOrCreate({
        where: { fromUnitId, toUnitId },
        defaults: { categoryId, fromUnitId, toUnitId, factor: c.factor, formula: c.formula, example: c.example, notes: c.notes || null },
      });
      await row.update({ factor: c.factor, formula: c.formula, example: c.example });
      convCount++;
    }
    console.log(`✓ Conversions: ${convCount}`);

    // ---- Chemicals ----
    let chemCount = 0;
    for (const ch of chemicals) {
      const defaults = {
        ...ch,
        densityKgPerM3: ch.densityKgPerM3 != null ? ch.densityKgPerM3 : ch.densityKgPerL * 1000,
      };
      const [row] = await Chemical.findOrCreate({ where: { code: ch.code }, defaults });
      await row.update(defaults);
      chemCount++;
    }
    console.log(`✓ Chemicals: ${chemCount}`);

    console.log('\n✅ Seed complete');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
}

run();
