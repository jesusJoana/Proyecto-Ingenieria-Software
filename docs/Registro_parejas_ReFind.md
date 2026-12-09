# Registro de parejas de ReFind

Registro de las sesiones de programación en parejas definidas en [Prácticas de equipo](Practicas_equipo_ReFind.md#1-programación-en-parejas).

<!-- indice-inicio -->
## Índice

- [Cómo se rellena](#cómo-se-rellena)
- [Sesiones con evidencia en Git](#sesiones-con-evidencia-en-git)
- [Pendiente de registrar por el equipo](#pendiente-de-registrar-por-el-equipo)
<!-- indice-fin -->

## Cómo se rellena

> **Solo se anotan sesiones realmente realizadas.** No se reconstruyen ni se estiman sesiones, fechas o parejas que no puedan comprobarse.

1. Al terminar la sesión, el copiloto añade una fila mediante Pull Request, como cualquier otro cambio.
2. **Fecha:** `DD/MM/AAAA` del día de la sesión.
3. **Work item (HU):** identificador del [backlog](Backlog_historias_ReFind.md), por ejemplo `HU-07`.
4. **Piloto / Copiloto:** nombre canónico del [.mailmap](../.mailmap). Si se rotó, se indica quién empezó como piloto y se escribe «rotación cada ~25 min».
5. **Duración:** tiempo real de trabajo conjunto, en minutos u horas.
6. **Commits (hash):** hashes cortos de los commits de la sesión, que deben llevar el trailer `Co-authored-by` del copiloto ([apartado 4](Practicas_equipo_ReFind.md#4-convención-de-commits-en-pareja)).
7. **Qué se aprendió o decidió:** una o dos frases sobre decisiones de diseño, errores encontrados o conocimiento compartido.

## Sesiones con evidencia en Git

| Fecha | Work item (HU) | Piloto | Copiloto | Duración | Commits (hash) | Qué se aprendió o decidió |
| --- | --- | --- | --- | --- | --- | --- |

Sin sesiones registradas a 09/12/2026, sobre `bb08bb9`. El único commit del historial con trailer `Co-authored-by` (`40222d1`) incluye como coautor una herramienta de IA, no a un miembro del equipo, por lo que no constituye una sesión de pareja.

## Pendiente de registrar por el equipo

Sesiones reales cuya evidencia no está en Git (por ejemplo, actas, capturas de una llamada o mensajes del equipo). Se anotan con la marca «registrado a posteriori, sin commit asociado» y se indica dónde está la evidencia.

| Fecha | Work item (HU) | Piloto | Copiloto | Duración | Commits (hash) | Qué se aprendió o decidió |
| --- | --- | --- | --- | --- | --- | --- |

Sin entradas. Las aporta el equipo si existen.
