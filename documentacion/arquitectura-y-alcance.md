# Actividad 1 — Arquitectura y alcance del GSS

**Estudiante:** Juan Carlos Herrera Blandon
**Modalidad:** Individual
**Asignatura:** Ingeniería Web — CUN
**Fecha límite:** 26 de diciembre de 2026
**Estado:** Propuesta inicial; validar y completar durante la implementación.

## 1. Caso de negocio

Pequeñas organizaciones necesitan registrar y dar seguimiento a solicitudes de servicio asociadas a sus clientes. Cuando la información se administra en hojas dispersas o mensajes, es difícil identificar quién solicitó el servicio, cuál es su prioridad y en qué estado se encuentra.

El Gestor de Solicitudes y Servicios (GSS) centralizará los datos de clientes y sus solicitudes en una aplicación web responsiva. El alcance se limita a la administración básica de esas dos entidades, de manera que se pueda demostrar una solución Full-Stack completa dentro del tiempo disponible.

## 2. Objetivo general

Diseñar e implementar una aplicación web desacoplada que permita administrar clientes y solicitudes de servicio, persistir la información en PostgreSQL, exponer operaciones mediante una API REST, validar los flujos con pruebas y desplegar al menos un componente en un proveedor Cloud elegible para Free Tier.

## 3. Objetivos específicos

1. Construir una interfaz React responsiva con al menos cuatro vistas funcionales.
2. Desarrollar una API REST con operaciones CRUD para Cliente y Solicitud.
3. Mantener la relación uno-a-muchos entre clientes y solicitudes.
4. Validar datos de entrada y responder con códigos HTTP coherentes.
5. Implementar pruebas API, unitarias/de integración y funcionales.
6. Desplegar un componente en la nube y documentar sus límites y seguridad.
7. Conservar el historial de trabajo en Git y documentar la solución.

## 4. Requisitos funcionales propuestos

| Código | Requisito |
|---|---|
| RF-01 | Registrar un cliente con nombre, correo y teléfono. |
| RF-02 | Listar y consultar clientes. |
| RF-03 | Actualizar los datos de un cliente. |
| RF-04 | Eliminar un cliente cuando no tenga solicitudes asociadas. |
| RF-05 | Registrar una solicitud asociada obligatoriamente a un cliente. |
| RF-06 | Listar y consultar solicitudes. |
| RF-07 | Actualizar título, descripción, prioridad y estado de una solicitud. |
| RF-08 | Eliminar una solicitud. |
| RF-09 | Filtrar solicitudes por estado y prioridad. |
| RF-10 | Mostrar en el Dashboard el total de clientes y solicitudes por estado. |

## 5. Requisitos no funcionales propuestos

| Código | Requisito |
|---|---|
| RNF-01 | La interfaz debe adaptarse a móvil, tableta y escritorio. |
| RNF-02 | Frontend y backend deben estar desacoplados y comunicarse mediante HTTP/JSON. |
| RNF-03 | La API debe validar entradas y devolver respuestas de error consistentes. |
| RNF-04 | La persistencia debe usar PostgreSQL y conservar integridad referencial. |
| RNF-05 | Las credenciales deben gestionarse con variables de entorno y no versionarse. |
| RNF-06 | La base de datos no debe quedar expuesta públicamente. |
| RNF-07 | El código debe poder ejecutarse desde Ubuntu con instrucciones reproducibles. |
| RNF-08 | Los enlaces públicos de la entrega deben probarse antes de enviar el informe. |

## 6. Modelo de datos propuesto

### Entidad Cliente

- id: identificador generado.
- nombre: obligatorio.
- correo: obligatorio, formato de correo y único.
- telefono: opcional o requerido según validación final.
- fecha_creacion: fecha/hora automática.

### Entidad Solicitud

