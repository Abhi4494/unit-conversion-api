# Unit Conversion API

Admin + Public REST API for unit conversions, built from `Unit_Conversions_Reference_1.xlsx`.

Covers **Mass, Volume, Energy, Area & Lumber, Time, Count** and a **Density table** for cross-category **Mass ↔ Volume** conversions, plus a **%Vol/hl** alcohol helper for excise calculations.

**Stack:** Node.js · Express · MySQL · Sequelize · JWT · bcryptjs

---

## Features

- 🛠 **Admin module** — JWT-protected CRUD on Categories, Units, Conversions, Chemicals
- 🔁 **Public conversion API** — `/api/convert` for any user/integration to convert values
- 🧪 **Mass ↔ Volume via density** — pass `chemicalCode` (e.g. `ETHANOL_100`, `GASOLINE`)
- 🍺 **%Vol/hl alcohol calc** — pure-alcohol volume & mass for beverages (excise reporting)
- 📦 **Batch endpoint** — convert many values in one request
- 🌱 **Pre-seeded** with every unit and conversion factor from the reference sheet

---

## Quick Start

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env
#   edit DB_* credentials and JWT_SECRET

# 3. Create the MySQL database (one-time)
mysql -u root -p -e "CREATE DATABASE unit_conversion CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 4. Seed (creates tables + admin user + all reference data)
npm run db:seed

# 5. Run
npm run dev    # or: npm start
```

Server boots at `http://localhost:4000`. Health check: `GET /health`. API root: `GET /api`.

Default admin (override via `.env`):
- email: `admin@example.com`
- password: `Admin@12345`

---

## Project Structure

```
unit-conversion-api/
├── server.js                       # Entry point
├── package.json
├── .env.example
└── src/
    ├── app.js                      # Express app
    ├── config/
    │   └── database.js             # Sequelize instance
    ├── models/
    │   ├── index.js                # Associations
    │   ├── User.js
    │   ├── Category.js
    │   ├── Unit.js
    │   ├── Conversion.js
    │   └── Chemical.js
    ├── controllers/                # auth, category, unit, conversion, chemical, convert
    ├── routes/                     # one router per resource
    ├── middleware/                 # auth, adminOnly, validate, errorHandler
    ├── utils/
    │   └── conversionEngine.js     # Core conversion math
    └── seeders/
        ├── data.js                 # All units/conversions/chemicals from the sheet
        ├── index.js                # Seed runner
        ├── sync.js
        └── reset.js
```

---

## Database Schema (Sequelize)

| Table          | Key columns |
|----------------|-------------|
| `users`        | id, name, email (unique), password (hashed), role (`admin`/`user`), isActive |
| `categories`   | id, **code** (MASS/VOLUME/ENERGY/AREA/TIME/COUNT), name, **baseUnitCode** |
| `units`        | id, **categoryId**, **code** (kg/MT/L/m3/GJ/kWh/...), name, symbol, **toBaseFactor**, isBase |
| `conversions`  | id, categoryId, fromUnitId, toUnitId, **factor**, formula, example, notes |
| `chemicals`    | id, **code** (ETHANOL_100/...), name, temperatureC, **densityKgPerL**, ... |

**`toBaseFactor`** is the pivot. Each category has one base unit; every unit stores its multiplier to that base. Conversion is then:

```
value_in_to = value_in_from * (from.toBaseFactor / to.toBaseFactor)
```

| Category | Base unit |
|----------|-----------|
| MASS     | kg |
| VOLUME   | L |
| ENERGY   | GJ |
| AREA     | m² |
| TIME     | day |
| COUNT    | piece |

---

## Authentication

```bash
# Login
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin@12345"}'

# Response: { success: true, data: { user: {...}, token: "..." } }

# Then send `Authorization: Bearer <token>` on protected routes.
```

---

## Public Endpoints (no auth)

### Convert a single value

```bash
# GET style
curl "http://localhost:4000/api/convert?value=5&fromCode=MT&toCode=kg"

# POST style
curl -X POST http://localhost:4000/api/convert \
  -H "Content-Type: application/json" \
  -d '{"value": 5, "fromCode": "MT", "toCode": "kg"}'
```

```json
{
  "success": true,
  "data": {
    "input":   { "value": 5, "fromCode": "MT", "toCode": "kg" },
    "output":  { "value": 5000, "raw": 5000, "unit": "kg" },
    "category":{ "from": "MASS", "to": "MASS" },
    "method":  "same-category",
    "formula": "kg = MT * (1000 / 1)"
  }
}
```

### Cross-category (Mass ↔ Volume) — needs `chemicalCode`

