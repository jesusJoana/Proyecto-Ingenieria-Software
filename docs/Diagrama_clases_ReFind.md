# Diagrama de clases de ReFind

Diagrama de clases UML de ReFind, dibujado a partir del código y del esquema de PostgreSQL de `main` (`735aa17`) el 10/12/2026.

- El **apartado 1** es el diagrama de clases: las clases del sistema con sus atributos, sus operaciones y sus relaciones.
- El **apartado 2** explica cómo está implementada cada clase en el código: qué tabla guarda sus datos y qué servicio hace sus operaciones. Sirve para encontrar cada cosa en el código y para responder a «¿dónde está esto?».

Complementa las [tarjetas CRC](Tarjetas_CRC_ReFind.md) y el [modelo de datos](Diseno_sistema_ReFind.md#61-modelo-vigente) del diseño. Si el código o las migraciones cambian, se actualiza el diagrama en el mismo cambio.

<!-- indice-inicio -->
## Índice

- [1. Diagrama de clases](#1-diagrama-de-clases)
  - [1.1. Relaciones](#11-relaciones)
  - [1.2. Dónde está cada operación](#12-dónde-está-cada-operación)
- [2. Implementación en el código](#2-implementación-en-el-código)
  - [2.1. Cómo leer estos diagramas](#21-cómo-leer-estos-diagramas)
  - [2.2. Hallazgos, reclamaciones y devolución](#22-hallazgos-reclamaciones-y-devolución)
  - [2.3. Cuentas, avisos, foro y amigos](#23-cuentas-avisos-foro-y-amigos)
  - [2.4. Estados](#24-estados)
  - [2.5. Servicios](#25-servicios)
  - [2.6. Correspondencia con el código](#26-correspondencia-con-el-código)
  - [2.7. Qué no aparece](#27-qué-no-aparece)
<!-- indice-fin -->

## 1. Diagrama de clases

Notación UML: `-` atributo privado, `+` operación pública, operación subrayada = de clase (no de un objeto concreto), rombo negro = composición (la parte pertenece a un único todo y no existe sin él), flecha = asociación con su multiplicidad, flecha punteada = la clase usa esa enumeración.

```mermaid
classDiagram
  direction TB

  class Usuario {
    -nombreUsuario: String
    -email: String
    -hashContraseña: String
    -nombre: String
    -apellidos: String
    -organización: String
    -edad: int
    -localidad: String
    -descripción: String
    +registrarse()
    +iniciarSesión(email, contraseña)
    +cerrarSesión()
    +cambiarContraseña(actual, nueva)
    +editarPerfil(datos)
    +verPerfilPúblico(nombreUsuario)
  }

  class EnlaceRecuperacion["EnlaceRecuperación"] {
    -token: String
    -caducaEn: DateTime
    -usadoEn: DateTime
    +solicitar(email)$
    +estáVigente() boolean
    +usar(nuevaContraseña)
  }

  class Hallazgo {
    -tipoObjeto: String
    -categoría: String
    -universidad: String
    -campus: String
    -zonaGeneral: String
    -encontradoDesde: Date
    -encontradoHasta: Date
    -estado: EstadoHallazgo
    -motivoRetirada: String
    +publicar()
    +buscar(filtros)$ List~Hallazgo~
    +verDetalle(usuario)
    +editar(datos)
    +retirar(motivo)
    +verVersiones()
  }

  class DatosPrivados {
    -rasgosDistintivos: String
    -lugarExacto: String
    -lugarDeCustodia: String
    -fotos: List~String~
    -posiciónHallazgo: Coordenadas
    -posiciónCustodia: Coordenadas
    +puedeVer(usuario) boolean
  }

  class VersionHallazgo["VersiónHallazgo"] {
    -número: int
    -datosPúblicos: String
    -datosPrivados: String
  }

  class Reclamacion["Reclamación"] {
    -descripción: String
    -rasgosDistintivos: String
    -lugarDePérdida: String
    -fechaDesconocida: boolean
    -perdidoDesde: Date
    -perdidoHasta: Date
    -informaciónAdicional: String
    -estado: EstadoReclamación
    -motivoDecisión: String
    -autorConfirmó: DateTime
    -reclamanteConfirmó: DateTime
    +enviar(pruebas)
    +aceptar()
    +rechazar(motivo)
    +cancelar(motivo)
    +confirmar(usuario)
    +abrirIncidencia(motivo)
    +enviarMensaje(texto, adjuntos)
  }

  class Prueba {
    -nombreArchivo: String
    -tipo: String
    -tamaño: int
    +descargar(usuario)
  }

  class MensajeReclamacion["MensajeReclamación"] {
    -texto: String
    -fecha: DateTime
  }

  class Incidencia {
    -motivo: String
    -autorAcordó: DateTime
    -reclamanteAcordó: DateTime
    -resueltaEn: DateTime
    +acordarAnulación(usuario)
  }

  class Aviso {
    -leídoEn: DateTime
    +marcarLeído()
    +eliminar()
  }

  class EventoActividad {
    -acción: String
    -detalles: String
    -fecha: DateTime
    +registrar()$
  }

  class MensajeForo {
    -texto: String
    -revisión: int
    -editadoEn: DateTime
    -borradoEn: DateTime
    +publicar()
    +responder(texto)
    +editar(texto)
    +borrar()
    +votar(valor)
  }

  class Voto {
    -valor: int
  }

  class Amistad {
    -estado: EstadoAmistad
    -solicitadaEn: DateTime
    -respondidaEn: DateTime
    +solicitar(usuario)
    +responder(acepta)
    +cancelar()
    +eliminar()
    +enviarMensaje(texto, adjuntos)
  }

  class MensajeAmistad {
    -texto: String
    -fecha: DateTime
  }

  class Adjunto {
    -nombreArchivo: String
    -tipo: String
    -tamaño: int
  }

  class EstadoHallazgo {
    <<enumeration>>
    DISPONIBLE
    RESERVADO
    DEVUELTO
    RETIRADO
  }

  class EstadoReclamacion["EstadoReclamación"] {
    <<enumeration>>
    PENDIENTE
    EN_ESPERA
    ACEPTADA
    COMPLETADA
    RECHAZADA
    CANCELADA
    CERRADA_POR_RETIRADA
    CERRADA_POR_ENTREGA
  }

  class EstadoAmistad {
    <<enumeration>>
    PENDIENTE
    ACEPTADA
    RECHAZADA
  }

  Usuario "1" *-- "0..*" EnlaceRecuperacion : solicita
  Usuario "1" --> "0..*" Hallazgo : publica
  Hallazgo "1" *-- "1" DatosPrivados
  Hallazgo "1" *-- "1..*" VersionHallazgo
  Hallazgo "1" --> "0..*" Reclamacion : recibe
  Usuario "1" --> "0..*" Reclamacion : reclama
  Reclamacion "0..*" --> "0..1" Reclamacion : antecedente
  Reclamacion "1" *-- "0..3" Prueba
  Reclamacion "1" *-- "0..*" MensajeReclamacion
  MensajeReclamacion "1" *-- "0..3" Adjunto
  Reclamacion "1" *-- "0..*" Incidencia
  Hallazgo "1" --> "0..*" EventoActividad : genera
  EventoActividad "0..1" --> "0..*" Aviso : origina
  MensajeForo "0..1" --> "0..*" Aviso : origina
  Usuario "1" --> "0..*" Aviso : recibe
  Usuario "1" --> "0..*" MensajeForo : escribe
  MensajeForo "0..1" --> "0..*" MensajeForo : responde a
  MensajeForo "1" *-- "0..*" Voto
  Usuario "1" --> "0..*" Voto : emite
  Usuario "2" --> "0..*" Amistad : forman
  Amistad "1" *-- "0..*" MensajeAmistad
  MensajeAmistad "1" *-- "0..5" Adjunto
  Hallazgo ..> EstadoHallazgo
  Reclamacion ..> EstadoReclamacion
  Amistad ..> EstadoAmistad
```

### 1.1. Relaciones

| Relación | Multiplicidad | Significado |
| --- | --- | --- |
| Usuario publica Hallazgo | 1 — 0..* | Cada hallazgo tiene un único autor |
| Hallazgo ◆ DatosPrivados | 1 — 1 | Lugar exacto, custodia, rasgos y fotos: solo los ve el autor |
| Hallazgo ◆ VersiónHallazgo | 1 — 1..* | Cada publicación o edición guarda una versión numerada |
| Hallazgo recibe Reclamación | 1 — 0..* | Varias personas pueden reclamar el mismo hallazgo; solo una puede quedar aceptada |
| Usuario reclama Reclamación | 1 — 0..* | Como mucho una reclamación activa por persona y hallazgo, y nunca sobre uno propio |
| Reclamación antecedente Reclamación | 0..* — 0..1 | Al volver a reclamar tras un rechazo, la nueva enlaza con la rechazada |
| Reclamación ◆ Prueba | 1 — 0..3 | Hasta tres archivos (JPG, PNG, WebP o PDF) |
| Reclamación ◆ MensajeReclamación | 1 — 0..* | Conversación privada entre autor y reclamante |
| Reclamación ◆ Incidencia | 1 — 0..* | Para anular una confirmación hace falta el acuerdo de los dos |
| Hallazgo genera EventoActividad → Aviso | 1 — 0..* — 0..* | Cada cambio queda registrado y avisa a quien corresponda |
| MensajeForo responde a MensajeForo | 0..1 — 0..* | Hilos de respuestas del foro |
| MensajeForo ◆ Voto | 1 — 0..* | Un voto (+1 o −1) por usuario y mensaje |
| Usuario forman Amistad | 2 — 0..* | Una amistad une a dos usuarios una sola vez |
| Mensaje ◆ Adjunto | 1 — 0..3 / 0..5 | Cada adjunto pertenece a un único mensaje: hasta 3 en una reclamación y hasta 5 en el chat de amigos |

Los estados de un hallazgo y de una reclamación siguen reglas fijas: por ejemplo, un hallazgo `RESERVADO` tiene exactamente una reclamación `ACEPTADA`. Están explicadas en el [apartado 2.4](#24-estados).

### 1.2. Dónde está cada operación

ReFind está escrito en JavaScript sin la palabra `class`: los datos de cada clase están en una tabla de PostgreSQL y sus operaciones, en un servicio (ver el [apartado 2](#2-implementación-en-el-código)). Esta tabla dice qué función del código hace cada operación del diagrama.

| Operación | Código |
| --- | --- |
| `Usuario.registrarse`, `iniciarSesión`, `cambiarContraseña`, `editarPerfil`, `verPerfilPúblico` | `AuthService.register`, `authenticate`, `changePassword`, `updateProfile`, `getPublicProfile` |
| `Usuario.cerrarSesión` | Ruta `POST /cerrar-sesion` (destruye la sesión) |
| `EnlaceRecuperación.solicitar`, `estáVigente`, `usar` | `PasswordResetService.requestReset`, `isUsable`, `resetPassword` |
| `Hallazgo.publicar`, `buscar`, `verDetalle`, `editar`, `retirar`, `verVersiones` | `PostsService.create`, `search`, `findById`, `update`, `withdraw`, `versions` |
| `DatosPrivados.puedeVer` | `PostsService.canReadPhoto` y `findById` (solo el autor recibe los datos privados) |
| `Reclamación.enviar`, `enviarMensaje` | `ClaimsService.create`, `send` |
| `Prueba.descargar` | `ClaimsService.file` |
| `Reclamación.aceptar`, `rechazar`, `cancelar`, `confirmar`, `abrirIncidencia` | `DeliveryService.act` con la acción `accept`, `reject`, `cancel`, `confirm` o `incident` |
| `Incidencia.acordarAnulación` | `DeliveryService.act` con la acción `agree` |
| `EventoActividad.registrar` | `recordActivity` |
| `Aviso.marcarLeído`, `eliminar` | `ActivityService.read`, `remove` |
| `MensajeForo.publicar`, `responder`, `editar`, `borrar`, `votar` | `ForumService.create` (sin o con mensaje padre), `edit`, `remove`, `vote` |
| `Amistad.solicitar`, `responder`, `cancelar`, `eliminar`, `enviarMensaje` | `FriendsService.sendRequest`, `respond`, `cancel`, `remove`, `sendMessage` |

## 2. Implementación en el código

Los diagramas de este apartado muestran lo mismo que el apartado 1, pero tal como está construido: cada clase de datos con su tabla y sus columnas reales, y las operaciones agrupadas en los servicios que las ejecutan.

### 2.1. Cómo leer estos diagramas

ReFind está escrito en JavaScript con módulos y no usa `class`. Hay dos tipos de clases:

- **Clases de dominio** (apartados 2.2 a 2.4): los conceptos del problema —usuario, hallazgo, reclamación…—. Cada una corresponde a una tabla de PostgreSQL; el estereotipo `<<tabla>>` indica cuál. Se muestran sus atributos principales con el tipo de la base de datos; se omiten las fechas de auditoría (`created_at`, `updated_at`) salvo cuando tienen significado en el negocio.
- **Clases de diseño** (apartado 2.5): los servicios. Son funciones fábrica (`createClaimsService(pool)`) que devuelven un objeto con sus métodos; a efectos de diseño cumplen el papel de una clase. Se muestran sus operaciones públicas, que son las de las [tarjetas CRC](Tarjetas_CRC_ReFind.md).

Notación UML usada:

| Símbolo | Significado | Ejemplo en ReFind |
| --- | --- | --- |
| `A "1" --> "0..*" B` | Asociación con multiplicidad: un A se relaciona con cero o más B | Un usuario publica cero o más hallazgos |
| `A *-- B` | Composición: B pertenece a un único A y no existe sin él | Los datos privados no existen sin su hallazgo |
| `A ..> B` | Dependencia: A usa a B | `DeliveryService` usa `DeliveryRules` |
| `<<enumeration>>` | Lista cerrada de valores | Estados de un hallazgo |
| `+` | Operación pública del servicio | `+act(id, user, action, input)` |

Dos precisiones sobre la notación:

- **Composición sin borrado en cascada.** En ReFind los hallazgos y las reclamaciones no se borran: se retiran o se cierran cambiando su estado, para conservar el historial. Por eso, en la base de datos, las partes (datos privados, versiones, pruebas, mensajes, incidencias) impiden borrar el todo en lugar de borrarse con él. Sí se borran en cascada los votos del foro, los mensajes y adjuntos de una amistad y los enlaces de recuperación de un usuario.
- **Tipos de PostgreSQL.** Los atributos llevan el tipo real de la base de datos (`citext`, `jsonb`, `uuid`…) en lugar de tipos UML genéricos, para que el diagrama sirva también como referencia del esquema.

### 2.2. Hallazgos, reclamaciones y devolución

El recorrido central: una persona publica un hallazgo, otras lo reclaman, el autor acepta una y ambas partes confirman la devolución.

**Archivos fuente:** [migrations/012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js) y siguientes, [src/posts/](../src/posts/), [src/claims/](../src/claims/), [src/delivery/](../src/delivery/). **Historias:** HU-07 a HU-26.

```mermaid
classDiagram
  direction LR

  class User {
    <<tabla users>>
    +id: bigint
    +username: citext
    +email: citext
    +first_name: text
    +last_name: text
    +organization: text
  }

  class FoundObject {
    <<tabla found_objects>>
    +id: bigint
    +category: text
    +object_type: text
    +university: text
    +campus: text
    +general_area: text
    +found_from: date
    +found_until: date
    +status: FoundObjectStatus
    +withdrawal_reason: text
  }

  class FoundObjectPrivate {
    <<tabla found_object_private>>
    +distinguishing_details: text
    +exact_location: text
    +deposit_location: text
    +photo_keys: uuid[]
    +found_latitude: float
    +found_longitude: float
    +custody_latitude: float
    +custody_longitude: float
  }

  class FoundObjectVersion {
    <<tabla found_object_versions>>
    +version: int
    +public_data: jsonb
    +private_data: jsonb
  }

  class Claim {
    <<tabla claims>>
    +id: bigint
    +description: text
    +distinguishing_details: text
    +lost_location: text
    +date_unknown: boolean
    +lost_from: date
    +lost_until: date
    +additional_information: text
    +status: ClaimStatus
    +decision_reason: text
    +author_confirmed_at: timestamp
    +claimant_confirmed_at: timestamp
  }

  class ClaimEvidence {
    <<tabla claim_evidence>>
    +storage_key: uuid
    +original_name: text
    +mime_type: text
    +byte_size: bigint
  }

  class ClaimMessage {
    <<tabla claim_messages>>
    +body: text
    +created_at: timestamp
  }

  class ClaimMessageFile {
    <<tabla claim_message_files>>
    +storage_key: uuid
    +original_name: text
    +mime_type: text
    +byte_size: bigint
  }

  class ClaimIncident {
    <<tabla claim_incidents>>
    +reason: text
    +author_agreed_at: timestamp
    +claimant_agreed_at: timestamp
    +resolved_at: timestamp
  }

  User "1" --> "0..*" FoundObject : publica (autor)
  FoundObject "1" *-- "1" FoundObjectPrivate : datos reservados al autor
  FoundObject "1" *-- "1..*" FoundObjectVersion : conserva versiones
  FoundObject "1" --> "0..*" Claim : recibe
  User "1" --> "0..*" Claim : reclama (reclamante)
  User "1" --> "0..*" Claim : decide (autor)
  Claim "0..*" --> "0..1" Claim : antecedente
  Claim "1" *-- "0..3" ClaimEvidence : acredita
  Claim "1" *-- "0..*" ClaimMessage : conversación
  User "1" --> "0..*" ClaimMessage : envía
  ClaimMessage "1" *-- "0..3" ClaimMessageFile : adjunta
  Claim "1" *-- "0..*" ClaimIncident : incidencias
  User "1" --> "0..*" ClaimIncident : abre
```

Reglas que el diagrama no puede expresar por sí solo (se cumplen en el código y en la base de datos; ver [diseño §6.2](Diseno_sistema_ReFind.md#62-integridad-y-concurrencia)):

- Un hallazgo `reserved` tiene **exactamente una** reclamación `accepted`; uno `returned`, exactamente una `completed`. Lo comprueba el trigger `check_found_workflow` al terminar la transacción, además del índice único `claims_one_recipient`.
- Una persona solo puede tener **una reclamación activa** (`pending`, `waiting` o `accepted`) por hallazgo, y nunca sobre un hallazgo propio.
- `Claim.author` es siempre el autor del hallazgo: se copia al crear la reclamación para que las comprobaciones de permiso no dependan de otra consulta.
- `antecedente` enlaza una reclamación nueva con la que se rechazó antes al mismo hallazgo y a la misma persona; en ese caso `additional_information` es obligatoria.

### 2.3. Cuentas, avisos, foro y amigos

**Archivos fuente:** [migrations/001_create-users.js](../migrations/001_create-users.js), [migrations/007_create-friendships-and-messages.js](../migrations/007_create-friendships-and-messages.js), [migrations/010_create-password-reset-tokens.js](../migrations/010_create-password-reset-tokens.js), [migrations/011_create-message-attachments.js](../migrations/011_create-message-attachments.js), [migrations/015_create-community-forum.js](../migrations/015_create-community-forum.js), [src/auth/](../src/auth/), [src/activity/](../src/activity/), [src/forum/](../src/forum/), [src/friends/](../src/friends/). **Historias:** HU-01 a HU-06, HU-27 a HU-32.

```mermaid
classDiagram
  direction LR

  class User {
    <<tabla users>>
    +id: bigint
    +username: citext
    +email: citext
    +password_hash: text
    +age: smallint
    +description: text
    +locality: text
    +avatar_filename: text
  }

  class PasswordResetToken {
    <<tabla password_reset_tokens>>
    +token_hash: text
    +expires_at: timestamp
    +used_at: timestamp
  }

  class ActivityEvent {
    <<tabla activity_events>>
    +action: text
    +details: jsonb
    +created_at: timestamp
  }

  class Notification {
    <<tabla notifications>>
    +read_at: timestamp
    +created_at: timestamp
  }

  class WallMessage {
    <<tabla wall_messages>>
    +body: text
    +revision: int
    +edited_at: timestamp
    +deleted_at: timestamp
    +request_key: uuid
  }

  class ForumVote {
    <<tabla forum_votes>>
    +value: -1 o 1
  }

  class Friendship {
    <<tabla friendships>>
    +status: FriendshipStatus
    +requested_at: timestamp
    +responded_at: timestamp
  }

  class FriendshipMessage {
    <<tabla friendship_messages>>
    +content: text
    +created_at: timestamp
  }

  class FriendshipMessageAttachment {
    <<tabla friendship_message_attachments>>
    +internal_name: uuid
    +original_name: text
    +mime_type: text
    +size_bytes: bigint
    +attachment_type: text
  }

  class FoundObject {
    <<tabla found_objects>>
  }

  class Claim {
    <<tabla claims>>
  }

  User "1" *-- "0..*" PasswordResetToken : solicita
  FoundObject "1" --> "0..*" ActivityEvent : genera
  Claim "0..1" --> "0..*" ActivityEvent : sobre
  User "1" --> "0..*" ActivityEvent : actor
  ActivityEvent "0..1" --> "0..*" Notification : origina
  WallMessage "0..1" --> "0..*" Notification : origina (respuesta)
  User "1" --> "0..*" Notification : destinatario
  User "1" --> "0..*" WallMessage : escribe
  WallMessage "0..1" --> "0..*" WallMessage : raíz del hilo
  WallMessage "0..1" --> "0..*" WallMessage : responde a
  WallMessage "1" *-- "0..*" ForumVote : recibe
  User "1" --> "0..*" ForumVote : vota
  User "1" --> "0..*" Friendship : solicita
  User "1" --> "0..*" Friendship : recibe
  Friendship "1" *-- "0..*" FriendshipMessage : chat
  User "1" --> "0..*" FriendshipMessage : envía
  FriendshipMessage "1" *-- "0..5" FriendshipMessageAttachment : adjunta
```

- Un aviso tiene **exactamente un origen**: un evento de actividad o una respuesta del foro. Borrar un aviso no borra el evento.
- Una amistad une a dos personas una sola vez: se guarda ordenada (`user_low_id`, `user_high_id`) para que A–B y B–A sean la misma fila.
- Un usuario vota como mucho una vez cada mensaje del foro.
- Un enlace de recuperación es de un solo uso (`used_at`) y caduca (`expires_at`); solo se guarda su hash.

### 2.4. Estados

```mermaid
classDiagram
  direction LR
  class FoundObjectStatus {
    <<enumeration>>
    available
    reserved
    returned
    withdrawn
  }
  class ClaimStatus {
    <<enumeration>>
    pending
    waiting
    accepted
    completed
    rejected
    cancelled
    closed_withdrawn
    closed_delivered
  }
  class FriendshipStatus {
    <<enumeration>>
    pending
    accepted
    rejected
  }
```

| Estado de la reclamación | Significado | Se llega con |
| --- | --- | --- |
| `pending` | Pendiente de que el autor decida | Reclamar; cancelar la reserva de otra |
| `waiting` | En espera: el autor ha aceptado otra | Aceptar otra reclamación del mismo hallazgo |
| `accepted` | Aceptada: el objeto está reservado para esta persona | Aceptar |
| `completed` | Devuelto: las dos partes han confirmado | Segunda confirmación |
| `rejected` | Rechazada con motivo | Rechazar |
| `cancelled` | Reserva cancelada con motivo | Cancelar |
| `closed_withdrawn` | Cerrada porque el autor retiró el hallazgo | Retirar |
| `closed_delivered` | Cerrada porque el objeto se entregó a otra persona | Completar otra reclamación |

### 2.5. Servicios

Cada servicio recibe el `pool` de PostgreSQL al crearse y encapsula las consultas de su subsistema. Las rutas HTTP solo validan la petición y llaman a estos métodos.

**Archivos fuente:** `src/*/service.js`, [src/delivery/rules.js](../src/delivery/rules.js), [src/auth/password-reset.js](../src/auth/password-reset.js), [src/mail.js](../src/mail.js).

```mermaid
classDiagram
  direction TB

  class AuthService {
    <<servicio>>
    +register(data)
    +authenticate(data)
    +changePassword(userId, data)
    +getProfile(userId)
    +updateProfile(userId, data)
    +getPublicProfile(username)
  }
  class PasswordResetService {
    <<servicio>>
    +requestReset(email)
    +isUsable(token)
    +resetPassword(token, newPassword)
  }
  class Mailer {
    <<servicio>>
    +appUrl
    +sendPasswordReset(to, firstName, link)
  }
  class PostsService {
    <<servicio>>
    +create(author, data)
    +search(input, limit)
    +findById(id, viewer)
    +listByAuthor(author)
    +update(id, author, data)
    +withdraw(id, author, reason)
    +versions(id, author)
    +canReadPhoto(id, author, key)
  }
  class ClaimsService {
    <<servicio>>
    +create(objectId, user, data, files)
    +get(id, user)
    +list(user, page)
    +evidence(id, user)
    +messages(id, user, after, before)
    +send(id, user, body, files)
    +file(id, user, key)
  }
  class DeliveryService {
    <<servicio>>
    +details(id, user)
    +act(id, user, action, input)
  }
  class DeliveryRules {
    <<reglas>>
    +ACTIONS
    +validateAction(claim, user, action, reason)
  }
  class ActivityService {
    <<servicio>>
    +recordActivity(db, event)$
    +summary(user)
    +history(user, page)
    +notifications(user, page)
    +read(id, user)
    +remove(id, user)
    +removeRead(user)
  }
  class ForumService {
    <<servicio>>
    +list(user, before)
    +get(user, messageId)
    +replies(user, rootId, after, focus)
    +latest()
    +create(user, text, parentId, key)
    +edit(user, messageId, text, expected)
    +remove(user, messageId, expected)
    +vote(user, messageId, value, expected)
  }
  class FriendsService {
    <<servicio>>
    +search(userId, term)
    +list(userId)
    +sendRequest(userId, targetId)
    +respond(requestId, userId, status)
    +cancel(requestId, userId)
    +remove(userId, friendId)
    +getConversation(userId, friendId)
    +getMessages(friendshipId, afterId)
    +sendMessage(friendshipId, userId, content, attachments)
    +getAttachmentForUser(attachmentId, userId)
  }

  ClaimsService ..> ActivityService : registra eventos
  DeliveryService ..> DeliveryRules : valida la acción
  DeliveryService ..> ActivityService : registra eventos
  AuthService ..> User
  PasswordResetService ..> PasswordResetToken
  PostsService ..> FoundObject
  ClaimsService ..> Claim
  DeliveryService ..> Claim
  DeliveryService ..> ClaimIncident
  ActivityService ..> Notification
  ForumService ..> WallMessage
  FriendsService ..> Friendship

  class User
  class PasswordResetToken
  class FoundObject
  class Claim
  class ClaimIncident
  class Notification
  class WallMessage
  class Friendship
```

Los parámetros son los del código, sin los valores por defecto. `Mailer` no depende de ningún otro servicio: es el router de recuperación quien pide el enlace a `PasswordResetService` y se lo pasa a `Mailer`. `recordActivity` está subrayada (`$`) porque es una función del módulo, no un método del objeto que devuelve `createActivityService`: la usan `ClaimsService` y `DeliveryService` dentro de su propia transacción.

### 2.6. Correspondencia con el código

| Clase | Tabla | Código principal | Tarjeta CRC |
| --- | --- | --- | --- |
| User | `users` | [src/auth/service.js](../src/auth/service.js) | AuthService |
| PasswordResetToken | `password_reset_tokens` | [src/auth/password-reset.js](../src/auth/password-reset.js) | PasswordResetService |
| FoundObject, FoundObjectPrivate, FoundObjectVersion | `found_objects`, `found_object_private`, `found_object_versions` | [src/posts/service.js](../src/posts/service.js), [src/posts/privacy.js](../src/posts/privacy.js) | PostsService, PostPrivacy |
| Claim, ClaimEvidence, ClaimMessage, ClaimMessageFile | `claims`, `claim_evidence`, `claim_messages`, `claim_message_files` | [src/claims/service.js](../src/claims/service.js), [src/claims/attachments.js](../src/claims/attachments.js) | ClaimsService, ClaimAttachments |
| ClaimIncident | `claim_incidents` | [src/delivery/service.js](../src/delivery/service.js), [src/delivery/rules.js](../src/delivery/rules.js) | DeliveryService, DeliveryRules |
| ActivityEvent, Notification | `activity_events`, `notifications` | [src/activity/service.js](../src/activity/service.js) | ActivityService |
| WallMessage, ForumVote | `wall_messages`, `forum_votes` | [src/forum/service.js](../src/forum/service.js) | ForumService |
| Friendship, FriendshipMessage, FriendshipMessageAttachment | `friendships`, `friendship_messages`, `friendship_message_attachments` | [src/friends/service.js](../src/friends/service.js), [src/friends/attachments.js](../src/friends/attachments.js) | FriendsService |

### 2.7. Qué no aparece

- **`session`**: la gestiona `connect-pg-simple`; no es una clase del dominio.
- **`public_found_objects`**: es una vista que filtra los hallazgos públicos, no una entidad nueva.
- **`object_posts`, `object_exchanges` y `user_ratings`**: tablas históricas de las migraciones 004–006 y 008, que se conservan pero ningún recorrido actual usa (ver [diseño §6.1](Diseno_sistema_ReFind.md#61-modelo-vigente)).
- **Rutas, vistas y middleware**: aparecen en las [tarjetas CRC](Tarjetas_CRC_ReFind.md) y en la [arquitectura](Diseno_sistema_ReFind.md#2-arquitectura-y-entorno).
