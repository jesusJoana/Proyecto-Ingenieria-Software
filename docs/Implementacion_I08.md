# Foro de la comunidad I08

Alcance acordado con Jesús el 29/11/2026. Requisito **FOR**; sustituye la referencia provisional **MUR**. Nombre de la pantalla: **Foro de la comunidad**; acceso en el menú: **Foro**.

Estado: implementación local y pruebas del foro incorporadas el 29/11/2026. Migración 015 aplicada a integración y E2E; pendiente en desarrollo. Regresión final superada: 539 pruebas unitarias/integración y 25 E2E. Aceptación manual de Jesús, commit y push pendientes. Se incorpora la decisión posterior de impedir respuestas a mensajes propios.

## Finalidad y acceso

El Foro de la comunidad es un espacio común para todos los usuarios autenticados, sin separación por universidad. En el menú se denomina Foro. Permite dudas, orientación e información práctica sobre objetos encontrados y el uso de ReFind. No admite anuncios de objetos perdidos o encontrados ni gestiona reclamaciones o devoluciones. Sin sesión no se puede leer ni participar. No hay moderación administrativa en esta versión.

## Contenido y participación

Se publica un comentario directamente, sin título ni creación de un tema aparte. Comentarios y respuestas contienen de 1 a 2000 caracteres de texto; se rechazan mensajes vacíos o compuestos solo por espacios. No se admiten fotografías ni archivos adjuntos. El formulario muestra: «Comparte dudas e información práctica. No publiques anuncios de objetos perdidos o encontrados ni datos personales». Esta norma es informativa: no se bloquean mensajes automáticamente por palabras.

## Respuestas y orden

Solo se puede responder a comentarios o respuestas de otros usuarios, también dentro de un hilo propio. Los mensajes propios se pueden editar, pero no responder. Todas las respuestas aparecen bajo el comentario original, en un único nivel visual, indicando a quién se responde. Se muestra el nombre de usuario y la fecha, sin revelar datos privados del perfil. Los comentarios principales se ordenan del más reciente al más antiguo; las respuestas, de la más antigua a la más reciente.

## Carga y novedades

Inicialmente se muestran 20 comentarios, con «Cargar más» para consultar los anteriores. «Ver respuestas (n)» despliega las primeras 20 respuestas y permite cargar más. Las novedades se anuncian con «Hay nuevos comentarios» y se incorporan cuando el usuario lo decide, sin desplazar involuntariamente su lectura ni perder el borrador.

## Valoraciones

Comentarios y respuestas admiten «Me ha servido» y «No me ha servido». Cada usuario puede mantener una sola valoración por mensaje, cambiarla o retirarla; puede valorar sus propios mensajes. Se muestran únicamente los contadores, sin identificar a quienes han valorado. Son valoraciones de mensajes, independientes de las antiguas valoraciones de usuarios retiradas en I07.

## Edición y eliminación

Solo el autor puede editar o eliminar su comentario o respuesta. Si cambia el texto, se muestra «Editado», se mantiene la posición original y se reinician sus valoraciones. Guardar sin cambios no reinicia las valoraciones. Al eliminar un mensaje con respuestas, se conserva la conversación con «Comentario eliminado», sin texto ni autor del mensaje eliminado. Se retiran sus valoraciones y se desactiva la respuesta directa a ese mensaje. Las respuestas existentes se conservan y se puede seguir respondiendo a ellas.

## Avisos de respuestas

Las respuestas generan una notificación dentro de ReFind para el autor del mensaje al que se responde. Responder a una respuesta avisa a su autor, no a todos los participantes ni automáticamente al autor del comentario principal. El aviso identifica al usuario que responde, permite abrir la conversación y señalar la respuesta nueva y mantiene su estado de leído o pendiente. No hay correos ni avisos por valoraciones. No se permite responder a mensajes propios.

## Privacidad y comprobación

El foro no publica automáticamente pruebas, chats ni información privada de hallazgos o reclamaciones. Los permisos se comprueban en el servidor, incluidas peticiones directas. Las pruebas de FOR se desarrollan junto con cada parte implementada: validación, permisos, respuestas, valoraciones, edición, eliminación, avisos y carga. Cada entrega parcial se comprueba antes de continuar y al terminar se ejecuta la regresión completa. El acuerdo funcional no acredita implementación ni pruebas superadas.

## Adaptación del trabajo existente

