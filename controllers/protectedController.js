const usersModel = require('../models/usersModel');

exports.createUserForm = (req, res) => {
  res.render('protected/new_user', { error: null });
};

exports.createUser = async (req, res, next) => {
  try {
    const { nombre, role_id } = req.body;
    if (!nombre) return res.render('protected/new_user', { error: 'Nombre requerido' });
    await usersModel.create(nombre, role_id ? Number(role_id) : null);
    res.redirect('/users');
  } catch (err) { next(err); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!id) return res.status(400).send('ID inválido');
    await usersModel.delete(id);
    res.redirect('/users');
  } catch (err) { next(err); }
};
