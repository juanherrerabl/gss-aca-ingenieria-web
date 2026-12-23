# Despliegue GSS en Oracle Cloud Infrastructure (OCI)

**Objetivo:** desplegar Frontend React + Backend Spring Boot + PostgreSQL en una sola VM, siempre que la consola confirme que el shape es Always Free-eligible.

## 1. Selección del recurso

Primera opción recomendada:
- Región: home region del tenancy (no cambiar de región para crear un recurso Always Free).
- Shape: `VM.Standard.A1.Flex`, 1 OCPU y 6 GB RAM.
- Imagen: Ubuntu LTS marcada como Always Free-eligible.
- Boot volume: mantener el tamaño predeterminado dentro de la cuota Always Free.
- Red: VCN pública existente, IP pública y NSG/Firewall.

La documentación de Oracle indica un cupo de 1.500 OCPU-horas y 9.000 GB-horas al mes para A1 Flex en Always Free; esto equivale a 2 OCPU y 12 GB funcionando durante el mes completo. Una VM de 1 OCPU y 6 GB permanece dentro de ese cupo, si está disponible y la consola confirma la etiqueta Always Free-eligible.

Alternativa de capacidad: `VM.Standard.E2.1.Micro`, con 1/8 OCPU y 1 GB RAM. No es la primera opción para correr simultáneamente Spring Boot, PostgreSQL y Nginx: su memoria es limitada. Solo se considerará si podemos probar la aplicación con límites de memoria ajustados y sigue apareciendo como Always Free-eligible.

**Nunca cambiar a Pay As You Go ni elegir un shape, disco, IP o servicio que muestre un precio.** Un error de capacidad no justifica cambiar a recursos pagos.

## 2. Verificación en la consola antes de crear la VM

1. Ingresar a Oracle Cloud Console.
2. Confirmar que la región seleccionada sea la región principal del tenancy.
3. Abrir Compute → Instances → Create instance.
4. Revisar el shape y confirmar la etiqueta `Always Free-eligible`.
5. Para A1 Flex seleccionar 1 OCPU y 6 GB de memoria. No aumentar esos valores en esta práctica.
6. Revisar que el boot volume y la imagen sean elegibles para Always Free.
7. Antes de pulsar Create, comprobar que no se presenta ningún precio.
8. Si aparece `Out of host capacity`, cancelar y no cambiar a una forma paga.

El recurso no se debe crear hasta confirmar esos datos. La disponibilidad cambia por región y capacidad del proveedor.

## 3. Red y seguridad

Usar la VCN y subred pública ya existentes si siguen disponibles y pertenecen al tenancy y región correctos. Si no están, revisar la opción de red gratuita de OCI y confirmar cada elemento como elegible antes de crearla.

Reglas de entrada mínimas en NSG o Security List:
- TCP 22 (SSH): restringir al IP público desde donde se administrará la VM, si es posible.
- TCP 80 (HTTP): público para la demo web.
- TCP 443 (HTTPS): público cuando se configure dominio y certificado.

No abrir al público:
- TCP 5432 (PostgreSQL).
- TCP 8080 (Spring Boot).
- TCP 5173 (Vite).

La composición de Docker expone únicamente el puerto 80 del frontend/Nginx. PostgreSQL y Spring Boot solo están dentro de la red privada de Docker.

## 4. Preparar Ubuntu en la VM

Conectarse por SSH usando la clave privada que se configuró al crear la instancia. No enviar claves privadas al repositorio ni al chat.

Instalar Docker y Git desde los paquetes disponibles de Ubuntu:

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-v2 git
sudo systemctl enable --now docker
sudo docker version
sudo docker compose version
```

Si el paquete `docker-compose-v2` no está disponible en la versión de Ubuntu de la VM, detenerse y revisar la alternativa oficial para esa versión; no añadir repositorios al azar.

## 5. Copiar el código

Cuando se disponga del repositorio Git remoto privado:
```bash
git clone URL_PRIVADA_DEL_REPOSITORIO aca-gss
cd aca-gss
```

No usar un repositorio público con archivos de configuración sensibles. Verificar `.gitignore` antes del primer push y confirmar que `.env` no esté incluido.

Si aún no se ha configurado el repositorio remoto, se puede transferir el código por un canal seguro, sin copiar `.env` local.

## 6. Crear secretos en la VM

Desde la raíz del proyecto:
```bash
cd deploy/oracle
cp .env.cloud.example .env.cloud
chmod 600 .env.cloud
nano .env.cloud
```

Cambiar `POSTGRES_PASSWORD` por una contraseña nueva, larga y aleatoria generada directamente en la VM. No reutilizar la contraseña local. Dejar `CORS_ALLOWED_ORIGINS` vacío si el frontend y API se sirven por el mismo dominio mediante Nginx.

No subir `.env.cloud` al repositorio.

## 7. Arrancar la aplicación

Desde la raíz del proyecto:
```bash
docker compose --env-file deploy/oracle/.env.cloud \
  -f deploy/oracle/docker-compose.yml up -d --build
```

Ver estado:
```bash
docker compose --env-file deploy/oracle/.env.cloud \
  -f deploy/oracle/docker-compose.yml ps
```

Revisar registros:
```bash
docker compose --env-file deploy/oracle/.env.cloud \
  -f deploy/oracle/docker-compose.yml logs --tail=100
```

La primera ejecución construye las imágenes y puede tardar más que las siguientes.

## 8. Abrir puertos del sistema operativo

Si UFW está activo:
```bash
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw status
```

No abrir 5432 ni 8080. Las reglas del sistema operativo deben coincidir con el NSG/Security List de OCI.

## 9. Validación desde Internet

Con la IP pública de la VM:
- `http://IP_PUBLICA/` → Frontend React.
- `http://IP_PUBLICA/api/dashboard/resumen` → Backend por proxy Nginx.
- `http://IP_PUBLICA/api-docs` → OpenAPI.
- `http://IP_PUBLICA/swagger-ui/index.html` → Swagger UI.

Para una entrega más profesional, añadir un dominio DNS público y un certificado TLS (HTTPS). El dominio interno `oraclevcn.com` de una VCN no debe asumirse como nombre público. No publicar la URL final hasta comprobar que el navegador puede abrirla desde una red externa.

## 10. Control del costo y limpieza

- Mantener la cuenta en su modalidad gratuita actual; no activar Pay As You Go.
- Confirmar etiquetas Always Free-eligible en todos los recursos.
- Revisar consumo y cuotas en la consola.
- No usar Load Balancer, discos adicionales, IP reservadas ni otros servicios que no se hayan validado como gratuitos.
- Si se decide eliminar la VM, conservar antes evidencias y respaldos; revisar las cuotas y volúmenes asociados. No borrar otros recursos de la VCN que pudieran ser utilizados por otros proyectos.

## 11. Estado de esta guía

Los Dockerfiles, la configuración Nginx y la composición de tres servicios ya se construyeron y probaron localmente. La prueba local por Docker completó el flujo navegador → Nginx → Spring Boot → PostgreSQL y luego eliminó los registros y contenedores temporales.

**Pendiente:** iniciar sesión en la consola OCI, confirmar home region/shape/costo, aprovisionar la VM, publicar el código, abrir los puertos mínimos y probar la URL desde una red externa. No se ha creado ningún recurso remoto todavía.
