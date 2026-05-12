const router = require('express').Router();

router.use('/auth', require('./authRoutes'));
router.use('/categories', require('./categoryRoutes'));
router.use('/units', require('./unitRoutes'));
router.use('/conversions', require('./conversionRoutes'));
router.use('/chemicals', require('./chemicalRoutes'));
router.use('/convert', require('./convertRoutes'));

router.get('/', (req, res) => {
  res.json({
    success: true,
    name: 'Unit Conversion API',
    version: '1.0.0',
    endpoints: {
      auth: ['POST /api/auth/register', 'POST /api/auth/login', 'GET /api/auth/me'],
      categories: ['GET /api/categories', 'GET /api/categories/:id', 'POST /api/categories (admin)', 'PUT /api/categories/:id (admin)', 'DELETE /api/categories/:id (admin)'],
      units: ['GET /api/units', 'GET /api/units?categoryCode=MASS', 'POST /api/units (admin)', 'PUT /api/units/:id (admin)', 'DELETE /api/units/:id (admin)'],
      conversions: ['GET /api/conversions', 'POST /api/conversions (admin)', 'PUT/DELETE (admin)'],
      chemicals: ['GET /api/chemicals', 'POST /api/chemicals (admin)', 'PUT/DELETE (admin)'],
      convert: [
        'POST /api/convert  body: { value, fromCode, toCode, chemicalCode? }',
        'GET  /api/convert?value=1&fromCode=MT&toCode=kg',
        'POST /api/convert/batch  body: { items: [{value,fromCode,toCode,...}] }',
        'POST /api/convert/alcohol  body: { abvPercent, volumeHl }',
      ],
    },
  });
});

module.exports = router;
