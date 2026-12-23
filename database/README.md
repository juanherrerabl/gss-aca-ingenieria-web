# Base de datos local

El proyecto usa una base y un usuario exclusivos dentro del PostgreSQL que ya estaba activo en el equipo.

- Host: 127.0.0.1
- Puerto: 5432
- Base: aca_gss
- Usuario: aca_gss_app

La contraseña real está en el archivo .env, con permisos 600. No copiarla a documentación, capturas ni Git.

El servidor PostgreSQL existente no se reinició ni se modificó su configuración; únicamente se añadió el rol y la base dedicados al ACA.
