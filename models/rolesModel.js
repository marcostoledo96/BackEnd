const sqlite3 = require('sqlite3').verbose();
const { DB_PATH } = require('../db');
function db() { return new sqlite3.Database(DB_PATH); }
function all(sql, params=[]) { const d = db(); return new Promise((resolve, reject) => d.all(sql, params, (e, r) => { d.close(); e?reject(e):resolve(r); })); }
function run(sql, params=[]) { const d = db(); return new Promise((resolve, reject) => d.run(sql, params, function(err) { d.close(); if (err) return reject(err); resolve(this); })); }

module.exports = {
  list: () => all('SELECT * FROM roles ORDER BY id'),
  getById: (id) => all('SELECT * FROM roles WHERE id = ?', [id]).then(r => r[0]),
  create: (nombre) => run('INSERT INTO roles (nombre) VALUES (?)', [nombre]),
  update: (id, nombre) => run('UPDATE roles SET nombre = ? WHERE id = ?', [nombre, id]),
  delete: (id) => run('DELETE FROM roles WHERE id = ?', [id]),
  getPermissions: (roleId) => all(
    `SELECT p.* FROM permisos p JOIN rol_permiso rp ON p.id = rp.permiso_id WHERE rp.rol_id = ?`,
    [roleId]
  ),
  setPermissions: async (roleId, permisoIds) => {
    // permisoIds: array of ids
    const d = db();
    return new Promise((resolve, reject) => {
      d.serialize(() => {
        d.run('BEGIN TRANSACTION');
        d.run('DELETE FROM rol_permiso WHERE rol_id = ?', [roleId]);
        if (permisoIds && permisoIds.length) {
          const stmt = d.prepare('INSERT INTO rol_permiso (rol_id, permiso_id) VALUES (?, ?)');
          permisoIds.forEach(pid => stmt.run(roleId, pid));
          stmt.finalize();
        }
        d.run('COMMIT', (err) => { d.close(); if (err) return reject(err); resolve(); });
      });
    });
  }
};
