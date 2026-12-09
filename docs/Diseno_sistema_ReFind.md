# Diseño de la aplicación ReFind

<!-- indice-inicio -->
## Índice

- [1. Alcance y referencias](#1-alcance-y-referencias)
- [2. Arquitectura y entorno](#2-arquitectura-y-entorno)
- [3. Herramientas y dependencias](#3-herramientas-y-dependencias)
- [4. Subsistemas y componentes](#4-subsistemas-y-componentes)
- [5. Interfaces de usuario y HTTP](#5-interfaces-de-usuario-y-http)
  - [5.1. Navegación y presentación](#51-navegación-y-presentación)
  - [5.2. Contratos de acceso](#52-contratos-de-acceso)
- [6. Datos y persistencia](#6-datos-y-persistencia)
  - [6.1. Modelo vigente](#61-modelo-vigente)
  - [6.2. Integridad y concurrencia](#62-integridad-y-concurrencia)
  - [6.3. Migraciones y reconstrucción](#63-migraciones-y-reconstrucción)
- [7. Seguridad y privacidad](#7-seguridad-y-privacidad)
- [8. Ubicación y servicios externos](#8-ubicación-y-servicios-externos)
- [9. Foro y actualización del navegador](#9-foro-y-actualización-del-navegador)
- [10. Verificación y decisiones pendientes](#10-verificación-y-decisiones-pendientes)
- [11. Procedencia de los recursos visuales](#11-procedencia-de-los-recursos-visuales)
  - [campus.webp](#campuswebp)
  - [backpack.webp](#backpackwebp)
  - [keys.webp](#keyswebp)
  - [earbuds.webp](#earbudswebp)
<!-- indice-fin -->

## 1. Alcance y referencias

Diseño vigente contrastado con el código de `149529a`, el 29/11/2026. Describe la aplicación existente, sus componentes e interfaces y las decisiones que condicionan su mantenimiento. El comportamiento exigido se define en la [especificación](Especificacion_sistema_ReFind.md), apartados 4 y 5; la identificación y el seguimiento se mantienen en [Requisitos.xlsx](Requisitos.xlsx). La [documentación de pruebas](Pruebas_sistema_ReFind.md) distingue cobertura, ejecución y aceptación.

Este documento consolida el diseño de I04–I08, cuenta y acceso, ubicaciones, navegación y presentación. Las instrucciones de instalación permanecen en sus manuales. El despliegue para usuarios finales todavía no está definido: los tres entornos actuales son locales y no constituyen una configuración de producción.

## 2. Arquitectura y entorno

ReFind es una aplicación web con páginas generadas en el servidor. Un proceso Node ejecuta Express; PostgreSQL conserva datos y sesiones; el sistema de archivos almacena los adjuntos. EJS genera HTML y JavaScript del navegador añade mapas, sondeo y otras interacciones. No se utiliza una aplicación de página única ni una arquitectura de microservicios.

```mermaid
flowchart LR
  N[Navegador HTML CSS JavaScript] --> R[Express rutas y permisos]
  R --> V[EJS vistas]
  R --> S[Servicios de dominio]
  S --> P[(PostgreSQL datos y sesiones)]
  R --> A[Validación y almacenamiento privado]
  A --> F[Archivos locales]
  S --> M[Correo consola o SMTP]
  R --> G[Geocodificador opcional]
  N --> T[Teselas de mapa externas]
```

`src/server.js` selecciona el entorno y arranca el servidor. `src/app.js` compone middleware, recursos estáticos y routers, y ofrece el cierre de recursos utilizado por las pruebas. Las rutas validan entrada y sesión, invocan servicios y generan una vista, redirección o JSON. Los servicios realizan consultas parametrizadas y transacciones; las restricciones SQL protegen también la integridad persistida.

Las [secuencias de los recorridos principales](Diagramas_secuencia_ReFind.md) muestran el orden real de estas llamadas, y las decisiones de arquitectura y alcance se registran en los [ADR](adr/README.md).

| Entorno | Archivo local | Base y rol | Uso |
| --- | --- | --- | --- |
| development | `.env.development` | `refind_dev` / `refind_dev_user` | Desarrollo y comprobación manual con datos ficticios |
| test | `.env.test` | `refind_test` / `refind_test_user` | Integración automatizada |
| e2e | `.env.e2e` | `refind_e2e` / `refind_e2e_user` | Recorridos de navegador |

`src/config.js` exige coincidencia entre modo, APP_ENV, base y rol; conexión local a `127.0.0.1`, contraseña, puerto válido y secreto de sesión de al menos 64 caracteres. No admite parámetros adicionales en DATABASE_URL. La instancia dedicada descrita en el manual usa 5433; se conserva el puerto real de instalaciones previamente preparadas. No se publican `.env` ni credenciales en Git.

## 3. Herramientas y dependencias

Las versiones compartidas se fijan en `package.json` y `package-lock.json`: Node 24.21.0 y npm 11.19.0. La restauración de un clon utiliza `npm.cmd ci --include=dev`; no recrea el manifiesto ni instala las dependencias una a una. PostgreSQL 17.11 y las herramientas de edición se preparan según los manuales; los scripts de VM conservan sus versiones auxiliares en `scripts/provision/windows/versions.json`.

| Dependencia | Responsabilidad en el diseño |
| --- | --- |
| Express 5.2.1 y EJS 6.0.1 | HTTP, rutas y presentación generada en servidor |
| pg 8.23.0 | Pool, consultas parametrizadas y transacciones PostgreSQL |
| express-session 1.19.0 y connect-pg-simple 10.0.0 | Sesiones persistentes |
| Argon2 0.45.1 | Hash y comprobación de contraseñas |
| Zod 4.6.5 | Validación de entradas y configuración |
| Multer 2.4.0 y Sharp 0.35.4 | Recepción de adjuntos y validación/procesamiento de imágenes |
| Bootstrap 5.3.8 y Leaflet 1.9.4 | Controles visuales y mapas; recursos servidos desde las dependencias locales |
| Nodemailer 10.0.10 | Adaptador de correo; modo de consola en el entorno habitual |
| node-pg-migrate 9.0.0 | Dependencia disponible; los comandos de migración vigentes pasan por `scripts/migrate.js` |
| Vitest 5.0.1, coverage-v8 5.0.1 y Supertest 7.3.0 | Pruebas de lógica, componentes e integración HTTP |
| Playwright 1.63.0 | Pruebas E2E con Chromium |
| ESLint, @eslint/js, globals, Prettier y eslint-config-prettier | Dependencias de calidad instaladas; no existen aún scripts `lint` ni `format:check` en el manifiesto actual |

Instalar una dependencia no acredita la configuración o aceptación de una función. Los comandos disponibles y las comprobaciones del entorno se describen en los manuales, no se ejecutan durante una revisión documental.

## 4. Subsistemas y componentes

| Subsistema | Componentes principales | Responsabilidad e interfaces |
| --- | --- | --- |
| Cuenta y acceso | `src/auth/`, `src/session.js`, `src/mail.js` | Registro, sesión, perfil propio, cambio/restablecimiento de contraseña; entrega identidad al resto |
| Hallazgos | `src/posts/` | Validación, publicación, búsqueda pública, detalle, edición, versiones, retirada y fotografías privadas |
| Reclamaciones y conversación | `src/claims/` | Solicitudes, evidencia y mensajes exclusivos de autor y reclamante |
| Reserva y devolución | `src/delivery/rules.js`, `service.js` | Transiciones, reserva única, confirmaciones e incidencias; las rutas se integran en claims |
| Actividad y avisos | `src/activity/` y vistas de listas propias | Avisos personales y redirección a Mi actividad; conserva eventos internos sin pantalla de historial general |
| Foro | `src/forum/` | Comentarios, respuestas, votos, edición, borrado lógico y avisos |
| Amigos y mensajes | `src/friends/` | Solicitudes de amistad y chat independiente; no es condición para reclamar ni conversar sobre un hallazgo |
| Presentación | `views/`, `public/css/`, `public/js/` | Plantillas y recursos comunes; interacción del navegador |
| Preparación y comprobación | `scripts/`, `migrations/`, `tests/` | Entornos, migraciones, reconstrucción controlada y pruebas |

Los componentes se comunican mediante llamadas JavaScript y SQL dentro del mismo proceso, no por servicios HTTP internos. Las comprobaciones de autorización se realizan en servidor; ocultar una acción en la vista no sustituye esa comprobación.

## 5. Interfaces de usuario y HTTP

### 5.1. Navegación y presentación

La portada presenta búsqueda y publicación; el acceso público permite consultar hallazgos. La navegación autenticada ofrece Inicio, Publicaciones, Objetos por zonas, Publicar, Mi actividad, Mis avisos, Foro y Amigos y mensajes, además de los accesos de perfil. El desplegable de cuenta ofrece ver la cuenta, cambiar contraseña y cerrar sesión.

Mi actividad agrupa las pestañas Mis publicaciones y Mis reclamaciones. `/actividad` comprueba sesión y redirige a `/mis-publicaciones`; los avisos permanecen en `/avisos`. No existe una pantalla general Mi historial. Las publicaciones y reclamaciones cerradas conservan su acceso autorizado; las versiones de un hallazgo son exclusivas de su autor.

`interface.css` aporta tipografía, formularios, foco, espaciado y adaptación de las vistas; `activity-design.css` presenta las listas personales. Las tarjetas públicas usan iconos y no muestran la fotografía privada del hallazgo. La portada contiene su imagen dentro de la composición; el detalle separa datos públicos, mapa y panel privado. El diseño se comprueba a 1440 y 390 píxeles; esto no sustituye la aceptación en todos los dispositivos o navegadores.

La revisión de claridad presenta los filtros aplicados junto a los resultados, cuyo contador indica solo la página visible. La fecha del hallazgo tiene etiqueta propia. En las reclamaciones, la cabecera identifica a ambas personas y el estado; la información privada y las acciones comparten una rejilla de escritorio, con la información primero en móvil. Los avisos pendientes incluyen el texto «Sin leer», además del color. Se mantienen las rutas, permisos, campos de formulario y selectores de actualización dinámica.

El formulario de hallazgo diferencia información pública y privada con leyendas, texto de visibilidad y estilos distintos. La ruta GET de alta propone `today()` como fecha inicial; el POST con errores y la edición no aplican ese valor por defecto. Se elimina el selector de campus independiente del formulario: el alta usa el punto privado original y la derivación redondeada existente del servidor. En edición se conserva la referencia pública almacenada y el lugar original. Los controles del mapa de custodia están plegados; al desplegarse se actualiza el tamaño del mapa, sin solicitar geolocalización automáticamente.

### 5.2. Contratos de acceso

| Interfaz | Contrato |
| --- | --- |
| Registro, acceso y recuperación | Formularios con validación; no revelar existencia de correo en recuperación; nueva sesión al autenticar |
| Consulta de hallazgos | GET público, filtros sobre proyección pública, paginación y fechas por solapamiento |
| Alta y edición | Sesión, CSRF, validación y autoría del servidor; escritura mediante POST |
| Reclamación y acciones de entrega | Identidad, pertenencia y estado comprobados; mutaciones transaccionales |
| Conversación de reclamación | Participantes exclusivamente; lectura tras cierre, escritura solo en estados activos |
| Foro y avisos | Sesión requerida; mutaciones con CSRF; los avisos solo pertenecen a su destinatario |
| `/api/amigos/...` | JSON para mensajes y acceso autorizado a adjuntos; amistad aceptada requerida |
| `/health` | Comprobación de conexión mediante consulta a PostgreSQL |

Los formularios suelen responder con redirección tras guardar; los controles asíncronos reciben JSON. Errores de validación y autorización se gestionan antes de mutar datos. Las rutas exactas y sus parámetros están definidos en los `routes.js` de cada módulo; no se ofrece una API pública independiente con contrato de integración para terceros.

## 6. Datos y persistencia

### 6.1. Modelo vigente

| Entidades | Relaciones y finalidad |
| --- | --- |
| `users`, `session`, `password_reset_tokens` | Identidad, sesión y tokens de restablecimiento de un solo uso |
| `found_objects`, `found_object_private` | Hallazgo público y registro privado exclusivo de su autor |
| `found_object_versions` | Instantáneas públicas y privadas numeradas por hallazgo |
| `claims` | Hallazgo, autor, reclamante, pruebas textuales, antecedente y estado |
| `claim_evidence`, `claim_messages`, `claim_message_files` | Evidencias y conversación independiente de cada reclamación |
| `claim_incidents` | Incidencia y acuerdos de participantes para anular confirmaciones |
| `activity_events`, `notifications` | Eventos internos y avisos por destinatario; eliminar un aviso no borra el evento |
| `wall_messages`, `forum_votes` | Mensajes del foro con raíz y destinatario de respuesta; un voto por usuario y mensaje |
| Tablas de amistad y mensajes de 007/011 | Canal independiente entre amigos y sus adjuntos |

```mermaid
erDiagram
  users ||--o{ found_objects : publica
  found_objects ||--|| found_object_private : reserva
  found_objects ||--o{ found_object_versions : conserva
  found_objects ||--o{ claims : recibe
  users ||--o{ claims : reclama
  claims ||--o{ claim_evidence : acredita
  claims ||--o{ claim_messages : conversa
  claim_messages ||--o{ claim_message_files : adjunta
  claims ||--o{ claim_incidents : registra
  found_objects ||--o{ activity_events : genera
  activity_events |o--o{ notifications : origina
  wall_messages |o--o{ notifications : origina
  users ||--o{ wall_messages : escribe
  wall_messages ||--o{ forum_votes : recibe
  users ||--o{ forum_votes : valora
```

El diagrama resume el dominio principal, no todas las columnas del esquema. Una notificación tiene exactamente un origen: evento del hallazgo o respuesta del foro. `public_found_objects` excluye datos reservados y hallazgos devueltos/retirados; la vista no reemplaza los permisos HTTP. Las tablas históricas de publicaciones, intercambios y valoraciones se conservan sin reactivar sus antiguos recorridos.

### 6.2. Integridad y concurrencia

Las reclamaciones activas (`pending`, `waiting`, `accepted`) son únicas por persona y objeto; un hallazgo solo admite una aceptación/completado. Las operaciones bloquean el hallazgo y comprueban el estado dentro de la transacción. Las restricciones diferidas comprueban al finalizar la transacción la coherencia entre hallazgo y reclamación.

La aceptación reserva el hallazgo y deja el resto en espera. Sin confirmaciones se puede cancelar la reserva con motivo, liberando el objeto y devolviendo las otras reclamaciones a pendientes. Con una confirmación se requiere el acuerdo bilateral de anulación antes de cancelar. Solo entrega y recepción confirmadas completan la devolución; las otras reclamaciones se cierran por entrega a otra persona. La retirada cierra las activas y conserva evidencias y conversaciones. No se permite reactivar devueltos o retirados.

### 6.3. Migraciones y reconstrucción

El repositorio contiene 001–016: identidad/sesiones/perfil (001–003), intercambios y valoraciones históricos (004–006), amigos (007), publicaciones anteriores (008), ubicaciones (009), recuperación (010), adjuntos (011), flujo de hallazgos/reclamaciones (012), referencia pública del campus (013), posiciones privadas (014) foro (015) y galería privada (016).

La migración 016 incorpora photo_keys (hasta cinco UUID) y convierte la foto existente en la primera imagen. Se conserva photo_key para compatibilidad y lectura de versiones anteriores. El servidor valida cada archivo, limpia los nuevos archivos si falla el lote y limita la galería dentro del bloqueo de edición del hallazgo, también ante cambios concurrentes. Las fotos retiradas permanecen disponibles únicamente al autor en las versiones históricas.

Se aplican solo las pendientes con los comandos del manual de base de datos. No se modifican migraciones ya compartidas. El estado aplicado de cada equipo debe comprobarse en ese equipo; la presencia de los archivos no lo acredita.

La reconstrucción local conserva bases y roles y sustituye el esquema dentro de una transacción después de comprobar destino, aislamiento y conexiones. La limpieza de archivos exige controles adicionales y es independiente del reinicio. Es una operación explícita para datos ficticios, no una actualización ordinaria ni un mecanismo de copias de seguridad. Véase el manual de base de datos, apartado 5.

## 7. Seguridad y privacidad

Las contraseñas se guardan con Argon2id. La implementación valida 12–128 caracteres. La sesión se regenera al autenticar y se guarda en PostgreSQL; cookie `httpOnly`, `sameSite=lax`, duración renovable de dos horas. `secure=false` corresponde al HTTP local actual y requiere revisión al definir producción. El limitador de acceso/registro reside en memoria y no se comparte entre procesos.

El restablecimiento utiliza token aleatorio de 32 bytes, almacena su SHA-256, caduca a la hora y solo se usa una vez. El cambio invalida tokens pendientes y sesiones según su flujo. Los enlaces se construyen desde APP_URL, no desde Host. El modo SMTP existe, pero no se declara validado el envío real por haber pasado las pruebas de consola o simulación.

Los datos públicos del usuario se limitan al nombre de usuario. Detalles distintivos, fotografía y posiciones exactas del hallazgo pertenecen solo al autor, incluso después de aceptar una reclamación. Evidencias y chat de reclamación pertenecen solo a sus dos participantes. Las consultas públicas no buscan sobre datos privados. Se valida el formato, tamaño y contenido de los adjuntos y se controla su descarga en servidor.

| Archivo | Ubicación y acceso |
| --- | --- |
| Foto de hallazgo | `storage/environments/<entorno>/posts/`; solo autor; JPG/PNG/WebP hasta 5 MiB y límite de procesamiento de 20 millones de píxeles |
| Evidencia/chat de reclamación | `storage/environments/<entorno>/claims/`; participantes; hasta tres JPG/PNG/WebP/PDF de 5 MiB |
| Chat entre amigos | Almacenamiento privado del módulo friends; variable REFIND_PRIVATE_UPLOADS_DIR para aislamiento; hasta cinco adjuntos, imágenes hasta 10 MiB y otros archivos hasta 20 MiB |
| Avatar | Descarga protegida por propietario; no utilizar su ruta como autorización |

Los archivos privados no se sirven como una carpeta estática pública. Las URL antiguas de fotos de publicaciones quedan bloqueadas. El plazo final de conservación y el procedimiento de eliminación de datos personales siguen pendientes; los registros históricos no implican conservación indefinida aprobada.

## 8. Ubicación y servicios externos

El mapa público usa una referencia opcional de campus redondeada por servidor a dos decimales. No representa el lugar exacto ni un límite oficial. La ubicación privada permite registrar posición original y custodia por separado sin incorporarlas al listado público. Universidad/campus son textos libres, no un catálogo oficial. Si se captura posición privada sin referencia pública, el servidor deriva una referencia redondeada. El mapa de zonas comparte filtros y páginas de 20; no implementa búsqueda por cercanía ni carga por área visible. La captura se solicita tras pulsar el botón, una sola vez y sin seguimiento continuo. Si la precisión supera 100 metros se avisa; mover manualmente el marcador elimina esa precisión GPS. Quitar el punto conserva el texto. El formulario manual funciona aunque fallen permiso, mapa o red; ninguna respuesta tardía debe sobrescribir el borrador. La geolocalización depende del permiso y de un contexto seguro del navegador y debe comprobarse físicamente.

GEOCODER_URL habilita un proveedor opcional de direcciones en el servidor. Su elección y configuración siguen pendientes. La ruta POST exige sesión y CSRF, limita a una petición cada 1,1 segundos por proceso y espera hasta cuatro segundos. La dirección sugerida se limita a 250 caracteres y solo completa texto vacío; el proveedor no se configura por defecto. Las teselas del mapa dependen de red y servicio externo, también al abrir el mapa privado; no se envían descripciones, pero la solicitud de teselas puede revelar el área consultada. La atribución del proveedor se conserva; la prueba visual las bloquea deliberadamente y no certifica ese servicio. La procedencia de las imágenes de portada permanece en [Diseno_sistema_ReFind.md#11-procedencia-de-los-recursos-visuales](Diseno_sistema_ReFind.md#11-procedencia-de-los-recursos-visuales).

## 9. Foro y actualización del navegador

`wall_messages` conserva el nombre físico anterior, pero representa FOR. La migración 015 añade raíz, mensaje destinatario, revisión, clave de envío y marcas de edición/borrado. Las respuestas se presentan en un nivel visual. El servidor impide responder a un mensaje propio. La edición comprueba la revisión; modificar texto reinicia votos, guardar el mismo no. El borrado conserva un marcador sin cuerpo ni autor y conserva las respuestas.

`forum_votes` impone un voto por usuario y mensaje, modificable y retirable. Se muestran contadores, nunca la lista de votantes. Solo las respuestas notifican al autor directamente respondido. No hay correos por foro ni notificaciones por votos.

El navegador consulta novedades cada 15 segundos con la pestaña visible. La incorporación de comentarios es voluntaria, conserva borradores y carga comentarios/respuestas en bloques de 20. La norma de no anunciar objetos es informativa; no existe moderación administrativa ni filtro semántico automático. Los chats de reclamación y amigos tienen contratos y adjuntos propios; no heredan las restricciones de texto exclusivo del foro.

## 10. Verificación y decisiones pendientes

El catálogo de pruebas se encuentra exclusivamente en [Pruebas_sistema_ReFind.md](Pruebas_sistema_ReFind.md). Incluye lógica aislada, componentes, integración, E2E y aceptación. No se duplican resultados de ejecución como requisitos.

Quedan por cerrar los umbrales de rendimiento, matriz de navegadores/dispositivos y aceptación manual final; la comprobación limpia de otras máquinas; la aceptación de las condiciones de cuenta y del módulo AMI documentados en la especificación; y la conservación de datos. Las configuraciones de producción, HTTPS, correo real, almacenamiento, copias, restauración y operación se tratarán con Jesús en una revisión posterior de despliegue y operación.

## 11. Procedencia de los recursos visuales

Generadas con la herramienta integrada de generación de imágenes el 01/10/2026. El campus se mantiene como ilustración. Las miniaturas de ejemplo se conservan como recursos históricos, pero I05 no las muestra como publicaciones: la portada consulta hallazgos reales con un icono genérico. No se utiliza la fotografía privada del autor.

### campus.webp

Prompt utilizado:

Use case: illustration-story. Asset type: university lost-and-found website hero background. Create a polished soft photorealistic editorial illustration, landscape 3:2 composition, of a sunny Spanish university campus with warm ivory stone buildings, elegant bell tower on the right, green trees and a courtyard path. White airy sky and soft mint/teal accents. Architecture mainly on right, left edge softly fades to off-white negative space for overlay interface. A dark teal vertical campus banner near right edge with NO text. Warm welcoming daylight. No people in foreground, no words, no logo, no watermark. Detailed but soft, like a premium friendly university platform illustration.

### backpack.webp

Prompt utilizado:

Use case: product-mockup. Asset type: lost-and-found object thumbnail. Square studio product photograph of one plain black student backpack, front three-quarter view, zipper front pocket, top handle and subtle fabric texture. Entire backpack centered and fully visible with generous margins, on very pale cool gray seamless background, soft natural shadow, professional realistic catalog photography. No branding, no text, no watermark.

### keys.webp

Prompt utilizado:

Use case: product-mockup. Asset type: lost-and-found object thumbnail. Square studio product photograph of a small silver keyring with two metallic house keys and a vivid royal-blue rounded rectangular plastic key tag. Objects centered diagonally and fully visible with generous margins, pale cool gray seamless background, soft shadow, realistic premium catalog photography. No text, no branding, no watermark.

### earbuds.webp

Prompt utilizado:

Use case: product-mockup. Asset type: lost-and-found object thumbnail. Square studio product photograph of white wireless earbuds in their open white charging case, front three-quarter view. Centered fully visible with generous margins on pale cool gray seamless background, soft natural shadow, polished realistic catalog photography. No logo, no text, no watermark.
