# Revisión visual de ReFind

Revisión del 29/11/2026 solicitada por Jesús. Se conserva el funcionamiento existente y se extiende el estilo de Mi actividad al resto de las vistas.

- Inicio: fotografía contenida en su columna, cabecera adaptable, tarjetas de búsqueda/publicación, sección de comunidad y hallazgos recientes.
- Detalle del hallazgo: cabecera con estado, datos públicos agrupados, mapa del campus y panel privado separado, con fotografía y acciones del autor.
- Estilos compartidos: tipografía, controles, foco de teclado, formularios públicos y privados, paneles, espacios y adaptación móvil. Se conservan los atributos de ocultación y los controles del foro.
- Cuenta, acceso, recuperación, perfil, amigos y errores incorporan la capa visual común. Las pantallas de publicaciones, reclamaciones, avisos y foro la reciben desde su plantilla compartida.

No se añaden dependencias ni migraciones. Los permisos y las rutas de las acciones se conservan; las fotos privadas no se incorporan a las tarjetas públicas.

La prueba de navegador interface-layout.spec.js recorre las vistas a 1440 y 390 píxeles, comprueba respuesta HTTP, encabezado visible, ausencia de desbordamiento horizontal y límites de la imagen de Inicio. Genera capturas locales en test-results/ui para revisión visual. Las teselas externas del mapa se bloquean solo en esta prueba para evitar dependencia de la red; no acredita el servicio cartográfico externo.

La aceptación estética del usuario permanece pendiente. Las capturas son evidencia local de revisión, no datos de producción.

Resultado: 539 pruebas unitarias/integración superadas (40 archivos) y 27 pruebas de navegador superadas en la ejecución final. Se revisaron 44 capturas de 22 vistas a dos tamaños. La primera pasada detectó que flex separaba el contador del botón Ver respuestas del foro; se restauró su presentación en línea y la regresión de navegador completa pasó. No se han realizado commit ni push.