La migración 012 creó `wall_messages` con autor, cuerpo y fechas. La nueva `015_create-community-forum.js` conserva esa tabla y añade raíz del hilo, destinatario de respuesta, revisión, clave de envío, fecha de edición y borrado. `forum_votes` impone una valoración por usuario y mensaje. Las migraciones 001–014 permanecen intactas. Se prueba tanto la instalación desde vacío como la actualización desde 014 con un comentario existente. La restricción de longitud de la 015 se aplica a las escrituras nuevas sin descartar contenido histórico anterior.

El foro utiliza las sesiones, CSRF, navegación y estilos existentes. `notifications` admite exactamente uno de dos orígenes: un evento de hallazgo o una respuesta del foro. No se crean hallazgos ni reclamaciones ficticios. Los avisos existentes conservan su lectura y eliminación. El chat privado mantiene sus permisos y adjuntos.

## Desarrollo y pruebas en cada entrega

Las pruebas se escriben durante la implementación de cada parte, no después de completar el foro. Cada fila describe un bloque implementado con validación propia. Las pruebas específicas están en los archivos indicados al final; la aceptación manual permanece pendiente.

| Orden | Implementación y documentación técnica | Pruebas que se desarrollan a la vez |
| --- | --- | --- |
| 1 | Ampliar esquema para respuestas, valoraciones, eliminación y avisos, conservando migraciones publicadas. | Migraciones desde vacío y desde esquema previo; relaciones, persistencia, unicidad de valoración y recuperación de errores. |
| 2 | Acceso autenticado, comentarios de texto y entrada Foro en la navegación. | Límites 0/1/2000/2001, espacios, rechazo de archivos, sesión, CSRF, autoría de sesión y XSS; recorrido E2E de publicación. |
| 3 | Responder a comentarios y respuestas, orden, páginas y novedades. | Referencia al destinatario, pertenencia al hilo, un nivel visual, páginas de 20 sin duplicados ni saltos, borrador conservado y E2E de conversación. |
| 4 | Valoraciones, edición y eliminación propias. | Voto único concurrente, cambio/retirada y voto propio; contadores sin identidad; edición con/sin cambios; marcador y conservación de respuestas; permisos y operaciones concurrentes. |
| 5 | Avisos del foro dentro de las notificaciones de ReFind. | Destinatario exacto, rechazo de respuestas propias y exclusión de avisos por votos/correos, lectura persistente, enlace a respuesta y regresión de avisos existentes. |
| 6 | Integración visual y revisión del recorrido completo. | E2E con varias cuentas y sin sesión, móvil/escritorio, errores y regresión completa; registrar evidencia y aceptación manual por separado. |

No se asignan horas reales ni fecha de cierre. La estimación histórica de 16–26 h debe revisarse por el alcance concretado; no es un compromiso vigente. I07 conserva su estado y sus controles de cierre pendientes en el seguimiento.

## Casos de aceptación previstos

Los casos siguientes tienen cobertura automatizada implementada. Sus resultados y límites se registran en la [evidencia I08](../tests/evidence/I08-2026-11-29.md); la aceptación manual sigue pendiente. Desglosan el caso existente I01-P12, sin perder su relación con FOR; I01-P13 mantiene la aceptación integrada.

