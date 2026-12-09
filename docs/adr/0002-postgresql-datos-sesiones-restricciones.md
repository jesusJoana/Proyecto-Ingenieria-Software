# ADR 0002: PostgreSQL para datos y sesiones, con restricciones SQL y consultas parametrizadas

- **Estado:** Aceptado. La decisión figura como vigente en el diseño; su aprobación formal no está documentada.
- **Fecha:** No documentada.
- Registrado a posteriori el 09/12/2026.

## Contexto

La información de usuarios, hallazgos, datos reservados, versiones, reclamaciones, conversaciones, notificaciones y entregas debe conservarse entre ejecuciones, y las relaciones deben garantizar su integridad ([RF3](../Especificacion_sistema_ReFind.md#rf3-persistencia-seguridad-y-privacidad)). Varias operaciones pueden ejecutarse a la vez desde distintas cuentas, como aceptar dos reclamaciones del mismo hallazgo ([Diseño §6.2](../Diseno_sistema_ReFind.md#62-integridad-y-concurrencia)).

**Motivo:** No documentado: pendiente de confirmar por el equipo.

## Decisión

PostgreSQL conserva los datos y las sesiones. Los servicios usan consultas parametrizadas y transacciones, y las restricciones SQL protegen también la integridad de lo guardado:

- Sesiones en la tabla `session` mediante express-session y connect-pg-simple.
- Acceso con `pg` (pool, consultas parametrizadas y transacciones).
- Reclamaciones activas únicas por persona y hallazgo, y una sola aceptación o devolución por hallazgo. Las operaciones bloquean el hallazgo y comprueban el estado dentro de la transacción. Las restricciones diferidas comprueban al terminar la transacción la coherencia entre hallazgo y reclamación.
- Esquema mediante migraciones numeradas (001–016) que no se modifican una vez compartidas.

## Alternativas

No documentado: pendiente de confirmar por el equipo.

## Consecuencias

Según el diseño:

- La integridad no depende solo del código: un cambio de reglas de estado exige revisar también las restricciones y disparadores de las migraciones ([§6.2](../Diseno_sistema_ReFind.md#62-integridad-y-concurrencia), [§6.3](../Diseno_sistema_ReFind.md#63-migraciones-y-reconstrucción)).
- Cada cambio de esquema es una migración nueva; las ya compartidas no se modifican y el estado aplicado se comprueba en cada equipo ([§6.3](../Diseno_sistema_ReFind.md#63-migraciones-y-reconstrucción)).
- La sesión se guarda en PostgreSQL, mientras que el limitador de acceso y registro reside en memoria y no se comparte entre procesos ([§7](../Diseno_sistema_ReFind.md#7-seguridad-y-privacidad)).
- Los archivos adjuntos no se guardan en PostgreSQL, sino en el sistema de archivos ([§2](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno)).

## Fuente en la documentación

- [Diseño §2 Arquitectura y entorno](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno): «PostgreSQL conserva datos y sesiones… Los servicios realizan consultas parametrizadas y transacciones; las restricciones SQL protegen también la integridad persistida».
- [Diseño §3 Herramientas y dependencias](../Diseno_sistema_ReFind.md#3-herramientas-y-dependencias): PostgreSQL 17.11, pg 8.23.0, express-session y connect-pg-simple.
- [Diseño §6.2 Integridad y concurrencia](../Diseno_sistema_ReFind.md#62-integridad-y-concurrencia) y [§6.3 Migraciones y reconstrucción](../Diseno_sistema_ReFind.md#63-migraciones-y-reconstrucción).
- [Diseño §7 Seguridad y privacidad](../Diseno_sistema_ReFind.md#7-seguridad-y-privacidad): sesión guardada en PostgreSQL.
- [Especificación RF3](../Especificacion_sistema_ReFind.md#rf3-persistencia-seguridad-y-privacidad).
- Código: [src/session.js](../../src/session.js), [migrations/002_create-session.js](../../migrations/002_create-session.js), [migrations/012_create-found-object-workflow.js](../../migrations/012_create-found-object-workflow.js).
