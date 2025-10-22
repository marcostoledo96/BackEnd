# Gestión de permisos por rol

Proyecto de ejemplo para la práctica: ABM de permisos, asignación a roles y visualización desde usuario.

Instalación

1. npm install
2. npm start

Rutas principales

- /permisos : Listar permisos
- /permisos/new : Crear permiso
- /permisos/:id/edit : Editar permiso
- /roles : Listar roles
- /roles/:id/edit : Editar permisos asignados al rol (checkboxes)
- /users : Listar usuarios
- /users/:id : Ver permisos que tiene el usuario (según su rol)

Permisos creados por defecto: ninguno. Crear desde /permisos.

Asignación: en /roles/:id/edit marcar los permisos deseados y guardar.

Visualización: en /users/:id se listan los permisos del rol del usuario.

Middleware de control de acceso (bonus): no implementado en rutas por defecto, pero se puede añadir fácilmente revisando el archivo `middleware/auth.js` si se crea.

Prueba del middleware protegido:

- Existe la ruta GET /protected/create_user y POST /protected/create_user protegida con el permiso `crear_usuario`.
- Para probar desde curl o Postman, incluya el header `X-User-Id` con el id de un usuario.
- Por defecto en la base de datos el usuario con id=1 (Alice) tiene rol admin y el permiso `crear_usuario` asignado.

