# Mi actividad y avisos

Decisión del 29/11/2026: retirar la pantalla general «Mi historial» y agrupar «Mis publicaciones» y «Mis reclamaciones» en una única entrada lateral «Mi actividad».

- Mi actividad abre inicialmente Mis publicaciones. Las dos listas tienen pestañas para cambiar entre ellas; el lateral mantiene Mi actividad seleccionada.
- Mis reclamaciones conserva las solicitudes realizadas y las recibidas, las finalizadas y sus conversaciones con los permisos existentes.
- Mis avisos sigue separado y conserva consulta, paginación, lectura, eliminación individual y eliminación de leídos.
- Se retiran los accesos al historial general del perfil, avisos y reclamaciones. La ruta /actividad lleva a /mis-publicaciones después de comprobar la sesión.
- No se eliminan eventos ni versiones del hallazgo. Las versiones privadas siguen disponibles para su autor desde cada hallazgo. No se modifica el esquema ni se requiere migración.

RF18 se concreta como seguimiento desde las publicaciones y reclamaciones propias; RF19 recoge la agrupación del menú. Las referencias históricas a la pantalla anterior se conservan como antecedentes.

Validación: pruebas de integración de actividad y avisos, recorrido de navegación en escritorio y móvil y regresión completa. La revisión manual del usuario permanece pendiente.

Resultado del 29/11: comprobación de entorno y 539 pruebas unitarias/integración superadas (40 archivos). Tras adaptar dos expectativas E2E de la pantalla retirada al acceso desde Mis reclamaciones, la suite completa de navegador pasó sus 26 pruebas con código 0. No se han aplicado migraciones ni realizado commit o push.
