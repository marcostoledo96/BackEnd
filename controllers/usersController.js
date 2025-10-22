const usersModel = require('../models/usersModel');
const rolesModel = require('../models/rolesModel');

exports.index = async (req, res, next) => {
  try {
    const users = await usersModel.list();
    res.render('users/index', { users });
  } catch (err) { next(err); }
};

exports.newForm = async (req, res, next) => {
  try {
    const roles = await rolesModel.list();
    res.render('users/new', { roles, error: null });
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { nombre, role_id } = req.body;
    if (!nombre || !nombre.trim()) {
      const roles = await rolesModel.list();
      return res.render('users/new', { roles, error: 'Nombre requerido' });
    }
    const rid = role_id ? Number(role_id) : null;
    await usersModel.create(nombre.trim(), rid);
    res.redirect('/users');
  } catch (err) { next(err); }
};

exports.show = async (req, res, next) => {
  try {
    const user = await usersModel.getById(req.params.id);
    if (!user) return res.status(404).send('No existe');
    const permisos = await usersModel.getRolePermissions(req.params.id);
    res.render('users/show', { user, permisos });
  } catch (err) { next(err); }
};

exports.editForm = async (req, res, next) => {
  try {
    const user = await usersModel.getById(req.params.id);
    if (!user) return res.status(404).send('No existe');
    const roles = await rolesModel.list();
    res.render('users/edit', { user, roles, error: null });
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { nombre, role_id } = req.body;
    if (!nombre || !nombre.trim()) {
      const user = await usersModel.getById(req.params.id);
      const roles = await rolesModel.list();
      return res.render('users/edit', { user, roles, error: 'Nombre requerido' });
    }
    const rid = role_id ? Number(role_id) : null;
    await usersModel.update(req.params.id, nombre.trim(), rid);
    res.redirect('/users');
  } catch (err) { next(err); }
};
