const sqlite3 = require('sqlite3').verbose();
const { DB_PATH } = require('../db');
function db() { return new sqlite3.Database(DB_PATH); }
function all(sql, params=[]) { const d = db(); return new Promise((resolve, reject) => d.all(sql, params, (e, r) => { d.close(); e?reject(e):resolve(r); })); }

module.exports = {
  list: () => all('SELECT u.*, r.nombre as role_nombre FROM users u LEFT JOIN roles r ON u.role_id = r.id ORDER BY u.id'),
  getById: (id) => all('SELECT u.*, r.nombre as role_nombre FROM users u LEFT JOIN roles r ON u.role_id = r.id WHERE u.id = ?', [id]).then(r => r[0]),
  getRolePermissions: (userId) => all(
    `SELECT p.* FROM permisos p
     JOIN rol_permiso rp ON p.id = rp.permiso_id
     JOIN users u ON u.role_id = rp.rol_id
     WHERE u.id = ?`,
    [userId]
  )
  ,
  create: (nombre, role_id) => {
    const d = db();
    return new Promise((resolve, reject) => d.run('INSERT INTO users (nombre, role_id) VALUES (?,?)', [nombre, role_id], function(err) { d.close(); if (err) return reject(err); resolve(this.lastID); }));
  },
  update: (id, nombre, role_id) => {
    const d = db();
    return new Promise((resolve, reject) => d.run('UPDATE users SET nombre = ?, role_id = ? WHERE id = ?', [nombre, role_id, id], function(err) { d.close(); if (err) return reject(err); resolve(this.changes); }));
  },
  delete: (id) => {
    const d = db();
    return new Promise((resolve, reject) => d.run('DELETE FROM users WHERE id = ?', [id], function(err) { d.close(); if (err) return reject(err); resolve(this.changes); }));
  }
};
