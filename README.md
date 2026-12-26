# Gestor de Solicitudes y Servicios

Aplicación web para administrar clientes y solicitudes de servicio. Permite consultar indicadores, registrar y actualizar clientes, asociar solicitudes, asignar prioridades y controlar estados de atención.

## Funcionalidades

- Dashboard con resumen de clientes y solicitudes.
- Administración de clientes: consulta, búsqueda, registro, edición y eliminación.
- Administración de solicitudes: registro asociado a un cliente, filtros por estado y prioridad, edición y eliminación.
- Validaciones de datos y reglas de integridad entre clientes y solicitudes.
- API REST documentada con OpenAPI y Swagger UI.
- Interfaz adaptable a escritorio y dispositivos móviles.

## Tecnologías

- **Frontend:** React, Vite, Bootstrap y React Router.
- **Backend:** Java 17, Spring Boot, Spring Data JPA y Maven.
- **Base de datos:** PostgreSQL.
- **Despliegue:** Docker Compose y Nginx.
- **Pruebas:** JUnit, Mockito, Postman/Newman y Python.

## Estructura del proyecto

    frontend/           Aplicación React
    backend/            API REST Spring Boot
    database/           Esquema SQL y notas de persistencia
    deploy/oracle/      Docker Compose y configuración de despliegue
    qa/                 Colección Postman y pruebas HTTP

## Requisitos

- Node.js 22 o superior y npm.
- Java 17.
- PostgreSQL compatible con la versión utilizada por el proyecto.
- Python 3 para la prueba HTTP opcional.
- Docker Engine y Docker Compose para el despliegue contenerizado.

## Ejecución local

1. Crea el archivo de configuración local a partir de la plantilla:

       cp .env.example .env

2. Configura en .env los parámetros de conexión a PostgreSQL. No compartas ni subas este archivo.

3. En una terminal, carga las variables e inicia el backend:

       set -a
       source ./.env
       set +a
       cd backend
       ./mvnw spring-boot:run

4. En otra terminal, inicia el frontend:

       cd frontend
       npm install
       npm run dev

Direcciones locales por defecto:

- Frontend: http://localhost:5173
- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui/index.html
- OpenAPI: http://localhost:8080/api-docs

## Pruebas

Pruebas unitarias y de integración del backend:

    source "$HOME/.sdkman/bin/sdkman-init.sh"  # si Java se administra con SDKMAN
    set -a
    source ./.env
    set +a
    cd backend
    ./mvnw test

Prueba HTTP automatizada (requiere el backend en ejecución):

    python3 qa/smoke_api.py

También puedes importar qa/GSS-ACA.postman_collection.json en Postman. Para ejecutarla con Newman:

    npx --yes newman@latest run qa/GSS-ACA.postman_collection.json \
      --env-var "baseUrl=http://localhost:8080" --reporters cli

La colección crea datos temporales y ejecuta las operaciones de limpieza incluidas al final. Utilízala únicamente contra un entorno de pruebas que tengas autorización para modificar.

## Despliegue

La composición de Docker Compose está en deploy/oracle/docker-compose.yml. Consulta deploy/oracle/README.md para preparar el archivo de entorno, iniciar los servicios y revisar su estado.

Nginx publica la aplicación por el puerto 80. La API y PostgreSQL se mantienen dentro de la red privada de Docker; no publiques directamente los puertos 8080 ni 5432.

## Configuración y seguridad

- Los archivos .env, .env.cloud y cualquier archivo con credenciales deben permanecer fuera de Git.
- Usa .env.example y deploy/oracle/.env.cloud.example como plantillas; reemplaza todos los valores de ejemplo antes de ejecutar.
- No incluyas contraseñas, tokens, claves privadas ni datos personales reales en el código, pruebas o capturas.
- Antes de utilizar el sistema en producción, configura HTTPS, autenticación y autorización, copias de seguridad y reglas de red restrictivas.

## Repositorio en GitHub

Código fuente y commits: https://github.com/juanherrerabl/gss-aca-ingenieria-web (repositorio privado).

Para revisión académica, concede acceso de lectura al docente desde la configuración de colaboradores del repositorio.
