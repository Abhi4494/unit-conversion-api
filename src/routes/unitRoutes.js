const router = require('express').Router();
const { body } = require('express-validator');
const ctrl = require('../controllers/unitController');
const { auth, adminOnly } = require('../middleware/auth');
const { validate } = require('../middleware/validate');

router.get('/', ctrl.list);
router.get('/:id', ctrl.get);

router.post(
  '/',
  auth,
  adminOnly,
  [
    body('categoryId').isInt(),
    body('code').isString().isLength({ min: 1 }),
    body('name').isString().isLength({ min: 1 }),
    body('toBaseFactor').isFloat({ gt: 0 }),
  ],
  validate,
  ctrl.create
);
router.put('/:id', auth, adminOnly, ctrl.update);
router.delete('/:id', auth, adminOnly, ctrl.remove);

module.exports = router;
