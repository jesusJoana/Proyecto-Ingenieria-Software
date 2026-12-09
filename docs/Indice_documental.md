# Índice documental de ReFind

Referencia de lectura y mantenimiento del sistema a 29/11/2026. Cada asunto tiene una fuente vigente. Los documentos sustituidos se consultan en el historial de Git, sin mantener archivos duplicados ni páginas de redirección. El código contrastado corresponde a `149529a`. Esta revisión documental no equivale a una nueva ejecución de pruebas ni a aceptación final.

<!-- indice-inicio -->
## Índice

- [Documentos vigentes](#documentos-vigentes)
- [Criterio de conservación](#criterio-de-conservación)
- [Orden recomendado de lectura](#orden-recomendado-de-lectura)
- [Mantenimiento y pendientes](#mantenimiento-y-pendientes)
- [Navegación del catálogo Excel](#navegación-del-catálogo-excel)
<!-- indice-fin -->

## Documentos vigentes

| Documento | Contenido que mantiene | Dirigido a |
| --- | --- | --- |
| [Especificación del sistema](Especificacion_sistema_ReFind.md) | Propósito, alcance, requisitos y restricciones; comportamiento implementado y puntos abiertos identificados | Equipo y responsable de aceptación |
| [Requisitos.xlsx](Requisitos.xlsx) | Identificadores, prioridad, referencias a apartados de especificación, planificación, seguimiento y trazabilidad | Equipo |
| [Backlog e historias de usuario](Backlog_historias_ReFind.md) | Épicas, features, historias con criterios Dado/Cuando/Entonces, estimación, prioridad, iteraciones, velocidad y cobertura de requisitos | Equipo y responsable de aceptación |
| [Tarjetas CRC](Tarjetas_CRC_ReFind.md) | Responsabilidades y colaboradores de cada componente del código | Desarrolladores |
| [Prácticas de equipo](Practicas_equipo_ReFind.md) y [registro de parejas](Registro_parejas_ReFind.md) | Programación en parejas, propiedad colectiva, rol del responsable de aceptación, convención `Co-authored-by`, reparto de commits y `.mailmap`; sesiones de pareja realizadas y distribución de commits por autor | Equipo |
| [Diseño de la aplicación](Diseno_sistema_ReFind.md) | Entorno, librerías, arquitectura, subsistemas, componentes, interfaces, datos, seguridad y decisiones técnicas | Desarrolladores |
| [Pruebas del sistema](Pruebas_sistema_ReFind.md) | Índice de requisitos → casos concretos → archivo/título/línea; unitarias, componentes, integración, E2E y aceptación; resultados y evidencias | Desarrolladores y responsable de aceptación |
| [Entorno base completo](Manual_entorno_ReFind.md) | Referencia de herramientas e instalación; distingue preparación inicial de clon | Responsable del entorno |
| [Entorno base resumido](Manual_entorno_ReFind_resumido.md) | Recorrido para quien clona un proyecto ya preparado | Nuevos desarrolladores |
| [Base de datos](Manual_base_datos_ReFind.md) | PostgreSQL, roles, bases, migraciones y validación; reinicio explícito de datos ficticios | Desarrolladores |
| [Herramientas de pruebas](Manual_pruebas_ReFind.md) y [recorrido resumido](Manual_pruebas_ReFind_resumido.md) | Instalación y comprobación de las herramientas; no constituyen aceptación del producto | Desarrolladores |
| [VM Windows](Manual_VM_ReFind.md) | Alternativa de preparación mediante scripts; instalación limpia pendiente de validación completa | Quien elija VM |
| [Scripts](../scripts/README.md) | Uso de los comandos de preparación y archivos locales | Desarrolladores |

## Criterio de conservación

Solo se mantienen documentos con una función vigente y diferenciada. El diseño reúne los documentos técnicos por iteraciones y la procedencia de imágenes; pruebas reúne los guiones manuales y la revisión visual. La tarjeta anterior y las páginas sustituidas se retiran. Sus versiones anteriores siguen disponibles en Git.

Los manuales completos son la referencia de instalación y configuración; los resumidos sirven a quienes clonan el repositorio. La VM es una alternativa de preparación pendiente de validación completa. No son versiones antiguas de un mismo documento.

Los [registros de ejecución](../tests/evidence/) conservan resultados fechados y sus limitaciones; no definen requisitos ni sustituyen el documento único de pruebas. Sus enlaces se actualizan a los apartados vigentes, manteniendo los resultados originales. Las cinco hojas del Excel conservan la planificación, la trazabilidad y el seguimiento, sin convertir pendientes en aceptación.

Los README de scripts y pruebas sirven como puntos de entrada junto al código. `docs/prompt.txt` contiene instrucciones de trabajo del usuario, no documentación del sistema ni una especificación alternativa.

## Orden recomendado de lectura

1. Especificación y catálogo para conocer alcance e identificadores.
2. Diseño para comprender la organización y los contratos entre componentes.
3. Manual resumido, base de datos y herramientas de pruebas para preparar un clon.
4. Documento de pruebas para ejecutar la regresión y registrar la aceptación.

## Mantenimiento y pendientes

Un cambio funcional modifica primero el apartado correspondiente de la especificación y sus referencias en el catálogo. El diseño recoge las decisiones técnicas; pruebas conserva los identificadores y enlaza evidencia de la versión realmente ejecutada. Los casos nuevos reciben identificadores nuevos, sin renumerar los anteriores. La duplicación de criterios completos en el Excel se sustituye por referencias de apartado e identificador.

La aceptación final registra resultado, fecha, commit, entorno y persona que valida. No se marcan como superados casos pendientes ni se inventan mediciones de rendimiento, verificaciones de otras máquinas o pruebas de servicios externos.

**Recordatorio para la siguiente revisión con Jesús: definir el documento de despliegue y operación.** Debe acordar destino, configuración de producción, HTTPS, correo, almacenamiento, copias/restauración, conservación de datos, monitorización, actualización y recuperación ante fallos. Sigue abierto y no forma parte de una instalación local ya validada. También queda pendiente una guía breve para usuarios finales, una vez consolidada la aceptación de los recorridos.

## Navegación del catálogo Excel

`Requisitos.xlsx` se navega mediante sus cinco pestañas: **Requisitos** (catálogo y referencias), **Planning** (planificación), **Seguimiento** (avance), **Trazabilidad** (relaciones y evidencia) e **Histórico de requisitos** (cambios registrados). No se duplica su contenido en otra hoja de índice. La [matriz de casos concretos](Pruebas_sistema_ReFind.md#21-matriz-requisito--pruebas-implementadas) permite partir del identificador del requisito y llegar a cada prueba implementada. Los resultados individuales E2E están en 9.2 y el alcance de la evidencia agregada UT/CMP/INT en 9.3.
