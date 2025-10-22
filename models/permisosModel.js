const sqlite3 = require('sqlite3').verbose();
const { DB_PATH } = require('../db');

function db() { return new sqlite3.Database(DB_PATH); }

function all(sql, params=[]) {
  const d = db();
  return new Promise((resolve, reject) => d.all(sql, params, (e, r) => { d.close(); e?reject(e):resolve(r); }));
}

function run(sql, params=[]) {
  const d = db();
  return new Promise((resolve, reject) => d.run(sql, params, function(err) { d.close(); if (err) return reject(err); resolve(this); }));
}

module.exports = {
  list: () => all('SELECT * FROM permisos ORDER BY id'),
  getById: (id) => all('SELECT * FROM permisos WHERE id = ?', [id]).then(r => r[0]),
  create: (nombre) => run('INSERT INTO permisos (nombre) VALUES (?)', [nombre]),
  update: (id, nombre) => run('UPDATE permisos SET nombre = ? WHERE id = ?', [nombre, id]),
  delete: (id) => run('DELETE FROM permisos WHERE id = ?', [id])
};