| Caso | Resultado esperado | Cobertura prevista |
| --- | --- | --- |
| FOR-01 | Sin sesión no se lee, publica, responde, valora, edita ni elimina, incluso por URL o petición directa. CSRF y autoría se comprueban en servidor. | Integración y E2E |
| FOR-02 | Comentarios/respuestas solo de texto, 1–2000 caracteres, no blancos; no fotos ni archivos. La norma visible informa del alcance sin filtro automático por palabras. Texto malicioso no se ejecuta. | Unitaria, integración y E2E |
| FOR-03 | Respuestas a comentarios y a respuestas quedan en el mismo hilo, en un nivel visual, indicando destinatario. Se rechazan respuestas a mensajes propios, incluso por petición directa; se permite contestar a otros dentro del hilo propio. No se aceptan relaciones inexistentes o cruzadas entre hilos. | Integración y E2E |
| FOR-04 | Comentarios recientes primero y respuestas antiguas primero. Se cargan 20 cada vez; «Ver respuestas (n)» y carga posterior coinciden con el hilo. Empates y altas concurrentes no duplican ni omiten resultados. | Integración y E2E |
| FOR-05 | Novedades se incorporan a petición del usuario; lectura y borrador permanecen estables. No se pierde un mensaje en preparación al cargar comentarios/respuestas. | E2E |
| FOR-06 | Una valoración por cuenta/mensaje, también propio; cambio y retirada actualizan contadores, incluidos envíos concurrentes. Se muestran contadores sin lista de votantes. | Unitaria, integración y E2E |
| FOR-07 | Solo el autor edita. Texto distinto conserva posición, marca «Editado» y reinicia votos; guardar el mismo texto conserva votos. No se reactivan votos del texto anterior por concurrencia. | Unitaria, integración y E2E |
| FOR-08 | Solo el autor elimina. Se retiran votos, texto e identidad visibles y no se admiten votos, edición ni nuevas respuestas directas al mensaje eliminado. Con respuestas se conserva «Comentario eliminado» y las respuestas siguen utilizables, también al eliminar una respuesta con descendientes. | Integración y E2E |
| FOR-09 | Responder avisa únicamente al autor del mensaje respondido, siempre de otro usuario. No hay avisos de votos ni correos. Abrir el aviso conduce a la respuesta y permite lectura persistente; no se duplica por reintentar la misma operación. | Integración y E2E |
| FOR-10 | No se exponen pruebas, chats, reservados de hallazgos, datos privados de perfil ni identidades de votantes. El foro es común, sin filtro por universidad, y no crea objetos, reclamaciones o devoluciones. | Integración y E2E |
| FOR-11 | Errores/reintentos no dejan mensajes, votos o avisos parciales; borrar/editar/votar/responder concurrentemente conserva las reglas acordadas. | Integración con PostgreSQL |
| FOR-12 | Publicación, respuesta, aviso, valoración, edición y borrado funcionan con varias cuentas en móvil y escritorio; regresión de funciones anteriores superada antes de cierre. | E2E y aceptación manual |

Archivos: `tests/unit/forum-validation.test.js`, `tests/integration/forum.test.js` (incluye reglas, concurrencia y notificaciones), `tests/integration/forum-migration.test.js` y `tests/e2e/forum.spec.js`. La suite existente de migraciones comprueba también el esquema completo. Se utilizan datos ficticios y bases de pruebas aisladas; las cifras históricas del 28/11 no acreditan FOR.

## Registro del cambio

El 29/11/2026 Jesús acordó sustituir el muro general MUR por FOR, limitado a dudas y orientación, con comentarios y respuestas de texto, valoraciones y avisos. Se conservan las referencias históricas MUR y las migraciones publicadas. Las decisiones anteriores abiertas sobre identificador, adjuntos y mensajes de pérdidas quedan resueltas. Este acuerdo no autoriza commit/push ni declara finalizada I08.

## Decisiones técnicas y revisión local

- Cursores por identificador y páginas de 20; las altas se serializan brevemente para mantener el orden confirmado. Las respuestas se ordenan dentro de su raíz. Una notificación abre una página de respuestas que incluye y resalta el destino aunque supere las primeras 20.
- Bloqueo de raíz antes de modificar cualquier mensaje del hilo. Una revisión evita que un voto de una versión antigua reaparezca tras editar el texto y evita sobrescribir ediciones concurrentes.
- Clave de envío por formulario: un reintento idéntico no duplica mensajes ni avisos. Reutilizarla con otro contenido produce un conflicto explícito.
- Borrado lógico: se elimina el cuerpo y se oculta la autoría al consultar, manteniendo las relaciones del hilo. Se conservan marcadores también para mensajes sin respuestas; no admiten edición, votos ni respuestas nuevas directas. Las respuestas vivas siguen admitiendo participación.
- Sondeo de novedades cada 15 segundos con la pestaña visible. La incorporación de novedades es manual y añade nodos sin sustituir los formularios existentes. No hay dependencia de servicios externos ni correo del foro.
- Las pruebas E2E del foro preparan sesiones firmadas en su base aislada. El acceso real y su limitador permanecen cubiertos por las pruebas de autenticación; no se altera la seguridad de la aplicación para ejecutar la suite completa.

Para la revisión de Jesús: [Pruebas manuales I08](Pruebas_manuales_I08.md). El arranque local requiere aplicar previamente la migración de desarrollo. No se ha ejecutado esa migración desde esta intervención.

El 29/11/2026 se concreta que solo se responde a mensajes de otros usuarios. La interfaz oculta Responder en los propios y el servidor rechaza el envío con 403 antes de insertar mensajes o avisos. No se alteran mensajes existentes ni se requiere una nueva migración.
