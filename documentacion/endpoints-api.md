# API REST — GSS

Base local: `http://localhost:8080`
Documentación: `/swagger-ui.html`
OpenAPI JSON: `/api-docs`

## Clientes

| Método | Ruta | Uso | Respuesta |
|---|---|---|---|
| GET | /api/clientes | Listar clientes | 200 |
| GET | /api/clientes/{id} | Consultar cliente | 200 / 404 |
| POST | /api/clientes | Crear cliente | 201 / 400 / 409 |
| PUT | /api/clientes/{id} | Actualizar cliente | 200 / 400 / 404 / 409 |
| DELETE | /api/clientes/{id} | Eliminar cliente | 204 / 404 / 409 |

Ejemplo POST Cliente:

```json
{
  "nombre": "María Fernanda López",
  "correo": "maria@example.test",
  "telefono": "3001234567"
}
```

El correo es obligatorio, debe tener formato válido y ser único. Los valores se normalizan a minúsculas.

## Solicitudes

| Método | Ruta | Uso | Respuesta |
|---|---|---|---|
| GET | /api/solicitudes | Listar todas; admite filtros estado y prioridad | 200 |
| GET | /api/solicitudes/{id} | Consultar solicitud | 200 / 404 |
| POST | /api/solicitudes | Crear solicitud | 201 / 400 / 404 |
| PUT | /api/solicitudes/{id} | Actualizar solicitud | 200 / 400 / 404 |
| DELETE | /api/solicitudes/{id} | Eliminar solicitud | 204 / 404 |

Ejemplo POST/PUT Solicitud:

```json
{
  "titulo": "Mantenimiento preventivo",
  "descripcion": "Revisión general del equipo",
  "estado": "ABIERTA",
  "prioridad": "MEDIA",
  "clienteId": 1
}
```

Valores permitidos:
- Estado: `ABIERTA`, `EN_PROCESO`, `RESUELTA`, `CANCELADA`.
- Prioridad: `BAJA`, `MEDIA`, `ALTA`.

Una solicitud debe estar asociada a un cliente existente. El backend no permite eliminar un cliente con solicitudes relacionadas; responde 409 Conflict.

## Dashboard

| Método | Ruta | Uso | Respuesta |
|---|---|---|---|
| GET | /api/dashboard/resumen | Total de clientes, solicitudes y conteos por estado | 200 |

## Errores

Las respuestas de error tienen esta estructura general:

```json
{
  "timestamp": "2026-12-23T08:00:00",
  "status": 400,
  "error": "Bad Request",
  "message": "Los datos enviados no son válidos",
  "path": "/api/clientes",
  "validationErrors": {
    "correo": "El correo no tiene un formato válido"
  }
}
```

Los errores de validación devuelven 400, recursos inexistentes 404, conflictos de negocio o integridad 409 y errores inesperados 500. No se configuró autenticación para este alcance académico; por eso no se reportan códigos 401/403 como pruebas ejecutadas.
