# Pruebas del sistema ReFind

<!-- indice-inicio -->
## Índice

- [1. Alcance y referencias](#1-alcance-y-referencias)
- [2. Identificación y trazabilidad](#2-identificación-y-trazabilidad)
  - [2.1. Matriz requisito → pruebas implementadas](#21-matriz-requisito--pruebas-implementadas)
- [3. Pruebas unitarias](#3-pruebas-unitarias)
- [4. Pruebas de componentes](#4-pruebas-de-componentes)
- [5. Pruebas de integración](#5-pruebas-de-integración)
- [6. Pruebas E2E](#6-pruebas-e2e)
- [7. Aceptación del sistema](#7-aceptación-del-sistema)
  - [7.1. Preparación y criterio de cierre](#71-preparación-y-criterio-de-cierre)
  - [7.2. Casos de aceptación y requisitos](#72-casos-de-aceptación-y-requisitos)
  - [7.3. Guiones detallados de hallazgos y reclamaciones](#73-guiones-detallados-de-hallazgos-y-reclamaciones)
    - [I05](#i05)
    - [I06](#i06)
    - [I07](#i07)
  - [7.4. Guion detallado del foro](#74-guion-detallado-del-foro)
  - [7.5. Registro de aceptación](#75-registro-de-aceptación)
- [8. Ejecución y comprobaciones del entorno](#8-ejecución-y-comprobaciones-del-entorno)
  - [8.1. Pruebas de herramientas y aprovisionamiento](#81-pruebas-de-herramientas-y-aprovisionamiento)
- [9. Evidencias y límites](#9-evidencias-y-límites)
  - [9.1. Registro de la revisión visual del 29/11/2026](#91-registro-de-la-revisión-visual-del-29112026)
  - [9.2. Registro individual E2E](#92-registro-individual-e2e)
  - [9.3. Registro de unitarias, componentes e integración](#93-registro-de-unitarias-componentes-e-integración)
- [10. Catálogo de suites y casos automatizados](#10-catálogo-de-suites-y-casos-automatizados)
  - [10.1. Unitarias](#101-unitarias)
    - [UT-ACCOUNT-PASSWORD](#ut-account-password)
    - [UT-AUTH-VALIDATION](#ut-auth-validation)
    - [UT-CLAIM-STATE](#ut-claim-state)
    - [UT-CLAIMS-VALIDATION](#ut-claims-validation)
    - [UT-CONFIG](#ut-config)
    - [UT-DATABASE-RESET](#ut-database-reset)
    - [UT-FORUM-VALIDATION](#ut-forum-validation)
    - [UT-PASSWORD-RESET-VALIDATION](#ut-password-reset-validation)
    - [UT-POSTS-PRIVACY](#ut-posts-privacy)
    - [UT-POSTS-VALIDATION](#ut-posts-validation)
    - [UT-PRIVATE-LOCATION](#ut-private-location)
  - [10.2. Componentes](#102-componentes)
    - [CMP-AUTH-SECURITY](#cmp-auth-security)
    - [CMP-AUTH-SERVICE](#cmp-auth-service)
    - [CMP-CLAIMS-ATTACHMENTS](#cmp-claims-attachments)
    - [CMP-CLAIMS-SERVICE](#cmp-claims-service)
    - [CMP-FRIENDS-ATTACHMENTS](#cmp-friends-attachments)
    - [CMP-MAIL](#cmp-mail)
    - [CMP-NOTIFICATIONS](#cmp-notifications)
    - [CMP-PROFILE-ACTIVITY-VIEWS](#cmp-profile-activity-views)
    - [CMP-SESSION](#cmp-session)
  - [10.3. Integración](#103-integración)
    - [INT-ACCOUNT](#int-account)
    - [INT-ACTIVITY](#int-activity)
    - [INT-AUTH](#int-auth)
    - [INT-CLAIM-CHAT](#int-claim-chat)
    - [INT-CLAIMS](#int-claims)
    - [INT-DATABASE-RESET](#int-database-reset)
    - [INT-DELIVERY](#int-delivery)
    - [INT-FORUM-MIGRATION](#int-forum-migration)
    - [INT-FORUM](#int-forum)
    - [INT-FRIENDS-CHAT](#int-friends-chat)
    - [INT-LEGACY-EXCHANGES](#int-legacy-exchanges)
    - [INT-MIGRATIONS](#int-migrations)
    - [INT-PASSWORD-RESET-SERVICE](#int-password-reset-service)
    - [INT-PASSWORD-RESET](#int-password-reset)
    - [INT-POSTS-MANAGE](#int-posts-manage)
    - [INT-POSTS](#int-posts)
    - [INT-PRIVATE-LOCATION](#int-private-location)
    - [INT-PROFILE-PRIVACY](#int-profile-privacy)
    - [INT-SERVER](#int-server)
    - [INT-SESSION](#int-session)
  - [10.4. E2E](#104-e2e)
    - [E2E-ACCOUNT](#e2e-account)
    - [E2E-ACTIVITY-NAVIGATION](#e2e-activity-navigation)
    - [E2E-AUTH](#e2e-auth)
    - [E2E-CLAIMS](#e2e-claims)
    - [E2E-DELIVERY](#e2e-delivery)
    - [E2E-FORUM](#e2e-forum)
    - [E2E-FRIENDS-CHAT-ATTACHMENTS](#e2e-friends-chat-attachments)
    - [E2E-INTERFACE-LAYOUT](#e2e-interface-layout)
    - [E2E-PASSWORD-RESET](#e2e-password-reset)
    - [E2E-POSTS-MANAGE](#e2e-posts-manage)
    - [E2E-POSTS](#e2e-posts)
    - [E2E-PRIVATE-LOCATION](#e2e-private-location)
    - [E2E-SERVER](#e2e-server)
- [11. Correspondencia de referencias anteriores](#11-correspondencia-de-referencias-anteriores)
  - [11.1. Casos I01 conservados](#111-casos-i01-conservados)
  - [11.2. Desglose FOR conservado](#112-desglose-for-conservado)
<!-- indice-fin -->

## 1. Alcance y referencias

Documento único de pruebas vigente a 29/11/2026 para la implementación `149529a`. Identifica suites y casos de lógica aislada, componentes, integración, E2E y aceptación, y relaciona requisitos con evidencia. La especificación define el resultado exigido; [Requisitos.xlsx](Requisitos.xlsx) referencia esa definición y conserva el seguimiento. El [diseño](Diseno_sistema_ReFind.md) describe los componentes.

Los resultados citados son ejecuciones anteriores documentadas. Esta consolidación no ejecuta pruebas, migraciones ni servidores. Un caso inventariado no se marca como aceptado por existir, y una prueba automatizada superada no acredita por sí sola la aceptación del producto completo.

## 2. Identificación y trazabilidad

Los identificadores de suite son `UT-<nombre>`, `CMP-<nombre>`, `INT-<nombre>` y `E2E-<nombre>`; cada declaración de caso añade un número, por ejemplo `INT-FORUM-001`. Se fijan en esta revisión y se mantienen al editar o mover el test. Los nuevos casos reciben números nuevos; no se renumeran los anteriores. El enlace localiza el archivo y la tabla conserva el título exacto que permite localizar la prueba sin depender de una línea.

Un test parametrizado es una familia: el número de ejecuciones depende de sus datos. Los casos creados dentro de bucles conservan el título con su parámetro. El catálogo es de declaraciones, no un nuevo recuento de los 539 resultados ejecutados. La columna Requisitos asigna la cobertura por declaración concreta, a partir del comportamiento comprobado. Es cobertura parcial: superar un caso no acredita todas las condiciones del requisito. La matriz 2.1 permite recorrer la relación en sentido inverso. Los casos de sistema se identifican aquí como E2E; la aceptación final sigue separada.

Se conservan I01-P01–I01-P13, FOR-01–FOR-12, UBI-01–UBI-10 y los casos manuales I05-M, I06-M e I07-M como referencias anteriores. La aceptación utiliza ACE-001–ACE-018. Los requisitos retirados y su evidencia siguen en el histórico del Excel; no se reutilizan sus identificadores.

### 2.1. Matriz requisito → pruebas implementadas

Los enlaces llevan a la suite; los números indican sus casos concretos, no todos los casos del archivo. UT = unitaria; CMP = componente; INT = integración; E2E = sistema en navegador. El archivo, título exacto, línea y resultado se encuentran en cada fila del catálogo. La aceptación se traza aparte en 7.2.

| Requisito | Casos automatizados concretos |
| --- | --- |
| RF1 | [CMP-AUTH-SERVICE](#cmp-auth-service): 001, 002, 003, 004, 005; [UT-AUTH-VALIDATION](#ut-auth-validation): 001, 002, 003, 004, 005; [INT-AUTH](#int-auth): 001, 004, 005, 006, 010, 011, 014; [E2E-AUTH](#e2e-auth): 001, 002 |
| RF2 | [CMP-AUTH-SERVICE](#cmp-auth-service): 006, 007, 008; [UT-AUTH-VALIDATION](#ut-auth-validation): 007, 008; [CMP-SESSION](#cmp-session): 001, 002, 003, 004, 005, 006, 007; [INT-AUTH](#int-auth): 008, 009, 012, 013; [INT-PASSWORD-RESET](#int-password-reset): 010; [INT-SERVER](#int-server): 006; [INT-SESSION](#int-session): 001, 002, 003, 004, 005, 006; [E2E-ACCOUNT](#e2e-account): 002; [E2E-AUTH](#e2e-auth): 001, 003 |
| RF3 | [CMP-AUTH-SECURITY](#cmp-auth-security): 001, 002, 003, 004; [CMP-AUTH-SERVICE](#cmp-auth-service): 001, 008, 009; [UT-AUTH-VALIDATION](#ut-auth-validation): 004, 005, 011; [CMP-CLAIMS-ATTACHMENTS](#cmp-claims-attachments): 004; [CMP-CLAIMS-SERVICE](#cmp-claims-service): 001, 002; [UT-DATABASE-RESET](#ut-database-reset): 001, 002, 003, 004, 005; [CMP-NOTIFICATIONS](#cmp-notifications): 002; [UT-POSTS-PRIVACY](#ut-posts-privacy): 001, 002; [UT-PRIVATE-LOCATION](#ut-private-location): 001; [CMP-PROFILE-ACTIVITY-VIEWS](#cmp-profile-activity-views): 002; [CMP-SESSION](#cmp-session): 001, 007; [INT-ACCOUNT](#int-account): 001, 005; [INT-ACTIVITY](#int-activity): 001, 002, 006, 007; [INT-AUTH](#int-auth): 001, 007, 011, 012; [INT-CLAIM-CHAT](#int-claim-chat): 001, 002; [INT-CLAIMS](#int-claims): 001, 011; [INT-DATABASE-RESET](#int-database-reset): 002, 003, 005; [INT-DELIVERY](#int-delivery): 001, 011, 012; [INT-FORUM](#int-forum): 001, 010; [INT-FRIENDS-CHAT](#int-friends-chat): 001; [INT-LEGACY-EXCHANGES](#int-legacy-exchanges): 001; [INT-MIGRATIONS](#int-migrations): 001, 007, 011, 013, 017; [INT-PASSWORD-RESET-SERVICE](#int-password-reset-service): 002, 009, 010; [INT-PASSWORD-RESET](#int-password-reset): 003, 005; [INT-POSTS-MANAGE](#int-posts-manage): 001, 004, 005, 009; [INT-POSTS](#int-posts): 001, 003, 006, 008; [INT-PRIVATE-LOCATION](#int-private-location): 001, 002; [INT-PROFILE-PRIVACY](#int-profile-privacy): 001, 002; [INT-SERVER](#int-server): 004, 005, 006; [INT-SESSION](#int-session): 001, 002, 004, 006; [E2E-CLAIMS](#e2e-claims): 001; [E2E-FORUM](#e2e-forum): 004; [E2E-POSTS-MANAGE](#e2e-posts-manage): 001; [E2E-POSTS](#e2e-posts): 001; [E2E-PRIVATE-LOCATION](#e2e-private-location): 001; [INT-POSTS-MANAGE-014](#int-posts-manage), [INT-FORUM-MIGRATION-003](#int-forum-migration), [E2E-POSTS-MANAGE-002](#e2e-posts-manage) |
| RF4 | [UT-ACCOUNT-PASSWORD](#ut-account-password): 001, 002, 003, 004, 005, 006, 007; [CMP-MAIL](#cmp-mail): 002, 004, 005, 006; [UT-PASSWORD-RESET-VALIDATION](#ut-password-reset-validation): 001, 002, 003, 004, 005, 006; [INT-ACCOUNT](#int-account): 001, 002, 003, 004, 005; [INT-PASSWORD-RESET-SERVICE](#int-password-reset-service): 001, 002, 003, 004, 005, 006, 007, 008, 009, 010; [INT-PASSWORD-RESET](#int-password-reset): 001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011; [E2E-ACCOUNT](#e2e-account): 001, 002; [E2E-PASSWORD-RESET](#e2e-password-reset): 001, 002 |
| RF5 | [CMP-AUTH-SERVICE](#cmp-auth-service): 009; [CMP-PROFILE-ACTIVITY-VIEWS](#cmp-profile-activity-views): 002; [INT-ACTIVITY](#int-activity): 004; [INT-AUTH](#int-auth): 002; [INT-PROFILE-PRIVACY](#int-profile-privacy): 001, 002 |
| RF6 | [CMP-AUTH-SERVICE](#cmp-auth-service): 010, 011, 012; [UT-AUTH-VALIDATION](#ut-auth-validation): 009, 010, 011; [INT-AUTH](#int-auth): 002, 003 |
| RF8 | [UT-POSTS-VALIDATION](#ut-posts-validation): 001, 002, 003, 004, 009; [UT-PRIVATE-LOCATION](#ut-private-location): 001, 002, 003, 004; [INT-MIGRATIONS](#int-migrations): 014, 015; [INT-POSTS](#int-posts): 001, 002, 004, 005, 006, 007; [INT-PRIVATE-LOCATION](#int-private-location): 001, 002; [E2E-POSTS](#e2e-posts): 001, 002; [E2E-PRIVATE-LOCATION](#e2e-private-location): 001, 002, 003; [INT-POSTS-MANAGE-014](#int-posts-manage), [INT-POSTS-MANAGE-015](#int-posts-manage), [INT-FORUM-MIGRATION-003](#int-forum-migration), [E2E-POSTS-MANAGE-002](#e2e-posts-manage) |
| RF9 | [UT-POSTS-PRIVACY](#ut-posts-privacy): 001; [INT-MIGRATIONS](#int-migrations): 001; [INT-POSTS](#int-posts): 003, 008, 010; [INT-SERVER](#int-server): 003; [E2E-POSTS](#e2e-posts): 001, 002; [E2E-SERVER](#e2e-server): 001 |
| RF10 | [UT-POSTS-VALIDATION](#ut-posts-validation): 007, 008; [INT-POSTS-MANAGE](#int-posts-manage): 009, 010; [E2E-SERVER](#e2e-server): 002 |
| RF13 | [CMP-CLAIMS-ATTACHMENTS](#cmp-claims-attachments): 001, 002, 003, 004; [UT-CLAIMS-VALIDATION](#ut-claims-validation): 001, 002, 003, 005; [INT-CLAIMS](#int-claims): 001, 002, 003, 004, 005, 006, 007, 008, 009, 010; [INT-DELIVERY](#int-delivery): 002; [INT-MIGRATIONS](#int-migrations): 002, 003, 004, 005, 006, 007, 016, 019; [E2E-CLAIMS](#e2e-claims): 001 |
| RF14 | [INT-CLAIMS](#int-claims): 007; [INT-DELIVERY](#int-delivery): 001, 002, 003; [INT-MIGRATIONS](#int-migrations): 005; [E2E-DELIVERY](#e2e-delivery): 001, 003 |
| RF15 | [CMP-CLAIMS-ATTACHMENTS](#cmp-claims-attachments): 001, 002, 003, 004; [CMP-CLAIMS-SERVICE](#cmp-claims-service): 001, 002, 003, 004; [UT-CLAIMS-VALIDATION](#ut-claims-validation): 004, 005; [INT-CLAIM-CHAT](#int-claim-chat): 001, 002, 003, 004, 005, 006, 007; [INT-CLAIMS](#int-claims): 002; [INT-MIGRATIONS](#int-migrations): 011, 012; [E2E-CLAIMS](#e2e-claims): 001 |
| RF16 | [CMP-NOTIFICATIONS](#cmp-notifications): 001, 002; [INT-ACTIVITY](#int-activity): 001, 002, 003, 005, 006, 007; [INT-DELIVERY](#int-delivery): 010; [INT-FORUM-MIGRATION](#int-forum-migration): 002; [INT-FORUM](#int-forum): 002, 007, 008; [INT-MIGRATIONS](#int-migrations): 017; [INT-POSTS-MANAGE](#int-posts-manage): 005; [E2E-DELIVERY](#e2e-delivery): 001; [E2E-FORUM](#e2e-forum): 001, 004 |
| RF17 | [UT-CLAIM-STATE](#ut-claim-state): 001; [INT-CLAIMS](#int-claims): 010; [INT-DELIVERY](#int-delivery): 003, 004, 006, 010; [INT-LEGACY-EXCHANGES](#int-legacy-exchanges): 001; [INT-MIGRATIONS](#int-migrations): 008, 009; [INT-POSTS-MANAGE](#int-posts-manage): 007, 013; [E2E-DELIVERY](#e2e-delivery): 001 |
| RF18 | [CMP-PROFILE-ACTIVITY-VIEWS](#cmp-profile-activity-views): 001; [INT-ACTIVITY](#int-activity): 001, 004, 006, 007; [INT-MIGRATIONS](#int-migrations): 013, 017; [INT-POSTS-MANAGE](#int-posts-manage): 002, 006, 008; [INT-POSTS](#int-posts): 008; [E2E-ACTIVITY-NAVIGATION](#e2e-activity-navigation): 001; [E2E-POSTS-MANAGE](#e2e-posts-manage): 001; [INT-POSTS-MANAGE-014](#int-posts-manage) |
| RF19 | [CMP-PROFILE-ACTIVITY-VIEWS](#cmp-profile-activity-views): 001; [INT-PASSWORD-RESET](#int-password-reset): 001; [INT-POSTS](#int-posts): 004; [INT-SERVER](#int-server): 003, 004; [E2E-ACTIVITY-NAVIGATION](#e2e-activity-navigation): 001; [E2E-AUTH](#e2e-auth): 001; [E2E-INTERFACE-LAYOUT](#e2e-interface-layout): 001; [E2E-POSTS](#e2e-posts): 002; [E2E-SERVER](#e2e-server): 001, 003 |
| RF20 | [E2E-AUTH](#e2e-auth): 003; [E2E-DELIVERY](#e2e-delivery): 002; [E2E-FORUM](#e2e-forum): 002; [E2E-INTERFACE-LAYOUT](#e2e-interface-layout): 001; [E2E-PASSWORD-RESET](#e2e-password-reset): 002; [E2E-PRIVATE-LOCATION](#e2e-private-location): 002 |
| RF21 | [UT-POSTS-PRIVACY](#ut-posts-privacy): 001; [UT-PRIVATE-LOCATION](#ut-private-location): 001; [INT-POSTS-MANAGE](#int-posts-manage): 013; [INT-POSTS](#int-posts): 003, 009, 010; [INT-PRIVATE-LOCATION](#int-private-location): 001; [E2E-POSTS](#e2e-posts): 001; [E2E-PRIVATE-LOCATION](#e2e-private-location): 001 |
| RF22 | [UT-POSTS-VALIDATION](#ut-posts-validation): 005; [INT-ACTIVITY](#int-activity): 005; [INT-MIGRATIONS](#int-migrations): 017; [INT-POSTS-MANAGE](#int-posts-manage): 001, 002, 003, 004, 005, 011, 012, 013; [INT-PRIVATE-LOCATION](#int-private-location): 001; [E2E-POSTS-MANAGE](#e2e-posts-manage): 001; [E2E-PRIVATE-LOCATION](#e2e-private-location): 001; [INT-POSTS-MANAGE-014](#int-posts-manage), [INT-POSTS-MANAGE-015](#int-posts-manage), [INT-POSTS-MANAGE-016](#int-posts-manage), [E2E-POSTS-MANAGE-002](#e2e-posts-manage) |
| RF23 | [UT-POSTS-VALIDATION](#ut-posts-validation): 006; [INT-CLAIMS](#int-claims): 006; [INT-DELIVERY](#int-delivery): 011; [INT-POSTS-MANAGE](#int-posts-manage): 001, 006, 007, 008; [E2E-DELIVERY](#e2e-delivery): 003; [E2E-POSTS-MANAGE](#e2e-posts-manage): 001 |
| RF24 | [UT-CLAIM-STATE](#ut-claim-state): 001, 002; [INT-DELIVERY](#int-delivery): 001, 006, 007, 008, 009, 012, 013; [INT-LEGACY-EXCHANGES](#int-legacy-exchanges): 001; [INT-MIGRATIONS](#int-migrations): 008, 010, 018; [E2E-DELIVERY](#e2e-delivery): 001, 002 |
| RF25 | [UT-CLAIM-STATE](#ut-claim-state): 001, 002, 003, 004; [CMP-CLAIMS-SERVICE](#cmp-claims-service): 003, 004; [INT-ACTIVITY](#int-activity): 003; [INT-CLAIM-CHAT](#int-claim-chat): 003, 005; [INT-DELIVERY](#int-delivery): 001, 003, 004, 005, 006, 008, 009, 011, 013; [INT-MIGRATIONS](#int-migrations): 008, 012, 018; [INT-POSTS-MANAGE](#int-posts-manage): 008; [E2E-DELIVERY](#e2e-delivery): 001, 002, 003 |
| RF26 | [INT-CLAIMS](#int-claims): 011; [E2E-CLAIMS](#e2e-claims): 001 |
| FOR | [UT-FORUM-VALIDATION](#ut-forum-validation): 001, 002, 003, 004; [INT-FORUM-MIGRATION](#int-forum-migration): 001, 002; [INT-FORUM](#int-forum): 001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011; [E2E-FORUM](#e2e-forum): 001, 002, 003, 004 |
| AMI | [CMP-FRIENDS-ATTACHMENTS](#cmp-friends-attachments): 001, 002, 003, 004; [INT-FRIENDS-CHAT](#int-friends-chat): 001; [E2E-FRIENDS-CHAT-ATTACHMENTS](#e2e-friends-chat-attachments): 001 |
| DOC16 | [CMP-AUTH-SERVICE](#cmp-auth-service): 004, 005; [UT-AUTH-VALIDATION](#ut-auth-validation): 002, 006, 008, 010; [UT-CLAIM-STATE](#ut-claim-state): 003, 004; [CMP-CLAIMS-ATTACHMENTS](#cmp-claims-attachments): 003; [UT-CLAIMS-VALIDATION](#ut-claims-validation): 002, 003, 004, 005; [CMP-FRIENDS-ATTACHMENTS](#cmp-friends-attachments): 002, 003, 004; [CMP-MAIL](#cmp-mail): 003; [UT-POSTS-VALIDATION](#ut-posts-validation): 002, 004, 008, 009, 010, 011; [UT-PRIVATE-LOCATION](#ut-private-location): 002; [CMP-SESSION](#cmp-session): 002, 003, 005; [INT-ACCOUNT](#int-account): 004; [INT-AUTH](#int-auth): 006, 010, 013, 014; [INT-CLAIM-CHAT](#int-claim-chat): 002, 005, 006, 007; [INT-CLAIMS](#int-claims): 003, 004, 005, 008, 009, 010; [INT-DATABASE-RESET](#int-database-reset): 004; [INT-DELIVERY](#int-delivery): 007, 010, 013; [INT-FORUM-MIGRATION](#int-forum-migration): 002; [INT-FORUM](#int-forum): 008, 009, 011; [INT-MIGRATIONS](#int-migrations): 009, 010, 014, 016, 019; [INT-PASSWORD-RESET-SERVICE](#int-password-reset-service): 007; [INT-PASSWORD-RESET](#int-password-reset): 006, 009; [INT-POSTS-MANAGE](#int-posts-manage): 003, 011, 012; [INT-POSTS](#int-posts): 005, 007; [INT-PRIVATE-LOCATION](#int-private-location): 002; [E2E-AUTH](#e2e-auth): 002; [E2E-PRIVATE-LOCATION](#e2e-private-location): 003; [INT-POSTS-MANAGE-015](#int-posts-manage), [INT-POSTS-MANAGE-016](#int-posts-manage) |
| DOC18 | **Sin prueba automatizada equivalente**. Rendimiento pendiente de umbrales y mediciones (ACE-014). |
| DOC21 | [UT-CONFIG](#ut-config): 001, 002, 003, 004, 005, 006, 007, 008, 009, 010, 011, 012, 013, 014, 015; [UT-DATABASE-RESET](#ut-database-reset): 001, 002, 003, 004; [CMP-MAIL](#cmp-mail): 001, 002, 003; [INT-DATABASE-RESET](#int-database-reset): 001, 002, 003, 004, 005; [INT-FORUM-MIGRATION](#int-forum-migration): 001; [INT-SERVER](#int-server): 001, 002; [INT-FORUM-MIGRATION-003](#int-forum-migration) |

La matriz no acredita cobertura completa. Las carencias conocidas (rendimiento, aceptación final, dispositivos físicos, SMTP/proveedores reales y preparación de otros equipos) permanecen en los apartados 7 y 9. Las comprobaciones ENV/PROV del apartado 8.1 apoyan DOC21 y no se contabilizan entre los 307 casos del producto.

## 3. Pruebas unitarias

Las suites UT comprueban funciones y reglas aisladas: entradas, límites, transiciones, configuración y proyecciones de datos. Se encuentran en `tests/unit`. Los casos y títulos se detallan en el catálogo del apartado 10.

## 4. Pruebas de componentes

CMP identifica las suites que comprueban un componente completo por su contrato: servicio con dependencias simuladas, sesión, correo, adjuntos o plantilla. Su ubicación física sigue siendo `tests/unit` y Vitest las ejecuta con `test:unit`. No se crea otra suite ni se suman de nuevo en el recuento de resultados. Esta clasificación documental diferencia el alcance de las comprobaciones; no atribuye integración real con PostgreSQL a un mock.

## 5. Pruebas de integración

INT identifica suites de `tests/integration`. Comprueban HTTP, sesiones, servicios, PostgreSQL, archivos y restricciones entre componentes. Incluyen acceso directo no autorizado, concurrencia, integridad y recuperación ante fallos. Las pruebas de migraciones/reconstrucción crean PostgreSQL temporal aislado; las demás requieren el entorno de integración preparado. No apuntar estas pruebas a desarrollo ni a datos personales reales.

## 6. Pruebas E2E

E2E identifica suites de `tests/e2e`. Playwright maneja Chromium contra la aplicación del entorno E2E. Los recorridos cubren cuenta, hallazgos, privacidad, reclamación, chat, devolución, avisos, foro, amigos y navegación. `interface-layout` recorre 22 vistas a 1440 y 390 píxeles y genera 44 capturas locales: son capturas, no 44 pruebas adicionales. No acredita otros motores de navegador ni el servicio de teselas externo bloqueado en ese caso.

La declaración `E2E-POSTS-001` comprueba además la fecha de hoy en el alta, fecha final vacía, conservación de una fecha vacía tras error, cambio a otra fecha, conservación tras validación y edición, ausencia del segundo selector y separación pública/privada. `E2E-PRIVATE-LOCATION-001` abre expresamente los controles opcionales de custodia y verifica que el punto original se conserva.

La declaración `E2E-INTERFACE-LAYOUT-001` también comprueba que los participantes y los cuatro campos de la reclamación se muestran, que la información precede a las acciones en móvil y que una búsqueda conserva sus filtros visibles y permite limpiarlos. Mantiene su identificador y título; no se contabiliza como una prueba nueva.

## 7. Aceptación del sistema

### 7.1. Preparación y criterio de cierre

Usar una instalación con las migraciones 001–016 aplicadas, datos ficticios y sesiones independientes: A publica, B y C reclaman y D es tercero sin permisos. Preparar hallazgos separados para devolución, retirada y cancelación, evitando reutilizar un objeto cerrado. La actualización normal no requiere reiniciar ni borrar la base. El manual de base de datos explica cómo comprobar/aplicar las migraciones pendientes; este documento no presupone el estado de una máquina.

Cada caso exige resultado observado, fecha, commit, entorno, persona que valida y referencia a captura/log o incidencia. Estados: No ejecutada, Superada, Fallida o Bloqueada. Los casos siguientes están **No ejecutados como aceptación final registrada**; las evidencias automatizadas sirven de apoyo, no sustituyen la firma de aceptación. Si hay fallos, se corrigen y se repiten el caso afectado y su regresión. No cerrar la aceptación mientras falten criterios medibles o resultados requeridos.

### 7.2. Casos de aceptación y requisitos

| ID | Requisitos y apartado de especificación | Pasos y condiciones | Resultado esperado y evidencia de apoyo |
| --- | --- | --- | --- |
| ACE-001 | RF1, RF2, RF5, RF6; §4.1 | Registrar A, intentar duplicado y datos inválidos; acceder, editar perfil, consultar como D y cerrar sesión. | Validación y persistencia; datos privados solo para A y sesión cerrada. UT-AUTH-VALIDATION, INT-AUTH, INT-PROFILE-PRIVACY, E2E-AUTH. |
| ACE-002 | RF4; §4.1 | Cambiar contraseña y probar la anterior; recuperar usando consola local; reutilizar/caducar enlace. | Anterior inválida, enlace de un uso, respuesta genérica y sesiones invalidadas en recuperación. E2E-ACCOUNT, E2E-PASSWORD-RESET. SMTP real se registra aparte. |
| ACE-003 | RF8, RF9, RF21; §4.2 | A publica con y sin opcionales y con varias fotos; visitante/B consultan y prueban URL de foto privada. | Título generado, autor de sesión; solo A ve detalles/foto/posición privada; no hay alta de pérdidas. INT-POSTS, E2E-POSTS; I05-M01–M05 y M12. |
| ACE-004 | RF10, RF21; §4.2 | Combinar filtros y fechas, buscar texto privado, limpiar filtros y paginar con más de 20 resultados. | Coincidencia conjunta y solapamiento; sin búsqueda privada ni duplicados; mapa aproximado. I05-M06, M07, M11; INT-POSTS. |
| ACE-005 | RF22, RF23, RF18; §§4.2, 4.6 | Editar texto, añadir varias fotos y retirar una con × al guardar, consultar versiones y comprobar que conservan las fotos, intentar como D, retirar con motivo y confirmación. | Versiones solo A; autoría y estado no manipulables; retirado fuera de búsqueda y sin reactivación. I05-M08, M09; E2E-POSTS-MANAGE. |
| ACE-006 | RF13, RF14, RF15, RF26; §§4.3–4.4 | B y C reclaman el mismo objeto, adjuntan prueba y conversan por separado con A; D intenta entrar. Rechazar B y repetir con información adicional. | Una activa por persona/objeto; conversaciones independientes sin amistad, privadas y persistentes; antecedente autorizado. I06-M01–M10; INT-CLAIMS, INT-CLAIM-CHAT, E2E-CLAIMS. |
| ACE-007 | RF17, RF24, RF25; §4.5 | A acepta B, C espera; probar cancelación sin confirmaciones y, en otro objeto, entrega/recepción. Provocar discrepancia y acuerdo de anulación. | Una reserva; estados coherentes, sin cancelación unilateral con confirmación; devolución solo con ambas. I07-M01–M09; INT-DELIVERY, E2E-DELIVERY. |
| ACE-008 | RF16, RF18, RF19; §4.6 | Abrir Mi actividad, ambas pestañas y avisos; leer/eliminar aviso, eliminar leídos y volver a acceder. | No hay Mi historial; se conservan expedientes y eventos; no se eliminan avisos ajenos ni no leídos en la acción conjunta. INT-ACTIVITY, E2E-ACTIVITY-NAVIGATION. |
| ACE-009 | FOR, RF16; §§4.4, 4.6 | Dos cuentas comentan/responden, votan, editan y eliminan; revisar avisos, paginación y borradores; intentar respuesta propia y acceso anónimo. | Texto exclusivo, permisos, contadores, reinicio de votos al editar, marcador de borrado y aviso solo al respondido; sin respuesta propia. Guion 7.4; INT-FORUM, E2E-FORUM. |
| ACE-010 | RF8, RF21, RF22, RF3; §§4.2, 5.1 | En dispositivo real aceptar/denegar ubicación, corregir punto, quitar coordenadas y registrar custodia; consultar como B. | Alternativa manual, texto preservado, posiciones privadas y referencia pública aproximada. UBI-01–UBI-10; INT-PRIVATE-LOCATION, E2E-PRIVATE-LOCATION. GPS físico/proveedor requieren evidencia real. |
| ACE-011 | AMI; §4.4 | Solicitar y aceptar amistad, enviar texto/foto/PDF; intentar acceso D y eliminar amistad. | Canal privado independiente; retirada de acceso y de mensajes/adjuntos del canal; no cambia reclamaciones. INT-FRIENDS-CHAT, E2E-FRIENDS-CHAT-ATTACHMENTS. |
| ACE-012 | RF3, DOC16; §§5.1, 5.3 | Intentar mutaciones sin sesión, CSRF incorrecto, IDs ajenos, archivos inválidos y operaciones concurrentes. | Rechazo sin filtración ni datos parciales; una reserva y una reclamación activa por par. Suites INT correspondientes; no equivale a auditoría completa de seguridad. |
| ACE-013 | RF20, RF19; §5.2 | Recorrer vistas con teclado y móvil; contrastar legibilidad, foco, errores y desbordamientos en la matriz acordada. | Controles utilizables y contenido legible. E2E-INTERFACE-LAYOUT aporta Chromium/1440/390; matriz adicional y aceptación estética pendientes. |
| ACE-014 | DOC18; §5.4 | Acordar dataset, carga simultánea y tiempo máximo; ejecutar mediciones repetibles. | Cumplir umbrales acordados. Bloqueado hasta definirlos; sin mediciones registradas ni prueba de rendimiento equivalente. |
| ACE-015 | DOC21, RF3; §5.5 | Cada desarrollador instala desde clon y comprueba sus tres entornos y aislamiento; comprobar VM limpia si se utiliza. | Versiones, migraciones y pruebas reproducibles; registro individual. INT-DATABASE-RESET no sustituye verificaciones físicas pendientes. |
| ACE-016 | RF4, RF21; §§4.1–4.2 | Verificar SMTP real si se habilita, mapas con red y geocodificador si se elige; probar fallos. | Envío real, alternativas de interfaz y privacidad conforme al proveedor elegido. Pendiente; consola/mocks no lo acreditan. |
| ACE-017 | RF3; §5.1 | Concretar conservación y eliminación de datos y verificar procedimiento aprobado. | Política y procedimiento comprobables antes de datos personales reales. Pendiente de definición; el reinicio de pruebas no lo sustituye. |
| ACE-018 | RF8–RF10, RF13–RF19, RF21–RF26; §§4.2–4.6 | Recorrido integrado: A publica, B busca/reclama, ambos conversan, A acepta, ambos confirman y consultan actividad/avisos tras nueva sesión. | Expediente coherente y privado de principio a fin, sin funciones retiradas. Reutiliza ACE-003–ACE-008; registrar aceptación conjunta y problemas observados. |

### 7.3. Guiones detallados de hallazgos y reclamaciones

Los identificadores manuales anteriores se conservan con prefijo de iteración para evitar colisiones. Son procedimientos vigentes adaptados a la navegación actual, no nuevas actas de ejecución. A es autor, B/C reclamantes; fechas de hallazgo no futuras, fotografías ficticias y datos reservados reconocibles para intentar filtrarlos.

#### I05

| ID | Pasos | Resultado esperado |
| --- | --- | --- |
| I05-M01 | Inicio `/`. Pulsar «Buscar mi objeto» y «Publicar objeto encontrado». Repetir sin sesión. | Buscar abre los hallazgos sin exigir acceso. Publicar requiere sesión. No existe formulario para anunciar pérdidas. Los objetos recientes proceden de la base. |
| I05-M02 | «Publicar», `/publicaciones/nueva`. Revisar secciones y publicar el primer hallazgo. | Separación clara entre información pública y privada. Título generado con el tipo y campus. El autor aparece con su nombre de usuario; estado Disponible. |
| I05-M03 | Antes de publicar, dejar un obligatorio vacío, poner detalles de menos de 10 caracteres, fecha futura o final anterior al inicio. Corregir y volver a enviar. | Mensaje de error, sin crear el hallazgo. Se conservan los textos para corregirlos. El archivo puede requerir seleccionarse otra vez por seguridad del navegador. |
| I05-M04 | Publicar el segundo hallazgo sin foto, lugar exacto, depósito ni mapa; indicar solo fecha inicial. | Publicación correcta; esos datos son opcionales. Aparece en el listado aunque no figure en el mapa. |
| I05-M05 | Abrir el primer detalle en la cuenta A, después en ventana privada y en cuenta B. Copiar la dirección de la foto y abrirla también allí. | A ve detalles, lugar exacto, depósito y foto. Visitante y B solo ven datos públicos, estado y nombre de usuario. Sin sesión la foto pide acceso; con B no se entrega. B tampoco puede editar, retirar ni consultar versiones de A mediante la URL. |
| I05-M06 | «Publicaciones», `/publicaciones`. Combinar tipo, categoría, universidad, campus, zona y fechas. Buscar «Costura interior roja» y «Sala secreta 42». Limpiar filtros. | Los filtros se combinan y las fechas buscan intervalos que se solapan. Los textos privados no permiten localizar el objeto. Limpiar restaura el listado. Solo se muestran disponibles y reservados. |
| I05-M07 | «Objetos por zonas», `/objetos-por-zonas`. Revisar el hallazgo con mapa y sus filtros. Abrir el detalle como A para comprobar el punto original privado; editar y guardar para comprobar que se conserva la referencia pública. | Referencia de campus aproximada, guardada como 40.41 y -3.71. No aparece el lugar exacto ni el depósito. El segundo hallazgo sin referencia sigue accesible en Publicaciones. |
| I05-M08 | «Mis publicaciones», abrir un hallazgo y «Editar hallazgo». Cambiar zona general y detalles privados. Cambiar la foto; después quitarla. Abrir «Consultar versiones». | Cambios guardados, autor y estado conservados. Las versiones anteriores mantienen sus datos y fotografías; solo A puede verlas. Quitar la foto actual no borra las anteriores. |
| I05-M09 | «Retirar hallazgo». Volver sin confirmar; repetir con motivo y confirmación. Revisar Mis publicaciones y buscar como visitante. | Volver no cambia el objeto. Tras confirmar queda Retirado y desaparece de búsqueda y mapa públicos. A conserva detalle y versiones propias; no puede editar ni reactivar. No se borra físicamente. |
| I05-M10 | «Mi perfil» y navegación. Revisar a tamaño móvil, aproximadamente 390 px, formulario, detalle, lista y mapa. | Perfil con enlaces a buscar y gestionar hallazgos. Campos, mensajes y botones utilizables sin desplazamiento horizontal. No hay avisos que prometan publicar pérdidas. |
| I05-M11 | Solo si se quiere comprobar manualmente la paginación: disponer de 21 hallazgos que cumplan el mismo filtro y pasar a «Siguiente» y «Anterior». | 20 resultados en la primera página y el restante en la segunda, sin duplicados y conservando filtros. Ya cubierto automáticamente; no es necesario crear 21 objetos para las demás pruebas. |
| I05-M12 | Intentar subir un archivo que no sea imagen, una imagen superior a 5 MB o un archivo de texto renombrado como JPG. | Se rechaza con un error, sin crear ni alterar el hallazgo. Se conservan los campos de texto. |

#### I06

| ID | Pasos | Resultado esperado |
| --- | --- | --- |
| I06-M01 | B abre el detalle de un hallazgo disponible de A y pulsa «Reclamar objeto». Repetir sin sesión. | B ve el formulario de reclamación. Sin sesión se solicita acceso. A no puede reclamar su propio hallazgo. |
| I06-M02 | Completar descripción y detalle distintivo con al menos 10 caracteres y el lugar con al menos 2. Marcar «No lo recuerdo» o indicar día/intervalo pasado. | Formulario válido. No se exige marca, modelo ni color por separado y no aparecen los datos privados del autor. |
| I06-M03 | Enviar con campos vacíos, descripción corta, fecha futura o intervalo invertido. | Errores identifican el campo y se conservan los textos. No se crea una reclamación. Los archivos pueden requerir seleccionarse de nuevo. |
| I06-M04 | Adjuntar hasta tres imágenes JPG/PNG/WebP o PDF de hasta 5 MB; repetir con cuatro, un archivo mayor o formato no admitido. | Los válidos se guardan privadamente. Los inválidos impiden el envío. Las imágenes se normalizan a WebP y admiten hasta 20 megapíxeles. |
| I06-M05 | Enviar la reclamación válida y volver a pulsar «Reclamar objeto» en el mismo hallazgo. | Se abre su conversación. El segundo acceso lleva a la reclamación activa existente; no crea otra. |
| I06-M06 | A y B abren «Mis reclamaciones» y entran en la conversación. Enviar texto y un archivo desde ambas cuentas. | Cada entrada identifica hallazgo, reclamación, estado y otro participante. Texto y descargas solo son accesibles para A y B. No aparece correo, foto del hallazgo ni lugar reservado de A. |
| I06-M07 | Dejar un borrador sin enviar en B; A envía un mensaje. Esperar unos cinco segundos en la pestaña visible de B. | Llega el mensaje sin recargar ni borrar el borrador. Los mensajes persisten al recargar o volver a iniciar sesión. |
| I06-M08 | C reclama el mismo hallazgo. Comparar su conversación con la de B. Copiar la dirección del chat y de un adjunto de B y abrirlas con C y sin sesión. | C tiene su propia conversación. No puede consultar la de B ni descargar sus archivos. Sin sesión se exige acceso. A participa en ambas, separadas. |
| I06-M09 | Revisar formulario, listado y chat con una ventana de unos 390 px. | Campos y enlaces utilizables sin desbordamiento horizontal. La navegación lateral se convierte en una barra desplazable en móvil. |
| I06-M10 | Si la conversación supera 50 mensajes, consultar «Mensajes anteriores» y volver a los últimos. | Se mantienen orden y contexto sin omitir mensajes. El listado pagina cada 20 conversaciones. Estas cantidades también tienen pruebas automatizadas. |

#### I07

| ID | Pasos | Resultado esperado |
| --- | --- | --- |
| I07-M01 Rechazo y nueva reclamación | B y C reclaman un hallazgo. A abre la reclamación de B en Mis reclamaciones y la rechaza indicando el motivo. B vuelve a reclamar aportando información adicional. | Solo se rechaza la de B; C sigue pendiente. B ve el motivo, conserva el chat anterior de consulta y abre otro vinculado al antecedente. El objeto sigue disponible. |
| I07-M02 Reserva única | A acepta una reclamación de B. C abre la suya sobre el mismo hallazgo. | Objeto reservado, B aceptada y C en espera. No puede entrar una nueva reclamación. C no conoce la identidad ni las pruebas de B. |
| I07-M03 Cancelar solicitud | C cancela su reclamación en espera indicando motivo. | Solo se cancela la de C; la reserva de B continúa. Repite en otro hallazgo con una solicitud pendiente. |
| I07-M04 Liberar reserva | Con B aceptada y C en espera, sin confirmaciones, A o B cancela la reserva con motivo. | B queda cancelada, el objeto vuelve a disponible y C pasa a pendiente. Los afectados reciben avisos. A puede aceptar después la de C. |
| I07-M05 Devolución | A acepta a B. A marca «Confirmo que he entregado el objeto» y pulsa Confirmar entrega. Después B marca que lo ha recibido y confirma recepción. | Con la primera confirmación sigue reservado. Con ambas queda devuelto y la reclamación completada; las demás activas se cierran por entrega a otra persona. El objeto desaparece de búsquedas públicas y sigue en el expediente autorizado desde Mis reclamaciones. |
| I07-M06 Orden inverso | En otro hallazgo reservado, B confirma recepción antes de que A confirme entrega. | La primera confirmación mantiene la reserva; ambas completan una sola devolución, con independencia del orden. |
| I07-M07 Incidencia | Tras una sola confirmación, registra una incidencia con motivo. Una parte acepta anular la confirmación; después lo hace la otra. | No hay cancelación unilateral. Un acuerdo no basta. Con los dos se anula la confirmación, pero la reserva se mantiene hasta cancelarla expresamente con motivo. La incidencia y los acuerdos persisten; comprobar el estado y las acciones disponibles desde la reclamación, sin exigir una pantalla general de historial. |
| I07-M08 Aclarar sin anular | Tras una confirmación y una incidencia, la otra parte confirma su entrega/recepción. | Se completa la devolución. La incidencia no permite deshacer después una devolución completada. |
| I07-M09 Retirada | A retira un hallazgo disponible con reclamaciones, indicando motivo y marcando la confirmación. Intenta retirar otro que está reservado. | El disponible se retira, cierra las solicitudes abiertas, avisa y conserva conversaciones. El reservado exige cancelar antes la reserva. Un devuelto o retirado no se reactiva. |
| I07-M10 Avisos y actividad | Abre Mis avisos y Mi actividad en las tres cuentas. Envía un mensaje, cambia datos públicos de un hallazgo y consulta los avisos. Marca uno como leído y recarga. | Cada cuenta ve solo su actividad autorizada. Los cambios públicos y mensajes generan avisos sin exponer detalles de otro reclamante. La lectura persiste. Las modificaciones privadas no notifican ni muestran versiones al reclamante. |
| I07-M11 Cambios con pantalla abierta | B escribe un borrador en el chat sin enviarlo. A cambia el estado de esa reclamación. Espera unos cinco segundos en B. | Se conserva el borrador, se actualiza el estado y se avisa de que hay que actualizar las acciones. Los controles antiguos dejan de estar disponibles. Si se cierra, no puede enviarse el mensaje. |
| I07-M12 Privacidad del perfil | Completa datos personales y foto en A. Desde B o sin sesión abre `/u/<usuario-de-A>`. Busca A en Amigos por usuario y por correo. Prueba desde B la dirección de la foto de A. | Solo aparece el nombre de usuario. El correo no sirve para localizarlo. Los datos y el avatar son privados; la descarga ajena devuelve 404. A sigue viendo y editando su propio perfil. |
| I07-M13 Perfil y funciones retiradas | Abre Mi perfil y un perfil público. | El perfil propio resume publicaciones, reclamaciones activas y devoluciones. No hay propuestas de intercambio independiente ni valoraciones. Amigos conserva solicitudes y conversación. |
| I07-M14 Validación y móvil | Deja vacíos motivos obligatorios y casillas de confirmación; revisa un ancho de 390 px. | No se ejecutan acciones incompletas, los errores se entienden y los formularios se pueden utilizar sin desbordamiento horizontal del contenido. |

### 7.4. Guion detallado del foro

1. **ACE-009.01** Sin sesión, intenta abrir `/foro`: debe exigir acceso. Con sesión, comprueba el nombre Foro de la comunidad y la norma visible de dudas/orientación, sin anuncios de objetos.
2. **ACE-009.02** Publica una pregunta breve. No hay campos para fotos o adjuntos. Comprueba que un texto vacío o solo de espacios no se acepta y que el máximo es 2.000 caracteres.
3. **ACE-009.03** Desde la otra cuenta, responde al comentario; vuelve a la primera cuenta para contestar a esa respuesta. Comprueba que los mensajes propios no muestran Responder y sí Editar comentario. Todas permanecen bajo el comentario original, sin sangrías adicionales, indicando a quién responden.
4. **ACE-009.04** Prueba ambos votos, cambia de uno a otro y retíralo pulsando el activo. Comprueba los contadores; no debe mostrarse la lista de votantes. También se puede votar un mensaje propio.
5. **ACE-009.05** Edita un mensaje propio sin cambiar el texto: los votos permanecen. Cambia el contenido: aparece Editado, conserva la posición y los votos vuelven a cero. La otra cuenta no puede editarlo ni eliminarlo.
6. **ACE-009.06** Elimina un comentario con respuestas: queda Comentario eliminado, sin texto ni autor y sin votos o respuesta directa. Las respuestas siguen visibles y pueden recibir respuestas. Repite con una respuesta que tenga otras respuestas.
7. **ACE-009.07** Revisa Mis avisos: responder al comentario avisa a su autor; responder a una respuesta avisa a su autor. El enlace conduce al mensaje y lo resalta. Marca el aviso como leído y comprueba que permanece leído tras recargar. No hay avisos por votos. No se permite responder a mensajes propios.
8. **ACE-009.08** Con más de 20 comentarios/respuestas, comprueba Cargar más y Cargar más respuestas. Los principales van del más reciente al más antiguo; las respuestas, al contrario.
9. **ACE-009.09** Mientras escribes un borrador, publica desde otra cuenta. Espera al sondeo de novedades (hasta 15 segundos con la pestaña visible) y pulsa Hay nuevos comentarios. El borrador debe conservarse. Comprueba también la carga de respuestas mientras escribes.
10. **ACE-009.10** Repite el recorrido esencial en móvil o ventana estrecha. Comprueba lectura, controles, navegación, ausencia de desplazamiento horizontal de la página y funcionamiento de las publicaciones/reclamaciones anteriores.

### 7.5. Registro de aceptación

| Caso | Commit | Entorno y condiciones | Fecha / persona | Resultado observado | Estado | Evidencia o incidencia |
| --- | --- | --- | --- | --- | --- | --- |
| ACE-… | Por registrar | Por registrar | Por registrar | Por registrar | No ejecutada | Por registrar |

La fila es una plantilla, no una ejecución. Conservar los registros de cada revisión y enlazarlos desde Trazabilidad en el Excel.

## 8. Ejecución y comprobaciones del entorno

Desde la raíz del repositorio, con herramientas, configuración local y bases preparadas según los manuales:

| Comando | Alcance |
| --- | --- |
| `npm.cmd run check:env` | Versiones, dependencias y carga del entorno |
| `npm.cmd run check:tests` | Dos comprobaciones de herramientas HTTP/Chromium, no el producto |
| `npm.cmd run test:unit` | UT y CMP ubicadas en unit; no contar dos veces |
| `npm.cmd run test:integration` | Integración con PostgreSQL y archivos |
| `npm.cmd run test:e2e` | Navegador y servidor temporal E2E |
| `npm.cmd run verify` | check:env, unitarias/componentes/integración y E2E, en ese orden |
| `npm.cmd run check:provision` | Pruebas de los scripts de preparación; no instala una VM |

`verify` no incluye `check:provision`, la comprobación del editor ni la aceptación manual/no funcional. Para filtrar un caso Vitest usar el archivo y `-t` con su título; Playwright admite archivo y `--grep`. Los IDs son documentales, no nombres de scripts ni filtros incorporados al código. Un resultado sin pruebas encontradas no es una ejecución válida.

Las suites crean datos ficticios y limpian sus fixtures. La ejecución de integración/E2E escribe en sus bases y E2E arranca temporalmente la aplicación; no ejecutar contra desarrollo ni contra datos reales. Las comprobaciones manuales pueden dejar datos ficticios para revisión. No ejecutar reinicios o limpieza general como preparación rutinaria.

### 8.1. Pruebas de herramientas y aprovisionamiento

| ID | Archivo | Alcance y límite |
| --- | --- | --- |
| ENV-HTTP | `tests/setup/tools.test.js` | Supertest/Vitest/cobertura sobre aplicación de comprobación |
| ENV-BROWSER | `tests/setup/browser.spec.js` | Arranque de Chromium e interacción mínima |
| PROV-BOOTSTRAP | `tests/provision/Bootstrap.Tests.ps1` | Rutas, entorno, secretos, conservación y errores de preparación |
| PROV-ENTRY | `tests/provision/EntryPaths.Tests.ps1` | Entradas desde otras carpetas y rutas especiales; servicios simulados |
| PROV-DATABASE | `tests/provision/database-plan.test.mjs` | Plan de bases/roles y claves; sin instalar PostgreSQL |
| PROV-EXPORT | `tests/provision/Export.Tests.ps1` | ZIP temporal con proyecto y sin secretos/dependencias |

## 9. Evidencias y límites

| Evidencia | Qué acredita |
| --- | --- |
| [I04](../tests/evidence/I04-2026-11-09.md), [I05](../tests/evidence/I05-2026-11-09.md), [I06](../tests/evidence/I06-2026-11-09.md), [I07](../tests/evidence/I07-2026-11-09.md) | Ejecuciones históricas con su alcance y versión; no reescribir sus resultados |
| [UBI](../tests/evidence/UBI-2026-11-10.md) | Ubicación y custodia; límites de servicios simulados |
| [Revisión 28/11](../tests/evidence/REV-2026-11-28.md) | Estado anterior al foro y a la última navegación |
| [FOR 29/11](../tests/evidence/I08-2026-11-29.md) | verify: 539 unitarias/componentes/integración y 25 E2E en esa entrega |
| Revisión visual 29/11 (apartado 9.1) | 539 unitarias/componentes/integración en 40 archivos; ejecución final separada de 27 E2E; 44 capturas de 22 vistas |

FOR está publicado en `7685728`; navegación y revisión visual en `149529a`, presentes en la referencia local de origin/main al revisar. La primera pasada visual detectó un problema con el contador de respuestas del foro; corregido, la ejecución completa final E2E pasó. No se atribuye un nuevo `verify` completo a esta consolidación documental.

Quedan pendientes la aceptación registrada, condiciones medibles de rendimiento y compatibilidad, verificaciones de las demás máquinas, VM limpia y servicios externos reales. El estado aplicado de migraciones de desarrollo debe comprobarse en cada instalación; la última evidencia de test/E2E no prueba el estado actual de desarrollo.

### 9.1. Registro de la revisión visual del 29/11/2026

Revisión del 29/11/2026 solicitada por Jesús. Se conserva el funcionamiento existente y se extiende el estilo de Mi actividad al resto de las vistas.

- Inicio: fotografía contenida en su columna, cabecera adaptable, tarjetas de búsqueda/publicación, sección de comunidad y hallazgos recientes.
- Detalle del hallazgo: cabecera con estado, datos públicos agrupados, mapa del campus y panel privado separado, con fotografía y acciones del autor.
- Estilos compartidos: tipografía, controles, foco de teclado, formularios públicos y privados, paneles, espacios y adaptación móvil. Se conservan los atributos de ocultación y los controles del foro.
- Cuenta, acceso, recuperación, perfil, amigos y errores incorporan la capa visual común. Las pantallas de publicaciones, reclamaciones, avisos y foro la reciben desde su plantilla compartida.

No se añaden dependencias ni migraciones. Los permisos y las rutas de las acciones se conservan; las fotos privadas no se incorporan a las tarjetas públicas.

La prueba de navegador interface-layout.spec.js recorre las vistas a 1440 y 390 píxeles, comprueba respuesta HTTP, encabezado visible, ausencia de desbordamiento horizontal y límites de la imagen de Inicio. Genera capturas locales en test-results/ui para revisión visual. Las teselas externas del mapa se bloquean solo en esta prueba para evitar dependencia de la red; no acredita el servicio cartográfico externo.

La aceptación estética del usuario permanece pendiente. Las capturas son evidencia local de revisión, no datos de producción.

Resultado: 539 pruebas unitarias/integración superadas (40 archivos) y 27 pruebas de navegador superadas en la ejecución final. Se revisaron 44 capturas de 22 vistas a dos tamaños. La primera pasada detectó que flex separaba el contador del botón Ver respuestas del foro; se restauró su presentación en línea y la regresión de navegador completa pasó. En el momento de esa ejecución no se habían realizado commit ni push. La mejora se publicó después en `149529a`. Los límites de aceptación se mantienen en este apartado 9.

**Revisión posterior de claridad visual · 29/11/2026 · base `785d306` con cambios locales sin commit.** Se ejecutó `npm.cmd run verify`: código 0, comprobación del entorno base correcta, 539 pruebas UT/CMP/INT superadas en 40 archivos (52,72 s) y 27 E2E superadas (aproximadamente 1,4 min). La suite `E2E-INTERFACE-LAYOUT-001` mantiene su ID e incorpora la comprobación de participantes, campos, orden móvil y aplicación/limpieza de filtros; pasó dentro de la regresión completa. El recorrido produce 44 capturas de 22 vistas a 1440 y 390 píxeles. Se inspeccionaron visualmente reclamación, búsqueda, avisos, perfil y foro. No se añaden migraciones ni dependencias. La aceptación estética de Jesús sigue pendiente.

Huella SHA-256 del informe E2E de esta ejecución: `afd5b1cf1faf8820f9432e630618256000b4f0a4d2fd431d276921f8b4c4ece7`. Es una ejecución posterior a EV-E2E-01; su tabla fechada se conserva como antecedente, sin atribuirle estas modificaciones.

**Formulario de hallazgo simplificado · 29/11/2026 · base `785d306` con cambios locales sin commit.** Nueva ejecución de `npm.cmd run verify`, código 0: entorno base correcto, 539 UT/CMP/INT en 40 archivos (49,27 s) y 27 E2E (aproximadamente 1,2 min), todas superadas. `E2E-POSTS-001` verifica fecha inicial de hoy editable, conservación de fechas y punto tras errores, privacidad y conservación de referencia al editar. `E2E-PRIVATE-LOCATION-001` verifica el desplegable de custodia y los otros dos casos mantienen la cobertura de permiso denegado y respuestas tardías. `E2E-INTERFACE-LAYOUT-001` comprueba las vistas a 1440/390 píxeles; se revisó la captura del alta móvil para distinguir los bloques público y privado. Informe E2E SHA-256: `737f16647d0a3cf65cf1022a4cd367f30300598ccc69c94b5ecc969ad3b7b363`. Se conservan los resultados anteriores como antecedentes. Sin migraciones ni dependencias nuevas; aceptación visual del usuario pendiente.

**Galería privada · 29/11/2026 · base `785d306` con cambios locales sin commit.** Regresión final: `npm.cmd test -- --reporter=default --reporter=json --outputFile=test-results/vitest-gallery.json`, código 0, **543 pruebas UT/CMP/INT en 40 archivos**, 52,74 s; `npm.cmd run test:e2e`, código 0, **28 E2E**, aproximadamente 1,2 min. Se comprobó visualmente la galería móvil a 390 píxeles y su ausencia de desbordamiento. Las pasadas previas detectaron un orden de operaciones incompatible con los disparadores diferidos al migrar datos existentes y un acceso adicional que agotaba el limitador de login en E2E. Se corrigieron el orden de la migración y la preparación de sesión de la nueva prueba, sin modificar el limitador de la aplicación. La regresión final completa pasó.

| Caso nuevo | Resultado conservado de la ejecución final |
| --- | --- |
| INT-POSTS-MANAGE-014 | Superada; 86,53 ms. Varias fotos, retirada individual, versiones y permisos. |
| INT-POSTS-MANAGE-015 | Superada; 59,23 ms. Límite y archivos inválidos sin cambios parciales. |
| INT-POSTS-MANAGE-016 | Superada; 8,25 ms. Ediciones concurrentes respetan cinco fotos. |
| INT-FORUM-MIGRATION-003 | Superada; 8,82 ms. Conversión de foto anterior, límite de base y repetición sin pendientes. |
| E2E-POSTS-MANAGE-002 | Superada; aproximadamente 2,7 s. Añadir, quitar antes/después de guardar, privacidad y versiones. |

Informes locales regenerables: `test-results/vitest-gallery.json` (SHA-256 `b02b10db3ffad910f36869d91c055974ce9ace3e4c16ae8d0aedf4d1b45f4419`) y `playwright-report/e2e/index.html` (SHA-256 `cf60807e52c3e0aeb59582ce1ff167ed5aa91628423c965ed3bcc46ab7842d94`). La tabla conserva los resultados aunque los informes se sobrescriban. El catálogo vigente contiene 307 declaraciones (279 UT/CMP/INT y 28 E2E); los registros anteriores mantienen sus recuentos históricos. La migración 016 se aplicó solo en test/E2E y se verificó con datos anteriores en PostgreSQL temporal; desarrollo sigue pendiente de actualización manual. La aceptación final por el usuario permanece pendiente.

### 9.2. Registro individual E2E

**EV-E2E-01.** Transcripción de los resultados estructurados incrustados en `playwright-report/e2e/index.html`, revisados el 29/11/2026 sin ejecutar pruebas. La tabla conserva los resultados aunque el siguiente lanzamiento sobrescriba el informe local. Resultado del runner: 27 esperados, 0 inesperados, 0 omitidos y 0 inestables. Entorno: Chromium/E2E según la configuración y el registro de revisión visual.

El informe no incorpora un commit verificable. El registro de 9.1 vincula la entrega con `149529a`; no se presenta ese hash como metadato del runner. Fecha/hora de la tabla en UTC; duración en milisegundos.

Huella SHA-256 del HTML consultado: `37712a9bd00131a080ffc91ec3579eb5de9475d0d312822382bbc3858abdceb5`.

| Caso | ID del runner | Inicio UTC | Duración (ms) | Reintento | Resultado |
| --- | --- | --- | --- | --- | --- |
| [E2E-ACCOUNT-001](#e2e-account) | `2940e35a580caa9793cb-4652496e76a7d5806774` | 2026-11-29T16:54:08.067Z | 1784 | 0 | Superada |
| [E2E-ACCOUNT-002](#e2e-account) | `2940e35a580caa9793cb-21484e585fd9063e992a` | 2026-11-29T16:54:09.956Z | 204 | 0 | Superada |
| [E2E-ACTIVITY-NAVIGATION-001](#e2e-activity-navigation) | `41b6dd3c4cafefa67608-d00fcb15e32dbe9b1eba` | 2026-11-29T16:54:10.512Z | 631 | 0 | Superada |
| [E2E-AUTH-001](#e2e-auth) | `d5ed79a6b333c2ba7209-b0e659c6d9d0d81fffeb` | 2026-11-29T16:54:11.174Z | 2559 | 0 | Superada |
| [E2E-AUTH-002](#e2e-auth) | `d5ed79a6b333c2ba7209-618d353e734cb8ec95b0` | 2026-11-29T16:54:13.743Z | 605 | 0 | Superada |
| [E2E-AUTH-003](#e2e-auth) | `d5ed79a6b333c2ba7209-c8908c162989f5a9d1e3` | 2026-11-29T16:54:14.358Z | 358 | 0 | Superada |
| [E2E-CLAIMS-001](#e2e-claims) | `fd223d872dd832490678-650e0567a1cc53041708` | 2026-11-29T16:54:14.745Z | 14713 | 0 | Superada |
| [E2E-DELIVERY-001](#e2e-delivery) | `fccb473ea2b85817dddc-936a9ea9f870fea55e9b` | 2026-11-29T16:54:29.487Z | 7928 | 0 | Superada |
| [E2E-DELIVERY-002](#e2e-delivery) | `fccb473ea2b85817dddc-ecad5b5943c12c24c7f2` | 2026-11-29T16:54:37.429Z | 3235 | 0 | Superada |
| [E2E-DELIVERY-003](#e2e-delivery) | `fccb473ea2b85817dddc-44713238e63a2bf3c33c` | 2026-11-29T16:54:40.679Z | 1979 | 0 | Superada |
| [E2E-FORUM-001](#e2e-forum) | `3b10828215ce596c73ea-88478ffe8319b6915247` | 2026-11-29T16:54:42.691Z | 3417 | 0 | Superada |
| [E2E-FORUM-002](#e2e-forum) | `3b10828215ce596c73ea-be715c0d19c7ddb9b00b` | 2026-11-29T16:54:46.126Z | 1208 | 0 | Superada |
| [E2E-FORUM-003](#e2e-forum) | `3b10828215ce596c73ea-8729425f76664321d9e8` | 2026-11-29T16:54:47.353Z | 1675 | 0 | Superada |
| [E2E-FORUM-004](#e2e-forum) | `3b10828215ce596c73ea-8d75e9bebbaf8c27f789` | 2026-11-29T16:54:49.047Z | 936 | 0 | Superada |
| [E2E-FRIENDS-CHAT-ATTACHMENTS-001](#e2e-friends-chat-attachments) | `f252b171058aedaa125b-71ed08a5adb980ce0f8d` | 2026-11-29T16:54:50.022Z | 4865 | 0 | Superada |
| [E2E-INTERFACE-LAYOUT-001](#e2e-interface-layout) | `bdcbfb6e623d68664d45-2f2f429984e3be89d82b` | 2026-11-29T16:54:54.923Z | 7355 | 0 | Superada |
| [E2E-PASSWORD-RESET-001](#e2e-password-reset) | `2ce28f20c9f9d65f0c59-960abd5850bfc7f7f367` | 2026-11-29T16:55:02.307Z | 1364 | 0 | Superada |
| [E2E-PASSWORD-RESET-002](#e2e-password-reset) | `2ce28f20c9f9d65f0c59-5f4e458b2068305595fd` | 2026-11-29T16:55:03.683Z | 212 | 0 | Superada |
| [E2E-POSTS-MANAGE-001](#e2e-posts-manage) | `2f441338855c10f8f1da-1b82a3b083f6f4ba7969` | 2026-11-29T16:55:03.936Z | 4698 | 0 | Superada |
| [E2E-POSTS-001](#e2e-posts) | `1e13db4c1d1fc447a143-9e644fb7c6e43778f88d` | 2026-11-29T16:55:08.650Z | 6444 | 0 | Superada |
| [E2E-POSTS-002](#e2e-posts) | `1e13db4c1d1fc447a143-f5b8b8e5ab510313a92f` | 2026-11-29T16:55:15.105Z | 502 | 0 | Superada |
| [E2E-PRIVATE-LOCATION-001](#e2e-private-location) | `97cc908e00a9e18858f7-7db4b96e1fff7bfda3e6` | 2026-11-29T16:55:15.639Z | 4582 | 0 | Superada |
| [E2E-PRIVATE-LOCATION-002](#e2e-private-location) | `97cc908e00a9e18858f7-fd0c0d53d869f05b5cf1` | 2026-11-29T16:55:20.233Z | 3032 | 0 | Superada |
| [E2E-PRIVATE-LOCATION-003](#e2e-private-location) | `97cc908e00a9e18858f7-6a51244e7d2d40f547d7` | 2026-11-29T16:55:23.276Z | 5304 | 0 | Superada |
| [E2E-SERVER-001](#e2e-server) | `7cfb09b9a132f1542744-da6c99422c0a5a551b3b` | 2026-11-29T16:55:28.611Z | 178 | 0 | Superada |
| [E2E-SERVER-002](#e2e-server) | `7cfb09b9a132f1542744-e187a311c7ee843f6915` | 2026-11-29T16:55:28.798Z | 1113 | 0 | Superada |
| [E2E-SERVER-003](#e2e-server) | `7cfb09b9a132f1542744-1161f6e631bf493b2093` | 2026-11-29T16:55:29.921Z | 961 | 0 | Superada |

### 9.3. Registro de unitarias, componentes e integración

**EV-AUTO-01.** El registro 9.1 acredita 539 ejecuciones superadas en 40 archivos el 29/11/2026. La [evidencia FOR](../tests/evidence/I08-2026-11-29.md#ajuste-posterior-de-respuestas-propias) también registra 539 y código 0 en su ejecución final. Son registros agregados: no contienen las 539 filas individuales con parámetros, duración y resultado.

Por ello, las 275 declaraciones UT/CMP/INT se identifican como implementadas con evidencia global satisfactoria, pero **sin acta individual conservada en esta documentación**. No se inventa un resultado individual ni se confunden las 275 declaraciones con las 539 ejecuciones parametrizadas. Esta revisión no reejecuta las suites.

En la próxima ejecución autorizada, conservar la salida JSON o JUnit de Vitest y vincular cada resultado mediante archivo + título completo + parámetros con el ID estable del catálogo. Para cada ejecución registrar fecha UTC, commit y cambios locales, entorno, comando, código de salida, resultado, reintentos/omisiones e informe. Una ejecución parcial actualiza únicamente los casos ejecutados; un fallo posterior no elimina la evidencia anterior. Para Playwright conservar igualmente el informe estructurado por caso.

La aceptación manual mantiene su propio registro: requisito, ACE, persona, fecha, entorno, resultado y evidencia. Un resultado automatizado satisfactorio no cambia automáticamente el estado de aceptación.

## 10. Catálogo de suites y casos automatizados

Los títulos proceden de lectura estática del código. En casos parametrizados o generados, consultar también los datos de la declaración; el sufijo de cada ejecución lo aporta el runner. No modificar el código para acomodarlo a un resultado documental.

### 10.1. Unitarias

#### UT-ACCOUNT-PASSWORD

Archivo: [tests/unit/account-password.test.js](../tests/unit/account-password.test.js). Ámbito de requisitos: **RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-ACCOUNT-PASSWORD-001 | acepta datos válidos | Caso | RF4 | [L21](../tests/unit/account-password.test.js#L21) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-002 | rechaza %s incorrecto | Parametrizada | RF4 | [L36](../tests/unit/account-password.test.js#L36) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-003 | acepta una nueva contraseña de %i caracteres | Parametrizada | RF4 | [L44](../tests/unit/account-password.test.js#L44) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-004 | cambia la contraseña si la actual es correcta | Caso | RF4 | [L60](../tests/unit/account-password.test.js#L60) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-005 | no cambia nada si la contraseña actual es incorrecta | Caso | RF4 | [L90](../tests/unit/account-password.test.js#L90) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-006 | no cambia nada si el usuario no existe | Caso | RF4 | [L101](../tests/unit/account-password.test.js#L101) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-ACCOUNT-PASSWORD-007 | propaga errores inesperados al guardar | Caso | RF4 | [L111](../tests/unit/account-password.test.js#L111) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-AUTH-VALIDATION

Archivo: [tests/unit/auth-validation.test.js](../tests/unit/auth-validation.test.js). Ámbito de requisitos: **DOC16, RF1, RF2, RF3, RF6**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-AUTH-VALIDATION-001 | normaliza los datos válidos | Caso | RF1 | [L24](../tests/unit/auth-validation.test.js#L24) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-002 | rechaza el campo %s inválido (%j) | Parametrizada | RF1, DOC16 | [L59](../tests/unit/auth-validation.test.js#L59) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-003 | acepta contraseña de %i caracteres | Parametrizada | RF1 | [L69](../tests/unit/auth-validation.test.js#L69) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-004 | ignora campos internos del usuario | Caso | RF1, RF3 | [L82](../tests/unit/auth-validation.test.js#L82) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-005 | prepara valores públicos seguros para el formulario | Caso | RF1, RF3 | [L95](../tests/unit/auth-validation.test.js#L95) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-006 | prepara un mensaje por campo | Caso | DOC16 | [L121](../tests/unit/auth-validation.test.js#L121) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-007 | acepta credenciales y conserva la contraseña exacta | Caso | RF2 | [L135](../tests/unit/auth-validation.test.js#L135) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-008 | rechaza credenciales inválidas (%j) | Parametrizada | RF2, DOC16 | [L148](../tests/unit/auth-validation.test.js#L148) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-009 | normaliza los datos y los campos opcionales | Caso | RF6 | [L165](../tests/unit/auth-validation.test.js#L165) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-010 | rechaza datos inválidos del perfil (%s) | Parametrizada | RF6, DOC16 | [L202](../tests/unit/auth-validation.test.js#L202) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-AUTH-VALIDATION-011 | descarta campos internos y contraseñas enviados por el cliente | Caso | RF6, RF3 | [L208](../tests/unit/auth-validation.test.js#L208) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-CLAIM-STATE

Archivo: [tests/unit/claim-state.test.js](../tests/unit/claim-state.test.js). Ámbito de requisitos: **DOC16, RF17, RF24, RF25**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-CLAIM-STATE-001 | ${status}: permisos de ${action} | Título con parámetro | RF17, RF24, RF25 | [L28](../tests/unit/claim-state.test.js#L28) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIM-STATE-002 | confirmación parcial %s impide cancelar y permite incidencia/acuerdo | Parametrizada | RF24, RF25 | [L37](../tests/unit/claim-state.test.js#L37) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIM-STATE-003 | rechaza motivo inválido %j | Parametrizada | RF25, DOC16 | [L50](../tests/unit/claim-state.test.js#L50) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIM-STATE-004 | acepta motivo de %i caracteres | Parametrizada | RF25, DOC16 | [L56](../tests/unit/claim-state.test.js#L56) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-CLAIMS-VALIDATION

Archivo: [tests/unit/claims-validation.test.js](../tests/unit/claims-validation.test.js). Ámbito de requisitos: **DOC16, RF13, RF15**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-CLAIMS-VALIDATION-001 | fecha desconocida normaliza fechas y descarta campos manipulados | Caso | RF13 | [L9](../tests/unit/claims-validation.test.js#L9) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIMS-VALIDATION-002 | ${field} longitud ${length} | Título con parámetro | RF13, DOC16 | [L35](../tests/unit/claims-validation.test.js#L35) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIMS-VALIDATION-003 | fecha ${from}/${until} | Título con parámetro | RF13, DOC16 | [L47](../tests/unit/claims-validation.test.js#L47) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIMS-VALIDATION-004 | mensaje ${body.length} | Título con parámetro | RF15, DOC16 | [L63](../tests/unit/claims-validation.test.js#L63) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CLAIMS-VALIDATION-005 | conserva solo entradas de texto del formulario | Caso | RF13, RF15, DOC16 | [L65](../tests/unit/claims-validation.test.js#L65) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-CONFIG

Archivo: [tests/unit/config.test.js](../tests/unit/config.test.js). Ámbito de requisitos: **DOC21**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-CONFIG-001 | acepta el entorno %s | Parametrizada | DOC21 | [L54](../tests/unit/config.test.js#L54) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-002 | lee el archivo propio de %s | Parametrizada | DOC21 | [L65](../tests/unit/config.test.js#L65) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-003 | rechaza el entorno no permitido %s | Parametrizada | DOC21 | [L89](../tests/unit/config.test.js#L89) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-004 | informa de un archivo ausente | Caso | DOC21 | [L98](../tests/unit/config.test.js#L98) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-005 | rechaza la ausencia de %s | Parametrizada | DOC21 | [L112](../tests/unit/config.test.js#L112) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-006 | rechaza %s con valor inválido (%s) | Parametrizada | DOC21 | [L137](../tests/unit/config.test.js#L137) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-007 | acepta el puerto límite %s | Parametrizada | DOC21 | [L146](../tests/unit/config.test.js#L146) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-008 | rechaza un APP_ENV distinto del solicitado | Caso | DOC21 | [L155](../tests/unit/config.test.js#L155) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-009 | rechaza una conexión con %s | Parametrizada | DOC21 | [L184](../tests/unit/config.test.js#L184) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-010 | acepta credenciales codificadas en la URL | Caso | DOC21 | [L193](../tests/unit/config.test.js#L193) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-011 | rechaza una URL mal formada (%s) | Parametrizada | DOC21 | [L207](../tests/unit/config.test.js#L207) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-012 | rechaza la sobrescritura mediante %s | Parametrizada | DOC21 | [L221](../tests/unit/config.test.js#L221) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-013 | no revela secretos al fallar %s | Parametrizada | DOC21 | [L234](../tests/unit/config.test.js#L234) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-014 | lee comentarios y valores entre comillas | Caso | DOC21 | [L255](../tests/unit/config.test.js#L255) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-CONFIG-015 | devuelve una configuración inmutable | Caso | DOC21 | [L269](../tests/unit/config.test.js#L269) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-DATABASE-RESET

Archivo: [tests/unit/database-reset.test.js](../tests/unit/database-reset.test.js). Ámbito de requisitos: **DOC21, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-DATABASE-RESET-001 | exige entorno explícito y confirmación de la base | Caso | DOC21, RF3 | [L40](../tests/unit/database-reset.test.js#L40) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-DATABASE-RESET-002 | rechaza destino alterado sin conectar: %s | Parametrizada | DOC21, RF3 | [L62](../tests/unit/database-reset.test.js#L62) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-DATABASE-RESET-003 | limpia solo archivos previstos y conserva archivos ajenos y directorios | Caso | DOC21, RF3 | [L69](../tests/unit/database-reset.test.js#L69) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-DATABASE-RESET-004 | rechaza una junction antes de borrar cualquier archivo | Caso | DOC21, RF3 | [L83](../tests/unit/database-reset.test.js#L83) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-DATABASE-RESET-005 | foto antigua bloqueada aun existiendo: %s | Parametrizada | RF3 | [L107](../tests/unit/database-reset.test.js#L107) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-FORUM-VALIDATION

Archivo: [tests/unit/forum-validation.test.js](../tests/unit/forum-validation.test.js). Ámbito de requisitos: **FOR**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-FORUM-VALIDATION-001 | rechaza texto inválido %j | Parametrizada | FOR | [L10](../tests/unit/forum-validation.test.js#L10) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-FORUM-VALIDATION-002 | admite texto y deja el escape a la vista | Parametrizada | FOR | [L16](../tests/unit/forum-validation.test.js#L16) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-FORUM-VALIDATION-003 | rechaza identificador %j | Parametrizada | FOR | [L22](../tests/unit/forum-validation.test.js#L22) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-FORUM-VALIDATION-004 | valida voto, retirada, versión e idempotencia | Caso | FOR | [L27](../tests/unit/forum-validation.test.js#L27) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-PASSWORD-RESET-VALIDATION

Archivo: [tests/unit/password-reset-validation.test.js](../tests/unit/password-reset-validation.test.js). Ámbito de requisitos: **RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-PASSWORD-RESET-VALIDATION-001 | normaliza el correo | Caso | RF4 | [L12](../tests/unit/password-reset-validation.test.js#L12) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PASSWORD-RESET-VALIDATION-002 | rechaza el correo %j | Parametrizada | RF4 | [L21](../tests/unit/password-reset-validation.test.js#L21) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PASSWORD-RESET-VALIDATION-003 | acepta datos válidos | Caso | RF4 | [L38](../tests/unit/password-reset-validation.test.js#L38) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PASSWORD-RESET-VALIDATION-004 | rechaza %s incorrecto | Parametrizada | RF4 | [L49](../tests/unit/password-reset-validation.test.js#L49) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PASSWORD-RESET-VALIDATION-005 | acepta una contraseña de %i caracteres | Parametrizada | RF4 | [L57](../tests/unit/password-reset-validation.test.js#L57) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PASSWORD-RESET-VALIDATION-006 | %j es válido: %s | Parametrizada | RF4 | [L77](../tests/unit/password-reset-validation.test.js#L77) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-POSTS-PRIVACY

Archivo: [tests/unit/posts-privacy.test.js](../tests/unit/posts-privacy.test.js). Ámbito de requisitos: **RF21, RF3, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-POSTS-PRIVACY-001 | proyección pública elimina cualquier campo ajeno a la lista autorizada | Caso | RF3, RF9, RF21 | [L4](../tests/unit/posts-privacy.test.js#L4) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-PRIVACY-002 | ruta de imagen rechaza traversal y entornos ajenos | Caso | RF3 | [L23](../tests/unit/posts-privacy.test.js#L23) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-POSTS-VALIDATION

Archivo: [tests/unit/posts-validation.test.js](../tests/unit/posts-validation.test.js). Ámbito de requisitos: **DOC16, RF10, RF22, RF23, RF8**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-POSTS-VALIDATION-001 | admite hallazgo, título/autor/estado no proceden del formulario | Caso | RF8 | [L14](../tests/unit/posts-validation.test.js#L14) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-002 | rechaza entradas inválidas: %o | Parametrizada | RF8, DOC16 | [L50](../tests/unit/posts-validation.test.js#L50) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-003 | no exige fotografía, depósito, lugar exacto ni mapa | Caso | RF8 | [L53](../tests/unit/posts-validation.test.js#L53) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-004 | admite fronteras y ceros | Caso | RF8, DOC16 | [L64](../tests/unit/posts-validation.test.js#L64) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-005 | edición conserva foto por defecto y admite quitarla | Caso | RF22 | [L75](../tests/unit/posts-validation.test.js#L75) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-006 | retirada exige motivo y confirmación | Caso | RF23 | [L80](../tests/unit/posts-validation.test.js#L80) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-007 | filtra únicamente campos públicos con paginación | Caso | RF10 | [L89](../tests/unit/posts-validation.test.js#L89) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-008 | descarta filtros inválidos: %o | Parametrizada | RF10, DOC16 | [L112](../tests/unit/posts-validation.test.js#L112) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-009 | conserva solo campos conocidos y textuales | Caso | RF8, DOC16 | [L115](../tests/unit/posts-validation.test.js#L115) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-010 | rechaza id %s | Parametrizada | DOC16 | [L126](../tests/unit/posts-validation.test.js#L126) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-POSTS-VALIDATION-011 | ids válidos y formato de fecha | Caso | DOC16 | [L129](../tests/unit/posts-validation.test.js#L129) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### UT-PRIVATE-LOCATION

Archivo: [tests/unit/private-location.test.js](../tests/unit/private-location.test.js). Ámbito de requisitos: **DOC16, RF21, RF3, RF8**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| UT-PRIVATE-LOCATION-001 | conserva coordenadas precisas privadas y genera solo referencia pública redondeada | Caso | RF8, RF21, RF3 | [L6](../tests/unit/private-location.test.js#L6) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PRIVATE-LOCATION-002 | rechaza posiciones privadas inválidas: %o | Parametrizada | RF8, DOC16 | [L39](../tests/unit/private-location.test.js#L39) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PRIVATE-LOCATION-003 | la dirección es opcional y el proveedor se consulta solo cuando está configurado | Caso | RF8 | [L43](../tests/unit/private-location.test.js#L43) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| UT-PRIVATE-LOCATION-004 | un fallo de dirección no bloquea el hallazgo | Parametrizada | RF8 | [L70](../tests/unit/private-location.test.js#L70) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

### 10.2. Componentes

#### CMP-AUTH-SECURITY

Archivo: [tests/unit/auth-security.test.js](../tests/unit/auth-security.test.js). Ámbito de requisitos: **RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-AUTH-SECURITY-001 | genera y reutiliza el token de cada sesión | Caso | RF3 | [L16](../tests/unit/auth-security.test.js#L16) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SECURITY-002 | acepta el token correcto | Caso | RF3 | [L26](../tests/unit/auth-security.test.js#L26) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SECURITY-003 | rechaza el token inválido (%j) | Parametrizada | RF3 | [L39](../tests/unit/auth-security.test.js#L39) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SECURITY-004 | limita intentos por IP y restablece el contador tras la ventana | Caso | RF3 | [L55](../tests/unit/auth-security.test.js#L55) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-AUTH-SERVICE

Archivo: [tests/unit/auth-service.test.js](../tests/unit/auth-service.test.js). Ámbito de requisitos: **DOC16, RF1, RF2, RF3, RF5, RF6**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-AUTH-SERVICE-001 | guarda un hash y devuelve solo datos públicos | Caso | RF1, RF3 | [L23](../tests/unit/auth-service.test.js#L23) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-002 | traduce el correo duplicado | Caso | RF1 | [L57](../tests/unit/auth-service.test.js#L57) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-003 | traduce el nombre de usuario duplicado | Caso | RF1 | [L68](../tests/unit/auth-service.test.js#L68) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-004 | propaga errores inesperados al registrar | Caso | RF1, DOC16 | [L81](../tests/unit/auth-service.test.js#L81) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-005 | no inserta si falla el cálculo del hash | Caso | RF1, DOC16 | [L90](../tests/unit/auth-service.test.js#L90) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-006 | devuelve el usuario con contraseña correcta | Caso | RF2 | [L101](../tests/unit/auth-service.test.js#L101) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-007 | rechaza el acceso (existe usuario: %s) | Parametrizada | RF2 | [L128](../tests/unit/auth-service.test.js#L128) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-008 | el hash ficticio nunca permite entrar | Caso | RF2, RF3 | [L141](../tests/unit/auth-service.test.js#L141) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-009 | obtiene solo los datos públicos de la cuenta | Caso | RF5, RF3 | [L149](../tests/unit/auth-service.test.js#L149) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-010 | actualiza el perfil con consulta parametrizada | Caso | RF6 | [L171](../tests/unit/auth-service.test.js#L171) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-011 | traduce un correo duplicado al actualizar | Caso | RF6 | [L203](../tests/unit/auth-service.test.js#L203) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-AUTH-SERVICE-012 | traduce un nombre de usuario duplicado al actualizar | Caso | RF6 | [L213](../tests/unit/auth-service.test.js#L213) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-CLAIMS-ATTACHMENTS

Archivo: [tests/unit/claims-attachments.test.js](../tests/unit/claims-attachments.test.js). Ámbito de requisitos: **DOC16, RF13, RF15, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-CLAIMS-ATTACHMENTS-001 | PDF reconocido y nombre saneado | Caso | RF13, RF15 | [L15](../tests/unit/claims-attachments.test.js#L15) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-ATTACHMENTS-002 | imagen ${format} decodificada y normalizada | Título con parámetro | RF13, RF15 | [L23](../tests/unit/claims-attachments.test.js#L23) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-ATTACHMENTS-003 | rechaza ${name}/${type}/${buffer.length} | Título con parámetro | RF13, RF15, DOC16 | [L45](../tests/unit/claims-attachments.test.js#L45) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-ATTACHMENTS-004 | rutas confinadas y límite de cantidad | Caso | RF13, RF15, RF3 | [L49](../tests/unit/claims-attachments.test.js#L49) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-CLAIMS-SERVICE

Archivo: [tests/unit/claims-service.test.js](../tests/unit/claims-service.test.js). Ámbito de requisitos: **RF15, RF25, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-CLAIMS-SERVICE-001 | participante ${id} | Título con parámetro | RF15, RF3 | [L4](../tests/unit/claims-service.test.js#L4) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-SERVICE-002 | tercero y reclamación inexistente no revelan existencia | Caso | RF15, RF3 | [L8](../tests/unit/claims-service.test.js#L8) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-SERVICE-003 | escritura ${status} | Título con parámetro | RF15, RF25 | [L15](../tests/unit/claims-service.test.js#L15) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-CLAIMS-SERVICE-004 | lectura ${status} | Título con parámetro | RF15, RF25 | [L24](../tests/unit/claims-service.test.js#L24) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-FRIENDS-ATTACHMENTS

Archivo: [tests/unit/friends-attachments.test.js](../tests/unit/friends-attachments.test.js). Ámbito de requisitos: **AMI, DOC16**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-FRIENDS-ATTACHMENTS-001 | acepta foto por contenido real y aplica límites centralizados | Caso | AMI | [L12](../tests/unit/friends-attachments.test.js#L12) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-FRIENDS-ATTACHMENTS-002 | rechaza extensión, MIME y contenido no permitidos | Caso | AMI, DOC16 | [L27](../tests/unit/friends-attachments.test.js#L27) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-FRIENDS-ATTACHMENTS-003 | rechaza archivos grandes y sanea nombres originales | Caso | AMI, DOC16 | [L48](../tests/unit/friends-attachments.test.js#L48) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-FRIENDS-ATTACHMENTS-004 | rechaza un archivo que supera los 20 MB | Caso | AMI, DOC16 | [L58](../tests/unit/friends-attachments.test.js#L58) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-MAIL

Archivo: [tests/unit/mail.test.js](../tests/unit/mail.test.js). Ámbito de requisitos: **DOC16, DOC21, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-MAIL-001 | los .env sin variables de correo siguen siendo válidos | Caso | DOC21 | [L48](../tests/unit/mail.test.js#L48) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-MAIL-002 | acepta el modo smtp completo | Caso | RF4, DOC21 | [L57](../tests/unit/mail.test.js#L57) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-MAIL-003 | rechaza %j | Parametrizada | DOC21, DOC16 | [L75](../tests/unit/mail.test.js#L75) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-MAIL-004 | la dirección base sale de la configuración | Caso | RF4 | [L89](../tests/unit/mail.test.js#L89) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-MAIL-005 | en modo console escribe el correo en la terminal | Caso | RF4 | [L98](../tests/unit/mail.test.js#L98) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-MAIL-006 | en modo smtp envía el correo con nodemailer | Caso | RF4 | [L109](../tests/unit/mail.test.js#L109) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-NOTIFICATIONS

Archivo: [tests/unit/notifications.test.js](../tests/unit/notifications.test.js). Ámbito de requisitos: **RF16, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-NOTIFICATIONS-001 | avisos de reclamación solo al otro participante sin duplicados | Caso | RF16 | [L3](../tests/unit/notifications.test.js#L3) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-NOTIFICATIONS-002 | avisos de espera y entrega a otro no identifican al reclamante elegido | Caso | RF16, RF3 | [L8](../tests/unit/notifications.test.js#L8) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-PROFILE-ACTIVITY-VIEWS

Archivo: [tests/unit/profile-activity-views.test.js](../tests/unit/profile-activity-views.test.js). Ámbito de requisitos: **RF18, RF19, RF3, RF5**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-PROFILE-ACTIVITY-VIEWS-001 | navegación conserva identidad y ofrece historial y avisos | Caso | RF18, RF19 | [L9](../tests/unit/profile-activity-views.test.js#L9) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-PROFILE-ACTIVITY-VIEWS-002 | perfil público no ofrece intercambios ni muestra valoraciones históricas | Caso | RF5, RF3 | [L23](../tests/unit/profile-activity-views.test.js#L23) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### CMP-SESSION

Archivo: [tests/unit/session.test.js](../tests/unit/session.test.js). Ámbito de requisitos: **DOC16, RF2, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| CMP-SESSION-001 | guarda el usuario en la sesión regenerada y espera a que termine | Caso | RF2, RF3 | [L20](../tests/unit/session.test.js#L20) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-002 | propaga el fallo al regenerar sin guardar la sesión | Caso | RF2, DOC16 | [L54](../tests/unit/session.test.js#L54) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-003 | propaga el fallo al guardar | Caso | RF2, DOC16 | [L72](../tests/unit/session.test.js#L72) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-004 | espera a destruir la sesión antes de borrar la cookie | Caso | RF2 | [L89](../tests/unit/session.test.js#L89) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-005 | propaga el fallo al destruir sin borrar la cookie | Caso | RF2, DOC16 | [L125](../tests/unit/session.test.js#L125) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-006 | deja continuar si la sesión contiene un usuario | Caso | RF2 | [L139](../tests/unit/session.test.js#L139) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| CMP-SESSION-007 | rechaza la sesión sin usuario (%j) | Parametrizada | RF2, RF3 | [L154](../tests/unit/session.test.js#L154) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

### 10.3. Integración

#### INT-ACCOUNT

Archivo: [tests/integration/account.test.js](../tests/integration/account.test.js). Ámbito de requisitos: **DOC16, RF3, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-ACCOUNT-001 | sin sesión redirige al acceso | Caso | RF4, RF3 | [L66](../tests/integration/account.test.js#L66) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACCOUNT-002 | cambia la contraseña con la actual correcta | Caso | RF4 | [L77](../tests/integration/account.test.js#L77) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACCOUNT-003 | rechaza una contraseña actual incorrecta | Caso | RF4 | [L128](../tests/integration/account.test.js#L128) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACCOUNT-004 | rechaza una nueva contraseña %s | Parametrizada | RF4, DOC16 | [L151](../tests/integration/account.test.js#L151) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACCOUNT-005 | rechaza el envío sin token CSRF | Caso | RF4, RF3 | [L166](../tests/integration/account.test.js#L166) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-ACTIVITY

Archivo: [tests/integration/activity.test.js](../tests/integration/activity.test.js). Ámbito de requisitos: **RF16, RF18, RF22, RF25, RF3, RF5**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-ACTIVITY-001 | avisos e historial propios no revelan otras reclamaciones ni motivos | Caso | RF16, RF18, RF3 | [L42](../tests/integration/activity.test.js#L42) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-002 | lectura de avisos requiere sesión, CSRF y destinatario y persiste | Caso | RF16, RF3 | [L67](../tests/integration/activity.test.js#L67) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-003 | liberación avisa al reclamante elegido y al que vuelve a pendiente sin identificar al otro | Caso | RF16, RF25 | [L97](../tests/integration/activity.test.js#L97) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-004 | paginación y parámetros no válidos; perfil refleja actividad real sin valoraciones | Caso | RF18, RF5 | [L114](../tests/integration/activity.test.js#L114) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-005 | edición privada no avisa ni expone versiones; edición pública notifica a los activos | Caso | RF16, RF22 | [L139](../tests/integration/activity.test.js#L139) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-006 | eliminar un aviso exige sesión, CSRF y propietario y conserva el historial | Caso | RF16, RF18, RF3 | [L183](../tests/integration/activity.test.js#L183) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-ACTIVITY-007 | eliminar leídos conserva los no leídos, los avisos ajenos y los eventos | Caso | RF16, RF18, RF3 | [L221](../tests/integration/activity.test.js#L221) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-AUTH

Archivo: [tests/integration/auth.test.js](../tests/integration/auth.test.js). Ámbito de requisitos: **DOC16, RF1, RF2, RF3, RF5, RF6**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-AUTH-001 | registra una cuenta con hash y sin iniciar sesión automáticamente | Caso | RF1, RF3 | [L57](../tests/integration/auth.test.js#L57) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-002 | permite consultar y actualizar el perfil solo con sesión autenticada | Caso | RF5, RF6 | [L78](../tests/integration/auth.test.js#L78) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-003 | sube una foto de perfil validada y permite quitarla | Caso | RF6 | [L153](../tests/integration/auth.test.js#L153) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-004 | rechaza un correo ya registrado | Caso | RF1 | [L238](../tests/integration/auth.test.js#L238) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-005 | rechaza nombres de usuario duplicados sin crear otra cuenta | Caso | RF1 | [L264](../tests/integration/auth.test.js#L264) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-006 | rechaza datos inválidos sin guardar ni exponer la contraseña | Caso | RF1, DOC16 | [L291](../tests/integration/auth.test.js#L291) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-007 | rechaza POST sin token válido a %s | Parametrizada | RF3 | [L310](../tests/integration/auth.test.js#L310) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-008 | inicia y cierra sesión con credenciales reales | Caso | RF2 | [L324](../tests/integration/auth.test.js#L324) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-009 | rechaza una cuenta inexistente con mensaje genérico | Caso | RF2 | [L386](../tests/integration/auth.test.js#L386) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-010 | resuelve registros concurrentes y admite organización vacía | Caso | RF1, DOC16 | [L403](../tests/integration/auth.test.js#L403) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-011 | escapa los datos reflejados en un error de validación | Caso | RF1, RF3 | [L429](../tests/integration/auth.test.js#L429) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-012 | rechaza el cierre por GET y el token de otro visitante | Caso | RF2, RF3 | [L449](../tests/integration/auth.test.js#L449) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-013 | rechaza credenciales vacías en el servidor | Caso | RF2, DOC16 | [L464](../tests/integration/auth.test.js#L464) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-AUTH-014 | maneja un fallo de almacenamiento sin exponer sus detalles | Caso | RF1, DOC16 | [L477](../tests/integration/auth.test.js#L477) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-CLAIM-CHAT

Archivo: [tests/integration/claim-chat.test.js](../tests/integration/claim-chat.test.js). Ámbito de requisitos: **DOC16, RF15, RF25, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-CLAIM-CHAT-001 | autor y reclamante conversan y descargan adjuntos; terceros excluidos | Caso | RF15, RF3 | [L33](../tests/integration/claim-chat.test.js#L33) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-002 | mensajes exigen CSRF y texto y no interpretan HTML | Caso | RF15, RF3, DOC16 | [L82](../tests/integration/claim-chat.test.js#L82) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-003 | conversación cerrada permite leer y descargar, nunca escribir | Caso | RF15, RF25 | [L97](../tests/integration/claim-chat.test.js#L97) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-004 | sondeo paginado y mensajes anteriores no pierden envíos | Caso | RF15 | [L115](../tests/integration/claim-chat.test.js#L115) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-005 | cierre concurrente impide insertar después del bloqueo | Caso | RF15, RF25, DOC16 | [L150](../tests/integration/claim-chat.test.js#L150) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-006 | fallo de adjunto revierte el mensaje | Caso | RF15, DOC16 | [L169](../tests/integration/claim-chat.test.js#L169) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIM-CHAT-007 | parámetros de paginación y rutas malformadas se rechazan | Caso | RF15, DOC16 | [L183](../tests/integration/claim-chat.test.js#L183) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-CLAIMS

Archivo: [tests/integration/claims.test.js](../tests/integration/claims.test.js). Ámbito de requisitos: **DOC16, RF13, RF14, RF15, RF17, RF23, RF26, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-CLAIMS-001 | sesión, CSRF y objeto propio | Caso | RF13, RF3 | [L22](../tests/integration/claims.test.js#L22) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-002 | alta vincula participantes de sesión, evidencia y conversación sin amistad | Caso | RF13, RF15 | [L34](../tests/integration/claims.test.js#L34) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-003 | datos inválidos no crean reclamación ${JSON.stringify(changes)} | Título con parámetro | RF13, DOC16 | [L64](../tests/integration/claims.test.js#L64) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-004 | rechaza adjuntos no válidos sin crear registros | Caso | RF13, DOC16 | [L74](../tests/integration/claims.test.js#L74) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-005 | dos envíos concurrentes dejan una reclamación y una conversación | Caso | RF13, DOC16 | [L86](../tests/integration/claims.test.js#L86) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-006 | objeto retirado no admite reclamaciones | Caso | RF13, RF23 | [L95](../tests/integration/claims.test.js#L95) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-007 | repetición exige información y vincula antecedente del servidor | Caso | RF13, RF14 | [L103](../tests/integration/claims.test.js#L103) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-008 | fallo de evidencia revierte reclamación y evento | Caso | RF13, DOC16 | [L124](../tests/integration/claims.test.js#L124) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-009 | id inválido ${id} | Título con parámetro | RF13, DOC16 | [L150](../tests/integration/claims.test.js#L150) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-010 | cambio de disponibilidad entre formulario y guardado limpia archivos nuevos | Caso | RF13, RF17, DOC16 | [L153](../tests/integration/claims.test.js#L153) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-CLAIMS-011 | listado de conversaciones pagina sin duplicar ni revelar otras cuentas | Caso | RF26, RF3 | [L194](../tests/integration/claims.test.js#L194) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-DATABASE-RESET

Archivo: [tests/integration/database-reset.test.js](../tests/integration/database-reset.test.js). Ámbito de requisitos: **DOC16, DOC21, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-DATABASE-RESET-001 | reconstruye los tres entornos desde vacío y la segunda migración no hace nada | Caso | DOC21 | [L26](../tests/integration/database-reset.test.js#L26) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DATABASE-RESET-002 | descarta datos anteriores, repite el ciclo y no modifica otro entorno ni permisos | Caso | DOC21, RF3 | [L44](../tests/integration/database-reset.test.js#L44) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DATABASE-RESET-003 | rechaza otra conexión y deja los datos intactos | Caso | DOC21, RF3 | [L89](../tests/integration/database-reset.test.js#L89) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DATABASE-RESET-004 | un error de migración revierte limpieza e historial; se recupera repitiendo | Caso | DOC21, DOC16 | [L109](../tests/integration/database-reset.test.js#L109) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DATABASE-RESET-005 | la limpieza global protege archivos mientras otra base tenga datos | Caso | DOC21, RF3 | [L136](../tests/integration/database-reset.test.js#L136) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-DELIVERY

Archivo: [tests/integration/delivery.test.js](../tests/integration/delivery.test.js). Ámbito de requisitos: **DOC16, RF13, RF14, RF16, RF17, RF23, RF24, RF25, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-DELIVERY-001 | HTTP sesión, CSRF, actor, terceros, acciones y motivos | Caso | RF14, RF24, RF25, RF3 | [L42](../tests/integration/delivery.test.js#L42) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-002 | rechazo con motivo afecta solo a su reclamación y admite repetición con antecedente | Caso | RF14, RF13 | [L53](../tests/integration/delivery.test.js#L53) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-003 | aceptaciones concurrentes producen una reserva y las demás en espera | Caso | RF14, RF17, RF25 | [L71](../tests/integration/delivery.test.js#L71) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-004 | cancelación por autor libera reserva, reactiva espera y conserva conversaciones | Caso | RF17, RF25 | [L87](../tests/integration/delivery.test.js#L87) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-005 | reclamante cancela solicitud %s sin afectar otra | Parametrizada | RF25 | [L105](../tests/integration/delivery.test.js#L105) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-006 | doble confirmación en ambos órdenes (autor primero %s), cierre y reintentos | Parametrizada | RF24, RF17, RF25 | [L119](../tests/integration/delivery.test.js#L119) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-007 | confirmaciones simultáneas completan una sola entrega | Caso | RF24, DOC16 | [L150](../tests/integration/delivery.test.js#L150) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-008 | incidencia exige dos acuerdos, anula confirmación y protege contra formularios antiguos | Caso | RF24, RF25 | [L159](../tests/integration/delivery.test.js#L159) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-009 | segunda confirmación puede completar devolución aun con incidencia y no admite cancelación posterior | Caso | RF24, RF25 | [L192](../tests/integration/delivery.test.js#L192) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-010 | fallo de avisos revierte estados y eventos de la reserva | Caso | RF16, RF17, DOC16 | [L207](../tests/integration/delivery.test.js#L207) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-011 | retirada cierra reclamaciones, conserva conversación y excluye terceros | Caso | RF23, RF25, RF3 | [L241](../tests/integration/delivery.test.js#L241) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-012 | confirmación HTTP requiere aceptación expresa y no acepta identidad manipulada | Caso | RF24, RF3 | [L251](../tests/integration/delivery.test.js#L251) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-DELIVERY-013 | primera confirmación y cancelación simultáneas dejan un único resultado coherente | Caso | RF24, RF25, DOC16 | [L263](../tests/integration/delivery.test.js#L263) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-FORUM-MIGRATION

Archivo: [tests/integration/forum-migration.test.js](../tests/integration/forum-migration.test.js). Ámbito de requisitos: **DOC16, DOC21, FOR, RF16**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-FORUM-MIGRATION-001 | 015 conserva mensajes anteriores y no se aplica dos veces | Caso | FOR, DOC21 | [L31](../tests/integration/forum-migration.test.js#L31) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-MIGRATION-002 | integridad de hilos, votos y origen de avisos | Caso | FOR, RF16, DOC16 | [L42](../tests/integration/forum-migration.test.js#L42) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-MIGRATION-003 | 016 conserva la foto anterior y limita la galería a cinco imágenes | Caso | RF8, DOC21, RF3 | [L87](../tests/integration/forum-migration.test.js#L87) | Registro de galería en 9.1 |

#### INT-FORUM

Archivo: [tests/integration/forum.test.js](../tests/integration/forum.test.js). Ámbito de requisitos: **DOC16, FOR, RF16, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-FORUM-001 | FOR-01/02 sesión, CSRF, autoría, solo texto y escape | Caso | FOR, RF3 | [L38](../tests/integration/forum.test.js#L38) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-002 | FOR-03/09 respuestas a respuestas, destinatarios y reintento sin duplicados | Caso | FOR, RF16 | [L81](../tests/integration/forum.test.js#L81) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-003 | FOR-03 rechaza respuestas propias por HTTP y permite responder a otros dentro del hilo propio | Caso | FOR | [L124](../tests/integration/forum.test.js#L124) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-004 | FOR-06 votos propios/ajenos, únicos y retirables; contadores sin votantes | Caso | FOR | [L164](../tests/integration/forum.test.js#L164) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-005 | FOR-07 edición propia: misma versión conserva votos, cambio los reinicia y rechaza votos obsoletos | Caso | FOR | [L189](../tests/integration/forum.test.js#L189) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-006 | FOR-08 borrado de raíz y respuesta conserva hilo y oculta identidad y texto | Caso | FOR | [L212](../tests/integration/forum.test.js#L212) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-007 | FOR-04 cursores de 20, inserción entre páginas y destino de aviso posterior a la primera página | Caso | FOR, RF16 | [L249](../tests/integration/forum.test.js#L249) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-008 | FOR-11 un error al notificar revierte también la respuesta | Caso | FOR, RF16, DOC16 | [L274](../tests/integration/forum.test.js#L274) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-009 | FOR-11 borrar, responder y votar simultáneamente no reactivan el mensaje | Caso | FOR, DOC16 | [L302](../tests/integration/forum.test.js#L302) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-010 | FOR-01 permisos efectivos por HTTP con CSRF válido y sin sesión | Caso | FOR, RF3 | [L319](../tests/integration/forum.test.js#L319) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-FORUM-011 | FOR-11 reutilizar un formulario con contenido distinto informa del conflicto | Caso | FOR, DOC16 | [L344](../tests/integration/forum.test.js#L344) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-FRIENDS-CHAT

Archivo: [tests/integration/friends-chat.test.js](../tests/integration/friends-chat.test.js). Ámbito de requisitos: **AMI, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-FRIENDS-CHAT-001 | protege solicitudes y chat, y completa el flujo con solicitudes concurrentes | Caso | AMI, RF3 | [L78](../tests/integration/friends-chat.test.js#L78) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-LEGACY-EXCHANGES

Archivo: [tests/integration/legacy-exchanges.test.js](../tests/integration/legacy-exchanges.test.js). Ámbito de requisitos: **RF17, RF24, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-LEGACY-EXCHANGES-001 | rutas antiguas retiradas no escriben ni borran datos históricos | Caso | RF17, RF24, RF3 | [L19](../tests/integration/legacy-exchanges.test.js#L19) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-MIGRATIONS

Archivo: [tests/integration/migrations.test.js](../tests/integration/migrations.test.js). Ámbito de requisitos: **DOC16, RF13, RF14, RF15, RF16, RF17, RF18, RF22, RF24, RF25, RF3, RF8, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-MIGRATIONS-001 | proyección pública sin campos privados ni identidad personal | Caso | RF3, RF9 | [L91](../tests/integration/migrations.test.js#L91) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-002 | no permite reclamación propia | Caso | RF13 | [L133](../tests/integration/migrations.test.js#L133) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-003 | no permite autor falso ni duplicado activo | Caso | RF13 | [L136](../tests/integration/migrations.test.js#L136) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-004 | autor falso infringe la relación con el hallazgo | Caso | RF13 | [L140](../tests/integration/migrations.test.js#L140) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-005 | una repetición exige antecedente y nueva explicación, sin archivo | Caso | RF13, RF14 | [L145](../tests/integration/migrations.test.js#L145) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-006 | no admite repetición sin explicación | Caso | RF13 | [L166](../tests/integration/migrations.test.js#L166) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-007 | no permite cambiar participantes | Caso | RF13, RF3 | [L176](../tests/integration/migrations.test.js#L176) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-008 | reserva y devolución coherentes con dos confirmaciones; espera cierra por entrega | Caso | RF17, RF24, RF25 | [L182](../tests/integration/migrations.test.js#L182) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-009 | una reserva sin aceptada falla al verificar la transacción | Caso | RF17, DOC16 | [L224](../tests/integration/migrations.test.js#L224) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-010 | una devolución sin ambas confirmaciones falla | Caso | RF24, DOC16 | [L232](../tests/integration/migrations.test.js#L232) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-011 | chat por reclamación admite participantes y rechaza terceros | Caso | RF15, RF3 | [L241](../tests/integration/migrations.test.js#L241) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-012 | chat cerrado no admite mensajes nuevos | Caso | RF15, RF25 | [L254](../tests/integration/migrations.test.js#L254) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-013 | historial impide borrar usuario o hallazgo referenciado | Caso | RF3, RF18 | [L267](../tests/integration/migrations.test.js#L267) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-014 | fechas aproximadas no admiten intervalos invertidos | Caso | RF8, DOC16 | [L277](../tests/integration/migrations.test.js#L277) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-015 | hallazgo sin detalles privados no puede persistir | Caso | RF8 | [L285](../tests/integration/migrations.test.js#L285) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-016 | fecha desconocida de reclamación no puede conservar fechas contradictorias | Caso | RF13, DOC16 | [L293](../tests/integration/migrations.test.js#L293) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-017 | versiones, pruebas, adjuntos, avisos y muro persisten con sus relaciones | Caso | RF3, RF16, RF18, RF22 | [L299](../tests/integration/migrations.test.js#L299) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-018 | incidencia tras una confirmación conserva el acuerdo de ambos | Caso | RF24, RF25 | [L345](../tests/integration/migrations.test.js#L345) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-MIGRATIONS-019 | dos reclamaciones simultáneas del mismo usuario dejan una sola activa | Caso | RF13, DOC16 | [L368](../tests/integration/migrations.test.js#L368) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-PASSWORD-RESET-SERVICE

Archivo: [tests/integration/password-reset-service.test.js](../tests/integration/password-reset-service.test.js). Ámbito de requisitos: **DOC16, RF3, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-PASSWORD-RESET-SERVICE-001 | crea un token para un correo registrado | Caso | RF4 | [L45](../tests/integration/password-reset-service.test.js#L45) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-002 | no hace nada con un correo no registrado | Caso | RF4, RF3 | [L60](../tests/integration/password-reset-service.test.js#L60) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-003 | distingue un token vigente de uno inventado | Caso | RF4 | [L71](../tests/integration/password-reset-service.test.js#L71) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-004 | rechaza un token caducado | Caso | RF4 | [L80](../tests/integration/password-reset-service.test.js#L80) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-005 | cambia la contraseña y marca el token como usado | Caso | RF4 | [L97](../tests/integration/password-reset-service.test.js#L97) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-006 | no permite usar el mismo enlace dos veces | Caso | RF4 | [L116](../tests/integration/password-reset-service.test.js#L116) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-007 | con dos usos simultáneos solo uno tiene éxito | Caso | RF4, DOC16 | [L129](../tests/integration/password-reset-service.test.js#L129) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-008 | invalida los demás enlaces pendientes del usuario | Caso | RF4 | [L141](../tests/integration/password-reset-service.test.js#L141) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-009 | cierra las sesiones abiertas del usuario | Caso | RF4, RF3 | [L152](../tests/integration/password-reset-service.test.js#L152) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-SERVICE-010 | borra los tokens al borrar el usuario | Caso | RF4, RF3 | [L174](../tests/integration/password-reset-service.test.js#L174) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-PASSWORD-RESET

Archivo: [tests/integration/password-reset.test.js](../tests/integration/password-reset.test.js). Ámbito de requisitos: **DOC16, RF19, RF2, RF3, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-PASSWORD-RESET-001 | el acceso enlaza a «¿Has olvidado tu contraseña?» | Caso | RF4, RF19 | [L63](../tests/integration/password-reset.test.js#L63) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-002 | muestra el formulario de correo | Caso | RF4 | [L71](../tests/integration/password-reset.test.js#L71) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-003 | sin CSRF responde 403 | Caso | RF4, RF3 | [L79](../tests/integration/password-reset.test.js#L79) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-004 | envía el enlace a un correo registrado | Caso | RF4 | [L90](../tests/integration/password-reset.test.js#L90) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-005 | responde igual exista o no el correo | Caso | RF4, RF3 | [L103](../tests/integration/password-reset.test.js#L103) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-006 | rechaza un correo con formato incorrecto | Caso | RF4, DOC16 | [L119](../tests/integration/password-reset.test.js#L119) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-007 | un enlace válido muestra el formulario | Caso | RF4 | [L131](../tests/integration/password-reset.test.js#L131) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-008 | %s muestra un error y ofrece un enlace nuevo | Parametrizada | RF4 | [L143](../tests/integration/password-reset.test.js#L143) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-009 | valida la nueva contraseña | Caso | RF4, DOC16 | [L156](../tests/integration/password-reset.test.js#L156) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-010 | cambia la contraseña y permite entrar con la nueva | Caso | RF4, RF2 | [L171](../tests/integration/password-reset.test.js#L171) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PASSWORD-RESET-011 | no se puede reutilizar el enlace | Caso | RF4 | [L200](../tests/integration/password-reset.test.js#L200) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-POSTS-MANAGE

Archivo: [tests/integration/posts-manage.test.js](../tests/integration/posts-manage.test.js). Ámbito de requisitos: **DOC16, RF10, RF16, RF17, RF18, RF21, RF22, RF23, RF25, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-POSTS-MANAGE-001 | edición y retirada exigen autor y CSRF | Caso | RF22, RF23, RF3 | [L65](../tests/integration/posts-manage.test.js#L65) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-002 | edita datos públicos y privados, conserva autor y versiones | Caso | RF22, RF18 | [L85](../tests/integration/posts-manage.test.js#L85) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-003 | error de edición conserva datos y no añade versión | Caso | RF22, DOC16 | [L107](../tests/integration/posts-manage.test.js#L107) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-004 | sustituir/quitar foto conserva fotos históricas privadas | Caso | RF22, RF3 | [L117](../tests/integration/posts-manage.test.js#L117) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-005 | reserva no revela privados; cambios privados no avisan y públicos sí | Caso | RF22, RF16, RF3 | [L142](../tests/integration/posts-manage.test.js#L142) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-006 | retirada exige motivo y confirmación y conserva historial sin reactivación | Caso | RF23, RF18 | [L170](../tests/integration/posts-manage.test.js#L170) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-007 | rutas antiguas no permiten cambiar estado ni borrar físicamente | Caso | RF23, RF17 | [L184](../tests/integration/posts-manage.test.js#L184) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-008 | retirada con reclamación pendiente cierra la solicitud y conserva historial | Caso | RF23, RF25, RF18 | [L194](../tests/integration/posts-manage.test.js#L194) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-009 | búsqueda pública no utiliza privados ni interpreta comodines | Caso | RF10, RF3 | [L215](../tests/integration/posts-manage.test.js#L215) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-010 | filtros conjuntos, solapamiento de fechas y páginas de 20 | Caso | RF10 | [L244](../tests/integration/posts-manage.test.js#L244) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-011 | una escritura inválida revierte hallazgo, privado e historial | Caso | RF22, DOC16 | [L273](../tests/integration/posts-manage.test.js#L273) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-012 | ediciones concurrentes conservan versiones completas y consecutivas | Caso | RF22, DOC16 | [L302](../tests/integration/posts-manage.test.js#L302) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-013 | devuelto se oculta al visitante, mantiene acceso del reclamante y bloquea edición | Caso | RF17, RF21, RF22 | [L328](../tests/integration/posts-manage.test.js#L328) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-MANAGE-014 | galería privada: varias fotos, retirada individual, historial y permisos | Caso | RF8, RF22, RF3, RF18 | [L365](../tests/integration/posts-manage.test.js#L365) | Registro de galería en 9.1 |
| INT-POSTS-MANAGE-015 | galería: límite total y lote inválido no dejan archivos ni cambios parciales | Caso | RF8, RF22, DOC16 | [L387](../tests/integration/posts-manage.test.js#L387) | Registro de galería en 9.1 |
| INT-POSTS-MANAGE-016 | galería: ediciones concurrentes respetan el máximo y conservan las fotos previas | Caso | RF22, DOC16 | [L405](../tests/integration/posts-manage.test.js#L405) | Registro de galería en 9.1 |

#### INT-POSTS

Archivo: [tests/integration/posts.test.js](../tests/integration/posts.test.js). Ámbito de requisitos: **DOC16, RF18, RF19, RF21, RF3, RF8, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-POSTS-001 | publicar exige sesión y CSRF | Caso | RF8, RF3 | [L25](../tests/integration/posts.test.js#L25) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-002 | alta atómica con campos públicos/privados y autor de sesión | Caso | RF8 | [L30](../tests/integration/posts.test.js#L30) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-003 | visitante y otra cuenta no reciben datos privados en detalle, lista, mapa ni portada | Caso | RF9, RF21, RF3 | [L58](../tests/integration/posts.test.js#L58) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-004 | no permite publicar pérdidas y los enlaces antiguos llevan a consultar | Caso | RF8, RF19 | [L81](../tests/integration/posts.test.js#L81) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-005 | rechaza entradas sin guardar y conserva los valores: %o | Parametrizada | RF8, DOC16 | [L102](../tests/integration/posts.test.js#L102) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-006 | foto opcional y archivo accesible exclusivamente por el autor | Caso | RF8, RF3 | [L123](../tests/integration/posts.test.js#L123) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-007 | rechaza fotos falsas, formato y tamaño inválidos | Parametrizada | RF8, DOC16 | [L162](../tests/integration/posts.test.js#L162) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-008 | HTML se escapa y Mis publicaciones no incluye objetos de otra cuenta | Caso | RF9, RF18, RF3 | [L165](../tests/integration/posts.test.js#L165) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-009 | detalle inexistente %s devuelve 404 | Parametrizada | RF21 | [L174](../tests/integration/posts.test.js#L174) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-POSTS-010 | hallazgo sin coordenadas sigue en lista y zonas explica la ausencia conservando filtros | Caso | RF9, RF21 | [L180](../tests/integration/posts.test.js#L180) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-PRIVATE-LOCATION

Archivo: [tests/integration/private-location.test.js](../tests/integration/private-location.test.js). Ámbito de requisitos: **DOC16, RF21, RF22, RF3, RF8**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-PRIVATE-LOCATION-001 | persiste posición privada, la excluye de terceros e historial público y conserva origen al cambiar custodia | Caso | RF8, RF21, RF22, RF3 | [L19](../tests/integration/private-location.test.js#L19) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PRIVATE-LOCATION-002 | consulta de dirección exige sesión, CSRF y coordenadas válidas; admite proveedor no disponible | Caso | RF8, RF3, DOC16 | [L69](../tests/integration/private-location.test.js#L69) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-PROFILE-PRIVACY

Archivo: [tests/integration/profile-privacy.test.js](../tests/integration/profile-privacy.test.js). Ámbito de requisitos: **RF3, RF5**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-PROFILE-PRIVACY-001 | datos personales no aparecen en perfil público ni búsqueda y el correo no localiza personas | Caso | RF5, RF3 | [L19](../tests/integration/profile-privacy.test.js#L19) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-PROFILE-PRIVACY-002 | foto propia accesible; terceros y anónimos bloqueados incluso con rutas codificadas | Caso | RF5, RF3 | [L52](../tests/integration/profile-privacy.test.js#L52) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-SERVER

Archivo: [tests/integration/server.test.js](../tests/integration/server.test.js). Ámbito de requisitos: **DOC21, RF19, RF2, RF3, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-SERVER-001 | usa la base de datos de pruebas | Caso | DOC21 | [L18](../tests/integration/server.test.js#L18) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SERVER-002 | /health responde ok cuando PostgreSQL funciona | Caso | DOC21 | [L27](../tests/integration/server.test.js#L27) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SERVER-003 | la página de inicio se muestra con Bootstrap | Caso | RF9, RF19 | [L36](../tests/integration/server.test.js#L36) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SERVER-004 | una dirección inexistente devuelve 404 sin detalles internos | Caso | RF3, RF19 | [L54](../tests/integration/server.test.js#L54) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SERVER-005 | no revela que usa Express | Caso | RF3 | [L63](../tests/integration/server.test.js#L63) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SERVER-006 | sin sesión iniciada no crea cookie ni guarda sesión | Caso | RF2, RF3 | [L73](../tests/integration/server.test.js#L73) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

#### INT-SESSION

Archivo: [tests/integration/session.test.js](../tests/integration/session.test.js). Ámbito de requisitos: **RF2, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| INT-SESSION-001 | una ruta privada rechaza a quien no ha iniciado sesión | Caso | RF2, RF3 | [L75](../tests/integration/session.test.js#L75) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SESSION-002 | al iniciar sesión se envía una cookie segura y la sesión se guarda en PostgreSQL | Caso | RF2, RF3 | [L85](../tests/integration/session.test.js#L85) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SESSION-003 | con la cookie, el servidor reconoce al usuario en las siguientes peticiones | Caso | RF2 | [L101](../tests/integration/session.test.js#L101) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SESSION-004 | al iniciar sesión cambia el identificador de la sesión anterior | Caso | RF2, RF3 | [L112](../tests/integration/session.test.js#L112) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SESSION-005 | al cerrar sesión se borra de PostgreSQL y se elimina la cookie | Caso | RF2 | [L126](../tests/integration/session.test.js#L126) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |
| INT-SESSION-006 | una cookie manipulada no da acceso | Caso | RF2, RF3 | [L142](../tests/integration/session.test.js#L142) | [Global superada; sin acta individual · EV-AUTO-01](#93-registro-de-unitarias-componentes-e-integración) |

### 10.4. E2E

#### E2E-ACCOUNT

Archivo: [tests/e2e/account.spec.js](../tests/e2e/account.spec.js). Ámbito de requisitos: **RF2, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-ACCOUNT-001 | permite cambiar la contraseña desde Mi cuenta | Caso | RF4 | [L44](../tests/e2e/account.spec.js#L44) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-ACCOUNT-002 | sin sesión lleva al acceso | Caso | RF4, RF2 | [L86](../tests/e2e/account.spec.js#L86) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-ACTIVITY-NAVIGATION

Archivo: [tests/e2e/activity-navigation.spec.js](../tests/e2e/activity-navigation.spec.js). Ámbito de requisitos: **RF18, RF19**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-ACTIVITY-NAVIGATION-001 | Mi actividad agrupa publicaciones y reclamaciones; avisos permanece separado | Caso | RF18, RF19 | [L5](../tests/e2e/activity-navigation.spec.js#L5) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-AUTH

Archivo: [tests/e2e/auth.spec.js](../tests/e2e/auth.spec.js). Ámbito de requisitos: **DOC16, RF1, RF19, RF2, RF20**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-AUTH-001 | permite registrarse, iniciar sesión y salir desde la portada | Caso | RF1, RF2, RF19 | [L64](../tests/e2e/auth.spec.js#L64) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-AUTH-002 | muestra errores de registro y permite corregirlos | Caso | RF1, DOC16 | [L149](../tests/e2e/auth.spec.js#L149) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-AUTH-003 | el acceso informa del error y funciona a tamaño móvil | Caso | RF2, RF20 | [L180](../tests/e2e/auth.spec.js#L180) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-CLAIMS

Archivo: [tests/e2e/claims.spec.js](../tests/e2e/claims.spec.js). Ámbito de requisitos: **RF13, RF15, RF26, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-CLAIMS-001 | reclamar abre conversación privada sin amistad, con adjuntos y recepción sin perder borrador | Caso | RF13, RF15, RF26, RF3 | [L20](../tests/e2e/claims.spec.js#L20) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-DELIVERY

Archivo: [tests/e2e/delivery.spec.js](../tests/e2e/delivery.spec.js). Ámbito de requisitos: **RF14, RF16, RF17, RF20, RF23, RF24, RF25**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-DELIVERY-001 | reserva, espera, cancelación, devolución y avisos desde tres cuentas | Caso | RF14, RF17, RF24, RF25, RF16 | [L36](../tests/e2e/delivery.spec.js#L36) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-DELIVERY-002 | incidencia, acuerdo bilateral, anulación y cancelación con vista móvil | Caso | RF24, RF25, RF20 | [L137](../tests/e2e/delivery.spec.js#L137) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-DELIVERY-003 | rechazo con motivo y retirada cierran solicitudes y mantienen consulta | Caso | RF14, RF23, RF25 | [L198](../tests/e2e/delivery.spec.js#L198) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-FORUM

Archivo: [tests/e2e/forum.spec.js](../tests/e2e/forum.spec.js). Ámbito de requisitos: **FOR, RF16, RF20, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-FORUM-001 | FOR recorrido completo de comentarios, respuestas, votos, edición, borrado y aviso | Caso | FOR, RF16 | [L28](../tests/e2e/forum.spec.js#L28) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-FORUM-002 | FOR móvil: respuestas a respuestas en un nivel y paginación de 20 | Caso | FOR, RF20 | [L129](../tests/e2e/forum.spec.js#L129) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-FORUM-003 | FOR novedades y carga adicional conservan el borrador | Caso | FOR | [L168](../tests/e2e/forum.spec.js#L168) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-FORUM-004 | FOR aviso a respuesta fuera de primera página y bloqueo anónimo | Caso | FOR, RF16, RF3 | [L194](../tests/e2e/forum.spec.js#L194) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-FRIENDS-CHAT-ATTACHMENTS

Archivo: [tests/e2e/friends-chat-attachments.spec.js](../tests/e2e/friends-chat-attachments.spec.js). Ámbito de requisitos: **AMI**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-FRIENDS-CHAT-ATTACHMENTS-001 | permite enviar una foto y un PDF entre dos amigos | Caso | AMI | [L69](../tests/e2e/friends-chat-attachments.spec.js#L69) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-INTERFACE-LAYOUT

Archivo: [tests/e2e/interface-layout.spec.js](../tests/e2e/interface-layout.spec.js). Ámbito de requisitos: **RF19, RF20**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-INTERFACE-LAYOUT-001 | pantallas compartidas legibles y sin desbordamiento en escritorio y móvil | Caso | RF19, RF20 | [L11](../tests/e2e/interface-layout.spec.js#L11) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-PASSWORD-RESET

Archivo: [tests/e2e/password-reset.spec.js](../tests/e2e/password-reset.spec.js). Ámbito de requisitos: **RF20, RF4**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-PASSWORD-RESET-001 | permite recuperar la contraseña desde el acceso | Caso | RF4 | [L59](../tests/e2e/password-reset.spec.js#L59) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-PASSWORD-RESET-002 | el formulario de recuperación se adapta al móvil | Caso | RF4, RF20 | [L99](../tests/e2e/password-reset.spec.js#L99) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-POSTS-MANAGE

Archivo: [tests/e2e/posts-manage.spec.js](../tests/e2e/posts-manage.spec.js). Ámbito de requisitos: **RF18, RF22, RF23, RF3**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-POSTS-MANAGE-001 | edita con foto privada, conserva versiones y retira sin borrar | Caso | RF22, RF23, RF18, RF3 | [L17](../tests/e2e/posts-manage.spec.js#L17) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-POSTS-MANAGE-002 | galería privada permite añadir fotos y quitar una miniatura antes y después de guardar | Caso | RF8, RF22, RF3 | [L91](../tests/e2e/posts-manage.spec.js#L91) | Registro de galería en 9.1 |

#### E2E-POSTS

Archivo: [tests/e2e/posts.spec.js](../tests/e2e/posts.spec.js). Ámbito de requisitos: **RF19, RF21, RF3, RF8, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-POSTS-001 | publica, conserva valores tras error y consulta solo datos públicos | Caso | RF8, RF9, RF21, RF3 | [L17](../tests/e2e/posts.spec.js#L17) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-POSTS-002 | quien pierde consulta; publicar un hallazgo requiere acceso | Caso | RF8, RF9, RF19 | [L130](../tests/e2e/posts.spec.js#L130) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-PRIVATE-LOCATION

Archivo: [tests/e2e/private-location.spec.js](../tests/e2e/private-location.spec.js). Ámbito de requisitos: **DOC16, RF20, RF21, RF22, RF3, RF8**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-PRIVATE-LOCATION-001 | captura puntual, revisión, dirección opcional, privacidad y cambio de custodia | Caso | RF8, RF21, RF22, RF3 | [L17](../tests/e2e/private-location.spec.js#L17) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-PRIVATE-LOCATION-002 | permiso denegado permite escribir y publicar sin mapa en móvil | Caso | RF8, RF20 | [L103](../tests/e2e/private-location.spec.js#L103) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-PRIVATE-LOCATION-003 | un error de dirección conserva la ubicación y una captura tardía no deshace la entrada manual | Caso | RF8, DOC16 | [L147](../tests/e2e/private-location.spec.js#L147) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

#### E2E-SERVER

Archivo: [tests/e2e/server.spec.js](../tests/e2e/server.spec.js). Ámbito de requisitos: **RF10, RF19, RF9**.

| ID | Título exacto del caso | Declaración | Requisitos | Implementación | Resultado registrado |
| --- | --- | --- | --- | --- | --- |
| E2E-SERVER-001 | la página inicial carga y permite navegar sin errores de JavaScript | Caso | RF9, RF19 | [L14](../tests/e2e/server.spec.js#L14) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-SERVER-002 | busca en los hallazgos y muestra ausencia de coincidencias | Caso | RF10 | [L44](../tests/e2e/server.spec.js#L44) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |
| E2E-SERVER-003 | las acciones pendientes informan sin simular un registro | Caso | RF19 | [L63](../tests/e2e/server.spec.js#L63) | [Superada · EV-E2E-01](#92-registro-individual-e2e) |

## 11. Correspondencia de referencias anteriores

| Referencia conservada | Ubicación vigente |
| --- | --- |
| I01-P01, P02 | ACE-003–ACE-004; UT/INT/E2E de posts y privacidad |
| I01-P03, P04, P05 | ACE-006–ACE-007; claims, claim-chat y delivery |
| I01-P06, P07, P08 | ACE-007; estados, confirmaciones, incidencias y concurrencia |
| I01-P09, P10 | ACE-005, ACE-008; edición/retirada, actividad, avisos y versiones |
| I01-P11 | ACE-015 y pruebas de migraciones/reconstrucción |
| I01-P12, FOR-01–FOR-12 | ACE-009, guion 7.4 y suites FOR |
| I01-P13 | ACE-012–ACE-018; aceptación integrada y condiciones no funcionales |
| UBI-01–UBI-10 | ACE-010 y suites PRIVATE-LOCATION |
| I05-M01–M12, I06-M01–M10, I07-M01–M13 | Guiones detallados del apartado 7.3 |

El diseño define el entorno y los contratos técnicos. La especificación conserva las reglas completas. Este documento es el catálogo de pruebas y el Excel mantiene referencias de seguimiento; no hay un segundo catálogo de casos editable en paralelo.

### 11.1. Casos I01 conservados

El tipo y la iteración indican el origen del caso, no una nueva ejecución.

| ID | Reglas y requisitos | Resultado esperado | Tipo y origen |
| --- | --- | --- | --- |
| I01-P01 | R01; RF8, RF14, RF21 | Un autor registra los campos acordados. Un visitante y otra cuenta solo obtienen los públicos, incluidos HTML, respuestas, búsquedas y mapas. Foto y ubicación exacta no son accesibles por usuarios no autorizados, tampoco mediante URL directa. | Unitaria, integración y E2E; I05 |
| I01-P02 | R01; RF8 | No existe alta de pérdida en la interfaz y se rechaza el envío directo de `lost`. Autoría tomada de sesión y título generado. Foto y depósito no obligatorios. | Unitaria, integración y E2E; I05 |
| I01-P03 | R02; RF13 | Formulario válido crea reclamación; falta de descripción, detalle distintivo o lugar la rechaza. La fecha permite «No lo recuerdo» y marca/modelo no son obligatorios independientes. Pruebas adjuntas opcionales y privadas. | Unitaria, integración y E2E; I06 |
| I01-P04 | R02, R05; RF13, RF17, RF25 | Rechazar reclamación propia, anónima, duplicada activa o sobre objeto no disponible. Pendiente, en espera y aceptada cuentan como activas. Tras rechazo/cancelación, permitir otra sobre objeto disponible con explicación de la aportación adicional, sin exigir archivo. Conservar antecedente; duplicados concurrentes dejan una activa. | Unitaria, integración y concurrencia; I06–I07 |
| I01-P05 | R03, R04; RF14, RF15, RF26 | Cada reclamación abre chat sin amistad, solo para autor y reclamante. Rechazar con motivo cierra esa reclamación sin bloquear el objeto ni las otras. Chats y pruebas cerrados son de solo consulta; una nueva reclamación abre otro chat con antecedente autorizado. Aceptar no revela reservados ni acredita propiedad automáticamente. | Unitaria, integración y E2E; I06–I07 |
| I01-P06 | R05; RF17, RF25 | Solo el autor acepta/rechaza. Dos aceptaciones simultáneas dejan una sola aceptada y una reserva. Las otras reclamaciones esperan sin rechazo; no entran nuevas. | Unitaria e integración; I07 |
| I01-P07 | R06; RF17, RF25, RF16 | Sin confirmaciones, cualquiera de los participantes cancela con motivo: reclamación cancelada, objeto disponible, reclamaciones en espera vuelven a pendientes y se avisa. Con una confirmación, rechazar cancelación unilateral; registrar incidencia y exigir acuerdo de ambos para anularla antes de liberar. Rechazar terceros y cancelación tras devolución. | Unitaria, integración concurrente y E2E; I07 |
| I01-P08 | R07, R08; RF24, RF25 | Cada participante confirma solo su parte. Una confirmación mantiene la reserva sin cierre por tiempo; ambas completan una sola entrega, retiran el objeto de búsqueda pública y cierran las otras reclamaciones activas con aviso. Reintentos y acciones simultáneas no duplican ni deshacen una devolución completada. | Unitaria, integración concurrente y E2E; I07 |
| I01-P09 | R09; RF18, RF22, RF23 | Edición por autor conserva versiones privadas y avisa de cambios públicos a reclamantes activos. Retirada de disponible exige motivo/confirmación y cierra reclamaciones sin borrar historial. Reservado exige cancelar antes; devuelto no admite edición, retirada ni reactivación; retirado no se reactiva. Historial accesible solo según participación, con conversaciones cerradas de consulta. | Unitaria, integración y E2E; I05–I07 |
| I01-P10 | R10; RF16 | Avisos de reclamación, mensaje, decisión, cancelación, devolución, retirada y cambios públicos llegan solo a sus destinatarios. Liberar reserva avisa a quienes vuelven a pendientes. Lectura persistente; sin identidades, pruebas ni datos privados de otros interesados. | Unitaria e integración; I07 |
| I01-P11 | RF3, DOC21; modelo e integridad | Reconstruir bases locales desde vacío y desde un esquema anterior con datos ficticios desechables. Verificar destino/rol, aislamiento, limpieza, aplicación completa y repetición sin pendientes, restricciones y recuperación ante fallo. Las URL antiguas no deben servir fotos privadas. Registrar cada equipo y entorno por separado. | Unitaria e integración real de reinicio y migraciones; I04 |
| I01-P12 | FOR | Sin sesión no se lee ni escribe. Un usuario edita/elimina solo sus mensajes y solo responde a mensajes de otros; no existen permisos de moderación administrativa en esta versión. Foro común solo de texto (1–2000), sin anuncios de objetos ni adjuntos. Respuestas, votos, edición, borrado, avisos y carga según FOR-01–FOR-12 en el apartado 11.2 de este documento. | Unitaria, integración y E2E; I08 |
| I01-P13 | R01–R10, FOR; RF19–RF20 | Recorrido con autor, reclamante y tercero, navegación y dispositivos acordados, errores, privacidad, historial y regresión. No se declara validado un comportamiento pendiente de decisión. | Aceptación, E2E y revisión; I09 |

### 11.2. Desglose FOR conservado

| ID | Resultado esperado | Nivel |
| --- | --- | --- |
| FOR-01 | Sin sesión no se lee, publica, responde, valora, edita ni elimina, incluso por URL o petición directa. CSRF y autoría se comprueban en servidor. | Integración y E2E |
| FOR-02 | Comentarios/respuestas solo de texto, 1–2000 caracteres, no blancos; no fotos ni archivos. La norma visible informa del alcance sin filtro automático por palabras. Texto malicioso no se ejecuta. | Unitaria, integración y E2E |
| FOR-03 | Respuestas a comentarios y a respuestas quedan en el mismo hilo, en un nivel visual, indicando destinatario. Se rechazan respuestas a mensajes propios, incluso por petición directa; se permite contestar a otros dentro del hilo propio. No se aceptan relaciones inexistentes o cruzadas entre hilos. | Integración y E2E |
| FOR-04 | Comentarios recientes primero y respuestas antiguas primero. Se cargan 20 cada vez; «Ver respuestas (n)» y carga posterior coinciden con el hilo. Empates y altas concurrentes no duplican ni omiten resultados. | Integración y E2E |
| FOR-05 | Novedades se incorporan a petición del usuario; lectura y borrador permanecen estables. No se pierde un mensaje en preparación al cargar comentarios/respuestas. | E2E |
| FOR-06 | Una valoración por cuenta/mensaje, también propio; cambio y retirada actualizan contadores, incluidos envíos concurrentes. Se muestran contadores sin lista de votantes. | Unitaria, integración y E2E |
| FOR-07 | Solo el autor edita. Texto distinto conserva posición, marca «Editado» y reinicia votos; guardar el mismo texto conserva votos. No se reactivan votos del texto anterior por concurrencia. | Unitaria, integración y E2E |
| FOR-08 | Solo el autor elimina. Se retiran votos, texto e identidad visibles y no se admiten votos, edición ni nuevas respuestas directas al mensaje eliminado. Con respuestas se conserva «Comentario eliminado» y las respuestas siguen utilizables, también al eliminar una respuesta con descendientes. | Integración y E2E |
| FOR-09 | Responder avisa únicamente al autor del mensaje respondido, siempre de otro usuario. No hay avisos de votos ni correos. Abrir el aviso conduce a la respuesta y permite lectura persistente; no se duplica por reintentar la misma operación. | Integración y E2E |
| FOR-10 | No se exponen pruebas, chats, reservados de hallazgos, datos privados de perfil ni identidades de votantes. El foro es común, sin filtro por universidad, y no crea objetos, reclamaciones o devoluciones. | Integración y E2E |
| FOR-11 | Errores/reintentos no dejan mensajes, votos o avisos parciales; borrar/editar/votar/responder concurrentemente conserva las reglas acordadas. | Integración con PostgreSQL |
| FOR-12 | Publicación, respuesta, aviso, valoración, edición y borrado funcionan con varias cuentas en móvil y escritorio; regresión de funciones anteriores superada antes de cierre. | E2E y aceptación manual |
