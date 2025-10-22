const rolesModel = require('../models/rolesModel');
const permisosModel = require('../models/permisosModel');

exports.index = async (req, res, next) => {
  try {
    const roles = await rolesModel.list();
    res.render('roles/index', { roles });
  } catch (err) { next(err); }
};

exports.newForm = (req, res) => {
  res.render('roles/new', { error: null });
};

exports.create = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    if (!nombre || !nombre.trim()) return res.render('roles/new', { error: 'Nombre requerido' });
    await rolesModel.create(nombre.trim());
    res.redirect('/roles');
  } catch (err) {
    const error = err && err.message && err.message.includes('UNIQUE') ? 'Nombre de rol ya existe' : 'Error al crear';
    res.render('roles/new', { error });
  }
};

exports.editForm = async (req, res, next) => {
  try {
    const role = await rolesModel.getById(req.params.id);
    if (!role) return res.status(404).send('No existe');
    const permisos = await permisosModel.list();
    const assigned = await rolesModel.getPermissions(req.params.id);
    const assignedIds = assigned.map(p=>p.id);
    res.render('roles/edit', { role, permisos, assignedIds, error: null });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { nombre } = req.body;
    if (nombre && nombre.trim()) {
      await rolesModel.update(req.params.id, nombre.trim());
    }
    const permisoIds = req.body.permisos || [];
    // ensure array
    const ids = Array.isArray(permisoIds) ? permisoIds.map(Number) : [Number(permisoIds)];
    await rolesModel.setPermissions(req.params.id, ids);
    res.redirect('/roles');
  } catch (err) { next(err); }
};
