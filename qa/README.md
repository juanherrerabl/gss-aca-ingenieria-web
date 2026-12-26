# Pruebas

Este directorio contiene pruebas HTTP reproducibles y una colección Postman para validar la API.

## Prueba con Python

Con el backend disponible en http://127.0.0.1:8080, ejecuta:

    python3 qa/smoke_api.py

La prueba utiliza datos temporales con correo único, recorre operaciones de clientes y solicitudes y elimina los registros que crea al finalizar.

## Colección Postman / Newman

Importa GSS-ACA.postman_collection.json en Postman. La variable baseUrl está configurada por defecto para el backend local:

    http://localhost:8080

Para ejecutarla con Newman:

    npx --yes newman@latest run qa/GSS-ACA.postman_collection.json \
      --env-var "baseUrl=http://localhost:8080" --reporters cli

Para otro entorno, cambia baseUrl por la dirección que corresponda. Ejecuta la colección solo contra una instancia de pruebas que tengas autorización para modificar: crea registros y realiza su limpieza al finalizar.

## Pruebas Java

Desde el directorio backend/, con las variables de conexión a PostgreSQL disponibles en el entorno:

    ./mvnw test

La suite utiliza JUnit y Mockito para validar servicios y el contexto de la aplicación.
