const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'data.sqlite');

function run(db, sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) return reject(err);
      resolve(this);
    });
  });
}

function all(db, sql, params=[]) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

async function init() {
  const db = new sqlite3.Database(DB_PATH);

  // Create tables
  await run(db, `CREATE TABLE IF NOT EXISTS roles (
    id INTEGER PRIMARY KEY,
    nombre TEXT UNIQUE NOT NULL
  )`);

  await run(db, `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    nombre TEXT NOT NULL,
    role_id INTEGER,
    FOREIGN KEY(role_id) REFERENCES roles(id)
  )`);

  await run(db, `CREATE TABLE IF NOT EXISTS permisos (
    id INTEGER PRIMARY KEY,
    nombre TEXT UNIQUE NOT NULL
  )`);

  await run(db, `CREATE TABLE IF NOT EXISTS rol_permiso (
    rol_id INTEGER,
    permiso_id INTEGER,
    PRIMARY KEY (rol_id, permiso_id),
    FOREIGN KEY(rol_id) REFERENCES roles(id),
    FOREIGN KEY(permiso_id) REFERENCES permisos(id)
  )`);

  // Seed basic roles and users if empty
  const row = await all(db, 'SELECT COUNT(*) as c FROM roles');
  if (row[0] && row[0].c === 0) {
    await run(db, 'INSERT INTO roles (nombre) VALUES (?)', ['admin']);
    await run(db, 'INSERT INTO roles (nombre) VALUES (?)', ['user']);
  }

  const urow = await all(db, 'SELECT COUNT(*) as c FROM users');
  if (urow[0] && urow[0].c === 0) {
    await run(db, 'INSERT INTO users (nombre, role_id) VALUES (?,?)', ['Alice', 1]);
    await run(db, 'INSERT INTO users (nombre, role_id) VALUES (?,?)', ['Bob', 2]);
  }

  // Seed some permisos and assign 'crear_usuario' to admin (role id 1)
  const prow = await all(db, 'SELECT COUNT(*) as c FROM permisos');
  if (prow[0] && prow[0].c === 0) {
    await run(db, 'INSERT INTO permisos (nombre) VALUES (?)', ['crear_usuario']);
    await run(db, 'INSERT INTO permisos (nombre) VALUES (?)', ['editar_articulo']);
    // assign crear_usuario to admin (role 1)
    await run(db, 'INSERT OR IGNORE INTO rol_permiso (rol_id, permiso_id) VALUES (?, ?)', [1, 1]);
  }

  db.close();
}

module.exports = { init, run, all, DB_PATH };
