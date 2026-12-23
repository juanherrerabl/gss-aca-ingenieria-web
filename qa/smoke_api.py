#!/usr/bin/env python3
"""Batería HTTP reproducible para el ACA GSS. No deja registros de prueba."""
import json
import urllib.error
import urllib.request
import uuid
from pathlib import Path
from datetime import datetime

BASE = "http://127.0.0.1:8080"
RUN_ID = uuid.uuid4().hex[:10]
EMAIL = f"qa.{RUN_ID}@example.test"
RESULTS = []

def request(method, path, payload=None):
    data = None if payload is None else json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        BASE + path,
        data=data,
        method=method,
        headers={"Content-Type": "application/json", "Accept": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            body = response.read().decode("utf-8")
            return response.status, json.loads(body) if body else None
    except urllib.error.HTTPError as error:
        body = error.read().decode("utf-8")
        try:
            parsed = json.loads(body) if body else None
        except json.JSONDecodeError:
            parsed = body
        return error.code, parsed

def check(name, method, path, expected, payload=None):
    status, body = request(method, path, payload)
    ok = status == expected
    RESULTS.append({"name": name, "method": method, "path": path, "actual": status, "expected": expected, "ok": ok})
    print(f"{'PASS' if ok else 'FAIL'} | {method:6} | {path:42} | HTTP {status} (esperado {expected})")
    if not ok:
        print("Respuesta:", body)
        raise AssertionError(f"{name}: se esperaba HTTP {expected}, se obtuvo {status}")
    return body

check("Listar clientes", "GET", "/api/clientes", 200)
client = check("Crear cliente", "POST", "/api/clientes", 201, {
    "nombre": f"Cliente QA {RUN_ID}", "correo": EMAIL, "telefono": "3001234567"
})
client_id = client["id"]
check("Obtener cliente", "GET", f"/api/clientes/{client_id}", 200)
check("Actualizar cliente", "PUT", f"/api/clientes/{client_id}", 200, {
    "nombre": f"Cliente QA actualizado {RUN_ID}", "correo": EMAIL, "telefono": "3007654321"
})
check("Validación de correo inválido", "POST", "/api/clientes", 400, {
    "nombre": "Cliente Inválido", "correo": "no-es-un-correo", "telefono": "123"
})
check("Cliente inexistente", "GET", "/api/clientes/99999999", 404)
check("Correo duplicado", "POST", "/api/clientes", 409, {
    "nombre": "Duplicado", "correo": EMAIL, "telefono": None
})
check("Cliente requerido inexistente", "POST", "/api/solicitudes", 404, {
    "titulo": "Solicitud inválida", "descripcion": "Cliente inexistente",
    "estado": "ABIERTA", "prioridad": "MEDIA", "clienteId": 99999999
})
solicitud = check("Crear solicitud", "POST", "/api/solicitudes", 201, {
    "titulo": f"Solicitud QA {RUN_ID}", "descripcion": "Prueba de integración HTTP",
    "estado": "ABIERTA", "prioridad": "MEDIA", "clienteId": client_id
})
solicitud_id = solicitud["id"]
check("Listar solicitudes", "GET", "/api/solicitudes", 200)
check("Consultar solicitud", "GET", f"/api/solicitudes/{solicitud_id}", 200)
check("Actualizar solicitud", "PUT", f"/api/solicitudes/{solicitud_id}", 200, {
    "titulo": f"Solicitud QA actualizada {RUN_ID}", "descripcion": "Descripción actualizada",
    "estado": "EN_PROCESO", "prioridad": "ALTA", "clienteId": client_id
})
check("Filtrar por estado y prioridad", "GET", "/api/solicitudes?estado=EN_PROCESO&prioridad=ALTA", 200)
check("Resumen del Dashboard", "GET", "/api/dashboard/resumen", 200)
check("Proteger cliente con solicitudes", "DELETE", f"/api/clientes/{client_id}", 409)
check("Eliminar solicitud", "DELETE", f"/api/solicitudes/{solicitud_id}", 204)
check("Eliminar cliente", "DELETE", f"/api/clientes/{client_id}", 204)

passed = sum(row["ok"] for row in RESULTS)
print(f"\nResultado: {passed}/{len(RESULTS)} pruebas HTTP aprobadas.")
report = [
    "# Resultado de batería API",
    "",
    f"- Fecha/hora local del computador: {datetime.now().astimezone().isoformat(timespec='seconds')}",
    f"- Ejecución: {RUN_ID}",
    f"- Resultado: {passed}/{len(RESULTS)} aprobadas",
    "",
    "| Caso | Método | Ruta | HTTP real | HTTP esperado | Resultado |",
    "|---|---|---|---:|---:|---|",
]
for row in RESULTS:
    report.append(f"| {row['name']} | {row['method']} | `{row['path']}` | {row['actual']} | {row['expected']} | {'PASS' if row['ok'] else 'FAIL'} |")
Path(__file__).with_name("ultimo-resultado-api.md").write_text("\n".join(report) + "\n", encoding="utf-8")
