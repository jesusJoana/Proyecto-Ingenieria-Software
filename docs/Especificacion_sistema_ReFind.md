# Especificación del sistema ReFind

<!-- indice-inicio -->
## Índice

- [1 Introducción](#1-introducción)
  - [Relación con el catálogo de requisitos](#relación-con-el-catálogo-de-requisitos)
- [2 Descripción general del sistema](#2-descripción-general-del-sistema)
  - [Propósito y objetivos](#propósito-y-objetivos)
  - [Alcance](#alcance)
  - [Usuarios y participación](#usuarios-y-participación)
  - [Funcionamiento global](#funcionamiento-global)
  - [Información principal](#información-principal)
- [3 Organización en subsistemas](#3-organización-en-subsistemas)
  - [3.1 Cuenta y acceso](#31-cuenta-y-acceso)
  - [3.2 Publicación y consulta de hallazgos](#32-publicación-y-consulta-de-hallazgos)
  - [3.3 Reclamación y verificación](#33-reclamación-y-verificación)
  - [3.4 Comunicación privada y foro de la comunidad](#34-comunicación-privada-y-foro-de-la-comunidad)
  - [3.5 Reserva y devolución](#35-reserva-y-devolución)
  - [3.6 Actividad personal y navegación](#36-actividad-personal-y-navegación)
- [4 Requisitos funcionales por subsistema](#4-requisitos-funcionales-por-subsistema)
  - [4.1 Cuenta y acceso](#41-cuenta-y-acceso)
    - [RF1 Registro de usuario](#rf1-registro-de-usuario)
    - [RF2 Inicio y cierre de sesión](#rf2-inicio-y-cierre-de-sesión)
    - [RF4 Recuperación y cambio de contraseña](#rf4-recuperación-y-cambio-de-contraseña)
    - [RF5 Perfil de usuario](#rf5-perfil-de-usuario)
    - [RF6 Edición del perfil](#rf6-edición-del-perfil)
    - [Condiciones implementadas y aceptación](#condiciones-implementadas-y-aceptación)
  - [4.2 Publicación y consulta de hallazgos](#42-publicación-y-consulta-de-hallazgos)
    - [RF8 Publicación de objeto encontrado](#rf8-publicación-de-objeto-encontrado)
    - [RF9 Visualización de hallazgos](#rf9-visualización-de-hallazgos)
    - [RF10 Búsqueda y filtros](#rf10-búsqueda-y-filtros)
    - [RF21 Detalle del hallazgo](#rf21-detalle-del-hallazgo)
  - [Gestión de publicaciones](#gestión-de-publicaciones)
    - [RF22 Edición del hallazgo](#rf22-edición-del-hallazgo)
    - [RF23 Retirada del hallazgo](#rf23-retirada-del-hallazgo)
    - [Condiciones de publicación y consulta](#condiciones-de-publicación-y-consulta)
  - [4.3 Reclamación y verificación](#43-reclamación-y-verificación)
    - [RF13 Reclamación del objeto](#rf13-reclamación-del-objeto)
    - [Formulario de reclamación](#formulario-de-reclamación)
    - [RF14 Verificación del propietario](#rf14-verificación-del-propietario)
    - [Condiciones del formulario y de las pruebas](#condiciones-del-formulario-y-de-las-pruebas)
  - [4.4 Comunicación privada y foro de la comunidad](#44-comunicación-privada-y-foro-de-la-comunidad)
    - [RF15 Chat privado](#rf15-chat-privado)
    - [RF26 Listado de conversaciones](#rf26-listado-de-conversaciones)
    - [FOR Foro de la comunidad](#for-foro-de-la-comunidad)
    - [Contenido y funcionamiento del foro](#contenido-y-funcionamiento-del-foro)
    - [Respuestas y orden](#respuestas-y-orden)
    - [Carga y novedades](#carga-y-novedades)
    - [Valoraciones](#valoraciones)
    - [Edición y eliminación](#edición-y-eliminación)
    - [Avisos de respuestas](#avisos-de-respuestas)
    - [Privacidad y comprobación](#privacidad-y-comprobación)
    - [AMI Amigos y mensajes](#ami-amigos-y-mensajes)
  - [4.5 Reserva y devolución](#45-reserva-y-devolución)
    - [RF17 Estado del objeto](#rf17-estado-del-objeto)
    - [RF25 Estado de la reclamación](#rf25-estado-de-la-reclamación)
    - [Reserva y cancelación](#reserva-y-cancelación)
    - [RF24 Confirmación de devolución](#rf24-confirmación-de-devolución)
    - [Incidencias y coherencia del proceso](#incidencias-y-coherencia-del-proceso)
  - [4.6 Actividad personal y navegación](#46-actividad-personal-y-navegación)
    - [RF16 Notificaciones](#rf16-notificaciones)
    - [RF18 Seguimiento de publicaciones y reclamaciones](#rf18-seguimiento-de-publicaciones-y-reclamaciones)
    - [RF19 Menú y navegación](#rf19-menú-y-navegación)
    - [Aspectos pendientes de concreción](#aspectos-pendientes-de-concreción)
- [5 Requisitos no funcionales](#5-requisitos-no-funcionales)
  - [5.1 Persistencia seguridad privacidad e integridad](#51-persistencia-seguridad-privacidad-e-integridad)
    - [RF3 Persistencia seguridad y privacidad](#rf3-persistencia-seguridad-y-privacidad)
  - [5.2 Usabilidad y compatibilidad](#52-usabilidad-y-compatibilidad)
    - [RF20 Adaptación a dispositivos](#rf20-adaptación-a-dispositivos)
  - [5.3 Validación y fiabilidad](#53-validación-y-fiabilidad)
  - [5.4 Rendimiento y capacidad](#54-rendimiento-y-capacidad)
  - [5.5 Verificación y condiciones de desarrollo](#55-verificación-y-condiciones-de-desarrollo)
    - [Pruebas y estabilidad](#pruebas-y-estabilidad)
    - [Aspectos pendientes de concreción](#aspectos-pendientes-de-concreción-1)
- [6 Histórico de versiones del documento](#6-histórico-de-versiones-del-documento)
  - [Base documental asociada a v1 0 0](#base-documental-asociada-a-v1-0-0)
  - [Revisión funcional del 9 de noviembre de 2026](#revisión-funcional-del-9-de-noviembre-de-2026)
  - [RF7 Publicación de pérdidas](#rf7-publicación-de-pérdidas)
  - [RF11 y RF12 Coincidencias](#rf11-y-rf12-coincidencias)
  - [RF8 RF9 RF10 y RF21 Publicación y consulta](#rf8-rf9-rf10-y-rf21-publicación-y-consulta)
  - [RF13 RF14 RF15 y RF26 Reclamación y chat](#rf13-rf14-rf15-y-rf26-reclamación-y-chat)
  - [RF16 RF17 RF24 y RF25 Proceso de devolución](#rf16-rf17-rf24-y-rf25-proceso-de-devolución)
  - [RF3 RF5 RF18 RF22 y RF23 Datos e historial](#rf3-rf5-rf18-rf22-y-rf23-datos-e-historial)
- [6 Histórico de versiones del documento continuación](#6-histórico-de-versiones-del-documento-continuación)
  - [MUR Incorporación del muro general](#mur-incorporación-del-muro-general)
  - [Pruebas y estabilidad](#pruebas-y-estabilidad-1)
  - [Revisión editorial del 9 de noviembre de 2026](#revisión-editorial-del-9-de-noviembre-de-2026)
  - [Ampliaciones de la edición previa](#ampliaciones-de-la-edición-previa)
  - [Compatibilidad de datos entre versiones](#compatibilidad-de-datos-entre-versiones)
  - [Correspondencia de las reglas documentadas](#correspondencia-de-las-reglas-documentadas)
  - [Revisión de estructura del 9 de noviembre de 2026](#revisión-de-estructura-del-9-de-noviembre-de-2026)
  - [Validación del flujo del 9 de noviembre de 2026](#validación-del-flujo-del-9-de-noviembre-de-2026)
  - [Reinicio de datos locales del 9 de noviembre de 2026](#reinicio-de-datos-locales-del-9-de-noviembre-de-2026)
  - [Concreción de publicación y consulta del 9 de noviembre de 2026](#concreción-de-publicación-y-consulta-del-9-de-noviembre-de-2026)
  - [Concreción de reclamaciones y chat del 9 de noviembre de 2026](#concreción-de-reclamaciones-y-chat-del-9-de-noviembre-de-2026)
  - [Alcance de devolución y actividad del 9 de noviembre de 2026](#alcance-de-devolución-y-actividad-del-9-de-noviembre-de-2026)
  - [Foro de la comunidad del 29 de noviembre de 2026](#foro-de-la-comunidad-del-29-de-noviembre-de-2026)
  - [Consolidación documental del 29 de noviembre de 2026](#consolidación-documental-del-29-de-noviembre-de-2026)
  - [Unificación del formato documental del 29 de noviembre de 2026](#unificación-del-formato-documental-del-29-de-noviembre-de-2026)
<!-- indice-fin -->

## 1 Introducción

Este documento consolida el alcance y el comportamiento de ReFind contrastados con la implementación 149529a el 29/11/2026. Define propósito, subsistemas, requisitos funcionales y condiciones no funcionales. Los puntos no concretados permanecen abiertos; describir una función implementada no acredita su aceptación final. El diseño técnico y las pruebas se mantienen en [Diseño del sistema](Diseno_sistema_ReFind.md) y [Pruebas del sistema](Pruebas_sistema_ReFind.md).

Los requisitos describen el comportamiento exigido al sistema. Su presencia en esta especificación no acredita que estén implementados. Los aspectos que requieren una decisión adicional se identifican dentro de su ámbito y se concretan antes de implementar el caso afectado.

### Relación con el catálogo de requisitos

El catálogo de Requisitos.xlsx y esta especificación deben identificar el mismo requisito mediante el mismo código, nombre y significado. Esta especificación desarrolla su comportamiento y restricciones; el Excel permite relacionarlo con la planificación, las pruebas y el seguimiento. La coincidencia se comprueba por identificador, sin depender únicamente del número de apartado.

## 2 Descripción general del sistema

### Propósito y objetivos

ReFind facilita la recuperación de objetos encontrados. Quien encuentra un objeto registra un hallazgo; quien pierde algo consulta los hallazgos disponibles y reclama el que considera suyo. El sistema permite contrastar la propiedad, comunicarse de forma privada y dejar constancia de la devolución.

El sistema debe permitir localizar posibles hallazgos sin revelar los detalles empleados para verificar su propiedad, vincular cada objeto con la persona que lo encontró y mantener separados los datos y conversaciones de distintos reclamantes.

### Alcance

La aplicación comprende cuentas, publicación y consulta de hallazgos, reclamaciones, verificación manual, chat privado por reclamación, reservas, devolución, avisos, seguimiento personal y foro. Amigos y mensajes se conserva como canal independiente. Solo admite publicaciones de objetos encontrados y rechaza el alta de pérdidas también mediante peticiones directas. La devolución se realiza exclusivamente desde una reclamación. No se ofrecen intercambios independientes, valoraciones de usuarios ni pantalla general Mi historial; se conservan los registros internos y los antecedentes autorizados.

### Usuarios y participación

Un visitante puede consultar la información pública sin disponer de cuenta. Un usuario autenticado puede publicar hallazgos, reclamar, conversar y participar en el foro. El autor es quien publica el hallazgo; el reclamante es quien solicita recuperarlo. Una misma persona puede desempeñar ambos papeles en objetos diferentes.

### Funcionamiento global

- El autor publica datos públicos mínimos del hallazgo y conserva detalles reservados para contrastar la propiedad.

- La persona que busca un objeto consulta el listado y sus filtros. Para reclamar un hallazgo disponible de otra persona debe autenticarse y aportar información privada sobre el objeto.

- El envío abre una conversación privada. El autor contrasta los datos, solicita aclaraciones y acepta o rechaza la reclamación.

- La aceptación reserva el objeto para ese reclamante. La devolución se completa cuando el autor confirma la entrega y el reclamante confirma la recepción.

- El sistema registra los estados, conserva el historial autorizado y emite los avisos correspondientes. El foro ofrece dudas, orientación e información práctica, separadas de este proceso.

### Información principal

El sistema relaciona usuarios, hallazgos, datos reservados, reclamaciones, conversaciones, mensajes, reservas, entregas y notificaciones. Cada hallazgo conserva su autor; cada reclamación identifica su objeto y participantes. Los mensajes del foro se mantienen separados de las comunicaciones privadas.

## 3 Organización en subsistemas

Los subsistemas agrupan responsabilidades funcionales. Esta división describe el sistema y sus relaciones, sin imponer una arquitectura técnica ni una distribución en servicios.

### 3.1 Cuenta y acceso

Gestiona registro, sesión, contraseñas y perfil. Proporciona la identidad utilizada por los demás subsistemas.

Requisitos: RF1, RF2, RF4, RF5, RF6.

### 3.2 Publicación y consulta de hallazgos

Registra el objeto y su autor; gestiona consulta, búsqueda, detalle, edición y retirada. Proporciona los hallazgos sobre los que se reclama.

Requisitos: RF8, RF9, RF10, RF21, RF22, RF23.

### 3.3 Reclamación y verificación

Recibe las pruebas del interesado y permite al autor decidir sobre la propiedad. Inicia el chat y comunica la aceptación al proceso de reserva.

Requisitos: RF13, RF14.

### 3.4 Comunicación privada y foro de la comunidad

Gestiona conversaciones entre participantes y mensajes generales. Mantiene separados los permisos y datos de ambos canales.

Requisitos: RF15, RF26, FOR, AMI.

### 3.5 Reserva y devolución

Gestiona estados, aceptación, reserva, cancelación y doble confirmación de entrega. Comunica los resultados al historial y las notificaciones.

Requisitos: RF17, RF24, RF25.

### 3.6 Actividad personal y navegación

Agrupa publicaciones y reclamaciones propias en Mi actividad y ofrece Mis avisos por separado. Mantiene accesos según sesión, propiedad y estado, sin pantalla general de historial.

Requisitos: RF16, RF18, RF19.

Persistencia, seguridad, privacidad, integridad, rendimiento, usabilidad y compatibilidad afectan a todos los subsistemas y se especifican en el apartado 5. RF3 y RF20 mantienen sus identificadores del catálogo. FOR identifica el Foro de la comunidad.

## 4 Requisitos funcionales por subsistema

### 4.1 Cuenta y acceso

Este subsistema permite que cada persona disponga de una identidad y acceda a sus datos y funciones autorizadas. Las operaciones sobre objetos, reclamaciones y mensajes utilizan la identidad de la sesión.

#### RF1 Registro de usuario

El registro exige nombre de usuario de 3–30 caracteres, nombre de hasta 100, apellidos de hasta 150, correo válido de hasta 254, contraseña y confirmación coincidente. El nombre de usuario admite letras, números, guion y guion bajo, empezando y terminando por letra o número; se normaliza a minúsculas. Usuario y correo son únicos sin distinguir mayúsculas. Organización es opcional, hasta 200 caracteres. La contraseña admite 12–128 caracteres, incluidos espacios, y se guarda como hash Argon2id. El alta conduce al acceso sin iniciar sesión automáticamente; no existe verificación del correo en esta versión.

#### RF2 Inicio y cierre de sesión

El sistema valida las credenciales antes de conceder acceso. El usuario puede cerrar su sesión. Las credenciales incorrectas producen un mensaje claro y no permiten acceder. Las sesiones se gestionan mediante mecanismos seguros de autenticación.

#### RF4 Recuperación y cambio de contraseña

El cambio autenticado exige contraseña actual y confirmación de la nueva, con los límites de RF1. La recuperación solicita el correo y responde igual exista o no la cuenta. El enlace es de un solo uso y caduca en una hora; se rechazan los enlaces caducados o utilizados. Tras restablecer, la contraseña anterior deja de servir y se invalidan las sesiones y enlaces pendientes. En el entorno local el enlace se escribe en la consola; el envío SMTP real requiere configuración y comprobación propias.

#### RF5 Perfil de usuario

Cada usuario consulta su perfil privado y un resumen de hallazgos, reclamaciones activas y devoluciones completadas. Accede a sus publicaciones, reclamaciones y avisos; no se ofrece un historial general. Ante otras personas solo se muestra el nombre de usuario, sin correo, avatar ni otros datos privados.

#### RF6 Edición del perfil

Solo el titular puede editar nombre de usuario, nombre, apellidos, correo y organización, con las reglas del registro. Edad es opcional y admite enteros de 13–120; localidad hasta 100 caracteres y descripción hasta 500. Puede añadir o quitar una foto privada JPG, PNG o WebP de hasta 5 MiB, normalizada a WebP de hasta 512 × 512. Los cambios se validan y persisten; no se pueden modificar perfiles ajenos.

#### Condiciones implementadas y aceptación

Se documentan los límites efectivamente implementados en RF1 y RF6. La aceptación de cuenta y recuperación se registra en ACE-001 y ACE-002; el correo SMTP real no se considera validado por la recuperación en modo de consola.

### 4.2 Publicación y consulta de hallazgos

Este subsistema permite registrar y localizar hallazgos. Separa la información pública que ayuda a reconocer posibles objetos de los detalles privados que utiliza el autor para verificar su propiedad.

#### RF8 Publicación de objeto encontrado

El usuario autenticado registra un hallazgo con los campos de la tabla. La autoría se obtiene de la sesión y queda vinculada al objeto; no se acepta una identidad proporcionada en el formulario. El título se genera a partir del tipo general y el campus, por ejemplo, «Mochila encontrada en el campus de…».

| Campo | Obligatorio | Visibilidad |
| --- | --- | --- |
| Categoría | Sí | Pública |
| Tipo general del objeto | Sí | Pública |
| Universidad y campus | Sí | Pública |
| Zona general del hallazgo | Sí | Pública |
| Fecha aproximada del hallazgo | Sí | Pública |
| Detalles distintivos | Sí | Solo el autor |
| Fotografía del objeto | No | Solo el autor |
| Lugar exacto y dónde lo guarda | No | Solo el autor |

Marca, modelo, color, contenido, fotografía y ubicación exacta forman parte de la información reservada y no se publican. Las fotografías y el lugar donde se guarda el objeto son opcionales. Los datos reservados solo son accesibles para el autor, incluso cuando acepta una reclamación.

#### RF9 Visualización de hallazgos

Cualquier visitante puede consultar los datos públicos y el estado de los hallazgos disponibles o reservados. El listado permite acceder al detalle. Los objetos devueltos o retirados dejan de aparecer en la búsqueda pública; el autor y sus reclamantes conservan el acceso autorizado desde sus publicaciones y reclamaciones.

#### RF10 Búsqueda y filtros

La búsqueda utiliza exclusivamente categoría, tipo general, universidad, campus, zona general y fecha aproximada. Los resultados cumplen los filtros seleccionados. El usuario puede modificar o eliminar filtros. Los campos reservados no intervienen en la búsqueda pública.

#### RF21 Detalle del hallazgo

El detalle muestra los campos públicos y el estado del objeto. Las acciones disponibles dependen de la sesión, la autoría y el estado. Desde un objeto disponible se puede iniciar una reclamación; se exige autenticación antes de enviarla. Los mapas públicos muestran referencias generales sin revelar coordenadas ni lugares exactos reservados.

### Gestión de publicaciones

#### RF22 Edición del hallazgo

Solo el autor puede editar los datos de un hallazgo disponible o reservado, sin modificar su autoría ni el estado mediante el formulario. Con reclamaciones existentes se conservan las versiones anteriores para consulta del autor y se notifican los cambios públicos a los reclamantes activos. Los datos privados y sus versiones siguen siendo exclusivos del autor. Se validan los campos obligatorios. Un hallazgo devuelto o retirado no admite edición ni reactivación.

#### RF23 Retirada del hallazgo

El autor puede retirar un objeto disponible indicando el motivo y confirmando la acción. Se cierra cada reclamación abierta por retirada del objeto, se avisa a sus participantes y se conserva el historial, incluidas reclamaciones y conversaciones. Si el objeto está reservado, debe cancelarse antes la reserva según RF25; una confirmación existente exige el acuerdo de ambos. No se retira ni reactiva un objeto devuelto. Un objeto retirado no se reactiva en esta primera versión.

#### Condiciones de publicación y consulta

Las categorías son Electrónica, Documentos, Llaves, Ropa, Accesorios, Mascotas y Otros. El tipo general admite de 2 a 60 caracteres, sin incluir rasgos distintivos; los detalles privados, de 10 a 2000. Universidad y campus admiten de 2 a 180 caracteres y la zona general, de 2 a 150. Lugar exacto y depósito son opcionales y admiten hasta 250 caracteres. Se admiten hasta cinco fotografías privadas opcionales por hallazgo, JPG, PNG o WebP, de hasta 5 MiB cada una. Se comprueba su contenido. El formulario permite previsualizarlas y quitar cada una con una ×; la retirada de fotos guardadas se confirma al guardar los cambios. Las versiones anteriores conservan sus fotografías, accesibles solo al autor. Cada objeto se publica por separado y un usuario puede tener varias publicaciones. La fecha aproximada se indica como día o intervalo inclusivo válido, sin fechas futuras. En una publicación nueva, la fecha inicial propone el día actual y permite modificarlo; la final comienza vacía. Al corregir errores o editar se conservan las fechas introducidas o guardadas, incluso si el usuario ha dejado la inicial vacía para corregirla.

Los filtros públicos combinan texto general, categoría, universidad, campus, zona y fechas mediante coincidencia conjunta. Las fechas seleccionan intervalos que se solapan. Se muestran 20 resultados por página, ordenados del más reciente al más antiguo, y se permite limpiar los filtros. La búsqueda no utiliza detalles privados, fotografía, lugar exacto ni depósito.

El alta ofrece un único selector opcional del punto del hallazgo. Su posición exacta permanece privada y el servidor deriva de ella la referencia aproximada pública, sin pedir otra ubicación al usuario. El servidor redondea sus coordenadas a dos decimales antes de almacenarlas, con una resolución aproximada de un kilómetro que varía con la latitud. No representa el punto exacto del hallazgo ni límites oficiales del campus. Los hallazgos sin referencia cartográfica siguen disponibles en la lista; el mapa nunca exige compartir la ubicación del dispositivo.

La captura opcional de ubicación se inicia solo al pulsar el control y permite corregir o quitar el punto, conservando el texto manual. Se guardan por separado la posición original y la custodia actual, accesibles solo al autor; la custodia se actualiza mientras el hallazgo está disponible o reservado. El alta no solicita coordenadas públicas separadas; el servidor deriva la referencia aproximada redondeada a partir de la posición del hallazgo. La edición conserva el punto original y las referencias ya guardadas, incluidas las de publicaciones anteriores. La ubicación actual se presenta como «Dónde está ahora el objeto», con texto opcional visible y controles de posición precisa desplegables. Un fallo de permiso, mapa o dirección no impide introducir el lugar manualmente ni debe sobrescribir el borrador. El servicio de direcciones es opcional y no está configurado por defecto.

La edición y la retirada mantienen las restricciones de privacidad e historial del apartado 5 y de RF18. La retirada comunica el cierre de reclamaciones a los subsistemas de reserva y actividad personal.

### 4.3 Reclamación y verificación

Este subsistema permite al interesado aportar información privada sobre un hallazgo y al autor comprobar si corresponde a su propietario. La decisión es humana y se toma sobre los datos de cada reclamante por separado.

#### RF13 Reclamación del objeto

El usuario autenticado puede reclamar un hallazgo disponible ajeno. La reclamación identifica objeto, reclamante y autor. Solo se admite una activa por persona y objeto; pendiente, en espera y aceptada se consideran activas. Mientras está activa, las ampliaciones se incorporan a ella. Tras rechazo o cancelación se permite una nueva si el objeto está disponible y el usuario explica qué información o prueba adicional aporta; adjuntar un archivo no es obligatorio. Se conserva y vincula el antecedente, visible solo para sus participantes. Distintos reclamantes no acceden a respuestas ajenas.

#### Formulario de reclamación

| Campo | Obligatorio | Visibilidad |
| --- | --- | --- |
| Descripción del objeto y características recordadas | Sí | Reclamante y autor |
| Algún detalle distintivo | Sí | Reclamante y autor |
| Dónde cree que lo perdió | Sí | Reclamante y autor |
| Cuándo cree que lo perdió | Sí; admite «No lo recuerdo» | Reclamante y autor |
| Foto anterior, justificante u otra prueba | No | Reclamante y autor |
| Información adicional | No en la primera; sí al reclamar de nuevo | Reclamante y autor |

La descripción puede incluir aspecto, color, marca o modelo si se recuerdan; ninguna de estas características es obligatoria por separado. La fecha admite «No lo recuerdo». La identidad del reclamante procede de la sesión. No se solicitan contraseñas, PIN, documentos de identidad completos ni datos bancarios. El formulario no revela la información reservada del autor.

#### RF14 Verificación del propietario

El autor contrasta la información del reclamante con los detalles que conoce. Puede solicitar aclaraciones y aceptar o rechazar indicando el motivo del rechazo. Rechazar cierra únicamente esa reclamación: el objeto sigue disponible y las demás pendientes continúan. El sistema exige información adicional al repetir una reclamación, pero el autor valora si demuestra la propiedad. No existe reconocimiento automático. Pruebas y respuestas solo son visibles para el autor y el reclamante correspondiente.

#### Condiciones del formulario y de las pruebas

La descripción y los detalles distintivos admiten de 10 a 2000 caracteres cada uno; el lugar de pérdida, de 2 a 250. La explicación de información adicional al repetir una reclamación admite de 10 a 2000. La fecha puede ser un día o un intervalo inclusivo válido sin fechas futuras, o marcarse como desconocida. Se admiten hasta tres evidencias opcionales JPG, PNG, WebP o PDF de hasta 5 MB cada una, accesibles únicamente para los dos participantes.

### 4.4 Comunicación privada y foro de la comunidad

El chat permite aclarar una reclamación entre sus dos participantes. El foro ofrece dudas, orientación e información práctica a los usuarios autenticados. Cada canal mantiene su contexto y sus permisos.

#### RF15 Chat privado

El envío de una reclamación abre una conversación independiente entre autor y reclamante, sin exigir amistad ni compartir teléfono. Ambos pueden escribir mientras la reclamación esté pendiente, en espera o aceptada. Tras rechazo, cancelación, retirada o devolución, conversación y pruebas quedan solo para consulta de sus participantes. Una nueva reclamación abre otra conversación y conserva el antecedente autorizado. Los mensajes persisten y ningún tercero accede a ellos.

Cada mensaje contiene de 1 a 2000 caracteres y puede acompañarse de hasta tres archivos JPG, PNG, WebP o PDF de hasta 5 MB cada uno. Los archivos se validan por formato, contenido y tamaño y se sirven únicamente a los participantes autenticados. La conversación permite recuperar mensajes anteriores y recibir los nuevos sin perder el texto en preparación.

#### RF26 Listado de conversaciones

Cada usuario consulta las conversaciones en las que participa y puede abrir sus mensajes. Cada entrada identifica su hallazgo y reclamación. No se muestran conversaciones ni pruebas de terceros o de otros reclamantes.

#### FOR Foro de la comunidad

El Foro de la comunidad es un espacio común para todos los usuarios autenticados, sin separación por universidad. En el menú se denomina Foro. Permite dudas, orientación e información práctica sobre objetos encontrados y el uso de ReFind. No admite anuncios de objetos perdidos o encontrados ni gestiona reclamaciones o devoluciones. Sin sesión no se puede leer ni participar. No hay moderación administrativa en esta versión.

#### Contenido y funcionamiento del foro

Se publica un comentario directamente, sin título ni creación de un tema aparte. Comentarios y respuestas contienen de 1 a 2000 caracteres de texto; se rechazan mensajes vacíos o compuestos solo por espacios. No se admiten fotografías ni archivos adjuntos. El formulario muestra: «Comparte dudas e información práctica. No publiques anuncios de objetos perdidos o encontrados ni datos personales». Esta norma es informativa: no se bloquean mensajes automáticamente por palabras.

#### Respuestas y orden

Solo se puede responder a comentarios o respuestas de otros usuarios, también dentro de un hilo propio. Los mensajes propios se pueden editar, pero no responder. Todas las respuestas aparecen bajo el comentario original, en un único nivel visual, indicando a quién se responde. Se muestra el nombre de usuario y la fecha, sin revelar datos privados del perfil. Los comentarios principales se ordenan del más reciente al más antiguo; las respuestas, de la más antigua a la más reciente.

#### Carga y novedades

Inicialmente se muestran 20 comentarios, con «Cargar más» para consultar los anteriores. «Ver respuestas (n)» despliega las primeras 20 respuestas y permite cargar más. Las novedades se anuncian con «Hay nuevos comentarios» y se incorporan cuando el usuario lo decide, sin desplazar involuntariamente su lectura ni perder el borrador.

#### Valoraciones

Comentarios y respuestas admiten «Me ha servido» y «No me ha servido». Cada usuario puede mantener una sola valoración por mensaje, cambiarla o retirarla; puede valorar sus propios mensajes. Se muestran únicamente los contadores, sin identificar a quienes han valorado. Son valoraciones de mensajes, independientes de las antiguas valoraciones de usuarios retiradas en I07.

#### Edición y eliminación

Solo el autor puede editar o eliminar su comentario o respuesta. Si cambia el texto, se muestra «Editado», se mantiene la posición original y se reinician sus valoraciones. Guardar sin cambios no reinicia las valoraciones. Al eliminar un mensaje con respuestas, se conserva la conversación con «Comentario eliminado», sin texto ni autor del mensaje eliminado. Se retiran sus valoraciones y se desactiva la respuesta directa a ese mensaje. Las respuestas existentes se conservan y se puede seguir respondiendo a ellas.

#### Avisos de respuestas

Las respuestas generan una notificación dentro de ReFind para el autor del mensaje al que se responde. Responder a una respuesta avisa a su autor, no a todos los participantes ni automáticamente al autor del comentario principal. El aviso identifica al usuario que responde, permite abrir la conversación y señalar la respuesta nueva y mantiene su estado de leído o pendiente. No hay correos ni avisos por valoraciones. No se permite responder a mensajes propios.

#### Privacidad y comprobación

El foro no publica automáticamente pruebas, chats ni información privada de hallazgos o reclamaciones. Los permisos se comprueban en el servidor, incluidas peticiones directas. Las pruebas de FOR se desarrollan junto con cada parte implementada: validación, permisos, respuestas, valoraciones, edición, eliminación, avisos y carga. Cada entrega parcial se comprueba antes de continuar y al terminar se ejecuta la regresión completa. El acuerdo funcional no acredita implementación ni pruebas superadas.

#### AMI Amigos y mensajes

Función existente identificada en esta consolidación, sin ampliar su implementación. El usuario autenticado busca otras cuentas por nombre de usuario, envía solicitudes y acepta, rechaza o cancela las que le corresponden. No puede solicitar amistad consigo mismo. Solo una amistad aceptada permite abrir el chat privado entre ambos; no es necesaria para el chat por reclamación. Eliminar la amistad retira el acceso y elimina los mensajes y adjuntos de ese canal según su implementación actual. Esta eliminación no afecta al expediente de una reclamación.

El mensaje admite texto de hasta 2000 caracteres y hasta cinco adjuntos; se exige texto o al menos un archivo. Las imágenes JPG, PNG, WebP y GIF admiten hasta 10 MiB; otros formatos admitidos (PDF, documentos Office, TXT, CSV y ZIP), hasta 20 MiB. La descarga requiere pertenecer a la conversación. Los límites de este canal no se aplican al chat de reclamación, cuyo contrato es RF15. Se incorpora AMI como identificador documental del comportamiento existente; su aceptación queda pendiente en ACE-011.

### 4.5 Reserva y devolución

Este subsistema coordina la asignación del objeto a un reclamante y la confirmación de su entrega. Mantiene la coherencia entre el estado del objeto, las reclamaciones y la devolución, incluidas las operaciones simultáneas.

#### RF17 Estado del objeto

El objeto tiene uno de estos estados: disponible, reservado, devuelto o retirado. Los cambios proceden de las acciones autorizadas de reclamación, reserva, devolución y retirada. Los objetos reservados, devueltos o retirados no admiten nuevas reclamaciones.

#### RF25 Estado de la reclamación

Los estados son pendiente, en espera, aceptada, completada, rechazada, cancelada, cerrada por retirada del objeto y cerrada por entrega a otra persona. Pendiente, en espera y aceptada son activos a efectos de unicidad. El autor acepta o rechaza las pendientes; el reclamante puede cancelar su solicitud pendiente o en espera con motivo. El rechazo también exige motivo. La cancelación de una aceptada se rige por las reglas de reserva. Una acción sobre una reclamación no cierra las de otros interesados salvo retirada o devolución completada.

#### Reserva y cancelación

Aceptar una reclamación reserva el objeto para una sola persona y deja las demás en espera, sin rechazarlas. Sin confirmaciones, cualquiera de los participantes puede cancelar la reserva indicando el motivo: esa reclamación se cierra como cancelada, el objeto vuelve a disponible y las que estaban en espera vuelven a pendientes. Con una confirmación, la reserva se mantiene y no se permite cancelación unilateral. Si hay desacuerdo, se registra una incidencia; ambos deben acordar anular la confirmación antes de cancelar y liberar la reserva. Se conservan las actuaciones y se notifican los cambios.

#### RF24 Confirmación de devolución

El autor confirma la entrega y el reclamante confirma la recepción, cada uno únicamente su parte. Una sola confirmación mantiene la reserva sin cierre automático por tiempo. Ambas completan la reclamación y marcan el objeto devuelto una sola vez; las demás reclamaciones activas se cierran por entrega a otra persona. El objeto sale de la búsqueda pública. Ante acciones simultáneas, se valida el estado vigente y se aplica una operación compatible cada vez, sin doble reserva ni doble entrega; un reintento no duplica el resultado.

#### Incidencias y coherencia del proceso

Una incidencia tras la primera confirmación mantiene la reserva hasta la aclaración y el acuerdo de ambos o la confirmación que completa la devolución. No se introduce resolución administrativa ni liberación automática. Una cancelación concurrente no puede deshacer una devolución ya completada.

### 4.6 Actividad personal y navegación

Este subsistema reúne el seguimiento del proceso para cada usuario y facilita el acceso a las funciones de la aplicación. Recibe los eventos de publicación, reclamación, conversación y devolución.

#### RF16 Notificaciones

El sistema genera avisos por reclamación, mensaje, aceptación o rechazo, cancelación, devolución, retirada y cambios públicos del hallazgo con reclamantes activos. La liberación de reserva avisa a los participantes afectados sin revelar pruebas ni identidades de otros reclamantes. Cada usuario consulta solo sus avisos, en páginas de 20, puede marcarlos como leídos, eliminar uno o eliminar los leídos conservando los no leídos. Eliminar avisos no elimina el evento, la conversación o el hallazgo. Las respuestas del foro notifican solo al autor del mensaje respondido; no se permiten respuestas propias ni se envían avisos por votos o correo.

#### RF18 Seguimiento de publicaciones y reclamaciones

Mi actividad reúne Mis publicaciones y Mis reclamaciones, incluidas las finalizadas. No existe una pantalla general Mi historial. El autor conserva acceso a las versiones de sus hallazgos; cada reclamante consulta sus solicitudes, pruebas y conversaciones según sus permisos. Los registros internos de decisiones y cambios de estado se conservan sin exponer datos de otros reclamantes. No hay borrado automático por antigüedad en esta primera versión.

#### RF19 Menú y navegación

El menú permite acceder a las secciones principales y volver a ellas de forma consistente. Cada opción conduce a su pantalla o sección correspondiente. La apertura, cierre y animación del menú funcionan cuando se utilizan. El lateral agrupa Mis publicaciones y Mis reclamaciones en Mi actividad, con dos pestañas y apertura inicial de Mis publicaciones. Mis avisos permanece separado. No se muestra Mi historial.

#### Aspectos pendientes de concreción

El plazo definitivo de conservación y el procedimiento de eliminación de datos se concretan antes de utilizar el sistema con datos personales reales. La ausencia de borrado automático en esta versión no fija un plazo definitivo.

## 5 Requisitos no funcionales

Estas condiciones se aplican a los subsistemas afectados con independencia del recorrido que realice el usuario. Las referencias DOC16–DOC21 corresponden a las utilizadas en la hoja Trazabilidad del Excel; RF3 y RF20 conservan los identificadores del catálogo.

### 5.1 Persistencia seguridad privacidad e integridad

#### RF3 Persistencia seguridad y privacidad

La información de usuarios, hallazgos, datos reservados, versiones, reclamaciones, conversaciones, mensajes, notificaciones y entregas se conserva después de cerrar y volver a ejecutar la aplicación. Las relaciones garantizan la integridad de los datos. Cada hallazgo mantiene su autor y cada reclamación, sus participantes y objeto.

Cada usuario solo realiza acciones y consulta datos autorizados. Solo el autor accede a los datos reservados del hallazgo, también después de aceptar una reclamación. Autor y reclamante acceden a las pruebas de su reclamación y a su conversación. La protección se aplica a formularios, respuestas, HTML, búsquedas, mapas, foro, avisos y descargas, incluidas URL directas. Las contraseñas no se almacenan en texto plano. Los permisos se comprueban en el servidor y no dependen de ocultar controles en la interfaz.

Correspondencia: RF3; DOC17 Seguridad y privacidad; DOC19 Entidades e integridad; DOC20 Roles y permisos. La integridad incluye conservar las relaciones entre hallazgo, autor, reclamaciones, mensajes y entrega, sin permitir operaciones de usuarios ajenos.

### 5.2 Usabilidad y compatibilidad

#### RF20 Adaptación a dispositivos

La interfaz se adapta a ordenador, tablet y móvil mediante navegador web. Menú, formularios, botones, imágenes y textos se ajustan al tamaño disponible sin cortes ni superposiciones que impidan su uso. La navegación y el rendimiento se mantienen utilizables.

Los formularios indican sus campos obligatorios y permiten comprender los errores de validación. Los tamaños de pantalla, navegadores y condiciones concretas de compatibilidad requieren definición para su aceptación.

### 5.3 Validación y fiabilidad

Referencia DOC16. Los formularios identifican los datos ausentes o incorrectos mediante mensajes comprensibles. Los errores previsibles no provocan cierres inesperados ni exponen información técnica sensible. El sistema debe mantener la integridad de los datos y evitar fallos críticos en los recorridos principales.

### 5.4 Rendimiento y capacidad

Referencia DOC18. Las consultas y búsquedas se ejecutan en un tiempo adecuado para el uso de la aplicación. El sistema evita cargas innecesarias y mantiene su utilidad al aumentar el número de publicaciones. Los tiempos máximos, volumen de datos y carga concurrente se concretan antes de establecer las pruebas de aceptación de rendimiento.

### 5.5 Verificación y condiciones de desarrollo

#### Pruebas y estabilidad

La documentación y la revisión del impacto sobre las pruebas preceden a los cambios de código y tests. Las pruebas cubren registro, sesión, hallazgos, consulta, reclamación, verificación, chat, reserva, devolución, avisos, historial y foro, incluidos permisos, privacidad, errores y concurrencia. También verifican los dispositivos acordados y la ausencia de fallos críticos en los recorridos principales. Las pruebas de cada parte de FOR se desarrollan y ejecutan junto con su implementación; al finalizar se ejecuta la regresión completa.

Cada prueba se vincula con su requisito y resultado esperado. Antes de retirar una prueba se identifica su sustituto o la decisión que la deja fuera de alcance, conservando la cobertura vigente de seguridad e integridad. El catálogo único de pruebas y su aceptación se mantiene en [Pruebas del sistema](Pruebas_sistema_ReFind.md). Jesús revisa documentación, código y pruebas antes de cada commit.

En desarrollo, los datos locales de prueba son desechables. Debe existir un procedimiento común para limpiar y reconstruir las bases locales de desarrollo, integración y E2E con todas las migraciones compartidas, sin convertir los datos antiguos. Debe comprobar el destino y preservar el aislamiento entre entornos, gestionar los archivos de prueba asociados y permitir repetir la reconstrucción. Cada desarrollador registra la verificación en sus tres bases. Esta herramienta no cambia las reglas de conservación del historial dentro de la aplicación.

Referencia DOC21. La evidencia de aceptación identifica el requisito, las condiciones de ejecución, el resultado esperado y el resultado obtenido. Las pruebas se revisan cuando cambia el comportamiento especificado; los casos aún no ejecutados permanecen pendientes.

#### Aspectos pendientes de concreción

Condiciones medibles de seguridad, dispositivos y navegadores soportados, tiempos de respuesta, cargas y criterios de aceptación. El catálogo del Excel debe distinguir los requisitos funcionales de los no funcionales y mantener la correspondencia de RF3, RF20 y DOC16–DOC21 sin duplicar obligaciones.

## 6 Histórico de versiones del documento

Las revisiones documentales se distinguen de las versiones del software. La referencia v1.0.0 identifica la base del sistema y no asigna esa numeración al documento.

### Base documental asociada a v1 0 0

Referencia de los identificadores RF1–RF26 y de las ampliaciones propuestas. El contenido sustituido se conserva en el control de versiones del proyecto.

### Revisión funcional del 9 de noviembre de 2026

Se incorporan los formularios de hallazgo y reclamación, la separación de datos públicos y privados y las reglas del proceso. Los requisitos afectados y los motivos se registran a continuación.

### RF7 Publicación de pérdidas

Excluido del alcance vigente. El usuario que pierde un objeto consulta hallazgos y reclama el que considera suyo. Motivo: centrar la aplicación en los objetos encontrados y la verificación de su propiedad. El identificador no se reutiliza.

### RF11 y RF12 Coincidencias

Fuera del recorrido vigente. Su retirada definitiva o eventual redefinición sigue pendiente. Motivo: la recuperación se inicia mediante consulta de hallazgos y reclamación, sin exigir publicaciones de pérdidas ni un motor de coincidencias. Los identificadores no se reutilizan.

### RF8 RF9 RF10 y RF21 Publicación y consulta

Se delimitan los campos públicos, los reservados, el título generado y la consulta sin sesión. Motivo: permitir reconocer posibles hallazgos sin proporcionar los detalles usados para verificar la propiedad.

### RF13 RF14 RF15 y RF26 Reclamación y chat

Se establece el formulario de reclamación, la verificación manual y una conversación privada por reclamación sin amistad previa. Motivo: permitir al autor contrastar la propiedad y separar a los interesados.

### RF16 RF17 RF24 y RF25 Proceso de devolución

Se precisan avisos, reserva única, cancelación, doble confirmación y cierre de otras reclamaciones. Motivo: evitar entregas duplicadas o cierres sin confirmación de ambas partes.

### RF3 RF5 RF18 RF22 y RF23 Datos e historial

Se concretan privacidad, asociación con el autor, edición, retirada y conservación del proceso. Motivo: proteger datos personales y permitir revisar las actuaciones relacionadas con un hallazgo.

## 6 Histórico de versiones del documento continuación

### MUR Incorporación del muro general

Se incorpora la comunicación general entre usuarios autenticados separada del chat privado. Motivo: atender cuestiones comunes sin exponer pruebas de propiedad. El identificador definitivo está pendiente.

### Pruebas y estabilidad

Se establece la revisión de pruebas antes de modificar código, la trazabilidad y la justificación de sustituciones o retiradas. Motivo: alinear la validación con los requisitos vigentes sin perder cobertura aplicable.

### Revisión editorial del 9 de noviembre de 2026

Se consolida la especificación en requisitos vigentes, puntos pendientes e histórico. Se eliminan del cuerpo las explicaciones «antes y ahora», el seguimiento de iteraciones y los resultados de pruebas del sistema anterior. Motivo: disponer de una especificación que pueda leerse sin reconstruir la conversación ni confundir requisito con implementación.

Se mantienen los identificadores de los requisitos. Los formularios y reglas se integran en el apartado 4 por subsistema; las condiciones transversales, en el apartado 5. Las referencias numéricas de ediciones previas requieren conciliación en el catálogo y documentos relacionados.

### Ampliaciones de la edición previa

Los antiguos apartados 22–34 contenían propuestas, no requisitos aprobados: coincidencias avanzadas, comparación de descripciones y fotos, detección de conductas sospechosas, valoraciones, organizaciones y administración, entrega con QR, estadísticas, inteligencia artificial, publicación automática, aprendizaje e integraciones. Se retiran del cuerpo normativo para no presentarlas como obligaciones. La privacidad de mapas se integra en RF21; el crecimiento del volumen se recoge en rendimiento. El alcance de Amigos y valoraciones continúa pendiente de decisión.

### Compatibilidad de datos entre versiones

Queda pendiente decidir la conservación o conversión de publicaciones de pérdidas, fotografías y relaciones de amistad existentes. Motivo: definir una migración compatible con la privacidad y el alcance vigente. Esta decisión no se presupone resuelta por la revisión editorial.

### Correspondencia de las reglas documentadas

Correspondencia de reglas: R01 → apartados 2 y 4.2; R02 → RF13; R03 → RF15 y RF26; R04 → RF14; R05 → RF17 y RF25; R06 → RF25 y reserva y cancelación; R07 → RF24; R08 → RF24 y RF25; R09 → RF18, RF22 y RF23; R10 → RF16. MUR identifica el muro general.

### Revisión de estructura del 9 de noviembre de 2026

Se adopta el nombre Especificación del sistema.docx y el índice de introducción, descripción general, subsistemas, requisitos funcionales, requisitos no funcionales e histórico. Motivo: describir el sistema que se va a implementar y organizar sus responsabilidades antes de detallar las funciones. Se conservan los códigos RF y las referencias DOC de cobertura; los puntos abiertos permanecen identificados, sin convertirlos en decisiones aprobadas.

### Validación del flujo del 9 de noviembre de 2026

RF3 y RF5: identidad pública limitada al nombre de usuario y protección de datos y archivos por participante. RF13 y RF14: rechazo con motivo y nueva reclamación con aportación adicional. RF15 y RF26: conversaciones independientes y consulta sin escritura tras el cierre. Motivo: proteger la verificación y conservar los antecedentes sin exponer a otros interesados.

RF17, RF24 y RF25: estados de espera y cierre por retirada, liberación de reserva, confirmación parcial, incidencia y anulación por acuerdo de ambos. RF16, RF18, RF22 y RF23: avisos por cambios públicos, versiones, retirada con motivo y acceso al historial. MUR: sin moderación administrativa en esta versión. Motivo: cerrar reglas del ciclo de reclamación y evitar devoluciones o cancelaciones incompatibles. El plazo definitivo de conservación sigue pendiente antes de usar datos personales reales.

### Reinicio de datos locales del 9 de noviembre de 2026

RF3 y DOC21: se autoriza descartar los datos locales de desarrollo y reconstruir las bases limpias. Se sustituye la necesidad de convertir publicaciones, fotos y relaciones anteriores por un procedimiento de reinicio reproducible y verificado por equipo y entorno. Motivo: los datos actuales son pruebas desechables. Se mantienen los archivos de migraciones compartidos y se añaden las nuevas modificaciones; la ejecución del reinicio sigue pendiente.

### Concreción de publicación y consulta del 9 de noviembre de 2026

RF8, RF9, RF10 y RF21: se fijan los límites del formulario, los formatos de fotografía, la fecha por intervalo, la consulta con filtros públicos y páginas de 20 resultados y la referencia opcional de campus redondeada. Motivo: concretar los puntos abiertos antes de implementar y probar I05, manteniendo separados los datos empleados para verificar la propiedad.

### Concreción de reclamaciones y chat del 9 de noviembre de 2026

RF13, RF15 y RF26: se fijan límites de texto, fecha conocida o desconocida y hasta tres adjuntos JPG, PNG, WebP o PDF de 5 MB por reclamación o mensaje. Motivo: concretar la validación y las pruebas de I06 antes de implementar, manteniendo el acceso exclusivo de los participantes.

### Alcance de devolución y actividad del 9 de noviembre de 2026

RF18, RF24 y RF25: la devolución vinculada a la reclamación sustituye al intercambio independiente. Se retiran las valoraciones de la interfaz y se conservan sus datos históricos. Motivo: evitar dos recorridos de entrega incompatibles y mantener el alcance validado de recuperación de hallazgos. Decisión aprobada por Jesús para I07; Amigos no se retira con este cambio.

### Foro de la comunidad del 29 de noviembre de 2026

FOR sustituye a MUR. Se acuerda un foro común de dudas y orientación, sin anuncios de objetos ni adjuntos: texto de 1 a 2000 caracteres, respuestas en un nivel visual, valoraciones positivas/negativas de mensajes, edición, eliminación con conservación de respuestas, carga en bloques de 20 y avisos internos al destinatario. Las valoraciones de mensajes no reactivan las valoraciones de usuarios retiradas en I07. Pruebas desarrolladas junto con cada parte implementada y regresión final. Motivo: concretar la ayuda entre usuarios antes de implementar I08. Alcance funcional acordado; código, migración, ejecución de pruebas y aceptación manual pendientes.

### Consolidación documental del 29 de noviembre de 2026

Se alinea cuenta, perfil, avisos y navegación con 149529a y se identifica AMI para el canal existente entre amigos. Se mantiene FOR y se conserva el histórico de identificadores retirados. El catálogo remite a los apartados de esta especificación, sin reproducir sus criterios. Diseño y pruebas se consolidan en documentos únicos. FOR está publicado en 7685728 y la navegación/presentación en 149529a. Las anotaciones de pendientes de entradas anteriores describen su fecha; no representan el estado vigente. La aceptación final y el despliegue continúan abiertos.

### Unificación del formato documental del 29 de noviembre de 2026

La especificación pasa a Especificacion_sistema_ReFind.md, que sustituye al documento DOCX como versión vigente. Se conservan el contenido, las tablas y el histórico, y se actualizan las referencias del catálogo y del resto de documentos.
