const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/usersController');

router.get('/', ctrl.index);
router.get('/new', ctrl.newForm);
router.post('/create', ctrl.create);
router.get('/:id/edit', ctrl.editForm);
router.post('/:id/update', ctrl.update);
router.get('/:id', ctrl.show);

module.exports = router;
