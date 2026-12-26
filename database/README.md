# Base de datos

El proyecto utiliza PostgreSQL y mantiene dos entidades relacionadas:

- clientes: nombre, correo único, teléfono y fecha de creación.
- solicitudes: título, descripción, estado, prioridad, fechas de creación y actualización, y referencia al cliente.

La relación es **Cliente 1:N Solicitud**. Cada solicitud debe pertenecer a un cliente existente. La API impide eliminar un cliente que tenga solicitudes relacionadas.

## Esquema SQL

El archivo schema.sql contiene el DDL para crear las tablas, claves primarias, restricción de correo único y clave foránea.

Para aplicarlo sobre una base de datos vacía:

    psql -h 127.0.0.1 -U "$DB_USER" -d "$DB_NAME" -f database/schema.sql

La aplicación también utiliza Hibernate con ddl-auto=update, por lo que puede actualizar el esquema al iniciar. El DDL se conserva como definición explícita del modelo relacional.

Los estados y prioridades se almacenan como cadenas y sus valores permitidos se definen en los enums del backend.

## Persistencia en Docker

El despliegue utiliza el servicio PostgreSQL definido en deploy/oracle/docker-compose.yml y el volumen persistente gss_postgres_data. Los parámetros de conexión se proporcionan mediante variables de entorno. No guardes credenciales en este directorio ni en el repositorio.
