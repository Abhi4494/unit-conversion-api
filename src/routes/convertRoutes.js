const router = require('express').Router();
const ctrl = require('../controllers/convertController');

// Public conversion endpoints (no auth) - usable by any user/integration
router.post('/', ctrl.convert);
router.get('/', ctrl.convert);
router.post('/batch', ctrl.batch);
router.post('/alcohol', ctrl.alcohol);
router.get('/alcohol', ctrl.alcohol);

module.exports = router;
