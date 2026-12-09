# Registro de parejas de ReFind

Registro de las sesiones de programación en parejas definidas en [Prácticas de equipo](Practicas_equipo_ReFind.md#1-programación-en-parejas).

<!-- indice-inicio -->
## Índice

- [Cómo se rellena](#cómo-se-rellena)
- [Sesiones con evidencia en Git](#sesiones-con-evidencia-en-git)
- [Pendiente de registrar por el equipo](#pendiente-de-registrar-por-el-equipo)
- [Distribución de commits por autor](#distribución-de-commits-por-autor)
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

## Distribución de commits por autor

Calculada el 09/12/2026 sobre `main` en el commit de referencia `bb08bb9` (fusión de la PR #4), con el [.mailmap](../.mailmap) aplicado. Es el punto de partida, anterior a este proceso; no incluye los commits de la rama que añade estos documentos.

```powershell
git shortlog -sn --no-merges bb08bb9
git shortlog -sn bb08bb9
```

| Miembro | Commits sin fusiones | % | Commits con fusiones | % |
| --- | ---: | ---: | ---: | ---: |
| Jesús Joana Azuara | 30 | 50,0 % | 33 | 51,6 % |
| Íñigo González Gámez | 17 | 28,3 % | 17 | 26,6 % |
| Gonzalo Escárate Ramírez-Cárdenas | 7 | 11,7 % | 8 | 12,5 % |
| Jorge Sanchez Valtueña | 4 | 6,7 % | 4 | 6,3 % |
| Álvaro Mateo Carrero | 2 | 3,3 % | 2 | 3,1 % |
| Alejandro López Diez | 0 | 0,0 % | 0 | 0,0 % |
| **Total** | **60** | | **64** | |

Las cuatro fusiones son de Pull Request hechas desde GitHub. Ningún commit incluye a un copiloto del equipo, por lo que el recuento con `--group=trailer:co-authored-by` no cambia el reparto. Respecto al objetivo de [~35 % por miembro](Practicas_equipo_ReFind.md#5-reparto-de-commits), la concentración actual en una persona es el 50 %. La distribución se recalcula al cerrar cada iteración, añadiendo una tabla con su fecha y commit de referencia.
