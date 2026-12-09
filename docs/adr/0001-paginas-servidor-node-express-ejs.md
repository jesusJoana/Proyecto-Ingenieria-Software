# ADR 0001: Aplicación con páginas generadas en servidor (Node, Express y EJS)

- **Estado:** Aceptado. La decisión figura como vigente en el diseño; su aprobación formal no está documentada.
- **Fecha:** No documentada.
- Registrado a posteriori el 09/12/2026.

## Contexto

ReFind es una aplicación web con cuentas, publicación y consulta de hallazgos, reclamaciones, conversación privada, reserva, devolución, avisos y foro ([Especificación, alcance](../Especificacion_sistema_ReFind.md#alcance)). Los permisos deben comprobarse en el servidor y no depender de ocultar controles en la interfaz ([RF3](../Especificacion_sistema_ReFind.md#rf3-persistencia-seguridad-y-privacidad)).

**Motivo:** No documentado: pendiente de confirmar por el equipo.

## Decisión

ReFind es una aplicación web con páginas generadas en el servidor. Un único proceso Node ejecuta Express; EJS genera el HTML y el JavaScript del navegador solo añade mapas, sondeo y otras interacciones. Los componentes se comunican mediante llamadas JavaScript y SQL dentro del mismo proceso, no por servicios HTTP internos. No se utiliza una aplicación de página única (SPA) ni una arquitectura de microservicios.

## Alternativas

El diseño nombra dos opciones que no se utilizan: aplicación de página única y microservicios. No documenta si se evaluaron ni por qué se descartaron: pendiente de confirmar por el equipo.

## Consecuencias

Según el diseño:

- Las rutas validan entrada y sesión, invocan servicios y responden con una vista, una redirección o JSON. Los formularios suelen responder con redirección tras guardar; los controles asíncronos reciben JSON ([§5.2](../Diseno_sistema_ReFind.md#52-contratos-de-acceso)).
- No se ofrece una API pública independiente con contrato de integración para terceros ([§5.2](../Diseno_sistema_ReFind.md#52-contratos-de-acceso)).
- Las comprobaciones de autorización se hacen en el servidor ([§4](../Diseno_sistema_ReFind.md#4-subsistemas-y-componentes)).
- El limitador de acceso y registro reside en memoria y no se comparte entre procesos ([§7](../Diseno_sistema_ReFind.md#7-seguridad-y-privacidad)).

## Fuente en la documentación

- [Diseño §2 Arquitectura y entorno](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno): «ReFind es una aplicación web con páginas generadas en el servidor… No se utiliza una aplicación de página única ni una arquitectura de microservicios».
- [Diseño §3 Herramientas y dependencias](../Diseno_sistema_ReFind.md#3-herramientas-y-dependencias): Express 5.2.1 y EJS 6.0.1, «HTTP, rutas y presentación generada en servidor».
- [Diseño §4 Subsistemas y componentes](../Diseno_sistema_ReFind.md#4-subsistemas-y-componentes): comunicación dentro del mismo proceso.
- Código: [src/server.js](../../src/server.js) y [src/app.js](../../src/app.js).
