# Matriz de validación — GSS

## Pruebas API

Ejecución registrada el 23 de diciembre de 2026. El detalle de cada respuesta está en `ultimo-resultado-api.md`.

| ID | Caso | Método | Esperado | Resultado |
|---|---|---|---:|---|
| API-01 | Listar clientes | GET | 200 | APROBADO |
| API-02 | Crear cliente | POST | 201 | APROBADO |
| API-03 | Consultar cliente | GET | 200 | APROBADO |
| API-04 | Actualizar cliente | PUT | 200 | APROBADO |
| API-05 | Validación de correo incorrecto | POST | 400 | APROBADO |
| API-06 | Consultar cliente inexistente | GET | 404 | APROBADO |
| API-07 | Correo duplicado | POST | 409 | APROBADO |
| API-08 | Crear solicitud con cliente inexistente | POST | 404 | APROBADO |
| API-09 | Crear solicitud | POST | 201 | APROBADO |
| API-10 | Listar solicitudes | GET | 200 | APROBADO |
| API-11 | Consultar solicitud | GET | 200 | APROBADO |
| API-12 | Actualizar solicitud | PUT | 200 | APROBADO |
| API-13 | Filtrar por estado y prioridad | GET | 200 | APROBADO |
| API-14 | Consultar resumen | GET | 200 | APROBADO |
| API-15 | Impedir eliminar cliente relacionado | DELETE | 409 | APROBADO |
| API-16 | Eliminar solicitud | DELETE | 204 | APROBADO |
| API-17 | Eliminar cliente sin solicitudes | DELETE | 204 | APROBADO |

**Resultado de ejecución:** 17/17 aprobadas.

## Pruebas automatizadas backend

| ID | Clase | Caso | Resultado |
|---|---|---|---|
| UNIT-01 | ClienteServiceTest | Crear cliente válido y normalizar correo | APROBADO |
| UNIT-02 | ClienteServiceTest | Detectar correo duplicado | APROBADO |
| UNIT-03 | ClienteServiceTest | Consultar cliente inexistente | APROBADO |
| UNIT-04 | ClienteServiceTest | Impedir eliminar cliente con solicitudes | APROBADO |
| UNIT-05 | SolicitudServiceTest | Rechazar cliente asociado inexistente | APROBADO |
| INT-01 | GssApiApplicationTests | Cargar contexto y conexión PostgreSQL | APROBADO |

**Resultado de Maven:** 6 pruebas, 0 fallos, 0 errores, 0 omitidas.

## Prueba funcional del frontend

| ID | Escenario | Resultado |
|---|---|---|
| UI-01 | Abrir formulario nuevo cliente | APROBADO |
| UI-02 | Registrar cliente desde React | APROBADO |
| UI-03 | Abrir formulario nueva solicitud y cargar clientes | APROBADO |
| UI-04 | Crear solicitud asociada al cliente | APROBADO |
| UI-05 | Cargar Dashboard con datos desde la API | APROBADO |
| UI-06 | Render escritorio y viewport móvil | APROBADO |
| UI-07 | Errores JavaScript en navegador | 0 detectados |
| UI-08 | Ejecutar el stack Docker Compose (React/Nginx + Spring Boot + PostgreSQL) | APROBADO |
| UI-09 | Crear cliente y solicitud desde el stack Docker | APROBADO |
| UI-10 | Consumir Dashboard/OpenAPI a través del proxy Nginx | HTTP 200 |
| UI-11 | Limpiar datos de demostración mediante DELETE | HTTP 204 |

Evidencias visuales: `evidencias/gss-dashboard-escritorio.png`, `evidencias/gss-dashboard-movil.png`, `evidencias/gss-clientes-escritorio.png`, `evidencias/gss-solicitudes-escritorio.png`, `evidencias/gss-swagger-openapi.png`, `evidencias/gss-docker-fullstack-escritorio.png` y `evidencias/gss-docker-fullstack-movil.png`.

## Pendiente para la validación integral del ACA

- Ejecutar la colección Postman importada y guardar captura del panel de Tests con resultados.
- Probar de nuevo los formularios con validaciones negativas desde la interfaz.
- Verificar conectividad desde el componente desplegado en Cloud.
- Incorporar capturas de la consola Cloud y enlaces públicos cuando el despliegue esté realizado.
