# Avance técnico — 23 de diciembre de 2026

**Proyecto:** Gestor de Solicitudes y Servicios (GSS)
**Estudiante:** Juan Carlos Herrera Blandon
**Modalidad:** individual
**Fecha límite:** 26 de diciembre de 2026

## 1. Backend implementado

- Spring Boot 4.2.1, Java 17 y Maven Wrapper.
- Entidades Cliente y Solicitud con relación 1:N.
- Repositorios, servicios, DTOs y controladores REST.
- CRUD completo para ambas entidades.
- Validación de datos, normalización de correo y detección de duplicados.
- Manejo común de errores HTTP 400, 404, 409 y 500.
- Filtros de solicitudes por estado y prioridad.
- Endpoint de resumen para el Dashboard.
- OpenAPI/Swagger.
- CORS parametrizable por variables de entorno.
- PostgreSQL local en base exclusiva `aca_gss`, usuario `aca_gss_app`.

## 2. Frontend implementado

- React 19 + Vite 8 + Bootstrap 5 + React Router 7.
- Dashboard con totales y distribución de estados.
- Directorio de clientes con búsqueda, alta, edición y eliminación.
- Bandeja de solicitudes con filtros por estado y prioridad.
- Formularios de alta y edición de clientes y solicitudes.
- Integración HTTP con el backend y presentación de errores del servidor.
- Diseño responsivo para escritorio y móvil.

## 3. Verificación de pruebas

| Validación | Resultado |
|---|---|
| `npm run build` | Correcto |
| `npm run lint` | 0 errores, 0 advertencias |
| `./mvnw test` | 6 pruebas, 0 fallos, 0 errores, 0 omitidas |
| Smoke test HTTP Python | 17/17 aprobadas |
| Newman / Postman | 17 solicitudes, 17 scripts, 26 aserciones, 0 fallos |
| Frontend: crear cliente | Correcto |
| Frontend: crear solicitud relacionada | Correcto |
| Dashboard consulta API real | Correcto |
| CORS preflight | HTTP 200 y origen local permitido |
| OpenAPI JSON | HTTP 200, 5 rutas principales |

## 4. Docker y validación Full-Stack empaquetada

Se prepararon:
- `backend/Dockerfile`: construcción Maven/JRE Java 17.
- `frontend/Dockerfile`: build React y Nginx.
- `frontend/docker/nginx.conf`: hosting estático y proxy al backend.
- `deploy/oracle/docker-compose.yml`: PostgreSQL, Spring Boot y Nginx/React en red privada Docker.
- `deploy/oracle/.env.cloud.example`: plantilla de variables para la VM (sin secretos).

Validación realizada localmente:
1. Docker Compose configuró los tres servicios.
2. Frontend respondió HTTP 200.
3. `/api/dashboard/resumen` respondió HTTP 200 a través del proxy.
4. `/api-docs` respondió HTTP 200 a través del proxy.
5. Se registró un cliente y una solicitud desde el navegador sobre el stack empaquetado.
6. Se eliminaron los registros temporales con HTTP 204.
7. El navegador registró cero errores JavaScript.

La pila temporal de validación se retiró mediante Compose con eliminación de su volumen de prueba. Los contenedores preexistentes `postgres-db` y `redis-cache` siguieron funcionando.

## 5. Evidencias guardadas

- `evidencias/gss-dashboard-escritorio.png`
- `evidencias/gss-dashboard-movil.png`
- `evidencias/gss-clientes-escritorio.png`
- `evidencias/gss-solicitudes-escritorio.png`
- `evidencias/gss-swagger-openapi.png`
- `evidencias/gss-docker-fullstack-escritorio.png`
- `evidencias/gss-docker-fullstack-movil.png`

## 6. Documentación y QA entregables

- `documentacion/arquitectura-y-alcance.md`
- `documentacion/endpoints-api.md`
- `documentacion/analisis-cloud-free-tier-2026-12-23.md`
- `documentacion/diagnostico-entorno-2026-12-23.md`
- `documentacion/plan-de-entrega-23-a-26-diciembre.md`
- `qa/GSS-ACA.postman_collection.json`
- `qa/newman-run-2026-12-23.json`
- `qa/resultado-newman-2026-12-23.md`
- `qa/ultimo-resultado-api.md`
- `qa/matriz-casos-prueba.md`

## 7. GitHub y nube

- Repositorio remoto privado creado: https://github.com/jhcarlos8888/gss-aca-ingenieria-web
- Rama `main` publicada; commit inicial `39189a0`.
- Se auditó el staging antes del push: `.env`, `.env.cloud` y `.env.production` no fueron incluidos; solo se subieron las plantillas de ejemplo.
- Para que el profesor pueda acceder, cambiar la visibilidad a pública o concederle acceso según lo que permita la plataforma académica.
- No hay configuración OCI CLI/API local, por lo que no se ha aprovisionado ningún recurso Cloud.
- La composición OCI está preparada; falta verificar home region, shape, imagen y volúmenes con etiqueta Always Free-eligible en la consola, crear VM y probar URL pública.
- No se ha activado facturación.
- No existe aún URL pública de la aplicación.

## 8. Pendientes de entrega

1. Confirmar acceso del profesor al repositorio privado: hacerlo público o conceder acceso.
2. Confirmar cuenta/recursos OCI Always Free y desplegar la pila, o seleccionar una alternativa gratuita sin facturación.
3. Configurar un dominio o mecanismo de acceso público y HTTPS cuando proceda.
4. Ejecutar colección Postman contra el endpoint público y capturar evidencia.
5. Grabar video de sustentación de máximo cinco minutos y publicarlo como Público o No listado.
6. Incorporar evidencias Cloud, video y repositorio en el informe final.
7. Exportar un único PDF con la estructura exacta solicitada por el ACA.

**Estado:** Frontend, Backend, base local, Docker y repositorio GitHub privado están implementados y verificados. El ACA todavía no está finalizado porque Cloud público, acceso del profesor al repositorio, video e informe PDF final faltan.
