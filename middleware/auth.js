. const usersModel = require('../models/usersModel');

// middleware que espera header 'x-user-id' con id de usuario y permiso requerido en options
module.exports = function(requiredPermiso) {
  return async (req, res, next) => {
    try {
      const uid = req.headers['x-user-id'];
      if (!uid) return res.status(403).send('Acceso denegado: no user id');
      const perms = await usersModel.getRolePermissions(uid);
      const names = perms.map(p=>p.nombre);
      if (names.includes(requiredPermiso)) return next();
      return res.status(403).send('Acceso denegado: no posee permiso');
    } catch (err) { next(err); }
  };
};