```bash
# 1 MT of ethanol → litres
curl -X POST http://localhost:4000/api/convert \
  -H "Content-Type: application/json" \
  -d '{"value": 1, "fromCode": "MT", "toCode": "L", "chemicalCode": "ETHANOL_100"}'
```
→ `~1267 L` (matches the sheet's worked example).

```bash
# 100 barrels of gasoline → MT
curl -X POST http://localhost:4000/api/convert \
  -H "Content-Type: application/json" \
  -d '{"value": 100, "fromCode": "bbl_oil", "toCode": "MT", "chemicalCode": "GASOLINE"}'
```
→ `~11.77 MT`.

### Batch convert

```bash
curl -X POST http://localhost:4000/api/convert/batch \
  -H "Content-Type: application/json" \
  -d '{
    "items": [
      { "value": 1, "fromCode": "MT", "toCode": "lb" },
      { "value": 100, "fromCode": "kWh", "toCode": "MJ" },
      { "value": 1, "fromCode": "acre", "toCode": "m2" }
    ]
  }'
```

### %Vol/hl alcohol

```bash
# 1000 hl of beer at 5 %Vol/hl
curl -X POST http://localhost:4000/api/convert/alcohol \
  -H "Content-Type: application/json" \
  -d '{"abvPercent": 5, "volumeHl": 1000}'
```
→ pure alcohol L, pure alcohol mass (kg & MT), HLPA.

### List reference data

```bash
GET /api/categories
GET /api/units?categoryCode=MASS
GET /api/units?categoryCode=VOLUME
GET /api/conversions?fromCode=MT&toCode=kg
GET /api/chemicals
```

---

## Admin Endpoints (require admin JWT)

All take `Authorization: Bearer <token>` from the admin login.

| Resource     | Routes |
|--------------|--------|
| Categories   | `POST /api/categories`, `PUT /api/categories/:id`, `DELETE /api/categories/:id` |
| Units        | `POST /api/units`, `PUT /api/units/:id`, `DELETE /api/units/:id` |
| Conversions  | `POST /api/conversions`, `PUT /api/conversions/:id`, `DELETE /api/conversions/:id` |
| Chemicals    | `POST /api/chemicals`, `PUT /api/chemicals/:id`, `DELETE /api/chemicals/:id` |
| Users        | `POST /api/auth/register` (with admin token → can create another admin) |

**Add a new unit (admin):**
```bash
curl -X POST http://localhost:4000/api/units \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "categoryId": 1,
    "code": "stone",
    "name": "Stone",
    "symbol": "st",
    "toBaseFactor": 6.35029318,
    "notes": "1 stone = 14 lb"
  }'
```

**Add a new chemical (admin):**
```bash
curl -X POST http://localhost:4000/api/chemicals \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "OLIVE_OIL",
    "name": "Olive oil",
    "temperatureC": 20,
    "densityKgPerL": 0.915
  }'
```

---

## Conversion math (engine)

`src/utils/conversionEngine.js`:

- **Same category:** `result = value * (fromFactor / toFactor)`
- **Mass → Volume:** `kg = value * fromFactor → L = kg / rho → toUnit = L / toFactor`
- **Volume → Mass:** `L = value * fromFactor → kg = L * rho → toUnit = kg / toFactor`
- **Other cross-category pairs:** rejected with `400` (no defined physical bridge)
- **%Vol/hl:** `pureL = abv * hl`, `kg = pureL * rho(ethanol)`

Rounding: 10 significant digits on the public response; raw value also returned.

---

## NPM Scripts

| Script | What it does |
|--------|--------------|
| `npm start`      | Production start |
| `npm run dev`    | Nodemon dev mode |
| `npm run db:sync`  | `sequelize.sync({ alter: true })` |
| `npm run db:seed`  | Sync + seed admin + reference data |
| `npm run db:reset` | **DROP all tables** and recreate (data lost; then re-seed) |

---

## Notes & Caveats (from the source sheet)

- **Barrel** defaults to oil barrel (42 US gal = 158.987 L). Other barrels exist (`bbl_us_fluid`, `bbl_us_dry`, `bbl_uk_beer`).
- **mWh / MWh** — the sheet treats lowercase `mWh` as `MWh`. We do the same.
- **MMBtu** = 1,000,000 Btu (IT). `1 MMBtu = 1.05505585 GJ`.
- **100 kg** = quintal = 0.1 MT.
- **Troy ounce** ≠ avoirdupois ounce. Use `troy_oz` for precious metals.
- **Density depends on temperature, pressure, and concentration.** For trade-grade work use ASTM D1250 (petroleum) or OIML R22 (alcohol). Admin can edit `densityKgPerL` per chemical.
- **Month** average = 365.25 / 12 = 30.4375 days. Calendar months are 28–31. Financial contracts often use 30/360 — confirm.

---

## License

MIT
