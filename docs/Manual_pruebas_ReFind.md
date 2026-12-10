# ReFind · Entorno de pruebas · Primer desarrollador

Este manual sirve para revisar la configuración común, comprobar las herramientas en el primer equipo y compartir los archivos con el resto de desarrolladores.

**Dónde:** terminal Windows PowerShell de VS Code, como usuario normal, en la carpeta del proyecto donde está `package.json`.

**Antes:** completar el manual del entorno base. Las dependencias de pruebas ya deben estar instaladas. Estas comprobaciones no necesitan PostgreSQL ni funcionalidades de ReFind: utilizan únicamente una respuesta HTTP y una página de prueba.

| Herramienta | Para qué se comprueba | Versión del proyecto |
| --- | --- | --- |
| Vitest | Ejecutar la prueba HTTP | 5.0.1 |
| Supertest | Enviar la petición HTTP y comprobar la respuesta | 7.3.0 |
| @vitest/coverage-v8 | Generar el informe de cobertura | 5.0.1 |
| Playwright y su Chromium | Ejecutar la prueba de navegador | Playwright 1.63.0 |
| Extensión Playwright de VS Code | Ejecutar la prueba desde el editor | 1.1.19 |

<!-- indice-inicio -->
## Índice

- [1. Revisar la preparación compartida](#1-revisar-la-preparación-compartida)
- [2. Descargar el navegador de pruebas](#2-descargar-el-navegador-de-pruebas)
- [3. Comprobar Vitest, Supertest y cobertura](#3-comprobar-vitest-supertest-y-cobertura)
- [4. Comprobar Playwright y Chromium](#4-comprobar-playwright-y-chromium)
- [5. Comprobar la ejecución desde VS Code](#5-comprobar-la-ejecución-desde-vs-code)
- [6. Si una comprobación falla](#6-si-una-comprobación-falla)
- [7. Compartir la preparación](#7-compartir-la-preparación)
- [8. Pruebas de aceptación con Behave](#8-pruebas-de-aceptación-con-behave)
- [Descarga por IPv4 si aparece `timed out`](#descarga-por-ipv4-si-aparece-timed-out)
- [Pruebas del producto](#pruebas-del-producto)
<!-- indice-fin -->

## 1. Revisar la preparación compartida

Los archivos siguientes ya están preparados en el proyecto. Abrirlos desde el explorador de VS Code para identificar su función; no volver a copiar su código desde el manual.

| Archivo | Función |
| --- | --- |
| `tests/setup/http.js` | Respuesta HTTP mínima para comprobar las herramientas. |
| `tests/setup/tools.test.js` | Prueba ejecutada por Vitest y Supertest. |
| `vitest.setup.config.js` | Selecciona esa prueba y configura el informe de cobertura. |
| `tests/setup/browser.spec.js` | Prueba que escribe y lee un campo en Chromium. |
| `playwright.setup.config.js` | Selecciona la prueba de navegador y configura su informe. |
| `package.json` | Contiene los comandos `check:tests:http`, `check:tests:browser` y `check:tests`. |

Mantener las versiones de dependencias de `package.json` y `package-lock.json`. Su comprobación corresponde a `check:env` en el manual del entorno. Si falta alguno de estos archivos, completar la preparación compartida antes de continuar.

**Estado:** archivos preparados; no se consideran validados hasta ejecutar correctamente los pasos siguientes.

## 2. Descargar el navegador de pruebas

**Dónde:** terminal Windows PowerShell de VS Code, como usuario normal, en la raíz del proyecto (donde está `package.json`).

**Para qué:** instalar el Chromium que necesitan las pruebas sin ventana visible. `npm.cmd ci --include=dev` instala Playwright, pero este navegador se descarga por separado en cada equipo.

```powershell
npx.cmd --no-install playwright install chromium --only-shell
```

Esperar a que termine sin errores. Si aparece `timed out`, seguir el [procedimiento por IPv4](Manual_pruebas_ReFind.md#descarga-por-ipv4-si-aparece-timed-out). Si termina correctamente, continuar con el apartado 3.

El navegador queda en `%LOCALAPPDATA%\ms-playwright`; no se sube a Git. Repetir la instalación cuando cambie la versión de Playwright del proyecto.

Esta instalación sirve para las pruebas actuales sin ventana visible. Si se necesita mostrar el navegador o depurarlo con ventana, instalar Chromium completo con `npx.cmd --no-install playwright install chromium`.

## 3. Comprobar Vitest, Supertest y cobertura

Este comando ejecuta una petición HTTP contra una pequeña aplicación de comprobación. Verifica que responde con estado `200` y el contenido esperado, y genera un informe de cobertura.

```powershell
npm.cmd run check:tests:http
```

**Resultado esperado:** una prueba correcta (`1 passed`), ninguna fallida y regreso al indicador de PowerShell.

Para ver el informe, abrir el Explorador de archivos en la carpeta del proyecto, entrar en **coverage → setup** y abrir **index.html** con el navegador. Debe mostrar el archivo `http.js` y sus datos de cobertura. Esto comprueba que la herramienta genera el informe.

Si falla la prueba o no se genera el informe, resolver el error antes de continuar.

## 4. Comprobar Playwright y Chromium

Este comando inicia Chromium, escribe «Mochila» en un campo de una página de comprobación y verifica el valor escrito:

```powershell
npm.cmd run check:tests:browser
```

**Resultado esperado:** una prueba correcta (`1 passed`), ninguna fallida y regreso al indicador de PowerShell. El navegador se ejecuta sin ventana visible y se cierra al terminar.

Para ver el informe, abrir **playwright-report → setup → index.html** desde la carpeta del proyecto. Debe aparecer la prueba **Chromium arranca y permite interactuar** como correcta.

## 5. Comprobar la ejecución desde VS Code

Este paso permite ejecutar la prueba de navegador desde el panel de pruebas del editor.

1. En la terminal de VS Code, consultar las extensiones:

```powershell
code --list-extensions --show-versions
```

2. Si aparece `ms-playwright.playwright@1.1.19`, continuar con el punto 3. Si falta o tiene otra versión, ejecutar:

```powershell
code --install-extension ms-playwright.playwright@1.1.19
```

Repetir la consulta y comprobar que aparece la versión **1.1.19**.

3. Cerrar y volver a abrir VS Code con la carpeta del proyecto.
4. Pulsar el icono del matraz **Testing / Pruebas**, en la barra lateral.
5. En el apartado de Playwright del panel, seleccionar la configuración **playwright.setup.config.js** si se solicita.
6. Mantener desactivada la opción **Show browser / Mostrar navegador** del panel de Playwright. Localizar **Chromium arranca y permite interactuar** y pulsar el botón de ejecución junto a la prueba.
7. Debe terminar correctamente y mostrar una marca verde.

Mantener las actualizaciones automáticas del editor y las extensiones desactivadas según el manual del entorno.

## 6. Si una comprobación falla

| Mensaje o problema | Qué hacer |
| --- | --- |
| No encuentra `package.json`, un paquete o una configuración | Confirmar que la terminal está en la raíz del proyecto y que se completó el manual del entorno. |
| La descarga indica `timed out` | Seguir el [procedimiento por IPv4](Manual_pruebas_ReFind.md#descarga-por-ipv4-si-aparece-timed-out) y repetir la comprobación. |
| Falta el ejecutable de Chromium | Repetir la descarga del apartado 2 y después la prueba de navegador. |
| No se encuentran pruebas | Comprobar que existen los archivos de `tests/setup` y las dos configuraciones en la raíz. Una ejecución sin pruebas no es válida. |
| La prueba no aparece en VS Code | Revisar que está abierta la carpeta del proyecto, la extensión tiene la versión indicada y está seleccionada la configuración de comprobación. |
| Otro error | Conservar el mensaje, resolver la causa y repetir el comando que falló. |

**El entorno de pruebas queda comprobado en este equipo cuando pasan la prueba HTTP con su informe de cobertura, la prueba de navegador y su ejecución desde VS Code.** No se necesita rellenar una ficha.

Para repetir las dos pruebas de terminal juntas:

```powershell
npm.cmd run check:tests
```

Ejecuta primero la prueba HTTP y después la de navegador. Si falla la primera, no ejecuta la segunda. Este comando no comprueba la extensión de VS Code.

## 7. Compartir la preparación

Después de comprobarla, incluir en la entrega por Git los cinco archivos de pruebas y configuración del apartado 1, `package.json`, `package-lock.json`, `.gitignore` y ambos manuales de pruebas. Conservar los demás cambios compartidos del proyecto.

No incluir `node_modules`, navegadores descargados, `coverage`, `playwright-report` ni `test-results`.

Los siguientes desarrolladores seguirán el [manual de incorporación del entorno de pruebas](Manual_pruebas_ReFind_resumido.md).

## 8. Pruebas de aceptación con Behave

Behave comprueba que cada **historia de usuario** cumple sus criterios de aceptación. Los escenarios *Dado / Cuando / Entonces* se copian sin cambios del [backlog](Backlog_historias_ReFind.md) a archivos `.feature`, y cada uno lleva etiquetas que lo ligan a su work item: historia, requisito y caso de aceptación (por ejemplo, `@HU-04 @RF4 @ACE-002`). Automatiza los criterios de las historias; no sustituye el registro de aceptación de [Pruebas del sistema §7.5](Pruebas_sistema_ReFind.md#75-registro-de-aceptación).

**Archivos.**

| Archivo | Para qué |
| --- | --- |
| `features/*.feature` | Las historias y sus escenarios, en español (`# language: es`), un archivo por historia |
| `features/steps/*.py` | Los pasos: qué hace cada frase contra ReFind (`recuperacion.py`, `hallazgos.py`, `reclamaciones.py`, `devolucion.py`) |
| `features/environment.py` | Arranca un ReFind nuevo en e2e (`node src/server.js e2e`) para cada `.feature` y lo para al terminarla, de modo que el límite de intentos de acceso (30 cada 15 minutos) empieza de cero. Crea una sesión HTTP por persona, que sabe registrarse, iniciar sesión, publicar, retirar, reclamar y aceptar, rechazar, cancelar o confirmar; `a_la_vez()` lanza varias acciones en el mismo instante. Guarda la salida del servidor, de donde se lee el enlace de recuperación (correo en modo `console`) |
| `behave.ini` | Idioma español y exclusión de los escenarios `@manual` |
| `requirements.txt` | Dependencias de Python: `behave` y `requests` |

### 8.1. Preparar

1. Python 3.10 o superior: `python --version`. Si no está, instalarlo desde python.org marcando «Add python.exe to PATH».
2. En la carpeta del proyecto:

```powershell
python -m pip install -r requirements.txt
```

3. El entorno e2e preparado, igual que para Playwright: `.env.e2e` y las migraciones aplicadas en `refind_e2e` (`npm.cmd run db:migrate:e2e`).

### 8.2. Ejecutar

Con el puerto de e2e (3001) libre: sin `npm run start:e2e` ni pruebas E2E en marcha.

```powershell
npm.cmd run test:behave
```

**Resultado:** `7 features passed, 0 failed, 1 skipped` y `21 scenarios passed, 0 failed, 2 skipped` (los 2 de HU-32 son `@manual`). Cada ejecución crea usuarios con correos únicos, así que se puede repetir sin limpiar la base.

| Historias | Archivo | Escenarios |
| --- | --- | --- |
| HU-04 Recuperación de contraseña | `HU-04_recuperar_contrasena.feature` | 3 |
| HU-07 Publicación de un hallazgo | `HU-07_publicar_hallazgo.feature` | 4 |
| HU-08 Datos privados del hallazgo | `HU-08_datos_privados.feature` | 2 |
| HU-16 Reclamación de un hallazgo | `HU-16_reclamar_hallazgo.feature` | 4 |
| HU-18 Decisión sobre una reclamación | `HU-18_decidir_reclamacion.feature` | 2 |
| HU-25 Reserva y cancelación | `HU-25_reservar_y_cancelar.feature` | 3 |
| HU-26 Confirmación de la devolución | `HU-26_confirmar_devolucion.feature` | 3 |
| HU-32 Envío real del correo (`@manual`) | `HU-32_correo_real.feature` | 2 |

HU-07 a HU-26 forman el recorrido central de ReFind (publicar → reclamar → decidir → reservar → devolver) y llevan además las etiquetas `@recorrido-central` y `@ACE-018`.

| Para | Comando |
| --- | --- |
| Una sola historia | `python -m behave --tags=HU-04` |
| Solo el recorrido central | `python -m behave --tags=recorrido-central` |
| Ver los escenarios manuales | `python -m behave --tags=manual --dry-run` |

Los escenarios `@manual` necesitan algo que no se puede automatizar desde fuera (un buzón real o un servidor SMTP caído). Su `.feature` indica dónde está la evidencia.

### 8.3. Añadir una historia

1. Copiar sus escenarios del backlog a `features/HU-xx_nombre.feature`, sin cambiar el texto, con sus etiquetas.
2. Ejecutar Behave: los pasos nuevos salen como *undefined* (rojo) y Behave sugiere su código. Commit `test:` en rojo.
3. Escribir los pasos en `features/steps/` reutilizando las personas de `environment.py`. Ejecutar hasta que pasen (verde). Commit `test:` en verde.
4. Añadir el `.feature` a la línea «Pruebas» de la historia en el backlog.

### 8.4. Escenarios simultáneos

«Aceptaciones simultáneas» (HU-25) y «Confirmaciones simultáneas» (HU-26) comprueban que dos acciones a la vez no dejan el hallazgo en un estado imposible (dos reclamaciones aceptadas, o una entrega completada dos veces). ReFind se protege con tres capas: el bloqueo `FOR UPDATE` de `src/delivery/service.js`, el índice único `claims_one_recipient` y el trigger `check_found_workflow` (migración 012). Mientras quede una, el resultado es correcto.

Dos peticiones lanzadas a la vez no siempre coinciden en el servidor: a veces una termina antes de que empiece la otra. Por eso cada escenario **repite la acción simultánea en 20 hallazgos distintos** (`RONDAS` en `features/steps/devolucion.py`) y comprueba todos; si falla, el mensaje dice en qué ronda.

**Comprobación (10/12/2026, prueba de mutación).** Sin las tres protecciones, con una sola ronda los escenarios fallaban solo 1 o 2 veces de cada 6. Con 20 rondas fallan **10 de 10** veces cada uno; con las protecciones, pasan siempre. Los dos tardan unos 10 segundos.

Behave no puede comprobar cada capa por separado, porque solo ve lo que ve el usuario. Eso corresponde a las pruebas de integración.

### 8.5. Si falla

| Mensaje | Causa | Solución |
| --- | --- | --- |
| `No module named behave` | Dependencias sin instalar | `python -m pip install -r requirements.txt` |
| `Ya hay un servidor escuchando en http://127.0.0.1:3001` | ReFind e2e o Playwright en marcha | Pararlos y repetir |
| `ReFind no responde en /health` | Base `refind_e2e` sin arrancar o sin migrar | Comprobar PostgreSQL y `npm.cmd run db:migrate:e2e` |
| `No ha llegado ningún correo de recuperación` | `.env.e2e` con `MAIL_MODE=smtp` | Dejar e2e en modo `console` |
| `python` abre la Microsoft Store | Python sin instalar o fuera del PATH | Instalar desde python.org con «Add python.exe to PATH» |

## Descarga por IPv4 si aparece `timed out`

**Dónde:** la misma terminal PowerShell, como usuario normal, en la raíz del proyecto.

**Para qué:** evitar la conexión IPv6 que bloqueó la descarga en el equipo comprobado. No cambia la configuración de red de Windows ni las versiones del proyecto.

**1. Copiar y ejecutar el bloque completo.** Crea un archivo temporal para descargar por IPv4, ejecuta el instalador y elimina el archivo al terminar. Restaura también el valor anterior de `NODE_OPTIONS`.

```powershell
$refindPreload = Join-Path $env:TEMP ('refind-playwright-ipv4-' + [guid]::NewGuid().ToString('N') + '.cjs')
$refindOldOptions = $env:NODE_OPTIONS
try {
    Set-Content -LiteralPath $refindPreload -Encoding utf8 -Value "const dns = require('node:dns'); const original = dns.promises.lookup.bind(dns.promises); dns.promises.lookup = (host, options) => { if (options?.family === 6) return Promise.reject(Object.assign(new Error('IPv4-only download'), {code:'ENOTFOUND'})); return original(host, options); };"
    $refindNodePath = $refindPreload.Replace('\', '/')
    $env:NODE_OPTIONS = (($refindOldOptions + ' --require="' + $refindNodePath + '"').Trim())
    node node_modules/playwright/cli.js install chromium --only-shell
    if ($LASTEXITCODE -ne 0) {
        throw 'La descarga ha fallado. Conservar el mensaje de error antes de continuar.'
    }
} finally {
    $env:NODE_OPTIONS = $refindOldOptions
    Remove-Item -LiteralPath $refindPreload -ErrorAction SilentlyContinue
}
```

**Resultado esperado:** termina sin errores e indica que el navegador y sus componentes se han descargado; si ya estaban instalados, puede terminar sin nuevas descargas. Para instalar también el navegador con ventana mediante este bloque, quitar únicamente `--only-shell`.

**2. Comprobar las herramientas:**

```powershell
npm.cmd run check:tests
```

**Resultado esperado:** una prueba HTTP correcta y una prueba de Chromium correcta (`1 passed` en cada ejecución). El navegador se cierra automáticamente. Después continuar con el apartado 5 para comprobar la extensión de VS Code.

**Comprobado el 01/10/2026 en este equipo:** descarga por IPv4 con `--only-shell` y ambas pruebas correctas con Node 24.21.0 y Playwright 1.63.0. Esto no da por comprobada la extensión de VS Code ni sustituye la comprobación en el equipo de cada desarrollador.

## Pruebas del producto

Este manual prepara y comprueba las herramientas mediante dos pruebas mínimas. Las suites unitarias, de componentes, integración, E2E y aceptación se identifican en [Pruebas del sistema](Pruebas_sistema_ReFind.md). Las pruebas de aceptación automatizadas con Behave se ejecutan aparte, con `npm.cmd run test:behave` (apartado 8). `check:tests` no ejecuta esa regresión; `verify` sí ejecuta las suites del producto, con las bases de pruebas preparadas. Ninguno registra automáticamente la aceptación manual.
