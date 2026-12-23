# Plan de trabajo de emergencia — 23 a 26 de diciembre de 2026

**Entrega:** 26/12/2026
**Modalidad:** individual
**Proyecto:** Gestor de Solicitudes y Servicios (GSS)

El plazo es corto. El proyecto se mantendrá deliberadamente pequeño: solo dos entidades relacionadas, CRUD, cinco vistas como máximo, pruebas esenciales y un despliegue Cloud de un componente.

## Miércoles 23 de diciembre — Cierre de diseño y base técnica

- Confirmar requisitos y reglas del sistema.
- Finalizar MER y diagrama de arquitectura.
- Crear entidades Cliente y Solicitud.
- Configurar conexión a PostgreSQL por variables de entorno.
- Validar desde temprano la posibilidad de despliegue en Cloud y descartar proveedores que exijan recursos con cobro.

**Criterio de salida:** modelo de datos aprobado y aplicación backend conectada a PostgreSQL.

## Jueves 24 de diciembre — CRUD y frontend

- Completar CRUD de clientes y solicitudes.
- Implementar validación y manejo de errores.
- Construir Dashboard, Clientes, Formulario Cliente, Solicitudes y Formulario/Detalle.
- Conectar React con la API real.
- Ejecutar pruebas básicas y corregir integración.

**Criterio de salida:** flujo completo de creación, consulta, actualización y eliminación desde la interfaz local.

## Viernes 25 de diciembre — Cloud, QA y evidencias

- Desplegar al menos un componente en un servicio Free Tier comprobado.
- Crear colección Postman de mínimo ocho peticiones, con éxitos y errores.
- Completar al menos cuatro pruebas unitarias/de integración.
- Probar interfaz móvil y escritorio.
- Tomar capturas reales.
- Ensayar y grabar el video de máximo cinco minutos.
- Consolidar borrador del informe.

**Criterio de salida:** evidencia real del sistema funcional, pruebas y componente Cloud; video publicado como público o no listado.

## Sábado 26 de diciembre — Revisión y entrega

- Revisar todos los enlaces desde una ventana privada.
- Verificar que el PDF incluya la portada, los ocho apartados solicitados y las evidencias.
- Comprobar que el repositorio no contenga secretos.
- Exportar el informe final a un único PDF y entregar en la plataforma.

**Regla:** no añadir funciones extra hasta cerrar los requisitos obligatorios.
