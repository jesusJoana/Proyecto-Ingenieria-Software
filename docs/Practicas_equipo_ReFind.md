# Prácticas de equipo de ReFind

Proceso de trabajo del equipo para la práctica XP «Programación en parejas y propiedad colectiva». Este documento define cómo se trabaja a partir de su incorporación a `main` (diciembre de 2026); no describe una práctica ya realizada. Hasta esa fecha el historial de Git no contiene sesiones de pareja entre miembros del equipo, como recoge el [registro de parejas](Registro_parejas_ReFind.md).

<!-- indice-inicio -->
## Índice

- [1. Programación en parejas](#1-programación-en-parejas)
- [2. Propiedad colectiva del código](#2-propiedad-colectiva-del-código)
- [3. Rol del responsable de aceptación](#3-rol-del-responsable-de-aceptación)
- [4. Convención de commits en pareja](#4-convención-de-commits-en-pareja)
- [5. Reparto de commits](#5-reparto-de-commits)
- [6. Autores duplicados en Git y .mailmap](#6-autores-duplicados-en-git-y-mailmap)
<!-- indice-fin -->

## 1. Programación en parejas

Dos miembros del equipo trabajan juntos sobre el mismo work item, en el mismo equipo o compartiendo pantalla. La pareja la forman siempre personas del equipo; las herramientas de asistencia no cuentan como copiloto.

### 1.1. Roles

| Rol | Responsabilidad |
| --- | --- |
| Piloto | Maneja el teclado y escribe la prueba o el código del paso en curso. Explica en voz alta lo que hace. |
| Copiloto | Revisa cada línea mientras se escribe, vigila el diseño, los casos límite y los criterios Dado/Cuando/Entonces de la historia, propone el siguiente paso y anota las decisiones para el [registro de parejas](Registro_parejas_ReFind.md). |

### 1.2. Rotación

- **Piloto:** se intercambia aproximadamente cada 25 minutos. Un buen momento para hacerlo es al pasar de rojo a verde.
- **Pareja:** se cambia en cada work item (HU del [backlog](Backlog_historias_ReFind.md)). Nadie repite pareja en dos historias seguidas si hay otra combinación disponible, para que el conocimiento de cada módulo circule por todo el equipo.

### 1.3. Cuándo es obligatoria

| Caso | Motivo |
| --- | --- |
| Historias de 5 puntos o más | Según la escala del backlog, 5 puntos corresponde a un flujo completo con permisos o concurrencia; 8 puntos obliga además a dividir la historia. |
| Cambios de seguridad o permisos | Autenticación, sesiones, comprobaciones de autorización en servidor y acceso a adjuntos o datos privados. |
| Concurrencia | Reservas, reclamaciones simultáneas, cambios de estado y cualquier operación que pueda ejecutarse a la vez desde varias cuentas. |
| Migraciones de base de datos | Afectan a los datos de todas las instalaciones y son difíciles de revertir. |

### 1.4. Cuándo es opcional

Correcciones de 1 o 2 puntos, cambios de estilo o texto, documentación y ajustes de herramientas que no alteran el comportamiento. Aun sin pareja, el cambio llega a `main` mediante Pull Request revisada por otro miembro (apartado 2).

### 1.5. Registro

Cada sesión realizada se anota en el [registro de parejas](Registro_parejas_ReFind.md) con su fecha, historia, piloto, copiloto, duración, commits y lo aprendido o decidido. Los commits de la sesión llevan el trailer descrito en el apartado 4.

## 2. Propiedad colectiva del código

El código y la documentación pertenecen al equipo, no a quien los escribió primero.

- Cualquier miembro puede modificar cualquier módulo: `src/`, `features/`, `docs/` y el resto del repositorio.
- Nadie es «dueño» de un archivo o de un módulo. Haber escrito una parte no da derecho a vetar cambios sobre ella ni obliga a ser quien la mantenga.
- Todo cambio llega a `main` mediante Pull Request revisada y aprobada por un miembro distinto del autor. En las sesiones de pareja, el revisor tampoco debe ser el copiloto.
- Refactorizar código ajeno está permitido siempre que las pruebas sigan pasando (`npm.cmd run verify`, según [Pruebas del sistema](Pruebas_sistema_ReFind.md#8-ejecución-y-comprobaciones-del-entorno)). Si una prueba falla, se corrige el cambio, no la prueba, salvo que la prueba contradiga la especificación vigente.
- Quien detecta un problema en cualquier parte del código puede corregirlo, o abrir el cambio y pedir pareja si entra en los casos del apartado 1.3.

## 3. Rol del responsable de aceptación

Jesús Joana Azuara es el responsable de aceptación. Valida si cada historia cumple sus criterios y deja constancia en el [registro de aceptación](Pruebas_sistema_ReFind.md#75-registro-de-aceptación) (resultado, fecha, commit, entorno y persona que valida). Su función es aceptar historias, no autorizar commits.

> **Propuesta pendiente de acuerdo del equipo.** No es una decisión tomada; se aplicará cuando el equipo, incluido el responsable de aceptación, la apruebe.

Exigir la autorización del responsable de aceptación antes de cada commit es un cuello de botella contrario a la propiedad colectiva:

- Una sola persona pasa a decidir sobre todo el código, lo que equivale a convertirla en «dueña» del repositorio.
- El trabajo de los demás se detiene mientras espera la autorización, y la autorización de commits pequeños no aporta revisión real del contenido.
- Concentra en una persona el conocimiento y los commits, en contra del reparto del apartado 5.

Se propone sustituirla por tres condiciones verificables en cada cambio:

1. **Pull Request** contra `main`, sin commits directos.
2. **Revisión de otro miembro** distinto del autor (y del copiloto, si lo hubo), que puede ser cualquiera del equipo.
3. **Pruebas en verde** en la versión que se fusiona.

La aceptación de la historia completa sigue siendo del responsable de aceptación y se registra en §7.5, de forma independiente a la fusión de cada Pull Request.

## 4. Convención de commits en pareja

El piloto hace el commit con su identidad de Git y añade al copiloto con el trailer exacto:

```text
Co-authored-by: Nombre <email>
```

- Va al final del mensaje, separado del cuerpo por una línea en blanco.
- Una línea por copiloto. Si se rotó de piloto durante la sesión, quien no hace el commit figura como copiloto.
- `Co-authored-by` se escribe así, seguido de dos puntos y un espacio. El correo debe ser el canónico del [.mailmap](../.mailmap) o el que la persona tenga asociado en GitHub, para que el commit se le atribuya.
- Solo se añaden miembros del equipo que hayan participado en la sesión. No se añaden herramientas de IA ni personas que no estuvieron presentes.

Ejemplo (nombres y correos ilustrativos):

```text
feat: comprobar en servidor quién puede aceptar una reserva

Solo el autor del hallazgo acepta la reserva; el resto recibe 403
antes de modificar datos.

Co-authored-by: Nombre Apellido <nombre.apellido@usp.ceu.es>
```

**Commits rojo → verde.** Se aplica el mismo criterio: si la pareja escribe la prueba que falla (`test: … (rojo)`) y después el código que la hace pasar (`feat: … (verde)`), los dos commits llevan el trailer del copiloto, aunque el piloto haya cambiado entre ambos. Los hashes de los dos se anotan en el registro de parejas.

## 5. Reparto de commits

Objetivos para cada iteración del [backlog](Backlog_historias_ReFind.md#4-plan-de-iteraciones-y-velocidad):

- **Ningún miembro supera aproximadamente el 35 % de los commits de la iteración.** Si alguien se acerca a ese límite, en las siguientes historias actúa como copiloto o revisor y otra persona hace de piloto.
- **Cada work item lo toca más de una persona:** commits de autores distintos, o commits con el trailer `Co-authored-by` de un copiloto.

Cómo se mide, con el `.mailmap` aplicado (Git lo usa automáticamente):

```powershell
git shortlog -sn --no-merges <commit-inicio>..<commit-fin>
git shortlog -sn --no-merges --group=author --group=trailer:co-authored-by <commit-inicio>..<commit-fin>
```

El primer comando cuenta solo autores; el segundo suma también a los copilotos. Se excluyen las fusiones de Pull Request, que reflejan quién pulsó el botón y no quién escribió el cambio. El resultado se anota al cerrar la iteración junto a la distribución del [registro de parejas](Registro_parejas_ReFind.md#distribución-de-commits-por-autor). Son objetivos de equipo, no una evaluación individual.

## 6. Autores duplicados en Git y .mailmap

Varios miembros aparecen en el historial con más de un nombre o correo (por ejemplo, con y sin tilde, con su usuario de GitHub o con el correo `noreply` que usa GitHub al fusionar desde la web). Git los cuenta como autores distintos y eso distorsiona el reparto del apartado 5.

El archivo [.mailmap](../.mailmap) de la raíz asocia cada alias a un nombre y un correo canónicos. Git lo aplica automáticamente en `git log`, `git shortlog` y `git blame`.

- **Solo cambia cómo se muestran los autores.** No modifica ningún commit ni su hash, así que no requiere `rebase`, `amend` ni `push --force`. El historial queda intacto.
- Solo se unifican alias que son claramente la misma persona. Ante la duda, el alias se deja sin unificar y se consulta al equipo.
- Cuando aparezca un alias nuevo, se añade una línea con el formato `Nombre canónico <correo canónico> <correo del commit>`, mediante Pull Request como cualquier otro cambio.

Para evitar alias nuevos, cada miembro configura su identidad de forma consistente en todos los equipos donde trabaje, con el nombre y el correo canónicos del `.mailmap`:

```powershell
git config --global user.name "Nombre Apellidos"
git config --global user.email "correo@canonico"
git config user.name; git config user.email
```

El correo debe estar asociado a su cuenta de GitHub para que los commits y los trailers `Co-authored-by` se le atribuyan. Puede comprobarse cómo se le muestra con `git shortlog -sne`.
