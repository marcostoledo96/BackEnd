const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const ctrl = require('../controllers/protectedController');

// Shim para demo: permite pasar ?uid=ID o body.uid cuando no se puede enviar header desde formularios
router.use((req, res, next) => {
	if (!req.headers['x-user-id']) {
		const uid = (req.body && req.body.uid) || (req.query && req.query.uid);
		if (uid) req.headers['x-user-id'] = String(uid);
	}
	next();
});

// proteger con permiso 'crear_usuario'
router.get('/create_user', auth('crear_usuario'), ctrl.createUserForm);
router.post('/create_user', auth('crear_usuario'), ctrl.createUser);

// eliminar usuario (también requiere permiso 'crear_usuario' a modo de ejemplo)
router.post('/delete_user/:id', auth('crear_usuario'), ctrl.deleteUser);

module.exports = router;
