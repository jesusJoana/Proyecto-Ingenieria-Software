# ADR 0005: Pruebas de aceptación con Behave junto a Vitest y Playwright, ligadas a historias

- **Estado:** Aceptado. La decisión figura como vigente en el manual de pruebas; su aprobación formal no está documentada.
- **Fecha:** No documentada. Los primeros archivos de Behave entraron en el repositorio el 09/12/2026 (`7b3a0c3`) y se fusionaron en `main` con la PR #3 (`7508011`); esa es la fecha de incorporación, no de la decisión.
- Registrado a posteriori el 09/12/2026.

## Contexto

El backlog escribe los criterios de aceptación de cada historia en Gherkin en español (`Característica`, `Escenario`, `Dado`, `Cuando`, `Entonces`) «de modo que puedan copiarse a archivos `.feature` de Behave» ([Backlog §1](../Backlog_historias_ReFind.md#1-cómo-se-usa-este-backlog)). Las suites existentes son Vitest y Supertest para lógica, componentes e integración, y Playwright para E2E ([Diseño §3](../Diseno_sistema_ReFind.md#3-herramientas-y-dependencias)).

**Motivo:** el manual indica su finalidad: «Behave comprueba que cada historia de usuario cumple sus criterios de aceptación». No documenta por qué se eligió Behave (Python) en lugar de otra herramienta: pendiente de confirmar por el equipo.

## Decisión

Las pruebas de aceptación automatizadas de las historias se escriben con Behave (Python), junto a Vitest y Playwright:

- Un archivo `features/HU-xx_nombre.feature` por historia, con los escenarios copiados sin cambios del backlog.
- Cada escenario lleva etiquetas que lo ligan a su historia, requisito y caso de aceptación (por ejemplo, `@HU-04 @RF4 @ACE-002`).
- Los pasos están en `features/steps/` y actúan por HTTP contra un ReFind arrancado en el entorno e2e.
- Se ejecutan aparte, con `npm.cmd run test:behave`. Los escenarios `@manual` se excluyen.
- Automatizan los criterios de las historias; no sustituyen el registro de aceptación de [Pruebas del sistema §7.5](../Pruebas_sistema_ReFind.md#75-registro-de-aceptación).

## Alternativas

No documentado: pendiente de confirmar por el equipo.

## Consecuencias

Según el manual de pruebas:

- Además de Node, el equipo necesita Python 3.10 o superior y las dependencias de `requirements.txt` (`behave` y `requests`).
- Behave usa el entorno e2e y su puerto 3001, por lo que no puede ejecutarse a la vez que Playwright o `start:e2e`.
- Para añadir una historia: copiar los escenarios, commit `test:` en rojo, escribir los pasos, commit `test:` en verde y enlazar el `.feature` desde el backlog.
- `verify` no ejecuta Behave (`package.json`: `check:env`, `npm test` y `test:e2e`).

Pendiente: el [Diseño §3](../Diseno_sistema_ReFind.md#3-herramientas-y-dependencias) y [Pruebas del sistema](../Pruebas_sistema_ReFind.md) todavía no mencionan Behave. Esta decisión solo consta en el manual de pruebas, el backlog y el código.

## Fuente en la documentación

- [Manual de pruebas §8 Pruebas de aceptación con Behave](../Manual_pruebas_ReFind.md#8-pruebas-de-aceptación-con-behave).
- [Backlog §1 Cómo se usa este backlog](../Backlog_historias_ReFind.md#1-cómo-se-usa-este-backlog): formato Gherkin copiable a Behave, y la línea «Pruebas» de cada historia con su `.feature`.
- [Diseño §3 Herramientas y dependencias](../Diseno_sistema_ReFind.md#3-herramientas-y-dependencias): Vitest, Supertest y Playwright.
- Código: [behave.ini](../../behave.ini), [requirements.txt](../../requirements.txt), [features/](../../features/).
