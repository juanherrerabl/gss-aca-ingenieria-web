# Diagnóstico del entorno Ubuntu

**Fecha:** 23 de diciembre de 2026
**Equipo:** jcherre-MS-7C56
**Proyecto:** GSS — ACA Ingeniería Web
**Modalidad:** Individual

## 1. Sistema y herramientas encontradas

| Elemento | Versión / estado |
|---|---|
| Sistema operativo | Ubuntu 26.04.1 LTS, arquitectura x86_64 |
| Node.js | 24.21.0 |
| npm | 11.19.0 |
| React | 19.3.1 |
| Vite | 8.4.5 |
| Bootstrap | 5.3.9 |
| React Router | 7.18.8 |
| Java | Eclipse Temurin 17.0.20, instalado mediante SDKMAN |
| Maven | 3.9.16, instalado mediante SDKMAN |
| Gradle | 8.14.5, instalado mediante SDKMAN |
| Git | 2.53.0 |
| Docker | 29.10.2 |
| Docker Compose | 5.8.1 |
| PostgreSQL cliente/servidor | 18.6, instancia Docker local preexistente |

## 2. Servicios preexistentes identificados

Se encontraron los contenedores locales `postgres-db` (puerto 5432) y `redis-cache` (puerto 6379). No se reiniciaron ni se modificaron sus configuraciones. Para el ACA se creó una base de datos lógica `aca_gss` y un usuario dedicado `aca_gss_app` dentro del PostgreSQL existente.

La conexión de la aplicación utiliza variables privadas almacenadas en el archivo raíz `.env`. El archivo tiene permisos de lectura/escritura solo para el propietario (modo 600) y está excluido de Git.

## 3. Estructura creada

```text
ACA-Ingenieria-Web/
├── .env                  # secreto local, no versionar
├── .env.example          # plantilla sin credenciales reales
├── .gitignore
├── README.md
├── frontend/
├── backend/
├── database/
├── qa/
├── documentacion/
└── evidencias/
```

## 4. Validaciones ejecutadas

| Validación | Resultado |
|---|---|
| Node y npm disponibles | Correcto |
| Java 17 / Maven / Gradle disponibles vía SDKMAN | Correcto |
| Docker y Docker Compose disponibles | Correcto |
| React instalado y build de producción (npm run build) | Correcto |
| Spring Boot 4.2.1 generado con Java 17 | Correcto |
| Maven Wrapper y dependencias resueltas | Correcto |
| Contexto Spring Boot + conexión PostgreSQL | Correcto |
| Conexión DB como usuario aca_gss_app | Correcto |
| .env excluido por .gitignore | Correcto |
| Permisos de .env | 600 |

La prueba Maven ejecutada fue la prueba inicial generada por Spring Initializr, que verifica la carga del contexto de aplicación y la conexión a la base. No equivale aún a las cuatro pruebas funcionales/unitarias exigidas por el ACA.

## 5. Observaciones

- Las terminales interactivas cargan SDKMAN desde el archivo `.bashrc`. En procesos no interactivos, inicializar con `source "$HOME/.sdkman/bin/sdkman-init.sh"`.
- La versión de Spring Boot se dejó en 4.2.1 (sin sufijo RELEASE), porque esa es la coordenada que existe en Maven Central.
- No se ha creado ningún commit ni repositorio remoto; el repositorio Git local está inicializado en la rama `main`.
- No se han desplegado recursos Cloud ni se ha creado evidencia de despliegue. Esta fase queda pendiente de validar proveedor, elegibilidad y límites gratuitos.
