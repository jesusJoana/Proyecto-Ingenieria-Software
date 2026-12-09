# Backlog e historias de usuario de ReFind

Backlog del proyecto según el juego de la planificación de XP. Organiza el trabajo en **Épica → Feature → Historia de usuario → Tareas técnicas**. Cada historia tiene criterios de aceptación Dado/Cuando/Entonces, estimación, prioridad, iteración y las pruebas automatizadas que demuestran su funcionamiento. Revisado contra el código de `main` (`218d3b8`) el 07/12/2026.

<!-- indice-inicio -->
## Índice

- [1. Cómo se usa este backlog](#1-cómo-se-usa-este-backlog)
- [2. Estructura: épicas y features](#2-estructura-épicas-y-features)
- [3. Backlog priorizado](#3-backlog-priorizado)
- [4. Plan de iteraciones y velocidad](#4-plan-de-iteraciones-y-velocidad)
- [5. Cobertura de requisitos](#5-cobertura-de-requisitos)
- [6. Historias de usuario](#6-historias-de-usuario)
  - [E1 Cuenta y acceso](#e1-cuenta-y-acceso)
  - [E2 Publicación y consulta de hallazgos](#e2-publicación-y-consulta-de-hallazgos)
  - [E3 Reclamación y verificación](#e3-reclamación-y-verificación)
  - [E4 Comunicación](#e4-comunicación)
  - [E5 Reserva y devolución](#e5-reserva-y-devolución)
  - [E6 Actividad personal y navegación](#e6-actividad-personal-y-navegación)
<!-- indice-fin -->

## 1. Cómo se usa este backlog

**Roles.** Los usuarios de las historias son el *visitante* (sin cuenta), el *usuario* autenticado, el *autor* (quien publica un hallazgo) y el *reclamante* (quien lo reclama). El equipo actúa como desarrollador; la priorización y la aceptación las valida el responsable de aceptación del proyecto.

**Formato de la historia.** «Como *rol*, quiero *acción*, para *beneficio*». Los criterios de aceptación se escriben en Gherkin en español (`Característica`, `Escenario`, `Dado`, `Cuando`, `Entonces`, `Y`), de modo que puedan copiarse a archivos `.feature` de Behave. Cada historia indica el identificador del requisito (RF) de [Requisitos.xlsx](Requisitos.xlsx) que desarrolla.

**Estimación.** En puntos de historia con la serie 1, 2, 3, 5 y 8, por esfuerzo relativo: 1 = cambio trivial; 3 = una pantalla con su lógica y pruebas; 5 = flujo completo con permisos o concurrencia; 8 = se debe dividir. Las historias ya entregadas se estimaron a posteriori, en esta revisión, para calcular la velocidad de cada iteración; las pendientes se estiman antes de implementarlas.

**Prioridad.** Se hereda del requisito principal en el catálogo: **Alta**, **Media** o **Baja**. FOR y AMI tienen prioridad «Por definir» en el catálogo; aquí se propone Media para FOR y Baja para AMI (marcadas con \*), pendientes de validar.

**Estados.** *Entregada* = implementada en `main` con sus pruebas automatizadas superadas; *Pendiente* = planificada y sin integrar en `main`. «Entregada» no sustituye la aceptación final registrada en [Pruebas del sistema §7.5](Pruebas_sistema_ReFind.md#75-registro-de-aceptación).

**Definición de terminado.** Una historia está terminada cuando: (1) todos sus escenarios se cumplen en la aplicación; (2) tiene pruebas unitarias o de integración y, si tiene interfaz, una E2E; (3) `npm test` y `npm run test:e2e` pasan; (4) la especificación y este backlog están actualizados; (5) el cambio está integrado en `main`.

## 2. Estructura: épicas y features

Las épicas corresponden a los subsistemas de la [especificación](Especificacion_sistema_ReFind.md#3-organización-en-subsistemas).

| Épica | Feature | Historias |
| --- | --- | --- |
| **E1 Cuenta y acceso** | F1.1 Registro y sesión | HU-01, HU-02 |
| | F1.2 Contraseña | HU-03, HU-04, HU-32 |
| | F1.3 Perfil | HU-05, HU-06 |
| **E2 Publicación y consulta de hallazgos** | F2.1 Publicar un hallazgo | HU-07, HU-08, HU-09, HU-10 |
| | F2.2 Consultar y buscar | HU-11, HU-12, HU-13, HU-31 |
| | F2.3 Gestionar mis publicaciones | HU-14, HU-15 |
| **E3 Reclamación y verificación** | F3.1 Reclamar un hallazgo | HU-16, HU-17 |
| | F3.2 Verificar la propiedad | HU-18 |
| **E4 Comunicación** | F4.1 Chat de reclamación | HU-19, HU-20 |
| | F4.2 Foro de la comunidad | HU-21, HU-22, HU-23 |
| | F4.3 Amigos y mensajes | HU-24 |
| **E5 Reserva y devolución** | F5.1 Reserva | HU-25 |
| | F5.2 Devolución | HU-26, HU-27 |
| **E6 Actividad personal y navegación** | F6.1 Avisos | HU-28 |
| | F6.2 Mi actividad | HU-29 |
| | F6.3 Navegación y dispositivos | HU-30 |

## 3. Backlog priorizado

Ordenado por iteración y, dentro de cada una, por prioridad.

| ID | Historia | Épica / Feature | Requisitos | Prioridad | Puntos | Iteración | Estado |
| --- | --- | --- | --- | --- | --- | --- | --- |
| HU-01 | Registrarme | E1 / F1.1 | RF1, DOC16 | Alta | 3 | It. 1 | Entregada |
| HU-02 | Iniciar y cerrar sesión | E1 / F1.1 | RF2, RF3 | Alta | 2 | It. 1 | Entregada |
| HU-03 | Cambiar mi contraseña | E1 / F1.2 | RF4 | Media | 2 | It. 1 | Entregada |
| HU-05 | Consultar y editar mi perfil | E1 / F1.3 | RF5, RF6 | Media | 3 | It. 1 | Entregada |
| HU-04 | Recuperar mi contraseña por correo | E1 / F1.2 | RF4 | Media | 5 | It. 2 | Entregada |
| HU-13 | Ver hallazgos en el mapa por zonas | E2 / F2.2 | RF21 | Baja | 3 | It. 2 | Entregada |
| HU-24 | Hacer amigos y chatear con ellos | E4 / F4.3 | AMI | Baja\* | 5 | It. 2 | Entregada |
| HU-07 | Publicar un hallazgo | E2 / F2.1 | RF8, DOC16 | Alta | 5 | I05 | Entregada |
| HU-08 | Reservar los datos privados al autor | E2 / F2.1 | RF8, RF3 | Alta | 5 | I05 | Entregada |
| HU-11 | Consultar hallazgos sin cuenta | E2 / F2.2 | RF9, RF21 | Alta | 3 | I05 | Entregada |
| HU-12 | Buscar con filtros | E2 / F2.2 | RF10 | Alta | 3 | I05 | Entregada |
| HU-14 | Editar mi hallazgo con versiones | E2 / F2.3 | RF22 | Media | 5 | I05 | Entregada |
| HU-15 | Retirar mi hallazgo | E2 / F2.3 | RF23 | Baja | 3 | I05 | Entregada |
| HU-16 | Reclamar un hallazgo | E3 / F3.1 | RF13 | Media | 5 | I06 | Entregada |
| HU-17 | Reclamar de nuevo con información adicional | E3 / F3.1 | RF13 | Media | 3 | I06 | Entregada |
| HU-20 | Ver mis conversaciones | E4 / F4.1 | RF26 | Media | 2 | I06 | Entregada |
| HU-19 | Conversar en privado sobre una reclamación | E4 / F4.1 | RF15 | Baja | 5 | I06 | Entregada |
| HU-06 | Mostrar solo mi nombre de usuario a otros | E1 / F1.3 | RF5, RF3 | Alta | 2 | I07 | Entregada |
| HU-10 | Guardar la ubicación privada y la custodia | E2 / F2.1 | RF8, RF21, RF22 | Alta | 5 | I07 | Entregada |
| HU-18 | Aceptar o rechazar una reclamación | E3 / F3.2 | RF14, RF25 | Alta | 3 | I07 | Entregada |
| HU-25 | Reservar el objeto y cancelar la reserva | E5 / F5.1 | RF17, RF25 | Media | 5 | I07 | Entregada |
| HU-26 | Confirmar la devolución entre ambos | E5 / F5.2 | RF24, RF17 | Media | 5 | I07 | Entregada |
| HU-27 | Registrar una incidencia en la devolución | E5 / F5.2 | RF24, RF25 | Media | 3 | I07 | Entregada |
| HU-28 | Recibir y gestionar mis avisos | E6 / F6.1 | RF16 | Baja | 3 | I07 | Entregada |
| HU-09 | Añadir varias fotos privadas | E2 / F2.1 | RF8 | Alta | 3 | I08 | Entregada |
| HU-30 | Navegar por la aplicación también en el móvil | E6 / F6.3 | RF19, RF20 | Alta | 3 | I08 | Entregada |
| HU-21 | Comentar y responder en el foro | E4 / F4.2 | FOR, RF16 | Media\* | 5 | I08 | Entregada |
| HU-23 | Editar y eliminar mis mensajes del foro | E4 / F4.2 | FOR | Media\* | 3 | I08 | Entregada |
| HU-29 | Seguir mis publicaciones y reclamaciones | E6 / F6.2 | RF18 | Media | 3 | I08 | Entregada |
| HU-22 | Valorar mensajes del foro | E4 / F4.2 | FOR | Media\* | 2 | I08 | Entregada |
| HU-32 | Recibir el correo de recuperación real | E1 / F1.2 | RF4 | Media | 3 | I09 | Entregada |
| HU-31 | Entender la referencia pública del mapa | E2 / F2.2 | RF21, DOC16 | Baja | 3 | I09 | Pendiente |

## 4. Plan de iteraciones y velocidad

La velocidad es la suma de puntos de las historias entregadas en cada iteración. Se usa para planificar la siguiente sin comprometer más puntos de los que el equipo entrega.

| Iteración | Fechas | Objetivo | Historias | Puntos | Entrega |
| --- | --- | --- | --- | --- | --- |
| It. 0 | 17/09–30/09/2026 | Preparación del entorno, requisitos y manuales | — (tareas técnicas P01–P02) | 0 | Entorno y documentación |
| It. 1 | 01/10–08/10/2026 | Cuenta de usuario | HU-01, HU-02, HU-03, HU-05 | 10 | Cuentas, sesión y perfil |
| It. 2 | 21/10–28/10/2026 | Primera versión pública | HU-04, HU-13, HU-24 | 13 | `v1.0.0` |
| I05 | 09/11/2026 | Publicación y búsqueda con privacidad | HU-07, HU-08, HU-11, HU-12, HU-14, HU-15 | 24 | `67b7c41` |
| I06 | 09/11/2026 | Reclamaciones y chat privado | HU-16, HU-17, HU-19, HU-20 | 15 | `06d577d` |
| I07 | 09/11–10/11/2026 | Devolución, estados, avisos y ubicación privada | HU-06, HU-10, HU-18, HU-25, HU-26, HU-27, HU-28 | 26 | `7528238`, `55cb5ef` |
| I08 | 29/11/2026 | Foro, Mi actividad, galería e interfaz | HU-09, HU-21, HU-22, HU-23, HU-29, HU-30 | 19 | `7685728`, `149529a`, `218d3b8` |
| I09 | En curso (desde 07/12/2026) | Aceptación, correo real y mejoras de mapa | HU-31, HU-32 | 6 (3 entregados) | `ca8bad4` (HU-32) |

**Total entregado:** 110 puntos en 31 historias. **Pendiente:** 3 puntos en 1 historia (HU-31). La iteración 0 no tiene historias porque solo preparó el entorno.

La velocidad media de las iteraciones I05–I08 es de 21 puntos. I09 compromete 6 puntos, muy por debajo de ella, y deja capacidad para la aceptación final, los pendientes de proceso y las tareas residuales R01–R16 de la hoja Planning.

## 5. Cobertura de requisitos

Cada requisito del catálogo y las historias que lo cubren.

| Requisito | Prioridad | Historias |
| --- | --- | --- |
| RF1 Registro de usuario | Alta | HU-01 |
| RF2 Inicio y cierre de sesión | Alta | HU-02 |
| RF3 Persistencia, seguridad y privacidad | Alta | HU-02, HU-06, HU-08 |
| RF4 Recuperación y cambio de contraseña | Media | HU-03, HU-04, HU-32 |
| RF5 Perfil de usuario | Media | HU-05, HU-06 |
| RF6 Edición del perfil | Media | HU-05 |
| RF8 Publicación de objeto encontrado | Alta | HU-07, HU-08, HU-09, HU-10 |
| RF9 Visualización de hallazgos | Alta | HU-11 |
| RF10 Búsqueda y filtros | Alta | HU-12 |
| RF13 Reclamación del objeto | Media | HU-16, HU-17 |
| RF14 Verificación del propietario | Alta | HU-18 |
| RF15 Chat privado | Baja | HU-19 |
| RF16 Notificaciones | Baja | HU-21, HU-28 |
| RF17 Estado del objeto | Media | HU-25, HU-26 |
| RF18 Seguimiento de publicaciones y reclamaciones | Media | HU-29 |
| RF19 Menú y navegación | Alta | HU-30 |
| RF20 Adaptación a dispositivos | Baja | HU-30 |
| RF21 Detalle del hallazgo | Baja | HU-10, HU-11, HU-13, HU-31 |
| RF22 Edición del hallazgo | Media | HU-10, HU-14 |
| RF23 Retirada del hallazgo | Baja | HU-15 |
| RF24 Confirmación de devolución | Media | HU-26, HU-27 |
| RF25 Estado de la reclamación | Baja | HU-18, HU-25, HU-27 |
| RF26 Listado de conversaciones | Media | HU-20 |
| FOR Foro de la comunidad | Por definir | HU-21, HU-22, HU-23 |
| AMI Amigos y mensajes | Por definir | HU-24 |
| DOC16 Validación y fiabilidad | Por definir | HU-01, HU-07, HU-31 |
| DOC18 Rendimiento y capacidad | Por definir | Ninguna: faltan los umbrales (ACE-014 bloqueado) |
| DOC21 Verificación y condiciones de desarrollo | Por definir | Ninguna: condición del proceso, no del usuario; se cumple con la definición de terminado |

## 6. Historias de usuario

En cada historia, «Pruebas» enlaza las pruebas automatizadas que verifican sus escenarios. «Tareas técnicas» descompone la historia en el trabajo de base de datos, lógica, interfaz y pruebas.

### E1 Cuenta y acceso

#### F1.1 Registro y sesión

##### HU-01 Registrarme

**Como** visitante, **quiero** crear una cuenta con mi nombre de usuario, correo y contraseña, **para** poder publicar y reclamar hallazgos.

RF1, DOC16 · Prioridad Alta · 3 puntos · It. 1 · Entregada

```gherkin
Característica: HU-01 Registro de usuario

  Escenario: Registro con datos válidos
    Dado que soy un visitante sin cuenta
    Cuando me registro con un nombre de usuario, un correo y una contraseña válidos
    Entonces se crea mi cuenta con la contraseña guardada como hash
    Y no se inicia sesión automáticamente

  Escenario: Correo o nombre de usuario ya registrados
    Dado que ya existe una cuenta con mi correo
    Cuando intento registrarme con ese mismo correo
    Entonces veo un error en el formulario
    Y no se crea otra cuenta

  Escenario: Datos inválidos
    Dado que estoy en el formulario de registro
    Cuando envío una contraseña de menos de 12 caracteres o una confirmación distinta
    Entonces veo los errores junto a cada campo para corregirlos
    Y no se guarda ninguna cuenta
```

**Tareas técnicas**
- BD: tabla `users` con usuario y correo únicos sin distinguir mayúsculas ([001_create-users.js](../migrations/001_create-users.js)).
- Lógica: validación de límites y hash Argon2id ([auth/validation.js](../src/auth/validation.js), [auth/service.js](../src/auth/service.js)).
- Interfaz: formulario de registro con errores por campo ([auth.ejs](../views/auth.ejs), [auth/routes.js](../src/auth/routes.js)).

**Pruebas:** [auth.test.js:57](../tests/integration/auth.test.js#L57), [auth.test.js:238](../tests/integration/auth.test.js#L238), [auth.test.js:264](../tests/integration/auth.test.js#L264), [auth.test.js:291](../tests/integration/auth.test.js#L291), E2E [auth.spec.js:64](../tests/e2e/auth.spec.js#L64), [auth.spec.js:149](../tests/e2e/auth.spec.js#L149).

##### HU-02 Iniciar y cerrar sesión

**Como** usuario registrado, **quiero** iniciar y cerrar sesión, **para** acceder a mis funciones de forma segura.

RF2, RF3 · Prioridad Alta · 2 puntos · It. 1 · Entregada

```gherkin
Característica: HU-02 Inicio y cierre de sesión

  Escenario: Credenciales correctas
    Dado que tengo una cuenta
    Cuando inicio sesión con mi correo y mi contraseña
    Entonces accedo a la aplicación con mi sesión guardada

  Escenario: Credenciales incorrectas
    Dado que estoy en la pantalla de acceso
    Cuando introduzco una cuenta inexistente o una contraseña errónea
    Entonces veo un mensaje genérico que no indica qué dato ha fallado
    Y no accedo a la aplicación

  Escenario: Cerrar sesión
    Dado que he iniciado sesión
    Cuando cierro sesión
    Entonces la sesión se elimina del servidor y de mi navegador
```

**Tareas técnicas**
- BD: tabla de sesiones en PostgreSQL ([002_create-session.js](../migrations/002_create-session.js)).
- Seguridad: sesión con cookie segura, CSRF y límite de intentos ([session.js](../src/session.js), [auth/security.js](../src/auth/security.js)).
- Interfaz: acceso y cierre desde la cabecera ([auth.ejs](../views/auth.ejs), [site-header.ejs](../views/partials/site-header.ejs)).

**Pruebas:** [auth.test.js:324](../tests/integration/auth.test.js#L324), [auth.test.js:386](../tests/integration/auth.test.js#L386), [session.test.js:126](../tests/integration/session.test.js#L126), [session.test.js:142](../tests/integration/session.test.js#L142), E2E [auth.spec.js:64](../tests/e2e/auth.spec.js#L64), [auth.spec.js:180](../tests/e2e/auth.spec.js#L180).

#### F1.2 Contraseña

##### HU-03 Cambiar mi contraseña

**Como** usuario, **quiero** cambiar mi contraseña desde Mi cuenta, **para** mantener mi cuenta segura.

RF4 · Prioridad Media · 2 puntos · It. 1 · Entregada

```gherkin
Característica: HU-03 Cambio de contraseña

  Escenario: Cambio con la contraseña actual correcta
    Dado que he iniciado sesión
    Cuando cambio mi contraseña indicando la actual y confirmando la nueva
    Entonces puedo entrar con la nueva contraseña
    Y la anterior deja de servir

  Escenario: Contraseña actual incorrecta
    Dado que he iniciado sesión
    Cuando intento cambiar la contraseña con una actual errónea
    Entonces veo un error
    Y mi contraseña no cambia
```

**Tareas técnicas**
- Lógica: comprobación de la contraseña actual y nuevo hash ([auth/service.js](../src/auth/service.js)).
- Interfaz: formulario en Mi cuenta ([password.ejs](../views/password.ejs)).

**Pruebas:** [account.test.js:77](../tests/integration/account.test.js#L77), [account.test.js:128](../tests/integration/account.test.js#L128), E2E [account.spec.js:44](../tests/e2e/account.spec.js#L44).

##### HU-04 Recuperar mi contraseña por correo

**Como** usuario que ha olvidado su contraseña, **quiero** recibir un enlace para restablecerla, **para** volver a entrar en mi cuenta.

RF4 · Prioridad Media · 5 puntos · It. 2 · Entregada

```gherkin
Característica: HU-04 Recuperación de contraseña

  Escenario: Solicitar el enlace
    Dado que estoy en «¿Has olvidado tu contraseña?»
    Cuando indico un correo, exista o no una cuenta con él
    Entonces veo la misma respuesta en ambos casos

  Escenario: Restablecer con un enlace válido
    Dado que he recibido un enlace de recuperación
    Cuando lo abro y escribo una contraseña nueva válida
    Entonces puedo entrar con la nueva contraseña

  Escenario: Reutilizar el enlace
    Dado que ya he usado mi enlace de recuperación
    Cuando intento usarlo otra vez
    Entonces el enlace se rechaza
```

**Tareas técnicas**
- BD: tokens de un solo uso con caducidad de una hora ([010_create-password-reset-tokens.js](../migrations/010_create-password-reset-tokens.js)).
- Lógica: solicitud y restablecimiento, invalidando sesiones ([password-reset.js](../src/auth/password-reset.js)).
- Correo: envío por consola o SMTP ([mail.js](../src/mail.js)).
- Interfaz: [password-forgot.ejs](../views/password-forgot.ejs), [password-reset.ejs](../views/password-reset.ejs).

**Pruebas:** [password-reset.test.js:103](../tests/integration/password-reset.test.js#L103), [password-reset.test.js:171](../tests/integration/password-reset.test.js#L171), [password-reset.test.js:200](../tests/integration/password-reset.test.js#L200), E2E [password-reset.spec.js:59](../tests/e2e/password-reset.spec.js#L59). Aceptación con Behave (los tres escenarios): [HU-04_recuperar_contrasena.feature](../features/HU-04_recuperar_contrasena.feature).

##### HU-32 Recibir el correo de recuperación real

**Como** usuario, **quiero** recibir el enlace de recuperación en mi bandeja de entrada, **para** no depender de que alguien lo copie de la consola del servidor.

RF4 · Prioridad Media · 3 puntos · I09 · Entregada

```gherkin
Característica: HU-32 Envío real del correo de recuperación

  Escenario: Envío por SMTP configurado
    Dado que el servidor tiene configurado un servidor SMTP real
    Cuando solicito recuperar la contraseña de mi cuenta
    Entonces recibo en mi correo un enlace válido de un solo uso

  Escenario: Fallo del servidor de correo
    Dado que el servidor SMTP no está disponible
    Cuando solicito recuperar la contraseña
    Entonces veo la misma respuesta genérica
    Y el fallo queda registrado sin mostrar detalles internos
```

**Tareas técnicas**
- Configuración: proveedor Gmail (cuenta del equipo con contraseña de aplicación), `requireTLS` en el puerto 587 y variables documentadas en el [Anexo B del manual de entorno](Manual_entorno_ReFind.md#anexo-b-correo-real-por-smtp-en-desarrollo-opcional) y en `.env.example` (ACE-016).
- Comprobación: `npm run check:mail` ([check-mail.js](../scripts/check-mail.js)) verifica conexión, cifrado y credenciales sin enviar correo.
- Pruebas: escenario de fallo con un correo simulado que falla como un servidor SMTP caído, y comprobación manual con un correo real.

**Pruebas:** integradas en `main` con la pull request #2 (`ca8bad4`): [mail.test.js:128](../tests/unit/mail.test.js#L128) (cifrado en 587 y 465), [check-mail.test.js:26](../tests/unit/check-mail.test.js#L26) (comprobación de la configuración), [password-reset-smtp-failure.test.js:48](../tests/integration/password-reset-smtp-failure.test.js#L48) (escenario «Fallo del servidor de correo»). Envío real verificado a mano: [HU-32-2026-12-07](../tests/evidence/HU-32-2026-12-07.md). Escenarios en Behave como `@manual`: [HU-32_correo_real.feature](../features/HU-32_correo_real.feature).

#### F1.3 Perfil

##### HU-05 Consultar y editar mi perfil

**Como** usuario, **quiero** ver y editar mi perfil y mi foto, **para** mantener mis datos al día.

RF5, RF6 · Prioridad Media · 3 puntos · It. 1 · Entregada

```gherkin
Característica: HU-05 Perfil propio

  Escenario: Editar mis datos
    Dado que he iniciado sesión
    Cuando cambio mi nombre, mi localidad o mi descripción con valores válidos
    Entonces los cambios se guardan y se muestran en mi perfil

  Escenario: Foto de perfil
    Dado que he iniciado sesión
    Cuando subo una foto JPG, PNG o WebP de hasta 5 MiB
    Entonces se guarda como mi foto de perfil
    Y puedo quitarla después

  Escenario: Sin sesión
    Dado que no he iniciado sesión
    Cuando intento abrir mi perfil
    Entonces se me lleva a la pantalla de acceso
```

**Tareas técnicas**
- Lógica: lectura y actualización del perfil con las reglas del registro ([auth/service.js](../src/auth/service.js)).
- Archivos: normalización de la foto a WebP ([auth/routes.js](../src/auth/routes.js)).
- Interfaz: [profile.ejs](../views/profile.ejs), [profile-edit.ejs](../views/profile-edit.ejs).

**Pruebas:** [auth.test.js:78](../tests/integration/auth.test.js#L78), [auth.test.js:153](../tests/integration/auth.test.js#L153), [account.test.js:66](../tests/integration/account.test.js#L66).

##### HU-06 Mostrar solo mi nombre de usuario a otros

**Como** usuario, **quiero** que los demás solo vean mi nombre de usuario, **para** proteger mis datos personales.

RF5, RF3 · Prioridad Alta · 2 puntos · I07 · Entregada

```gherkin
Característica: HU-06 Privacidad del perfil

  Escenario: Otra persona consulta mi perfil
    Dado que tengo nombre, correo y foto en mi perfil
    Cuando otra persona consulta mi perfil público o busca por mi correo
    Entonces solo ve mi nombre de usuario
    Y mi correo no permite encontrarme

  Escenario: Acceso a mi foto de perfil
    Dado que tengo una foto de perfil
    Cuando otra persona o un visitante intenta abrir su dirección
    Entonces el acceso se bloquea
```

**Tareas técnicas**
- Lógica: perfil público limitado al nombre de usuario ([auth/service.js](../src/auth/service.js)).
- Seguridad: bloqueo de la foto para terceros ([avatar-privacy.js](../src/auth/avatar-privacy.js)).
- Interfaz: [public-profile.ejs](../views/public-profile.ejs).

**Pruebas:** [profile-privacy.test.js:19](../tests/integration/profile-privacy.test.js#L19), [profile-privacy.test.js:52](../tests/integration/profile-privacy.test.js#L52).

### E2 Publicación y consulta de hallazgos

#### F2.1 Publicar un hallazgo

##### HU-07 Publicar un hallazgo

**Como** usuario que ha encontrado un objeto, **quiero** publicarlo con sus datos generales, **para** que su propietario pueda encontrarlo.

RF8, DOC16 · Prioridad Alta · 5 puntos · I05 · Entregada

```gherkin
Característica: HU-07 Publicación de un hallazgo

  Escenario: Publicación válida
    Dado que he iniciado sesión
    Cuando publico un hallazgo con categoría, tipo, universidad, campus, zona, fecha y detalles distintivos
    Entonces se crea el hallazgo con un título generado a partir del tipo y el campus
    Y yo quedo como autor según mi sesión

  Escenario: Errores del formulario
    Dado que estoy publicando un hallazgo
    Cuando envío el formulario con un campo obligatorio vacío
    Entonces veo el error en ese campo
    Y se conservan los valores que ya había escrito

  Escenario: Sin sesión
    Dado que soy un visitante
    Cuando intento publicar un hallazgo
    Entonces se me pide iniciar sesión

  Escenario: No se publican pérdidas
    Dado que he iniciado sesión
    Cuando intento publicar un objeto perdido
    Entonces no se crea la publicación
```

**Tareas técnicas**
- BD: tablas `found_objects` y `found_object_private` ([012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).
- Lógica: validación y alta atómica ([posts/validation.js](../src/posts/validation.js), [posts/service.js](../src/posts/service.js)).
- Interfaz: formulario de alta ([post-new.ejs](../views/post-new.ejs), [posts/routes.js](../src/posts/routes.js)).

**Pruebas:** [posts.test.js:25](../tests/integration/posts.test.js#L25), [posts.test.js:30](../tests/integration/posts.test.js#L30), [posts.test.js:81](../tests/integration/posts.test.js#L81), E2E [posts.spec.js:17](../tests/e2e/posts.spec.js#L17), [posts.spec.js:130](../tests/e2e/posts.spec.js#L130). Aceptación con Behave (los cuatro escenarios): [HU-07_publicar_hallazgo.feature](../features/HU-07_publicar_hallazgo.feature).

##### HU-08 Reservar los datos privados al autor

**Como** autor, **quiero** que los detalles distintivos, las fotos y el lugar exacto solo los vea yo, **para** poder comprobar quién es el verdadero propietario.

RF8, RF3 · Prioridad Alta · 5 puntos · I05 · Entregada

```gherkin
Característica: HU-08 Datos privados del hallazgo

  Escenario: Otra persona consulta mi hallazgo
    Dado que he publicado un hallazgo con detalles distintivos y foto
    Cuando un visitante u otra cuenta consulta el detalle, la lista, el mapa o la portada
    Entonces no recibe ninguno de los datos privados

  Escenario: Acceso a la foto privada
    Dado que he publicado un hallazgo con foto
    Cuando otra persona intenta abrir la dirección de la foto
    Entonces el acceso se deniega
    Y yo sí puedo verla
```

**Tareas técnicas**
- Lógica: proyección pública con lista cerrada de campos ([posts/privacy.js](../src/posts/privacy.js)).
- Archivos: almacenamiento privado de fotos ([posts/photos.js](../src/posts/photos.js)).
- Seguridad: descarga de la foto solo para el autor ([posts/routes.js](../src/posts/routes.js)).

**Pruebas:** [posts.test.js:58](../tests/integration/posts.test.js#L58), [posts.test.js:123](../tests/integration/posts.test.js#L123), [migrations.test.js:91](../tests/integration/migrations.test.js#L91), E2E [posts.spec.js:17](../tests/e2e/posts.spec.js#L17). Aceptación con Behave (los dos escenarios): [HU-08_datos_privados.feature](../features/HU-08_datos_privados.feature).

##### HU-09 Añadir varias fotos privadas

**Como** autor, **quiero** añadir hasta cinco fotos privadas y quitar las que no quiera, **para** tener más detalles con los que verificar la propiedad.

RF8 · Prioridad Alta · 3 puntos · I08 · Entregada

```gherkin
Característica: HU-09 Galería de fotos privadas

  Escenario: Añadir y quitar fotos
    Dado que estoy publicando o editando mi hallazgo
    Cuando añado varias fotos y quito una con la ×
    Entonces se guardan solo las fotos que he dejado

  Escenario: Límite de fotos
    Dado que mi hallazgo ya tiene cinco fotos
    Cuando intento añadir otra
    Entonces se rechaza sin cambios parciales

  Escenario: Las versiones conservan sus fotos
    Dado que he editado las fotos de mi hallazgo
    Cuando consulto sus versiones anteriores
    Entonces cada versión conserva sus fotos, visibles solo para mí
```

**Tareas técnicas**
- BD: galería de hasta cinco fotos ([016_add-found-photo-gallery.js](../migrations/016_add-found-photo-gallery.js)).
- Lógica: guardado por lotes sin dejar archivos huérfanos ([posts/photos.js](../src/posts/photos.js)).
- Interfaz: previsualización y botón × ([post-photos.js](../public/js/post-photos.js)).

**Pruebas:** [posts-manage.test.js:365](../tests/integration/posts-manage.test.js#L365), [posts-manage.test.js:387](../tests/integration/posts-manage.test.js#L387), [posts-manage.test.js:405](../tests/integration/posts-manage.test.js#L405), E2E [posts-manage.spec.js:91](../tests/e2e/posts-manage.spec.js#L91).

##### HU-10 Guardar la ubicación privada y la custodia

**Como** autor, **quiero** marcar dónde encontré el objeto y dónde lo guardo ahora, **para** recordarlo sin que nadie más lo sepa.

RF8, RF21, RF22 · Prioridad Alta · 5 puntos · I07 · Entregada

```gherkin
Característica: HU-10 Ubicación privada y custodia

  Escenario: Usar mi ubicación actual
    Dado que estoy publicando un hallazgo
    Cuando pulso «Usar mi ubicación actual» y acepto el permiso
    Entonces se guarda el punto con su precisión, visible solo para mí
    Y el mapa público solo muestra una referencia aproximada

  Escenario: Permiso denegado
    Dado que estoy publicando un hallazgo
    Cuando deniego el permiso de ubicación
    Entonces puedo escribir el lugar a mano y publicar

  Escenario: Cambiar la custodia
    Dado que mi hallazgo tiene una ubicación original
    Cuando actualizo dónde lo guardo ahora
    Entonces se guarda la nueva custodia
    Y la ubicación original no cambia
```

**Tareas técnicas**
- BD: posiciones privadas de hallazgo y custodia ([014_add-private-positions.js](../migrations/014_add-private-positions.js)).
- Lógica: referencia pública redondeada a dos decimales ([posts/validation.js](../src/posts/validation.js)).
- Interfaz: mapa privado y captura puntual ([private-location.js](../public/js/private-location.js), [location-picker.ejs](../views/partials/location-picker.ejs)).

**Pruebas:** [private-location.test.js:19](../tests/integration/private-location.test.js#L19), E2E [private-location.spec.js:17](../tests/e2e/private-location.spec.js#L17), [private-location.spec.js:103](../tests/e2e/private-location.spec.js#L103), [private-location.spec.js:147](../tests/e2e/private-location.spec.js#L147).

#### F2.2 Consultar y buscar

##### HU-11 Consultar hallazgos sin cuenta

**Como** visitante que ha perdido algo, **quiero** ver los hallazgos disponibles y su detalle sin registrarme, **para** saber si alguien ha encontrado mi objeto.

RF9, RF21 · Prioridad Alta · 3 puntos · I05 · Entregada

```gherkin
Característica: HU-11 Consulta pública de hallazgos

  Escenario: Ver el listado y el detalle
    Dado que soy un visitante sin cuenta
    Cuando abro Publicaciones y entro en un hallazgo
    Entonces veo sus datos públicos y su estado

  Escenario: Reclamar exige cuenta
    Dado que soy un visitante viendo un hallazgo disponible
    Cuando quiero reclamarlo
    Entonces se me pide iniciar sesión antes de enviar la reclamación

  Escenario: Objetos ya devueltos
    Dado que un hallazgo se ha devuelto
    Cuando un visitante busca en el listado público
    Entonces ese hallazgo no aparece
```

**Tareas técnicas**
- Lógica: listado y detalle con proyección pública ([posts/service.js](../src/posts/service.js)).
- Interfaz: [posts.ejs](../views/posts.ejs), [post-detail.ejs](../views/post-detail.ejs), [found-card.ejs](../views/partials/found-card.ejs).

**Pruebas:** [posts.test.js:58](../tests/integration/posts.test.js#L58), [posts-manage.test.js:328](../tests/integration/posts-manage.test.js#L328), [claims.test.js:22](../tests/integration/claims.test.js#L22), E2E [posts.spec.js:130](../tests/e2e/posts.spec.js#L130), [server.spec.js:14](../tests/e2e/server.spec.js#L14).

##### HU-12 Buscar con filtros

**Como** persona que busca un objeto, **quiero** filtrar los hallazgos por texto, categoría, universidad, campus, zona y fechas, **para** encontrar el mío más rápido.

RF10 · Prioridad Alta · 3 puntos · I05 · Entregada

```gherkin
Característica: HU-12 Búsqueda con filtros

  Escenario: Combinar filtros
    Dado que hay hallazgos de varias categorías y fechas
    Cuando filtro por categoría y por un intervalo de fechas
    Entonces solo veo los hallazgos que cumplen todos los filtros
    Y cuyas fechas se solapan con el intervalo

  Escenario: Paginación
    Dado que hay más de 20 resultados
    Cuando hago la búsqueda
    Entonces veo 20 por página, del más reciente al más antiguo

  Escenario: Los datos privados no se buscan
    Dado que un hallazgo tiene un detalle privado concreto
    Cuando busco ese texto
    Entonces el hallazgo no aparece por ese detalle

  Escenario: Sin resultados
    Dado que ningún hallazgo coincide con mi búsqueda
    Cuando busco
    Entonces se me indica que no hay coincidencias
```

**Tareas técnicas**
- Lógica: consulta parametrizada con filtros conjuntos ([posts/service.js](../src/posts/service.js), `parseSearch` en [posts/validation.js](../src/posts/validation.js)).
- Interfaz: formulario de filtros con opción de limpiar ([posts.ejs](../views/posts.ejs)).

**Pruebas:** [posts-manage.test.js:215](../tests/integration/posts-manage.test.js#L215), [posts-manage.test.js:244](../tests/integration/posts-manage.test.js#L244), E2E [server.spec.js:44](../tests/e2e/server.spec.js#L44).

##### HU-13 Ver hallazgos en el mapa por zonas

**Como** persona que busca un objeto, **quiero** ver en un mapa en qué campus hay hallazgos, **para** centrarme en los lugares donde estuve.

RF21 · Prioridad Baja · 3 puntos · It. 2 · Entregada

```gherkin
Característica: HU-13 Objetos por zonas

  Escenario: Ver hallazgos en el mapa
    Dado que hay hallazgos con referencia de campus
    Cuando abro Objetos por zonas
    Entonces veo un círculo aproximado por cada referencia, nunca el punto exacto

  Escenario: Hallazgos sin referencia
    Dado que mi búsqueda solo encuentra hallazgos sin referencia en el mapa
    Cuando abro Objetos por zonas
    Entonces se me indica que no hay hallazgos en el mapa
    Y puedo ver los mismos filtros en el listado general
```

**Tareas técnicas**
- BD: referencia pública del campus ([013_add-public-campus-reference.js](../migrations/013_add-public-campus-reference.js)).
- Interfaz: mapa Leaflet con círculos aproximados ([found-maps.js](../public/js/found-maps.js)).

**Pruebas:** [posts.test.js:180](../tests/integration/posts.test.js#L180), E2E [posts.spec.js:17](../tests/e2e/posts.spec.js#L17).

##### HU-31 Entender la referencia pública del mapa

**Como** autor, **quiero** saber antes de publicar qué referencia aproximada aparecerá en el mapa, y ver todos los hallazgos de un mismo campus, **para** controlar qué información se publica.

RF21, DOC16 · Prioridad Baja · 3 puntos · I09 · Pendiente

```gherkin
Característica: HU-31 Referencia pública del mapa

  Escenario: Aviso de referencia automática
    Dado que estoy publicando un hallazgo sin referencia de campus
    Cuando marco el punto privado del hallazgo
    Entonces veo un aviso de que se publicará una referencia aproximada de unos 1 km

  Escenario: Varios hallazgos en el mismo campus
    Dado que hay varios hallazgos con la misma referencia
    Cuando pulso su círculo en Objetos por zonas
    Entonces veo cuántos hay y un enlace a cada uno
```

**Tareas técnicas**
- Interfaz: aviso en el mapa privado y agrupación en el mapa público.
- Integración: actualizar la rama `mejoras-ubicacion` con `main`, resolver los conflictos y abrir un pull request.

**Pruebas:** pendientes de integrar en `main`. Están en la rama `mejoras-ubicacion`.

#### F2.3 Gestionar mis publicaciones

##### HU-14 Editar mi hallazgo con versiones

**Como** autor, **quiero** corregir los datos de mi hallazgo conservando las versiones anteriores, **para** mejorar la publicación sin perder el historial.

RF22 · Prioridad Media · 5 puntos · I05 · Entregada

```gherkin
Característica: HU-14 Edición del hallazgo

  Escenario: Editar con versiones
    Dado que soy el autor de un hallazgo disponible
    Cuando edito sus datos
    Entonces se guardan los cambios
    Y se conserva una versión anterior visible solo para mí

  Escenario: Avisar a los reclamantes de cambios públicos
    Dado que mi hallazgo tiene reclamaciones activas
    Cuando cambio un dato público
    Entonces los reclamantes activos reciben un aviso
    Y no lo reciben si solo cambio datos privados

  Escenario: Hallazgo cerrado
    Dado que mi hallazgo ya se ha devuelto
    Cuando intento editarlo
    Entonces la edición se rechaza
```

**Tareas técnicas**
- BD: versiones del hallazgo (`found_object_versions` en [012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).
- Lógica: edición transaccional con versión y avisos ([posts/service.js](../src/posts/service.js)).
- Interfaz: edición e historial de versiones ([post-new.ejs](../views/post-new.ejs), [post-history.ejs](../views/post-history.ejs)).

**Pruebas:** [posts-manage.test.js:85](../tests/integration/posts-manage.test.js#L85), [posts-manage.test.js:142](../tests/integration/posts-manage.test.js#L142), [posts-manage.test.js:328](../tests/integration/posts-manage.test.js#L328), E2E [posts-manage.spec.js:17](../tests/e2e/posts-manage.spec.js#L17).

##### HU-15 Retirar mi hallazgo

**Como** autor, **quiero** retirar un hallazgo indicando el motivo, **para** que deje de estar disponible si ya no procede.

RF23 · Prioridad Baja · 3 puntos · I05 · Entregada

```gherkin
Característica: HU-15 Retirada del hallazgo

  Escenario: Retirar con motivo y confirmación
    Dado que soy el autor de un hallazgo disponible
    Cuando lo retiro indicando el motivo y confirmando
    Entonces deja de aparecer en la búsqueda pública
    Y se conserva su historial sin poder reactivarlo

  Escenario: Retirar con reclamaciones abiertas
    Dado que mi hallazgo tiene una reclamación pendiente
    Cuando lo retiro
    Entonces la reclamación se cierra por retirada
    Y su conversación queda solo para consulta
```

**Tareas técnicas**
- Lógica: retirada que cierra las reclamaciones abiertas ([posts/service.js](../src/posts/service.js)).
- Interfaz: confirmación con motivo ([post-delete.ejs](../views/post-delete.ejs)).

**Pruebas:** [posts-manage.test.js:170](../tests/integration/posts-manage.test.js#L170), [posts-manage.test.js:194](../tests/integration/posts-manage.test.js#L194), [delivery.test.js:241](../tests/integration/delivery.test.js#L241), E2E [delivery.spec.js:198](../tests/e2e/delivery.spec.js#L198).

### E3 Reclamación y verificación

#### F3.1 Reclamar un hallazgo

##### HU-16 Reclamar un hallazgo

**Como** persona que ha perdido un objeto, **quiero** reclamar un hallazgo aportando detalles que solo conoce el dueño, **para** demostrar que es mío.

RF13 · Prioridad Media · 5 puntos · I06 · Entregada

```gherkin
Característica: HU-16 Reclamación de un hallazgo

  Escenario: Reclamación válida
    Dado que he iniciado sesión y veo un hallazgo disponible de otra persona
    Cuando lo reclamo con descripción, detalle distintivo, lugar y fecha de la pérdida
    Entonces se crea la reclamación pendiente
    Y se abre una conversación privada con el autor sin necesidad de ser amigos

  Escenario: Mi propio hallazgo
    Dado que soy el autor de un hallazgo
    Cuando intento reclamarlo
    Entonces la reclamación se rechaza

  Escenario: Una sola reclamación activa
    Dado que ya tengo una reclamación activa sobre un hallazgo
    Cuando envío otra reclamación sobre el mismo hallazgo, incluso a la vez
    Entonces solo existe una reclamación activa y una conversación

  Escenario: Hallazgo retirado
    Dado que un hallazgo está retirado
    Cuando intento reclamarlo
    Entonces la reclamación se rechaza
```

**Tareas técnicas**
- BD: reclamaciones, evidencias y conversación ([012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).
- Lógica: alta transaccional con evidencias y evento ([claims/service.js](../src/claims/service.js), [claims/validation.js](../src/claims/validation.js)).
- Archivos: validación de evidencias JPG, PNG, WebP y PDF ([claims/attachments.js](../src/claims/attachments.js)).
- Interfaz: [claim-new.ejs](../views/claim-new.ejs).

**Pruebas:** [claims.test.js:22](../tests/integration/claims.test.js#L22), [claims.test.js:34](../tests/integration/claims.test.js#L34), [claims.test.js:86](../tests/integration/claims.test.js#L86), [claims.test.js:95](../tests/integration/claims.test.js#L95), E2E [claims.spec.js:20](../tests/e2e/claims.spec.js#L20). Aceptación con Behave (los cuatro escenarios): [HU-16_reclamar_hallazgo.feature](../features/HU-16_reclamar_hallazgo.feature).

##### HU-17 Reclamar de nuevo con información adicional

**Como** reclamante rechazado, **quiero** volver a reclamar explicando qué información nueva aporto, **para** tener otra oportunidad de demostrar la propiedad.

RF13 · Prioridad Media · 3 puntos · I06 · Entregada

```gherkin
Característica: HU-17 Repetición de una reclamación

  Escenario: Repetir con información adicional
    Dado que mi reclamación anterior fue rechazada y el hallazgo sigue disponible
    Cuando reclamo de nuevo explicando la información adicional que aporto
    Entonces se crea una nueva reclamación vinculada a la anterior

  Escenario: Repetir sin explicación
    Dado que mi reclamación anterior fue rechazada
    Cuando reclamo de nuevo sin explicar la información adicional
    Entonces la reclamación se rechaza
```

**Tareas técnicas**
- Lógica: antecedente asignado por el servidor y explicación obligatoria ([claims/service.js](../src/claims/service.js)).
- BD: restricción de repetición con antecedente ([012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).

**Pruebas:** [claims.test.js:103](../tests/integration/claims.test.js#L103), [delivery.test.js:53](../tests/integration/delivery.test.js#L53), [migrations.test.js:166](../tests/integration/migrations.test.js#L166).

#### F3.2 Verificar la propiedad

##### HU-18 Aceptar o rechazar una reclamación

**Como** autor, **quiero** aceptar o rechazar cada reclamación por separado, **para** entregar el objeto solo a su propietario.

RF14, RF25 · Prioridad Alta · 3 puntos · I07 · Entregada

```gherkin
Característica: HU-18 Decisión sobre una reclamación

  Escenario: Rechazar con motivo
    Dado que tengo dos reclamaciones pendientes sobre mi hallazgo
    Cuando rechazo una indicando el motivo
    Entonces solo se cierra esa reclamación
    Y el hallazgo sigue disponible para la otra

  Escenario: Solo el autor decide
    Dado que soy reclamante de un hallazgo
    Cuando intento aceptar o rechazar mi propia reclamación
    Entonces la acción se rechaza
```

**Tareas técnicas**
- Lógica: reglas de acción por estado y participante ([delivery/rules.js](../src/delivery/rules.js), [delivery/service.js](../src/delivery/service.js)).
- Interfaz: acciones de la reclamación ([claim-detail.ejs](../views/claim-detail.ejs), [claim-actions.ejs](../views/partials/claim-actions.ejs)).

**Pruebas:** [delivery.test.js:42](../tests/integration/delivery.test.js#L42), [delivery.test.js:53](../tests/integration/delivery.test.js#L53), E2E [delivery.spec.js:198](../tests/e2e/delivery.spec.js#L198). Aceptación con Behave (los dos escenarios): [HU-18_decidir_reclamacion.feature](../features/HU-18_decidir_reclamacion.feature).

### E4 Comunicación

#### F4.1 Chat de reclamación

##### HU-19 Conversar en privado sobre una reclamación

**Como** autor o reclamante, **quiero** hablar en privado sobre la reclamación y enviar archivos, **para** aclarar dudas sin compartir mi teléfono.

RF15 · Prioridad Baja · 5 puntos · I06 · Entregada

```gherkin
Característica: HU-19 Chat de la reclamación

  Escenario: Conversar y enviar adjuntos
    Dado que participo en una reclamación activa
    Cuando envío un mensaje con un archivo
    Entonces la otra persona lo recibe sin recargar la página y puede descargar el archivo

  Escenario: Terceros excluidos
    Dado que no participo en una reclamación
    Cuando intento abrir su conversación o sus archivos
    Entonces el acceso se deniega

  Escenario: Conversación cerrada
    Dado que la reclamación se ha rechazado, cancelado o completado
    Cuando abro su conversación
    Entonces puedo leer y descargar, pero no escribir
```

**Tareas técnicas**
- Lógica: mensajes, adjuntos y permisos de participantes ([claims/service.js](../src/claims/service.js)).
- Interfaz: chat con sondeo que conserva el borrador ([claim-chat.js](../public/js/claim-chat.js), [claim-detail.ejs](../views/claim-detail.ejs)).

**Pruebas:** [claim-chat.test.js:33](../tests/integration/claim-chat.test.js#L33), [claim-chat.test.js:97](../tests/integration/claim-chat.test.js#L97), [claim-chat.test.js:115](../tests/integration/claim-chat.test.js#L115), E2E [claims.spec.js:20](../tests/e2e/claims.spec.js#L20).

##### HU-20 Ver mis conversaciones

**Como** usuario, **quiero** ver la lista de conversaciones de mis reclamaciones, **para** retomar cualquiera de ellas.

RF26 · Prioridad Media · 2 puntos · I06 · Entregada

```gherkin
Característica: HU-20 Listado de conversaciones

  Escenario: Ver mis conversaciones
    Dado que participo en más de 20 reclamaciones
    Cuando abro Mis reclamaciones
    Entonces veo cada conversación con su hallazgo y la otra persona, de 20 en 20
    Y no aparecen conversaciones de otras cuentas
```

**Tareas técnicas**
- Lógica: listado paginado de las reclamaciones del usuario ([claims/service.js](../src/claims/service.js)).
- Interfaz: [claim-list.ejs](../views/claim-list.ejs).

**Pruebas:** [claims.test.js:194](../tests/integration/claims.test.js#L194).

#### F4.2 Foro de la comunidad

##### HU-21 Comentar y responder en el foro

**Como** usuario, **quiero** publicar dudas en el foro y responder a otros, **para** recibir orientación de la comunidad.

FOR, RF16 · Prioridad Media\* · 5 puntos · I08 · Entregada

```gherkin
Característica: HU-21 Comentarios y respuestas del foro

  Escenario: Responder a otra persona
    Dado que otro usuario ha publicado un comentario en el foro
    Cuando le respondo
    Entonces mi respuesta aparece bajo su comentario
    Y esa persona recibe un aviso

  Escenario: No responder a mí mismo
    Dado que he publicado un comentario
    Cuando intento responder a mi propio mensaje
    Entonces la respuesta se rechaza

  Escenario: Foro sin sesión
    Dado que soy un visitante
    Cuando intento abrir el foro
    Entonces no puedo leer ni participar
```

**Tareas técnicas**
- BD: hilos, respuestas y avisos del foro ([015_create-community-forum.js](../migrations/015_create-community-forum.js)).
- Lógica: [forum/service.js](../src/forum/service.js), [forum/validation.js](../src/forum/validation.js).
- Interfaz: carga de 20 en 20 y novedades sin perder el borrador ([forum.js](../public/js/forum.js), [forum.ejs](../views/forum.ejs)).

**Pruebas:** [forum.test.js:38](../tests/integration/forum.test.js#L38), [forum.test.js:81](../tests/integration/forum.test.js#L81), [forum.test.js:124](../tests/integration/forum.test.js#L124), [forum.test.js:319](../tests/integration/forum.test.js#L319), E2E [forum.spec.js:28](../tests/e2e/forum.spec.js#L28), [forum.spec.js:194](../tests/e2e/forum.spec.js#L194).

##### HU-22 Valorar mensajes del foro

**Como** usuario, **quiero** marcar si un mensaje me ha servido, **para** destacar las respuestas útiles.

FOR · Prioridad Media\* · 2 puntos · I08 · Entregada

```gherkin
Característica: HU-22 Valoraciones del foro

  Escenario: Valorar y cambiar la valoración
    Dado que veo un mensaje del foro
    Cuando marco «Me ha servido» y después «No me ha servido»
    Entonces solo cuenta mi última valoración
    Y se muestran los contadores sin decir quién ha votado

  Escenario: Retirar la valoración
    Dado que he valorado un mensaje
    Cuando retiro mi valoración
    Entonces el contador se actualiza
```

**Tareas técnicas**
- BD: un voto por usuario y mensaje (`forum_votes` en [015_create-community-forum.js](../migrations/015_create-community-forum.js)).
- Lógica: voto, cambio y retirada ([forum/service.js](../src/forum/service.js)).

**Pruebas:** [forum.test.js:164](../tests/integration/forum.test.js#L164), E2E [forum.spec.js:28](../tests/e2e/forum.spec.js#L28).

##### HU-23 Editar y eliminar mis mensajes del foro

**Como** usuario, **quiero** editar o eliminar lo que he escrito en el foro, **para** corregir errores.

FOR · Prioridad Media\* · 3 puntos · I08 · Entregada

```gherkin
Característica: HU-23 Edición y borrado en el foro

  Escenario: Editar el texto
    Dado que he publicado un mensaje con valoraciones
    Cuando cambio su texto
    Entonces se muestra «Editado» y se reinician sus valoraciones

  Escenario: Eliminar un mensaje con respuestas
    Dado que mi comentario tiene respuestas
    Cuando lo elimino
    Entonces se muestra «Comentario eliminado» sin texto ni autor
    Y las respuestas se conservan
```

**Tareas técnicas**
- Lógica: edición con control de revisión y borrado con marcador ([forum/service.js](../src/forum/service.js)).
- Interfaz: acciones de edición y borrado ([forum-items.ejs](../views/partials/forum-items.ejs)).

**Pruebas:** [forum.test.js:189](../tests/integration/forum.test.js#L189), [forum.test.js:212](../tests/integration/forum.test.js#L212), E2E [forum.spec.js:28](../tests/e2e/forum.spec.js#L28).

#### F4.3 Amigos y mensajes

##### HU-24 Hacer amigos y chatear con ellos

**Como** usuario, **quiero** añadir amigos y enviarles mensajes y archivos, **para** comunicarme con ellos fuera de una reclamación.

AMI · Prioridad Baja\* · 5 puntos · It. 2 · Entregada

```gherkin
Característica: HU-24 Amigos y mensajes

  Escenario: Solicitud aceptada y chat
    Dado que he enviado una solicitud de amistad a otro usuario
    Cuando la acepta
    Entonces podemos enviarnos mensajes, fotos y PDF

  Escenario: Sin amistad no hay chat
    Dado que no soy amigo de un usuario
    Cuando intento abrir el chat con él
    Entonces el acceso se deniega
```

**Tareas técnicas**
- BD: amistades, mensajes y adjuntos ([007_create-friendships-and-messages.js](../migrations/007_create-friendships-and-messages.js), [011_create-message-attachments.js](../migrations/011_create-message-attachments.js)).
- Lógica: [friends/service.js](../src/friends/service.js), [friends/attachments.js](../src/friends/attachments.js).
- Interfaz: [friends.ejs](../views/friends.ejs), [friends-chat.ejs](../views/friends-chat.ejs), [friends-chat.js](../public/js/friends-chat.js).

**Pruebas:** [friends-chat.test.js:78](../tests/integration/friends-chat.test.js#L78), E2E [friends-chat-attachments.spec.js:69](../tests/e2e/friends-chat-attachments.spec.js#L69).

### E5 Reserva y devolución

#### F5.1 Reserva

##### HU-25 Reservar el objeto y cancelar la reserva

**Como** autor, **quiero** que aceptar una reclamación reserve el objeto para esa persona, y poder cancelar la reserva, **para** no comprometerlo con dos personas a la vez.

RF17, RF25 · Prioridad Media · 5 puntos · I07 · Entregada

```gherkin
Característica: HU-25 Reserva y cancelación

  Escenario: Aceptar una reclamación
    Dado que mi hallazgo tiene dos reclamaciones pendientes
    Cuando acepto una de ellas
    Entonces el hallazgo queda reservado para esa persona
    Y la otra reclamación pasa a en espera

  Escenario: Aceptaciones simultáneas
    Dado que mi hallazgo tiene varias reclamaciones pendientes
    Cuando se aceptan dos a la vez
    Entonces solo una queda aceptada

  Escenario: Cancelar sin confirmaciones
    Dado que hay una reserva sin confirmaciones de entrega
    Cuando cancelo la reserva indicando el motivo
    Entonces el hallazgo vuelve a disponible
    Y las reclamaciones en espera vuelven a pendientes
```

**Tareas técnicas**
- BD: estados de objeto y reclamación con restricciones ([012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).
- Lógica: transiciones con bloqueo de filas ([delivery/service.js](../src/delivery/service.js), [delivery/rules.js](../src/delivery/rules.js)).
- Avisos: eventos para los participantes ([activity/service.js](../src/activity/service.js)).

**Pruebas:** [delivery.test.js:71](../tests/integration/delivery.test.js#L71), [delivery.test.js:87](../tests/integration/delivery.test.js#L87), [activity.test.js:97](../tests/integration/activity.test.js#L97), E2E [delivery.spec.js:36](../tests/e2e/delivery.spec.js#L36). Aceptación con Behave (los tres escenarios): [HU-25_reservar_y_cancelar.feature](../features/HU-25_reservar_y_cancelar.feature).

#### F5.2 Devolución

##### HU-26 Confirmar la devolución entre ambos

**Como** autor y como reclamante, **queremos** confirmar cada uno nuestra parte de la entrega, **para** dejar constancia de que el objeto se ha devuelto.

RF24, RF17 · Prioridad Media · 5 puntos · I07 · Entregada

```gherkin
Característica: HU-26 Confirmación de la devolución

  Escenario: Ambas confirmaciones
    Dado que hay una reserva aceptada
    Cuando el autor confirma la entrega y el reclamante confirma la recepción
    Entonces la reclamación se completa y el hallazgo queda devuelto
    Y las demás reclamaciones activas se cierran por entrega a otra persona

  Escenario: Una sola confirmación
    Dado que hay una reserva aceptada
    Cuando solo una de las partes confirma
    Entonces la reserva se mantiene a la espera de la otra confirmación
    Y el hallazgo no se marca como devuelto

  Escenario: Confirmaciones simultáneas
    Dado que hay una reserva aceptada
    Cuando ambas partes confirman a la vez
    Entonces se completa una sola entrega
```

**Tareas técnicas**
- Lógica: doble confirmación idempotente ([delivery/service.js](../src/delivery/service.js)).
- Interfaz: confirmación expresa en la reclamación ([claim-actions.ejs](../views/partials/claim-actions.ejs)).

**Pruebas:** [delivery.test.js:150](../tests/integration/delivery.test.js#L150), [delivery.test.js:251](../tests/integration/delivery.test.js#L251), [migrations.test.js:182](../tests/integration/migrations.test.js#L182), [migrations.test.js:232](../tests/integration/migrations.test.js#L232), E2E [delivery.spec.js:36](../tests/e2e/delivery.spec.js#L36). Aceptación con Behave (los tres escenarios): [HU-26_confirmar_devolucion.feature](../features/HU-26_confirmar_devolucion.feature).

##### HU-27 Registrar una incidencia en la devolución

**Como** participante de una reserva, **quiero** registrar una incidencia si hay desacuerdo tras una confirmación, **para** resolverla entre los dos sin perder la reserva.

RF24, RF25 · Prioridad Media · 3 puntos · I07 · Entregada

```gherkin
Característica: HU-27 Incidencia y acuerdo bilateral

  Escenario: Cancelación bloqueada tras una confirmación
    Dado que una de las partes ya ha confirmado la entrega
    Cuando la otra intenta cancelar la reserva
    Entonces la cancelación se rechaza
    Y se indica que deben acordar antes la anulación

  Escenario: Anular la confirmación de mutuo acuerdo
    Dado que hay una incidencia abierta tras una confirmación
    Cuando ambas partes acuerdan anular la confirmación
    Entonces la confirmación se anula
    Y la reserva ya se puede cancelar
```

**Tareas técnicas**
- BD: incidencias de la reclamación (`claim_incidents` en [012_create-found-object-workflow.js](../migrations/012_create-found-object-workflow.js)).
- Lógica: acciones `incident` y `agree` ([delivery/rules.js](../src/delivery/rules.js), [delivery/service.js](../src/delivery/service.js)).

**Pruebas:** [delivery.test.js:159](../tests/integration/delivery.test.js#L159), [delivery.test.js:192](../tests/integration/delivery.test.js#L192), [migrations.test.js:345](../tests/integration/migrations.test.js#L345), E2E [delivery.spec.js:137](../tests/e2e/delivery.spec.js#L137).

### E6 Actividad personal y navegación

#### F6.1 Avisos

##### HU-28 Recibir y gestionar mis avisos

**Como** usuario, **quiero** recibir avisos de lo que pasa en mis hallazgos y reclamaciones y poder borrarlos, **para** no perderme nada importante.

RF16 · Prioridad Baja · 3 puntos · I07 · Entregada

```gherkin
Característica: HU-28 Avisos

  Escenario: Marcar como leído
    Dado que tengo avisos sin leer
    Cuando marco uno como leído
    Entonces queda marcado y se mantiene al volver

  Escenario: Eliminar los leídos
    Dado que tengo avisos leídos y no leídos
    Cuando elimino los leídos
    Entonces se conservan los no leídos
    Y no se borran los eventos ni los avisos de otras personas

  Escenario: Privacidad de los avisos
    Dado que hay varios reclamantes en un hallazgo
    Cuando consulto mis avisos
    Entonces no veo las reclamaciones ni los motivos de los demás
```

**Tareas técnicas**
- Lógica: avisos paginados, lectura y borrado ([activity/service.js](../src/activity/service.js)).
- Interfaz: rutas de avisos ([activity/routes.js](../src/activity/routes.js), [activity.ejs](../views/activity.ejs)).

**Pruebas:** [activity.test.js:42](../tests/integration/activity.test.js#L42), [activity.test.js:67](../tests/integration/activity.test.js#L67), [activity.test.js:183](../tests/integration/activity.test.js#L183), [activity.test.js:221](../tests/integration/activity.test.js#L221).

#### F6.2 Mi actividad

##### HU-29 Seguir mis publicaciones y reclamaciones

**Como** usuario, **quiero** ver en Mi actividad mis publicaciones y mis reclamaciones, también las terminadas, **para** seguir cada proceso.

RF18 · Prioridad Media · 3 puntos · I08 · Entregada

```gherkin
Característica: HU-29 Mi actividad

  Escenario: Pestañas de Mi actividad
    Dado que tengo publicaciones y reclamaciones
    Cuando abro Mi actividad
    Entonces veo dos pestañas, Mis publicaciones y Mis reclamaciones
    Y se abre primero Mis publicaciones

  Escenario: Avisos por separado
    Dado que estoy en Mi actividad
    Cuando quiero ver mis avisos
    Entonces los encuentro en Mis avisos, separados de Mi actividad
```

**Tareas técnicas**
- Lógica: resumen e historial propios ([activity/service.js](../src/activity/service.js)).
- Interfaz: pestañas de actividad ([activity-tabs.ejs](../views/partials/activity-tabs.ejs), [activity.ejs](../views/activity.ejs)).

**Pruebas:** [activity.test.js:114](../tests/integration/activity.test.js#L114), E2E [activity-navigation.spec.js:5](../tests/e2e/activity-navigation.spec.js#L5).

#### F6.3 Navegación y dispositivos

##### HU-30 Navegar por la aplicación también en el móvil

**Como** usuario, **quiero** un menú que me lleve a cada sección y una interfaz que se vea bien en el móvil, **para** usar ReFind desde cualquier dispositivo.

RF19, RF20 · Prioridad Alta · 3 puntos · I08 · Entregada

```gherkin
Característica: HU-30 Navegación y móvil

  Escenario: Navegar desde la portada
    Dado que abro la portada
    Cuando uso el menú para ir a cada sección
    Entonces cada opción abre su pantalla sin errores

  Escenario: Pantalla de móvil
    Dado que uso la aplicación en una pantalla de 390 píxeles
    Cuando recorro las pantallas principales
    Entonces el contenido se lee sin desbordarse horizontalmente
```

**Tareas técnicas**
- Interfaz: cabecera y menú comunes ([site-header.ejs](../views/partials/site-header.ejs)).
- Estilos: diseño adaptable ([interface.css](../public/css/interface.css)).

**Pruebas:** E2E [server.spec.js:14](../tests/e2e/server.spec.js#L14), [interface-layout.spec.js:11](../tests/e2e/interface-layout.spec.js#L11), [private-location.spec.js:103](../tests/e2e/private-location.spec.js#L103).
