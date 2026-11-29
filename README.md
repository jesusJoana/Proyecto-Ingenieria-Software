---

Repositorio Proyecto Ingeniería del Software

## Participantes del Equipo 

- **[Álvaro Mateo Carrero]** [@MAlvar000](https://github.com/MAlvar000) 🚀
- **[Jorge Sanchez Valtueña]** [@JoRgEe80](https://github.com/JoRgEe80) 🌐
- **[Íñigo González Gámez]** [@inigogonzalezg](https://github.com/inigogonzalezg) 🔍
- **[Gonzalo Escárate Ramírez-Cárdenas]** [@gonescarate](https://github.com/gonescarate) 🎨
- **[Alejandro López Diez]** [@alejandroLD9](https://github.com/alejandroLD9) 💻
- **[Jesús Joana Azuara]** [@jesusJoana](https://github.com/jesusJoana) 👾

## Planificación

La [especificación del sistema](docs/Especificación%20del%20sistema.docx) define el alcance vigente. El catálogo de requisitos y la planificación versionada se encuentran en [docs/Requisitos.xlsx](docs/Requisitos.xlsx). Las pruebas previstas y su cobertura se describen en [tests/README.md](tests/README.md).

**Estado actualizado el 29/11/2026.** La entrega local de FOR pasa `verify`: **539 pruebas unitarias/integración y 25 E2E**. La migración 015 está aplicada a test y E2E; desarrollo mantiene 14 migraciones hasta su aplicación manual. [Evidencia I08 y límites](tests/evidence/I08-2026-11-29.md). La [verificación del 28/11](tests/evidence/REV-2026-11-28.md) se conserva como histórico.

| Trabajo | Estado acreditado | Pendiente |
| --- | --- | --- |
| I01–I03: reglas, documentación y planificación | En curso; reglas principales implementadas y documentadas | Aceptación no funcional y conciliación de esfuerzo/decisiones |
| I04: modelo y entornos | Publicada en `b2b1bfc`; comprobación local de migraciones actualizada hasta la 014 | 15 verificaciones de los otros cinco equipos y datos de seguimiento |
| I05: publicación y consulta | Revisada/publicada en `67b7c41`; regresión actual superada | Datos de esfuerzo y aceptación integrada en I09 |
| I06: reclamaciones y chat | Revisada/publicada en `06d577d`; regresión actual superada | Datos de esfuerzo y aceptación integrada en I09 |
| I07: devolución, estados y actividad | Publicada en `7528238`; regresión actual superada | Registro de aceptación manual detallada y datos de seguimiento; no se declara cerrada |
| UBI: ubicación privada y custodia | Publicada en `55cb5ef`; migración 014 y pruebas verificadas | Prueba física de geolocalización y decisión/configuración del proveedor opcional de direcciones |
| I08: Foro de la comunidad (FOR) | Implementada localmente; regresión 29/11 superada: 539 pruebas unitarias/integración y 25 E2E | Aplicar 015 en desarrollo; aceptación manual, revisión y publicación |
| I09: aceptación final | Pendiente | Dispositivos, navegadores, rendimiento, recorridos completos, tarjetas y documentación final |

Las fechas objetivo y estimaciones del 09/11/2026 se conservan como histórico, no como un calendario vigente ni horas reales. No se asigna una nueva fecha de fin sin acordarla. El plazo definitivo de conservación y la eliminación de datos siguen abiertos antes de usar datos personales reales.

El Excel contiene cinco hojas: **Requisitos**, **Planning**, **Seguimiento**, **Trazabilidad** e **Histórico de requisitos**. Trazabilidad relaciona requisitos, pruebas y evidencias y conserva los archivos de cobertura y evidencias anteriores. Las 139 tareas anteriores tienen su estado técnico revisado en **Planning, columna G**; las columnas **AH–AL** conservan el estado anterior, la fecha, el resultado, la programación y la evidencia. Las horas, fechas de ejecución y asignaciones antiguas se conservan como histórico; los datos faltantes están señalados.

Primero se ejecutarán **I01–I09**. Los pendientes anteriores están organizados en las iteraciones residuales **R01–R16**, en Planning, filas **214–229**, para abordarlos después de I09. No se consideran terminados por estar aplazados.

**Evidencia histórica ENV01 (Planning, fila 177), del 09/11/2026:** se restauraron las dependencias locales con `npm ci --include=dev --no-audit --no-fund`, incluida Leaflet 1.9.4. `npm run verify` pasó la comprobación del entorno, las 355 pruebas unitarias/de integración y las 14 pruebas E2E. No hubo cambios en código, pruebas, versiones ni lockfile. Este resultado corresponde al sistema comprobado entonces y no acredita los requisitos modificados.

Antes de **cualquier commit**, Jesús debe revisar toda la documentación, el código y las pruebas afectados, junto con sus resultados, y autorizar expresamente el alcance. Después se realiza el commit y el push; la iteración solo se cierra al verificar su publicación. Si cambia el alcance revisado, se necesita una nueva revisión. Esta actualización de planificación queda pendiente de revisión, sin commit ni push.

Los datos locales de prueba pueden descartarse. I04 incorpora la migración 012 y un procedimiento común de reconstrucción según el [modelo de datos](docs/Modelo_datos_I04.md) y el [manual de base de datos](docs/Manual_base_datos_ReFind.md#5-reinicio-de-datos-de-desarrollo). Está comprobado en PostgreSQL temporal y en las tres bases habituales de Jesús; I04 está publicada en `b2b1bfc` y siguen pendientes las 15 verificaciones de los otros cinco equipos, que se realizan después del push. Las migraciones compartidas se conservan. I05 adopta el modelo para publicación y consulta; I06–I08 completan reclamaciones, devolución y foro.

I05 implementa el formulario exclusivo de hallazgo, búsqueda pública real, mapa aproximado, fotografía privada, edición versionada y retirada sin reclamaciones. Añade la migración 013. [Alcance y diseño](docs/Implementacion_I05.md) y [resultados de pruebas](tests/evidence/I05-2026-11-09.md). I05 publicada en `67b7c41`.

I06 incorpora reclamaciones con evidencias privadas y conversaciones por reclamación sin amistad, con sondeo de mensajes y descargas autorizadas. No requiere una migración nueva. [Diseño y alcance](docs/Implementacion_I06.md), [pruebas manuales](docs/Pruebas_manuales_I06.md) y [evidencia](tests/evidence/I06-2026-11-09.md). Revisada por Jesús y publicada en `06d577d`.

I07 incorpora decisiones de reclamación, reserva, cancelación, doble confirmación de devolución, incidencias con acuerdo bilateral, avisos e historial. Sustituye los intercambios independientes y retira las valoraciones de la interfaz, conservando sus datos históricos. La identidad pública se limita al nombre de usuario. [Diseño I07](docs/Implementacion_I07.md), [guía manual](docs/Pruebas_manuales_I07.md) y [evidencia](tests/evidence/I07-2026-11-09.md). Publicada en `7528238`. No requiere nuevas migraciones. Sigue pendiente registrar la aceptación manual detallada de Jesús y completar el seguimiento; las pruebas superadas no cierran automáticamente la iteración.

## Siguiente trabajo

1. Registrar la aceptación y los datos de seguimiento que falten, sin repetir lo ya publicado.
2. Revisar el [Foro de la comunidad (FOR, I08)](docs/Implementacion_I08.md): aplicar la migración de desarrollo y completar la [aceptación manual](docs/Pruebas_manuales_I08.md) antes del commit único de documentación, código y pruebas.
3. Concretar criterios medibles y ejecutar la aceptación integrada (I09).
4. Completar los trabajos residuales R01–R16 según su estado real: VM limpia, otros equipos, correo real y conciliación histórica. Los scripts existentes requieren validación, no se presuponen inexistentes.
5. Preparar el despliegue cuando se acuerde el destino: HTTPS, almacenamiento, copias/restauración, operación y servicios externos. La dirección automática es opcional; el correo actual es de consola.

La entrega local de FOR del 29/11 incluye documentación, código y pruebas. La regresión superada no constituye aceptación manual, cierre de iteración ni autorización de commit/push.

La navegación personal se organiza en **Mi actividad** (Mis publicaciones y Mis reclamaciones) y **Mis avisos**. Se retira la pantalla general Mi historial, conservando los registros internos. [Decisión y alcance](docs/Navegacion_mi_actividad.md).