- id: identificador generado.
- titulo: obligatorio.
- descripcion: detalle de la solicitud.
- estado: ABIERTA, EN_PROCESO, RESUELTA o CANCELADA.
- prioridad: BAJA, MEDIA o ALTA.
- fecha_creacion: fecha/hora automática.
- fecha_actualizacion: fecha/hora de modificación.
- cliente_id: clave foránea obligatoria hacia Cliente.

### Relación y reglas

Un Cliente puede tener cero o muchas Solicitudes; cada Solicitud pertenece a un solo Cliente (1:N). No se permitirá eliminar un Cliente que tenga solicitudes relacionadas; la API responderá 409 Conflict y el usuario primero deberá resolver o eliminar esas solicitudes.

## 7. Diagrama de arquitectura (propuesta local y Cloud)

```mermaid
flowchart LR
    U["Usuario / Navegador"] --> F["Frontend React + Vite"]
    F -->|"HTTP/JSON"| API["Backend Spring Boot API REST"]
    API -->|"JPA / JDBC"| DB[("PostgreSQL")]
    API --> DOC["OpenAPI / Swagger UI"]
    API -.-> CLOUD["Proveedor Cloud Free Tier\nComponente por seleccionar"]
    GIT["Repositorio Git"] -.-> F
    GIT -.-> API
```

En desarrollo local, React se ejecutará en el puerto 5173, Spring Boot en el 8080 y PostgreSQL estará disponible en localhost:5432. En la arquitectura final se señalará de manera explícita qué componente fue desplegado y cuáles permanecen en local. El proveedor Cloud no se considera confirmado hasta validar elegibilidad, región, capacidad y costos.

## 8. Diagrama entidad-relación (MER)

```mermaid
erDiagram
    CLIENTE ||--o{ SOLICITUD : registra
    CLIENTE {
        bigint id PK
        varchar nombre
        varchar correo UK
        varchar telefono
        timestamp fecha_creacion
    }
    SOLICITUD {
        bigint id PK
        varchar titulo
        text descripcion
        varchar estado
        varchar prioridad
        timestamp fecha_creacion
        timestamp fecha_actualizacion
        bigint cliente_id FK
    }
```

## 9. Stack tecnológico

| Capa | Tecnología | Uso |
|---|---|---|
| Frontend | React 19 + Vite | Vistas y componentes |
| Estilos | Bootstrap 5 | Diseño responsivo |
| Navegación | React Router | Rutas entre módulos |
| Backend | Java 17 + Spring Boot 4.2.1 | API REST y lógica de negocio |
| Persistencia | Spring Data JPA | Acceso a datos |
| Base de datos | PostgreSQL 18 | Datos relacionales |
| API Docs | Springdoc OpenAPI | Documentación Swagger |
| QA | JUnit 6 / Mockito y Postman | Pruebas |
| Versionamiento | Git | Historial |
| Cloud | OCI / GCP / AWS (pendiente de validación) | Despliegue Free Tier |

## 10. Matriz de responsabilidades — modalidad individual

| Responsabilidad | Responsable |
|---|---|
| Arquitectura y análisis | Juan Carlos Herrera Blandon |
| Diseño y desarrollo Frontend | Juan Carlos Herrera Blandon |
| Desarrollo Backend y persistencia | Juan Carlos Herrera Blandon |
| Cloud y DevOps | Juan Carlos Herrera Blandon |
| QA y validación | Juan Carlos Herrera Blandon |
| Documentación y sustentación | Juan Carlos Herrera Blandon |

## 11. Criterios de aceptación del alcance

- Se pueden crear, consultar, actualizar y eliminar clientes.
- Se pueden crear, consultar, actualizar y eliminar solicitudes.
- La relación Cliente–Solicitud se mantiene y valida.
- Hay al menos cuatro vistas frontend conectadas a la API real.
- La documentación OpenAPI refleja los endpoints implementados.
- Las pruebas registran resultados reales, incluidos casos negativos.
- Al menos un componente está disponible en un servicio Free Tier validado.
