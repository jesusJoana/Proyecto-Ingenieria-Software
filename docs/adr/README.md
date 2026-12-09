# Registro de decisiones de arquitectura (ADR)

Un ADR (*Architecture Decision Record*) es un documento breve que registra una decisión técnica o de alcance que condiciona el sistema: su contexto, la decisión, las alternativas y sus consecuencias. Sirve para que quien llegue después entienda por qué ReFind es como es sin reconstruir conversaciones.

<!-- indice-inicio -->
## Índice

- [Cuándo se escribe un ADR](#cuándo-se-escribe-un-adr)
- [Reglas](#reglas)
- [Índice de ADR](#índice-de-adr)
<!-- indice-fin -->

## Cuándo se escribe un ADR

- Al elegir o cambiar arquitectura, base de datos, framework, librería principal o herramienta de pruebas.
- Al fijar una regla transversal (seguridad, entornos, persistencia, convenciones) que afecta a varios módulos.
- Al cambiar el alcance funcional de forma que sustituya o retire un recorrido.
- No hace falta para decisiones locales de un archivo que se entienden leyendo el código.

## Reglas

- **Una decisión nueva = un ADR nuevo; un ADR aceptado no se edita, se sustituye.** Para cambiar una decisión se crea otro ADR que la sustituye y, en el anterior, solo se cambia el estado a «Sustituido por ADR NNNN».
- Se parte de la [plantilla](0000-plantilla.md) y se numera con el siguiente número libre de cuatro cifras: `NNNN-titulo-en-minusculas.md`.
- El ADR llega a `main` por Pull Request revisada por otro miembro, como cualquier cambio. Pasa de «Propuesto» a «Aceptado» cuando el equipo lo aprueba.
- Los ADR 0001–0005 son **retroactivos**: registran a posteriori, el 09/12/2026, decisiones que ya constaban en la especificación, el diseño o los manuales. Solo recogen lo que dice esa documentación; lo que no consta se marca «No documentado: pendiente de confirmar por el equipo».

## Índice de ADR

| ADR | Título | Estado | Fuente principal |
| --- | --- | --- | --- |
| [0000](0000-plantilla.md) | Plantilla | — | — |
| [0001](0001-paginas-servidor-node-express-ejs.md) | Aplicación con páginas generadas en servidor (Node, Express y EJS) | Aceptado | [Diseño §2](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno) |
| [0002](0002-postgresql-datos-sesiones-restricciones.md) | PostgreSQL para datos y sesiones, con restricciones SQL y consultas parametrizadas | Aceptado | [Diseño §2 y §6.2](../Diseno_sistema_ReFind.md#62-integridad-y-concurrencia) |
| [0003](0003-tres-entornos-configuracion-estricta.md) | Tres entornos separados con configuración estricta | Aceptado | [Diseño §2](../Diseno_sistema_ReFind.md#2-arquitectura-y-entorno) |
| [0004](0004-devolucion-vinculada-a-reclamacion.md) | La devolución vinculada a la reclamación sustituye al intercambio independiente | Aceptado | [Especificación, histórico del 9 de noviembre de 2026](../Especificacion_sistema_ReFind.md#alcance-de-devolución-y-actividad-del-9-de-noviembre-de-2026) |
| [0005](0005-aceptacion-behave-junto-a-vitest-playwright.md) | Pruebas de aceptación con Behave junto a Vitest y Playwright | Aceptado | [Manual de pruebas §8](../Manual_pruebas_ReFind.md#8-pruebas-de-aceptación-con-behave) |
