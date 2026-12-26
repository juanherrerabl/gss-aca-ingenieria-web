# Despliegue con Docker Compose

Esta carpeta contiene la composición para ejecutar el frontend, la API y PostgreSQL en una máquina Linux con Docker Engine y Docker Compose.

## Arquitectura

| Servicio | Tecnología | Acceso |
|---|---|---|
| frontend | React compilado y Nginx | Puerto HTTP 80 del host |
| backend | Java 17 y Spring Boot | Interno: 8080 |
| postgres | PostgreSQL | Interno: 5432 |

Nginx sirve la aplicación web y redirige las rutas de API y documentación al backend. PostgreSQL y Spring Boot no publican puertos en la interfaz de red del host. Los datos de PostgreSQL se conservan en el volumen gss_postgres_data.

## Preparar variables de entorno

Desde la raíz del repositorio:

    cp deploy/oracle/.env.cloud.example deploy/oracle/.env.cloud
    chmod 600 deploy/oracle/.env.cloud

Edita deploy/oracle/.env.cloud y define una contraseña aleatoria, larga y exclusiva para el entorno. El archivo .env.cloud no debe subirse a Git.

## Iniciar los servicios

Desde la raíz del proyecto:

    docker compose \
      --env-file deploy/oracle/.env.cloud \
      -f deploy/oracle/docker-compose.yml \
      up -d --build

Consultar el estado:

    docker compose \
      --env-file deploy/oracle/.env.cloud \
      -f deploy/oracle/docker-compose.yml \
      ps

Consultar registros:

    docker compose \
      --env-file deploy/oracle/.env.cloud \
      -f deploy/oracle/docker-compose.yml \
      logs --tail=100

Detener los servicios sin eliminar los datos persistentes:

    docker compose \
      --env-file deploy/oracle/.env.cloud \
      -f deploy/oracle/docker-compose.yml \
      down

No utilices down -v salvo que realmente quieras eliminar el volumen y todos los datos almacenados en PostgreSQL.

## Red y seguridad

- Publica únicamente los puertos que necesite el servicio. Para esta composición, el acceso web se realiza por HTTP en el puerto 80.
- No abras al público los puertos 8080 (Spring Boot) ni 5432 (PostgreSQL).
- Restringe SSH al origen administrativo que corresponda.
- Para un entorno productivo, configura HTTPS, autenticación y autorización, copias de seguridad, monitoreo y una política de actualización de imágenes.
- Revisa los costos y las cuotas del proveedor Cloud antes de crear recursos. No asumas que una cuenta o un servicio completo es gratuito por utilizar una máquina elegible para una cuota gratuita.

## Comprobaciones

Después del arranque, verifica desde el navegador o con curl:

- / — aplicación frontend.
- /api/dashboard/resumen — endpoint del Dashboard.
- /api-docs — especificación OpenAPI.
- /swagger-ui/index.html — Swagger UI.

Si un servicio no inicia, revisa primero docker compose ps y los registros con docker compose logs.
