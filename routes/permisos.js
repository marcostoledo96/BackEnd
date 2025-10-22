const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/permisosController');

router.get('/', ctrl.index);
router.get('/new', ctrl.newForm);
router.post('/create', ctrl.create);
router.get('/:id/edit', ctrl.editForm);
router.post('/:id/update', ctrl.update);
router.post('/:id/delete', ctrl.delete);

module.exports = router;
