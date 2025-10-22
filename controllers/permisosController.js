const permisosModel = require('../models/permisosModel');

exports.index = async (req, res, next) => {
  try {
    const permisos = await permisosModel.list();
    res.render('permisos/index', { permisos, error: null });
  } catch (err) { next(err); }
};

exports.newForm = (req, res) => {
  res.render('permisos/new', { error: null });
};

exports.create = async (req, res, next) => {
  const { nombre } = req.body;
  try {
    await permisosModel.create(nombre.trim());
    res.redirect('/permisos');
  } catch (err) {
    const error = err && err.message && err.message.includes('UNIQUE') ? 'Nombre de permiso ya existe' : 'Error al crear';
    res.render('permisos/new', { error });
  }
};

exports.editForm = async (req, res, next) => {
  try {
    const permiso = await permisosModel.getById(req.params.id);
    if (!permiso) return res.status(404).send('No encontrado');
    res.render('permisos/edit', { permiso, error: null });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  const { nombre } = req.body;
  try {
    await permisosModel.update(req.params.id, nombre.trim());
    res.redirect('/permisos');
  } catch (err) {
    const error = err && err.message && err.message.includes('UNIQUE') ? 'Nombre de permiso ya existe' : 'Error al editar';
    const permiso = await permisosModel.getById(req.params.id);
    res.render('permisos/edit', { permiso, error });
  }
};

exports.delete = async (req, res, next) => {
  try {
    await permisosModel.delete(req.params.id);
    res.redirect('/permisos');
  } catch (err) { next(err); }
};
