# Tarjetas CRC de ReFind

Tarjetas **Clase–Responsabilidad–Colaborador** de los componentes principales de ReFind. Cada tarjeta indica qué sabe y qué hace el componente y con qué otros componentes colabora para conseguirlo. Revisadas contra el código de `main` (`218d3b8`) el 07/12/2026.

<!-- indice-inicio -->
## Índice

- [1. Cómo leer las tarjetas](#1-cómo-leer-las-tarjetas)
- [2. Mapa de colaboración](#2-mapa-de-colaboración)
- [3. Tarjetas](#3-tarjetas)
- [4. Recorrido con las tarjetas: reclamar y devolver un objeto](#4-recorrido-con-las-tarjetas-reclamar-y-devolver-un-objeto)
<!-- indice-fin -->

## 1. Cómo leer las tarjetas

ReFind está escrito en JavaScript con módulos. Los servicios no son clases con `class`, sino funciones fábrica (`createPostsService(pool)`) que devuelven un objeto con sus métodos. A efectos de diseño cumplen el papel de una clase: encapsulan datos y comportamiento. Por eso cada tarjeta corresponde a un módulo de [src/](../src/).

- **Responsabilidades:** lo que el componente sabe o hace. Entre paréntesis, los métodos que lo implementan.
- **Colaboradores:** otros componentes de ReFind, tablas de PostgreSQL o librerías a los que recurre.
- Las rutas (*routers*) reciben la petición HTTP, comprueban sesión y CSRF, y delegan en su servicio. Los servicios contienen la lógica y el acceso a datos.

## 2. Mapa de colaboración

```mermaid
flowchart LR
  App --> Config
  App --> Sesion[Session]
  App --> Routers[Routers HTTP]
  Routers --> Seguridad[Security]
  Routers --> AuthService
  Routers --> PasswordResetService
  PasswordResetService --> AuthService
  Routers --> Mailer
  Routers --> PostsService
  PostsService --> PostPrivacy
  Routers --> PostPhotos
  Routers --> ReverseGeocoder
  Routers --> ClaimsService
  ClaimsService --> ClaimAttachments
  ClaimsService --> ActivityService
  Routers --> DeliveryService
  DeliveryService --> DeliveryRules
  DeliveryService --> ActivityService
  DeliveryRules --> ClaimsService
  Routers --> ActivityService
  Routers --> ForumService
  ForumService --> ForumValidation
  Routers --> FriendsService
  Routers --> FriendsAttachments
```

## 3. Tarjetas

### App

[src/app.js](../src/app.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Componer la aplicación Express: middleware, recursos estáticos y routers (`createApp`) | Config, Session, Security |
| Crear el pool de PostgreSQL y cerrarlo al terminar (`close`) | PostgreSQL (`pg`) |
| Mostrar la portada con los últimos hallazgos | PostsService |
| Inyectar el correo y el geocodificador en sus routers | Mailer, ReverseGeocoder |

### Config

[src/config.js](../src/config.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Leer el `.env` del entorno (development, test, e2e) (`readConfig`) | Archivos `.env.*` |
| Validar base, rol, puerto, secreto de sesión, correo y geocodificador, y rechazar configuraciones incoherentes | Zod |

### Session

[src/session.js](../src/session.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Guardar las sesiones en PostgreSQL con cookie segura (`createSessionMiddleware`) | Tabla `session`, express-session, connect-pg-simple |
| Iniciar sesión regenerando el identificador y cerrarla borrándola (`startSession`, `endSession`) | AuthRouter |
| Exigir sesión en las rutas privadas (`requireAuth`) | Routers HTTP |

### Security

[src/auth/security.js](../src/auth/security.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Generar y comprobar el token CSRF de cada sesión (`csrfToken`, `verifyCsrf`) | Session, Routers HTTP |
| Limitar los intentos de acceso a 30 cada 15 minutos (`createAuthLimiter`) | AuthRouter |

### AuthService

[src/auth/service.js](../src/auth/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Registrar cuentas con contraseña en Argon2id (`register`) | Tabla `users`, argon2 |
| Comprobar credenciales (`authenticate`) | argon2 |
| Cambiar la contraseña con la actual (`changePassword`) | argon2 |
| Leer y actualizar el perfil propio (`getProfile`, `updateProfile`) | Tabla `users` |
| Ofrecer el perfil público solo con el nombre de usuario (`getPublicProfile`) | Tabla `users` |

### PasswordResetService

[src/auth/password-reset.js](../src/auth/password-reset.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Crear un enlace de un solo uso que caduca en una hora (`requestReset`) | Tabla `password_reset_tokens` |
| Comprobar si un enlace sigue siendo válido (`isUsable`) | Tabla `password_reset_tokens` |
| Cambiar la contraseña e invalidar sesiones y enlaces pendientes (`resetPassword`) | AuthService (opciones de hash), tablas `users` y `session` |

### Mailer

[src/mail.js](../src/mail.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Enviar el correo de recuperación por consola o SMTP (`createMailer`) | nodemailer, Config, PasswordResetRouter |

### PostsService

[src/posts/service.js](../src/posts/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Publicar un hallazgo con sus datos públicos y privados en una transacción (`create`) | Tablas `found_objects`, `found_object_private`, `found_object_versions` |
| Buscar con filtros conjuntos y páginas de 20 (`search`) | PostPrivacy, PostValidation |
| Mostrar el detalle, con los datos privados solo al autor (`findById`) | PostPrivacy |
| Listar las publicaciones del autor (`listByAuthor`) | Tabla `found_objects` |
| Editar guardando una versión y avisar de cambios públicos (`update`, `versions`) | Tablas `notifications`, `activity_events` |
| Retirar cerrando las reclamaciones abiertas (`withdraw`) | Tabla `claims` |
| Decidir quién puede ver una foto privada, también de versiones anteriores (`canReadPhoto`) | Tablas `found_object_private`, `found_object_versions` |

### PostPrivacy

[src/posts/privacy.js](../src/posts/privacy.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer la lista cerrada de campos públicos de un hallazgo (`PUBLIC_POST_FIELDS`) | PostsService |
| Quitar cualquier dato privado antes de responder (`publicPost`) | PostsService, App |

### PostPhotos

[src/posts/photos.js](../src/posts/photos.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Validar formato, contenido y tamaño de hasta cinco fotos (`parsePhoto`, `PHOTO_MAX_COUNT`) | multer, sharp |
| Guardar y borrar las fotos privadas sin dejar archivos huérfanos (`savePhotos`, `removePhoto`) | Sistema de archivos, PostsRouter |

### ReverseGeocoder

[src/posts/geocoding.js](../src/posts/geocoding.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Obtener una dirección orientativa de unas coordenadas privadas, si hay proveedor configurado (`createReverseGeocoder`) | Proveedor Nominatim propio, Config |
| Limitar las consultas y no registrar coordenadas | PostsRouter |

### ClaimsService

[src/claims/service.js](../src/claims/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Crear una reclamación con sus evidencias y su conversación (`create`) | Tablas `claims`, `claim_evidence`, ClaimAttachments |
| Garantizar una sola reclamación activa por persona y hallazgo | Tabla `claims` (restricciones) |
| Listar las reclamaciones propias de 20 en 20 (`list`) | Tabla `claims` |
| Enviar y leer mensajes de la conversación (`send`, `messages`) | Tablas `claim_messages`, `claim_message_files` |
| Entregar evidencias y archivos solo a los dos participantes (`evidence`, `file`, `assertParticipant`) | ClaimAttachments |
| Registrar el evento y avisar al autor | ActivityService |

### ClaimAttachments

[src/claims/attachments.js](../src/claims/attachments.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Validar hasta tres archivos JPG, PNG, WebP o PDF de hasta 5 MB (`parseAttachments`, `validateAttachment`) | multer, sharp |
| Guardar y borrar los archivos privados (`saveAttachments`, `removeAttachments`) | Sistema de archivos, ClaimsService |

### DeliveryRules

[src/delivery/rules.js](../src/delivery/rules.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Conocer las acciones posibles: aceptar, rechazar, cancelar, confirmar, incidencia y acuerdo (`ACTIONS`) | DeliveryService |
| Decidir si una acción está permitida según el estado y quién la pide (`validateAction`) | ClaimsService (`ClaimError`) |
| Exigir motivo al rechazar, cancelar o abrir una incidencia | DeliveryService |

### DeliveryService

[src/delivery/service.js](../src/delivery/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Ejecutar cada acción sobre una reclamación en una transacción con bloqueo (`act`) | DeliveryRules, tablas `claims` y `found_objects` |
| Reservar el objeto al aceptar y dejar las demás reclamaciones en espera | Tabla `claims` |
| Liberar la reserva al cancelar y devolver las reclamaciones en espera a pendientes | Tabla `found_objects` |
| Completar la devolución con las dos confirmaciones, una sola vez | Tablas `claims` y `found_objects` |
| Gestionar incidencias y acuerdos de anulación | Tabla `claim_incidents` |
| Registrar los eventos y avisar a los afectados | ActivityService |

### ActivityService

[src/activity/service.js](../src/activity/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Registrar eventos y crear los avisos de sus destinatarios (`recordActivity`, `recipients`) | Tablas `activity_events`, `notifications` |
| Listar los avisos propios de 20 en 20 (`notifications`) | Tabla `notifications` |
| Marcar como leído, eliminar uno o eliminar los leídos (`read`, `remove`, `removeRead`) | Tabla `notifications` |
| Mostrar el historial y el resumen del perfil (`history`, `summary`) | Tablas `claims`, `found_objects` |

### ForumService

[src/forum/service.js](../src/forum/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Listar comentarios y respuestas de 20 en 20 y detectar novedades (`list`, `replies`, `latest`, `get`) | Tabla `wall_messages` |
| Publicar comentarios y respuestas, sin responderse a uno mismo (`create`) | ForumValidation |
| Avisar solo al autor del mensaje respondido | Tabla `notifications` |
| Editar con control de revisión y eliminar dejando un marcador (`edit`, `remove`) | Tabla `wall_messages` |
| Guardar un voto por usuario y mensaje, cambiarlo o retirarlo (`vote`) | Tabla `forum_votes` |

### ForumValidation

[src/forum/validation.js](../src/forum/validation.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Validar el texto (1–2000 caracteres), el voto, la revisión y la clave de envío (`body`, `vote`, `revision`, `requestKey`) | ForumService |
| Describir los errores del foro (`ForumError`) | ForumRouter |

### FriendsService

[src/friends/service.js](../src/friends/service.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Buscar usuarios y gestionar solicitudes de amistad (`search`, `sendRequest`, `respond`, `cancel`, `remove`) | Tablas `users`, `friendships` |
| Abrir el chat solo entre amigos (`getConversation`, `getMessages`, `sendMessage`) | Tabla `friendship_messages` |
| Entregar adjuntos solo a los miembros de la conversación (`getAttachmentForUser`) | FriendsAttachments, tabla `friendship_message_attachments` |

### FriendsAttachments

[src/friends/attachments.js](../src/friends/attachments.js)

| Responsabilidades | Colaboradores |
| --- | --- |
| Validar hasta cinco adjuntos: imágenes de hasta 10 MiB y otros formatos de hasta 20 MiB (`validateAttachment`, `MAX_ATTACHMENTS`) | multer, sharp |
| Guardar y borrar los archivos (`saveAttachment`, `removeAttachment`) | Sistema de archivos, FriendsService |

## 4. Recorrido con las tarjetas: reclamar y devolver un objeto

Así colaboran las tarjetas en el flujo principal (HU-16, HU-18, HU-25 y HU-26 del [backlog](Backlog_historias_ReFind.md)):

1. **B reclama** el hallazgo de A. El router comprueba la sesión (**Session**) y el CSRF (**Security**). **ClaimsService** valida las evidencias con **ClaimAttachments**, crea la reclamación y la conversación, y pide a **ActivityService** que avise a A.
2. **A y B conversan.** **ClaimsService** guarda los mensajes y solo se los entrega a ellos dos.
3. **A acepta.** **DeliveryService** pregunta a **DeliveryRules** si A puede aceptar en ese estado. Reserva el objeto, deja en espera las demás reclamaciones y avisa mediante **ActivityService**.
4. **Ambos confirman.** **DeliveryService** marca el objeto como devuelto una sola vez y cierra las otras reclamaciones. Desde entonces **PostsService** ya no lo muestra en la búsqueda pública.
