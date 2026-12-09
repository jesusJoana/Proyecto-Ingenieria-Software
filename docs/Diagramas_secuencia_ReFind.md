# Diagramas de secuencia de ReFind

Secuencias de los cuatro recorridos principales, dibujadas a partir del código de `bb08bb9` el 09/12/2026. Completan la vista estática del [diseño](Diseno_sistema_ReFind.md#2-arquitectura-y-entorno) (arquitectura y modelo de datos) con el orden real de las llamadas entre navegador, rutas Express, servicios, PostgreSQL y archivos. Cada diagrama indica los archivos fuente en que se basa y las historias del [backlog](Backlog_historias_ReFind.md) a las que corresponde.

Los diagramas muestran el camino principal y las salidas de error más relevantes, no todas las validaciones de cada campo. Si el código cambia, se actualiza el diagrama en el mismo cambio.

<!-- indice-inicio -->
## Índice

- [Convenciones](#convenciones)
- [1. Iniciar sesión](#1-iniciar-sesión)
- [2. Publicar un hallazgo con datos privados](#2-publicar-un-hallazgo-con-datos-privados)
- [3. Reclamar un hallazgo y decidir la reclamación](#3-reclamar-un-hallazgo-y-decidir-la-reclamación)
- [4. Reservar y confirmar la devolución](#4-reservar-y-confirmar-la-devolución)
<!-- indice-fin -->

## Convenciones

- **Rutas Express** incluye el middleware de cada ruta: sesión (`express-session` con almacén en PostgreSQL), CSRF (`verifyCsrf`), Multer y validación con Zod.
- **Servicio** es el módulo `service.js` del subsistema. Las consultas son parametrizadas (`$1`, `$2`…) y las mutaciones de varios pasos se hacen en una transacción (`BEGIN` … `COMMIT`/`ROLLBACK`).
- **Avisos** son filas de `activity_events` y `notifications` en PostgreSQL. Ninguno de estos cuatro recorridos envía correo: el correo solo interviene en la recuperación de contraseña (`src/mail.js`).
- Las respuestas 303 son redirecciones tras un POST; 401, 403, 404, 409, 422 y 429 son los códigos que devuelve el código citado.

## 1. Iniciar sesión

La persona abre el formulario, que crea la sesión anónima con su token CSRF, y envía correo y contraseña. Si las credenciales son correctas, la sesión se regenera con un identificador nuevo antes de guardar el usuario.

**Archivos fuente:** [src/auth/routes.js](../src/auth/routes.js) (`GET` y `POST /iniciar-sesion`, `onlyGuest`), [src/auth/service.js](../src/auth/service.js) (`authenticate`), [src/auth/security.js](../src/auth/security.js) (`csrfToken`, `verifyCsrf`, `createAuthLimiter`), [src/auth/validation.js](../src/auth/validation.js) (`loginSchema`), [src/session.js](../src/session.js) (`startSession`), [migrations/001_create-users.js](../migrations/001_create-users.js), [migrations/002_create-session.js](../migrations/002_create-session.js).

**Historias:** HU-02 Iniciar y cerrar sesión.

```mermaid
sequenceDiagram
  autonumber
  participant N as Navegador
  participant R as Rutas Express auth
  participant S as Servicio auth
  participant P as PostgreSQL

  N->>R: GET /iniciar-sesion
  alt ya hay userId en la sesión
    R-->>N: 303 a /
  else visitante
    R->>R: csrfToken genera 32 bytes aleatorios y los guarda en la sesión
    R->>P: express-session guarda la sesión en la tabla session
    R-->>N: 200 formulario con _csrf y cookie refind.sid
  end

  N->>R: POST /iniciar-sesion (email, password, _csrf)
  R->>P: express-session carga la sesión de la cookie
  R->>R: verifyCsrf compara el token (403 si no coincide)
  R->>R: onlyGuest y limitador en memoria por IP (429 tras 30 intentos en 15 min)
  R->>R: loginSchema de Zod valida el formato (422)
  R->>S: authenticate(email, password)
  S->>P: SELECT id, first_name, email, password_hash FROM users WHERE email = $1
  P-->>S: usuario o ninguna fila
  S->>S: argon2.verify con el hash guardado o con un hash ficticio si no existe
  alt correo inexistente o contraseña incorrecta
    S-->>R: null
    R-->>N: 401 formulario con «Correo o contraseña incorrectos.»
  else credenciales correctas
    S-->>R: id, first_name, email (sin hash)
    R->>P: startSession regenera la sesión y borra la anterior
    R->>P: guarda userId en la sesión nueva
    R-->>N: 303 a / con la nueva cookie refind.sid
  end
```

## 2. Publicar un hallazgo con datos privados

El autor envía en un solo formulario los datos públicos, los privados (detalles distintivos, lugar exacto, depósito, posiciones) y hasta cinco fotos. Las fotos se guardan en disco antes de la transacción y se borran si esta falla. Solo el autor recibe después los datos privados.

**Archivos fuente:** [src/posts/routes.js](../src/posts/routes.js) (`GET /publicaciones/nueva`, `POST /publicaciones`, `GET /publicaciones/:id`), [src/posts/service.js](../src/posts/service.js) (`create`, `findById`, `snapshot`, `event`), [src/posts/photos.js](../src/posts/photos.js) (`parsePhoto`, `savePhotos`, `removePhoto`), [src/posts/validation.js](../src/posts/validation.js) (`postSchema`, `PUBLIC_FIELDS`, `PRIVATE_FIELDS`, `POSITION_FIELDS`), [src/posts/privacy.js](../src/posts/privacy.js) (`publicPost`), [migrations/012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js), [migrations/014_add-private-positions.js](../migrations/014_add-private-positions.js), [migrations/016_add-found-photo-gallery.js](../migrations/016_add-found-photo-gallery.js).

**Historias:** HU-07 Publicar un hallazgo, HU-08 Reservar los datos privados al autor, HU-09 Añadir varias fotos privadas, HU-10 Guardar la ubicación privada y la custodia.

```mermaid
sequenceDiagram
  autonumber
  participant N as Navegador del autor
  participant R as Rutas Express posts
  participant F as Archivos storage posts
  participant S as Servicio posts
  participant P as PostgreSQL

  N->>R: GET /publicaciones/nueva
  alt sin sesión
    R-->>N: 303 a /iniciar-sesion
  else con sesión
    R-->>N: 200 formulario con _csrf, partes pública y privada separadas
  end

  N->>R: POST /publicaciones multipart (campos públicos, privados y hasta 5 fotos)
  R->>R: onlyUser exige sesión (303 a /iniciar-sesion)
  R->>R: parsePhoto con Multer en memoria (5 MB por foto, JPG, PNG o WebP)
  R->>R: verifyCsrf (403) y postSchema de Zod
  alt errores de campos o de fotos
    R-->>N: 422 formulario con los valores y los errores
  else datos válidos
    loop cada foto
      R->>R: Sharp comprueba la imagen y la convierte a WebP
      R->>F: escribe UUID.webp en storage/environments/entorno/posts
    end
    R->>S: create(autor, datos, photoKeys)
    S->>P: BEGIN
    S->>P: INSERT INTO found_objects (autor y campos públicos) RETURNING id
    S->>P: INSERT INTO found_object_private (detalles, lugar exacto, depósito, fotos)
    S->>P: UPDATE found_object_private con posiciones de hallazgo y custodia
    S->>P: INSERT INTO found_object_versions (instantánea pública y privada)
    S->>P: INSERT INTO activity_events (published)
    S->>P: COMMIT
    Note over P: Los disparadores diferidos comprueban al confirmar que existe el registro privado y que los estados son coherentes
    alt falla una foto o la transacción
      S->>P: ROLLBACK
      R->>F: borra las fotos nuevas
      R-->>N: 422 si el error es de fotos, error general en otro caso
    else publicado
      S-->>R: id
      R-->>N: 303 a /publicaciones/id
    end
  end

  N->>R: GET /publicaciones/id
  R->>S: findById(id, usuario de la sesión)
  S->>P: SELECT campos públicos de found_objects JOIN users
  opt quien consulta es el autor
    S->>P: SELECT datos privados de found_object_private
  end
  S-->>R: proyección pública (publicPost) y datos privados solo para el autor
  R-->>N: 200 detalle con Cache-Control no-store
```

## 3. Reclamar un hallazgo y decidir la reclamación

Otra persona (B) reclama un hallazgo disponible aportando descripción, detalles y hasta tres adjuntos. El autor (A) acepta o rechaza. Las dos mutaciones bloquean primero el hallazgo y después las reclamaciones, dentro de una transacción. Aceptar reserva el hallazgo y deja en espera el resto de reclamaciones pendientes.

**Archivos fuente:** [src/claims/routes.js](../src/claims/routes.js) (`GET` y `POST /publicaciones/:objectId/reclamar`, `POST /reclamaciones/:id/acciones/:action`), [src/claims/service.js](../src/claims/service.js) (`context`, `create`), [src/claims/attachments.js](../src/claims/attachments.js) (`parseAttachments`, `saveAttachments`, `removeAttachments`), [src/claims/validation.js](../src/claims/validation.js) (`claimSchema`, `ACTIVE_STATUSES`), [src/delivery/service.js](../src/delivery/service.js) (`act`), [src/delivery/rules.js](../src/delivery/rules.js) (`validateAction`), [src/activity/service.js](../src/activity/service.js) (`recordActivity`, `recipients`), [migrations/012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js).

**Historias:** HU-16 Reclamar un hallazgo, HU-17 Reclamar de nuevo con información adicional, HU-18 Aceptar o rechazar una reclamación, HU-25 Reservar el objeto (efecto de aceptar).

```mermaid
sequenceDiagram
  autonumber
  participant B as Navegador del reclamante B
  participant A as Navegador del autor A
  participant R as Rutas Express claims
  participant F as Archivos storage claims
  participant C as Servicio claims
  participant D as Servicio delivery
  participant P as PostgreSQL

  B->>R: GET /publicaciones/id/reclamar
  R->>R: sesión obligatoria (303 a /iniciar-sesion) e identificador válido (404)
  R->>C: context(hallazgo, B)
  C->>P: SELECT id, author_id, status FROM found_objects WHERE id = $1
  C->>P: SELECT última reclamación de B sobre el hallazgo
  alt B es el autor
    C-->>R: 403 No puedes reclamar tu propio hallazgo
  else B ya tiene una reclamación activa
    R-->>B: 303 a /reclamaciones/id de la activa
  else el hallazgo no está disponible
    C-->>R: 409
  else puede reclamar
    R-->>B: 200 formulario, pide información adicional si hubo rechazo o cancelación previa
  end

  B->>R: POST /publicaciones/id/reclamar multipart (descripción, detalles, lugar, fechas, hasta 3 adjuntos)
  R->>R: parseAttachments con Multer, verifyCsrf (403), context y claimSchema de Zod
  alt errores de validación
    R-->>B: 422 formulario con errores
  else datos válidos
    R->>R: valida cada adjunto (extensión y tipo, PDF reconocible, imagen con Sharp)
    R->>F: escribe cada adjunto con nombre UUID
    R->>C: create(hallazgo, B, datos, archivos)
    C->>P: BEGIN
    C->>P: SELECT FROM found_objects WHERE id = $1 FOR UPDATE
    C->>P: SELECT última reclamación de B
    C->>C: repite las comprobaciones con el hallazgo bloqueado (403, 409, 422)
    C->>P: INSERT INTO claims (pending, previous_claim_id si repite)
    Note over P: claims_identity exige hallazgo disponible y antecedente válido. El índice único permite una reclamación activa por persona y hallazgo
    C->>P: INSERT INTO claim_evidence por cada adjunto
    C->>P: INSERT INTO activity_events (claimed)
    C->>P: INSERT INTO notifications para el autor
    C->>P: COMMIT
    alt falla un adjunto o la transacción
      C->>P: ROLLBACK (una clave duplicada 23505 se devuelve como 409)
      R->>F: borra los adjuntos nuevos
      R-->>B: 422 si el adjunto no es válido, página de error con el estado en otro caso
    else reclamación creada
      R-->>B: 303 a /reclamaciones/id
    end
  end

  A->>R: POST /reclamaciones/id/acciones/accept o reject (motivo si rechaza)
  R->>R: sesión, identificador válido y verifyCsrf
  R->>D: act(id, A, acción, motivo)
  D->>P: BEGIN
  D->>P: SELECT object_id, author_id, claimant_id FROM claims WHERE id = $1
  D->>D: assertParticipant (404 a quien no es autor ni reclamante)
  D->>P: SELECT FROM found_objects WHERE id = $1 FOR UPDATE
  D->>P: SELECT todas las reclamaciones del hallazgo ORDER BY id FOR UPDATE
  D->>D: validateAction, solo el autor decide (403), motivo de 1 a 1000 caracteres (422), estado compatible (409)
  alt aceptar una reclamación pending
    D->>D: si el hallazgo ya no está disponible, 409
    D->>P: UPDATE claims SET status accepted
    D->>P: INSERT activity_events (accepted) y notifications para B
    D->>P: UPDATE found_objects SET status reserved
    loop cada otra reclamación pending
      D->>P: UPDATE claims SET status waiting, evento y aviso a su reclamante
    end
  else rechazar una reclamación pending
    D->>P: UPDATE claims SET status rejected, decision_reason
    D->>P: INSERT activity_events (rejected) y notifications para B
  end
  D->>P: COMMIT
  Note over P: Disparador diferido. Un hallazgo reservado tiene exactamente una reclamación aceptada. Índice único de una sola aceptada o completada por hallazgo
  alt error 409 o 422
    D->>P: ROLLBACK
    R-->>A: página de la reclamación con el mensaje de error
  else decisión guardada
    R-->>A: 303 a /reclamaciones/id
  end
```

## 4. Reservar y confirmar la devolución

En el código **no existe una acción «reservar» independiente**: la reserva es el efecto de aceptar una reclamación (diagrama 3), que deja la reclamación en `accepted` y el hallazgo en `reserved`. Desde ahí, autor y reclamante confirman cada uno su parte, en cualquier orden. La segunda confirmación completa la devolución. Sin ninguna confirmación, cualquiera de los dos puede cancelar la reserva con motivo.

**Archivos fuente:** [src/claims/routes.js](../src/claims/routes.js) (`POST /reclamaciones/:id/acciones/:action`), [src/delivery/service.js](../src/delivery/service.js) (`act`), [src/delivery/rules.js](../src/delivery/rules.js) (`validateAction`), [src/activity/service.js](../src/activity/service.js) (`recordActivity`, `recipients`), [migrations/012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js).

**Historias:** HU-25 Reservar el objeto y cancelar la reserva, HU-26 Confirmar la devolución entre ambos. Las incidencias y la anulación por acuerdo (HU-27) usan el mismo `act` y no se dibujan.

```mermaid
sequenceDiagram
  autonumber
  participant A as Navegador del autor A
  participant B as Navegador del reclamante B
  participant R as Rutas Express claims
  participant D as Servicio delivery
  participant P as PostgreSQL

  Note over A,P: Punto de partida, la aceptación del diagrama 3. Reclamación accepted y hallazgo reserved

  opt cancelar la reserva antes de cualquier confirmación
    A->>R: POST /reclamaciones/id/acciones/cancel (motivo)
    R->>D: act(id, A, cancel, motivo)
    D->>P: BEGIN, SELECT identidad, hallazgo FOR UPDATE y reclamaciones FOR UPDATE
    D->>D: validateAction, motivo obligatorio y ninguna confirmación (409 si ya hay una)
    D->>P: UPDATE claims SET status cancelled, decision_reason
    D->>P: UPDATE found_objects SET status available
    D->>P: las reclamaciones waiting vuelven a pending, con evento resumed y aviso
    D->>P: COMMIT
    R-->>A: 303 a /reclamaciones/id
  end

  A->>R: POST /reclamaciones/id/acciones/confirm (confirm=1, cycle)
  R->>R: sesión, verifyCsrf, confirm=1 y cycle válido (422)
  R->>D: act(id, A, confirm, cycle)
  D->>P: BEGIN, SELECT identidad, hallazgo FOR UPDATE y reclamaciones FOR UPDATE
  D->>D: validateAction, estado accepted o completed (409)
  D->>P: SELECT última incidencia resuelta de claim_incidents
  alt cycle no coincide porque se anuló una confirmación
    D-->>R: 409 recargar antes de confirmar
  else primera confirmación
    D->>P: UPDATE claims SET author_confirmed_at = now() (sigue accepted)
    D->>P: INSERT activity_events (author_confirmed) y notifications para B
    D->>P: COMMIT
    R-->>A: 303 a /reclamaciones/id
  end

  B->>R: POST /reclamaciones/id/acciones/confirm (confirm=1, cycle)
  R->>D: act(id, B, confirm, cycle)
  D->>P: BEGIN, SELECT identidad, hallazgo FOR UPDATE y reclamaciones FOR UPDATE
  D->>D: validateAction y comprobación del ciclo como en la primera confirmación
  D->>P: UPDATE claims SET claimant_confirmed_at = now(), status completed
  D->>P: INSERT activity_events (claimant_confirmed) y notifications para A
  D->>P: UPDATE found_objects SET status returned
  D->>P: INSERT activity_events (completed) y notifications para A
  loop cada otra reclamación pending o waiting
    D->>P: UPDATE claims SET status closed_delivered, evento y aviso a su reclamante
  end
  D->>P: COMMIT
  Note over P: CHECK de claims, completed exige las dos confirmaciones. Disparador diferido, returned exige una completada y ninguna activa
  R-->>B: 303 a /reclamaciones/id
```
