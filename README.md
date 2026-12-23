# Gestor de Solicitudes y Servicios (GSS)

Proyecto ACA individual — Ingeniería Web, CUN.

**Estudiante:** Juan Carlos Herrera Blandon
**Asignatura:** INGENIERIA WEB / 55571 / SEGUNDO BLOQUE / 26V05
**Docente:** OSPINA ARIAS PEDRO DANIEL
**Entrega:** 26 de diciembre de 2026.

## Stack

- Frontend: React 19 + Vite + Bootstrap 5 + React Router 7.
- Backend: Java 17 + Spring Boot 4.2.1 + Maven + Spring Data JPA + Validation + Springdoc OpenAPI.
- Persistencia: PostgreSQL 18.6.
- QA: JUnit + Mockito, Newman/Postman y prueba HTTP en Python.
- Despliegue: Docker Compose (PostgreSQL + Spring Boot + Nginx/React) preparado para OCI.

## Estructura

- `frontend/`: aplicación web.
- `backend/`: API REST.
- `database/`: notas y modelo de persistencia.
- `qa/`: colección Postman, scripts y matrices.
- `documentacion/`: arquitectura, análisis, avance e informe.
- `evidencias/`: capturas reales del laboratorio.
- `deploy/oracle/`: composición y guía de despliegue OCI.

## Requisitos locales verificados

- Ubuntu 26.04.1 LTS x86_64.
- Node.js 24.21.0 y npm 11.19.0.
- Java Temurin 17.0.20, Maven 3.9.16 y Gradle 8.14.5 mediante SDKMAN.
- Git 2.53.0.
- Docker 29.10.2 y Docker Compose 5.8.1.
- PostgreSQL 18.6.

En terminales interactivas, SDKMAN se inicializa desde `.bashrc`. En procesos no interactivos, usar `source "$HOME/.sdkman/bin/sdkman-init.sh"`.

## Ejecutar localmente

Desde la raíz del proyecto, cargar las variables privadas:

```bash
set -a
source ./.env
set +a
```

Backend:
```bash
cd backend
./mvnw spring-boot:run
```

Frontend (otra terminal):
```bash
cd frontend
npm run dev
```

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://localhost:8080/api-docs`

## Ejecutar QA

Backend:
```bash
source "$HOME/.sdkman/bin/sdkman-init.sh"
cd backend
./mvnw test
```

Prueba HTTP reproducible:
```bash
python3 qa/smoke_api.py
```

Colección Postman/Newman:
```bash
npx --yes newman@latest run qa/GSS-ACA.postman_collection.json --reporters cli,json --reporter-json-export qa/newman-run.json
```

La colección actual contiene 17 peticiones y 26 aserciones automáticas.

## Despliegue Docker (validado localmente)

La composición está en `deploy/oracle/docker-compose.yml`. Contiene:
- PostgreSQL en red privada de Docker.
- API Spring Boot solo accesible internamente.
- Nginx con archivos React y proxy para `/api`, `/api-docs` y Swagger.

Se construyeron las imágenes y se probó el flujo navegador → Nginx → API → PostgreSQL. El puerto de la base no se publica al host.

Guía completa: `deploy/oracle/README.md`.

No desplegar hasta confirmar en OCI que la región/shape/imagen/volumen son elegibles Always Free. No habilitar Pay As You Go.

## Base de datos local

En el Ubuntu de desarrollo, el proyecto usa una base y usuario exclusivos dentro del PostgreSQL que ya existía:
- Host: 127.0.0.1
- Puerto: 5432
- Base: aca_gss
- Usuario: aca_gss_app

La contraseña local está en el archivo raíz `.env`, con permisos 600. No versionar ni compartir el archivo. La base y el usuario son exclusivos de este ACA.

## Seguridad

No subir `.env`, `.env.cloud`, contraseñas, tokens ni claves privadas. Los archivos `.env.example` y `.env.cloud.example` son plantillas sin secretos reales. Las evidencias deben ocultar secretos y datos personales.

## Estado de entrega

Frontend y Backend locales implementados. Pruebas funcionales y técnicas ejecutadas. Docker Compose validado localmente. Despliegue OCI público, video de sustentación y PDF final siguen pendientes y se marcarán como completados solo cuando exista evidencia real.


## Repositorio GitHub

Repositorio remoto privado: https://github.com/jhcarlos8888/gss-aca-ingenieria-web

Rama principal: `main`. Para que el profesor pueda revisar el repositorio, el estudiante deberá cambiar su visibilidad a pública o conceder acceso al docente según lo que permita la plataforma académica. No compartir tokens ni claves para dar acceso.
