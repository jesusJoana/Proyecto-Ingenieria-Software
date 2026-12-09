# ADR 0004: La devolución vinculada a la reclamación sustituye al intercambio independiente

- **Estado:** Aceptado. Decisión aprobada por Jesús para I07, según el histórico de la especificación.
- **Fecha:** 09/11/2026 (entrada «Alcance de devolución y actividad del 9 de noviembre de 2026» del histórico de la especificación).
- Registrado a posteriori el 09/12/2026.

## Contexto

Antes de I07 existían en el sistema intercambios y valoraciones de usuarios con sus propias tablas (migraciones 004–006). El flujo de hallazgos añadió reclamación, reserva, confirmación de devolución e incidencias ([RF25](../Especificacion_sistema_ReFind.md#rf25-estado-de-la-reclamación), [RF24](../Especificacion_sistema_ReFind.md#rf24-confirmación-de-devolución), [RF18](../Especificacion_sistema_ReFind.md#rf18-seguimiento-de-publicaciones-y-reclamaciones)), de modo que coexistían dos recorridos de entrega.

**Motivo:** «Evitar dos recorridos de entrega incompatibles y mantener el alcance validado de recuperación de hallazgos» (histórico de la especificación).

## Decisión

Para RF18, RF24 y RF25, la devolución vinculada a la reclamación sustituye al intercambio independiente. La devolución se realiza exclusivamente desde una reclamación. Se retiran las valoraciones de la interfaz y se conservan sus datos históricos. Amigos no se retira con este cambio.

## Alternativas

La alternativa sustituida es el intercambio independiente, con valoraciones de usuarios, que existía antes. La documentación no recoge otras alternativas: pendiente de confirmar por el equipo.

## Consecuencias

Según la especificación y el diseño:

- No se ofrecen intercambios independientes ni valoraciones de usuarios ([Especificación, alcance](../Especificacion_sistema_ReFind.md#alcance)).
- Las tablas históricas de intercambios y valoraciones se conservan sin reactivar sus antiguos recorridos ([Diseño §6.1](../Diseno_sistema_ReFind.md#61-modelo-vigente), [§6.3](../Diseno_sistema_ReFind.md#63-migraciones-y-reconstrucción)).
- La reserva y la devolución viven en `src/delivery/` y sus rutas se integran en las reclamaciones ([Diseño §4](../Diseno_sistema_ReFind.md#4-subsistemas-y-componentes)). Su secuencia está en los [diagramas 3 y 4](../Diagramas_secuencia_ReFind.md#3-reclamar-un-hallazgo-y-decidir-la-reclamación).
- Las valoraciones de mensajes del foro, acordadas el 29/11/2026, no reactivan las valoraciones de usuarios retiradas en I07 ([histórico, foro](../Especificacion_sistema_ReFind.md#foro-de-la-comunidad-del-29-de-noviembre-de-2026)).
- El canal de Amigos y mensajes se mantiene como independiente ([Diseño §4](../Diseno_sistema_ReFind.md#4-subsistemas-y-componentes)).

## Fuente en la documentación

- [Especificación, histórico: «Alcance de devolución y actividad del 9 de noviembre de 2026»](../Especificacion_sistema_ReFind.md#alcance-de-devolución-y-actividad-del-9-de-noviembre-de-2026): decisión, motivo y aprobación por Jesús para I07.
- [Especificación §2 Alcance](../Especificacion_sistema_ReFind.md#alcance): «La devolución se realiza exclusivamente desde una reclamación. No se ofrecen intercambios independientes, valoraciones de usuarios…».
- [Especificación §4.5 Reserva y devolución](../Especificacion_sistema_ReFind.md#45-reserva-y-devolución).
- [Diseño §6.2 Integridad y concurrencia](../Diseno_sistema_ReFind.md#62-integridad-y-concurrencia).
