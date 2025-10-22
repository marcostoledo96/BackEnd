const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));

// Rutas
const permisosRouter = require('./routes/permisos');
const rolesRouter = require('./routes/roles');
const usersRouter = require('./routes/users');
const protectedRouter = require('./routes/protected');

app.use('/permisos', permisosRouter);
app.use('/roles', rolesRouter);
app.use('/users', usersRouter);
app.use('/protected', protectedRouter);

app.get('/', (req, res) => {
  res.redirect('/permisos');
});

// Errores
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).send('Error interno');
});

db.init().then(() => {
  app.listen(PORT, () => console.log(`Servidor http://localhost:${PORT}`));
}).catch(err => {
  console.error('Error en DB', err);
});
