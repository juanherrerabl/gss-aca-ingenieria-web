# QA — GSS

## Colección Postman

Importar `GSS-ACA.postman_collection.json` en Postman. La colección contiene 17 solicitudes organizadas por clientes y solicitudes, cubre GET, POST, PUT y DELETE y contiene un script de aserción para cada petición.

La colección fue ejecutada con Newman el 23/12/2026:
- 17 peticiones.
- 17 scripts ejecutados.
- 26 aserciones.
- 0 fallos y 0 errores.
- Reporte completo: `newman-run-2026-12-23.json`.
- Resumen: `resultado-newman-2026-12-23.md`.

Ejecutar de nuevo:

```bash
npx --yes newman@latest run qa/GSS-ACA.postman_collection.json --reporters cli,json --reporter-json-export qa/newman-run-2026-12-23.json
```

## Prueba HTTP reproducible con Python

Con el backend en ejecución:

```bash
python3 qa/smoke_api.py
```

La prueba usa solo bibliotecas estándar de Python, crea datos únicos por ejecución y los elimina al terminar. Genera `ultimo-resultado-api.md`. Última ejecución registrada: 17/17 aprobadas.

## Pruebas automatizadas Java

Desde `backend/`:

```bash
source "$HOME/.sdkman/bin/sdkman-init.sh"
./mvnw test
```

Pruebas propias implementadas:
1. Crear cliente válido.
2. Rechazar correo duplicado.
3. Consultar cliente inexistente.
4. Proteger eliminación de cliente con solicitudes asociadas.
5. Rechazar creación de solicitud con cliente inexistente.

La suite también incluye la prueba de arranque del contexto Spring Boot. Resultado: 6 pruebas, 0 fallos, 0 errores y 0 omitidas. Los reportes Surefire quedan en `backend/target/surefire-reports/`.

## Evidencia de interfaz

- `../evidencias/gss-dashboard-escritorio.png`
- `../evidencias/gss-dashboard-movil.png`
- `../evidencias/gss-clientes-escritorio.png`
- `../evidencias/gss-solicitudes-escritorio.png`
- `../evidencias/gss-swagger-openapi.png`

Las capturas se generaron desde Chromium headless después de probar el alta de un cliente y una solicitud desde los formularios React. El navegador no registró errores de JavaScript.
