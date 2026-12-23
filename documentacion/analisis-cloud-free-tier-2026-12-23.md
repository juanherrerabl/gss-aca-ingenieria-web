# Comparación de proveedores Cloud Free Tier — 23 de diciembre de 2026

**Objetivo ACA:** implementar al menos un componente de la aplicación en AWS, GCP o Oracle Cloud, bajo un esquema gratuito, y aportar evidencia de configuración, seguridad, conectividad y URL.

## 1. OCI Always Free — preferido para Full-Stack en una VM

La documentación oficial de Oracle indica que los recursos Always Free se aprovisionan en la región principal del tenancy y deben identificarse en la consola con la etiqueta `Always Free-eligible`.

Recursos de cómputo:
- VM.Standard.A1.Flex: hasta 1.500 OCPU-horas y 9.000 GB-horas al mes, equivalentes a 2 OCPU y 12 GB de RAM trabajando durante todo el mes.
- VM.Standard.E2.1.Micro: hasta dos instancias por tenancy, cada una con 1/8 de OCPU y 1 GB RAM; solo está disponible en un dominio de disponibilidad.
- Para la E2.1.Micro hay que considerar su memoria reducida: no es la opción ideal para alojar a la vez PostgreSQL, Spring Boot y Nginx.
- Oracle puede retirar instancias Always Free que cumplan sus criterios de inactividad por un periodo de siete días.
- Un error `Out of host capacity` significa que en ese momento no hay capacidad para esa forma Always Free en la región; no se debe resolver eligiendo una forma de pago.

Fuentes oficiales:
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm?Highlight=free

**Propuesta:** revisar primero `VM.Standard.A1.Flex` con 1 OCPU y 6 GB en la home region, siempre que aparezca como Always Free-eligible y sin costo en la pantalla final. Si vuelve a faltar capacidad, revisar opciones micro únicamente si se puede reducir y probar el consumo de memoria. No escalar a una forma paga.

La cuenta ya tenía antecedentes de una VCN en Bogotá, pero este computador no tiene OCI CLI ni un archivo `~/.oci/config`; hace falta entrar a la consola y confirmar el estado de la tenancy/recursos.

## 2. Firebase Hosting — Spark para Frontend estático

Firebase Spark es un plan sin costo que no requiere información de pago para comenzar a usar la mayoría de los productos gratuitos.

Firebase Hosting ofrece:
- Hasta 10 GB de almacenamiento sin costo.
- Hasta 10 GB/mes de transferencia desde la CDN sin costo.
- Si un proyecto Spark supera los 10 GB/mes de transferencia, después de una breve gracia el sitio se deshabilita hasta el siguiente ciclo mensual; no se factura automáticamente por ese exceso. Para superar el límite tendría que migrarse al plan Blaze.
- Es hosting estático: puede publicar los archivos compilados de React, pero no ejecuta el backend Java/Spring Boot.

Fuentes oficiales:
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- https://firebase.google.com/docs/hosting/usage-quotas-pricing

**Conclusión:** alternativa segura para publicar solo el Frontend, pero el proyecto requiere API accesible. El backend debe publicarse en otro proveedor o quedar fuera de esta arquitectura, lo que no demostraría el flujo Full-Stack público completo.

Se preparó:
- `firebase.json` para publicar `frontend/dist` y soportar rutas SPA.
- `frontend/.env.production.example` como variable de API externa de referencia.
No se creó proyecto Firebase ni se autenticó el CLI.

## 3. Cloud Run — cuota sin costo pero con facturación asociada

Cloud Run dispone de una cuota mensual gratuita (dependiente de región y modalidad), pero para desplegar una aplicación se debe vincular una cuenta de Cloud Billing. Usar Cloud Run desde un proyecto Firebase Spark puede actualizar el proyecto a Blaze.

Fuentes oficiales:
- https://cloud.google.com/run/pricing
- https://firebase.google.com/docs/hosting/cloud-run
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans

**Conclusión:** no es la opción preferida cuando la prioridad del estudiante es evitar cualquier posibilidad de cargos. No habilitar Billing ni vincular tarjeta sin una decisión expresa.

## 4. Otras consideraciones OCI

Oracle anuncia dos Autonomous AI Databases Always Free de hasta 20 GB cada una, pero la disponibilidad depende de la región y versión. La documentación actual advierte que Oracle AI Database 26ai Always Free no está disponible en la región Colombia Central (Bogotá). No se recomienda asumir que el recurso está disponible allí; se debe comprobar la tabla regional y versión soportada antes de planificar una conexión del backend.

Fuente oficial:
- https://docs.oracle.com/en-us/iaas/autonomous-database-serverless/doc/autonomous-always-free.html

El proyecto actual usa PostgreSQL, así que se preparó PostgreSQL dentro de la VM para no cambiar innecesariamente el motor de datos.

## 5. Decisión técnica preliminar

1. **Primera opción:** OCI A1 Flex (1 OCPU/6 GB) dentro de Always Free, si la consola confirma la elegibilidad y disponibilidad.
2. **Alternativa de emergencia:** Firebase Spark para la capa estática, con una API desplegada en OCI si existe VM elegible.
3. No utilizar Cloud Run ni recursos GCP/AWS que requieran una cuenta de facturación mientras el objetivo principal sea costo cero estricto.

## 6. Estado de la preparación local

- `backend/Dockerfile`: imagen Java 17 construida correctamente.
- `frontend/Dockerfile`: imagen React/Nginx construida correctamente.
- `frontend/docker/nginx.conf`: React SPA y proxy a `/api`, `/api-docs`, Swagger.
- `deploy/oracle/docker-compose.yml`: PostgreSQL interno, API y frontend en red Docker privada; solo publica puerto 80.
- `deploy/oracle/.env.cloud.example`: variables de ejemplo sin contraseña real.
- `deploy/oracle/README.md`: procedimiento de creación de VM, red, firewall y despliegue.
- Docker Compose validado con `docker compose config`.
- Imágenes de producción compiladas localmente.
- Stack de tres servicios levantado, validado desde navegador y retirado después de la prueba.
- Las pruebas del flujo Docker confirmaron HTTP 200 en frontend, Dashboard y OpenAPI, y limpieza HTTP 204 para registros temporales.

## 7. Bloqueo actual

No existe configuración de OCI CLI/API en Ubuntu ni confirmación reciente de la consola. No se ha creado ningún recurso Cloud y no existe aún una URL pública. La implementación de Cloud solo se marca como aprobada cuando haya captura de consola, evidencia de etiqueta Always Free-eligible y pruebas desde una red externa.
