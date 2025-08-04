const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/history.controller');

router.use(auth);
router.get('/', ctrl.getAll);
router.post('/', ctrl.create);

module.exports = router;