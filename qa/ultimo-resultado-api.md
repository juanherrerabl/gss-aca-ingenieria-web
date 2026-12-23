# Resultado de batería API

- Fecha/hora local del computador: 2026-12-23T08:48:24-05:00
- Ejecución: b9b53fbbea
- Resultado: 17/17 aprobadas

| Caso | Método | Ruta | HTTP real | HTTP esperado | Resultado |
|---|---|---|---:|---:|---|
| Listar clientes | GET | `/api/clientes` | 200 | 200 | PASS |
| Crear cliente | POST | `/api/clientes` | 201 | 201 | PASS |
| Obtener cliente | GET | `/api/clientes/7` | 200 | 200 | PASS |
| Actualizar cliente | PUT | `/api/clientes/7` | 200 | 200 | PASS |
| Validación de correo inválido | POST | `/api/clientes` | 400 | 400 | PASS |
| Cliente inexistente | GET | `/api/clientes/99999999` | 404 | 404 | PASS |
| Correo duplicado | POST | `/api/clientes` | 409 | 409 | PASS |
| Cliente requerido inexistente | POST | `/api/solicitudes` | 404 | 404 | PASS |
| Crear solicitud | POST | `/api/solicitudes` | 201 | 201 | PASS |
| Listar solicitudes | GET | `/api/solicitudes` | 200 | 200 | PASS |
| Consultar solicitud | GET | `/api/solicitudes/6` | 200 | 200 | PASS |
| Actualizar solicitud | PUT | `/api/solicitudes/6` | 200 | 200 | PASS |
| Filtrar por estado y prioridad | GET | `/api/solicitudes?estado=EN_PROCESO&prioridad=ALTA` | 200 | 200 | PASS |
| Resumen del Dashboard | GET | `/api/dashboard/resumen` | 200 | 200 | PASS |
| Proteger cliente con solicitudes | DELETE | `/api/clientes/7` | 409 | 409 | PASS |
| Eliminar solicitud | DELETE | `/api/solicitudes/6` | 204 | 204 | PASS |
| Eliminar cliente | DELETE | `/api/clientes/7` | 204 | 204 | PASS |
