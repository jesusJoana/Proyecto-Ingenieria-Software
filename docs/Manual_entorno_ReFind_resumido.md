# ReFind · Entorno base · Siguientes desarrolladores

Para Windows 11. Seguir esta guía cuando el responsable haya publicado la configuración común. Cada desarrollador prepara solo su equipo; los archivos del proyecto se reciben por Git.

<!-- indice-inicio -->
## Índice

- [1. Preparar las herramientas](#1-preparar-las-herramientas)
- [2. Descargar el proyecto](#2-descargar-el-proyecto)
- [3. Identificar tus cambios](#3-identificar-tus-cambios)
- [4. Instalar las dependencias](#4-instalar-las-dependencias)
- [5. Preparar VS Code](#5-preparar-vs-code)
- [6. Comprobar el entorno base](#6-comprobar-el-entorno-base)
- [7. Preparar la base de datos y las pruebas](#7-preparar-la-base-de-datos-y-las-pruebas)
  - [7.1. Instalar y preparar PostgreSQL](#71-instalar-y-preparar-postgresql)
  - [7.2. Crear los archivos de conexión](#72-crear-los-archivos-de-conexión)
  - [7.3. Comprobar la conexión a las bases](#73-comprobar-la-conexión-a-las-bases)
  - [7.4. Crear las tablas](#74-crear-las-tablas)
  - [7.5. Preparar y comprobar las herramientas de pruebas](#75-preparar-y-comprobar-las-herramientas-de-pruebas)
  - [7.6. Comprobar el servidor de ReFind](#76-comprobar-el-servidor-de-refind)
- [8. Comunicar el resultado](#8-comunicar-el-resultado)
- [Referencias vigentes](#referencias-vigentes)
<!-- indice-fin -->

## 1. Preparar las herramientas

Cada desarrollador debe tener instaladas en su ordenador las herramientas de la tabla, con las versiones indicadas, antes de continuar con el proyecto.

**Dónde comprobarlo:** abrir **Windows PowerShell** desde el menú Inicio, como usuario normal. Los comandos se pueden ejecutar desde cualquier carpeta, uno a uno.

| Herramienta | Comando de comprobación | Resultado esperado |
| --- | --- | --- |
| Windows PowerShell | `$PSVersionTable.PSVersion` | Major `5`, Minor `1` |
| Git | `git --version` | `git version 2.55.0.windows.5` |
| VS Code | `code --version` | Primera línea: `1.139.0` |
| Node.js | `node --version` | `v24.21.0` |
| npm | `npm.cmd --version` | `11.19.0` |

Si un comando no se reconoce o muestra otra versión, resolverlo siguiendo el [apartado 3 del manual completo](Manual_entorno_ReFind.md#3-instalación-de-herramientas) antes de continuar.

## 2. Descargar el proyecto

Este paso sirve para descargar por primera vez el proyecto desde el repositorio.

**Dónde:** abrir Windows PowerShell como usuario normal, en la carpeta donde quieras guardar el proyecto. Ejecutar los comandos uno a uno:

```powershell
git clone https://github.com/jesusJoana/Proyecto-Ingenieria-Software.git
Set-Location -LiteralPath '.\Proyecto-Ingenieria-Software'
code .
```

Los comandos descargan el proyecto, entran en su carpeta y lo abren en VS Code.

Para los siguientes pasos, abrir en VS Code una terminal **Windows PowerShell**, situada en la carpeta del proyecto, donde está `package.json`.

## 3. Identificar tus cambios

**Para qué:** que Git registre tu nombre y correo en los commits.

Sustituir los textos por tus datos:

```powershell
git config --local user.name 'TU NOMBRE'
git config --local user.email 'TU CORREO'
```

## 4. Instalar las dependencias

Este paso instala las dependencias comunes del proyecto, incluidas las herramientas de pruebas. La lista y sus versiones vienen en los archivos `package.json` y `package-lock.json`, descargados del repositorio en el paso 2.

**Dónde:** en la terminal Windows PowerShell de VS Code, dentro de la carpeta del proyecto. Ejecutar:

```powershell
npm.cmd ci --include=dev
```

El comando descarga e instala esas dependencias en la carpeta `node_modules`.

**Si aparece un aviso sobre `allowScripts` y Argon2:** npm está indicando que un script de instalación de la biblioteca que protege las contraseñas no tiene autorización configurada. El aviso no demuestra por sí solo que Argon2 funcione o falle. Enviar el mensaje al responsable antes de continuar; la solución común sigue pendiente de validación (apartado 8.4 del manual completo).

## 5. Preparar VS Code

**Para qué:** disponer del análisis de código y formato con las versiones del equipo.

Instalar estas extensiones si no tienes ya las versiones indicadas:

```powershell
code --install-extension dbaeumer.vscode-eslint@3.0.34
code --install-extension esbenp.prettier-vscode@12.4.0
```

En **Ctrl+Shift+P → Preferencias: Abrir configuración de usuario (JSON)**, añadir o ajustar estas propiedades conservando las demás:

```json
{
  "update.mode": "none",
  "extensions.autoUpdate": false,
  "extensions.autoCheckUpdates": false
}
```

Guardar y reiniciar VS Code. Esto evita cambios automáticos de versión del editor y sus extensiones. La configuración del proyecto se recibe por Git.

## 6. Comprobar el entorno base

**Para qué:** verificar automáticamente Node, npm, dependencias, Bootstrap y Argon2.

```powershell
npm.cmd run check:env
```

Debe finalizar con todas las comprobaciones correctas. Si falla, resolver el mensaje antes de continuar; consultar [diagnóstico](../scripts/README.md#solo-si-un-comando-falla).

Estos scripts utilizan Node; no requieren activar un entorno Python `venv`. El prefijo `(base)` de Conda no impide por sí solo ejecutarlos.

## 7. Preparar la base de datos y las pruebas

Este paso prepara tu base de datos local y el navegador que utilizarán las pruebas automáticas.

### 7.1. Instalar y preparar PostgreSQL

Seguir los **apartados 2 y 3 del [manual de base de datos](Manual_base_datos_ReFind.md)** para instalar PostgreSQL y pgAdmin, crear las tres bases con sus usuarios y comprobar su funcionamiento. Dejar PostgreSQL iniciado.

### 7.2. Crear los archivos de conexión

Crear `.env.development`, `.env.test` y `.env.e2e` en la carpeta del proyecto, junto a `package.json`.

Copiar en cada uno el contenido indicado en [Archivos locales para el paso 2](../scripts/README.md#archivos-locales-para-el-paso-2): cuatro líneas por archivo, con las contraseñas de los usuarios que acabas de crear, un secreto de sesión distinto en cada archivo y el puerto del servidor.

### 7.3. Comprobar la conexión a las bases

En la terminal Windows PowerShell de VS Code, dentro de la carpeta del proyecto, ejecutar:

```powershell
npm.cmd run check:db
```

Debe aparecer un `OK` para cada una de las tres bases. Si falla, resolver el error antes de continuar.

### 7.4. Crear las tablas

En la misma terminal, ejecutar uno a uno:

```powershell
npm.cmd run db:migrate
npm.cmd run db:migrate:test
npm.cmd run db:migrate:e2e
```

Crean las tablas y actualizan el esquema de ReFind en las tres bases. En una instalación nueva, cada comando debe terminar con `16 migraciones aplicadas.` (001–016 en la revisión documentada; si el repositorio incorpora nuevas migraciones, el total será el que contenga esa revisión); después de un `git pull`, se aplican solo las pendientes. Si se repite sin cambios, debe indicar `no hay migraciones pendientes.` Si falla, o para comprobar las tablas creadas, seguir el [manual de base de datos, apartado 3.4](Manual_base_datos_ReFind.md#34-crear-las-tablas-con-las-migraciones).

Cuando después de `git pull` lleguen migraciones nuevas, volver a ejecutar estos tres comandos.

### 7.5. Preparar y comprobar las herramientas de pruebas

Seguir el [manual de pruebas para los siguientes desarrolladores](Manual_pruebas_ReFind_resumido.md). Indica cómo instalar Chromium, ejecutar las pruebas y preparar la extensión de VS Code. La descarga se realiza en cada equipo después de instalar las dependencias. Si aparece `timed out`, seguir la [alternativa por IPv4](Manual_pruebas_ReFind.md#descarga-por-ipv4-si-aparece-timed-out). Terminar comprobando `npm.cmd run check:tests`.

### 7.6. Comprobar el servidor de ReFind

Requiere los pasos 7.1 a 7.4: PostgreSQL iniciado, los tres archivos `.env` completos y las tablas creadas.

**1. Ejecutar las pruebas del servidor.** En la terminal Windows PowerShell de VS Code, dentro de la carpeta del proyecto:

```powershell
npm.cmd run test
```

Comprueban, contra la base `refind_test`, el servidor base y la gestión de sesiones. **Resultado esperado:** `Test Files 2 passed` y `Tests 12 passed`. Si falla, comprobar que se ha ejecutado `npm.cmd run db:migrate:test` y que `.env.test` está completo.

**2. Arrancar el servidor de desarrollo.**

```powershell
npm.cmd run dev
```

Debe mostrar `ReFind (development) en http://127.0.0.1:3000`. La terminal queda ocupada mientras el servidor está encendido; al guardar cambios en el código, el servidor se reinicia solo.

Con el servidor encendido, abrir en el navegador:

| Dirección | Resultado esperado |
| --- | --- |
| `http://127.0.0.1:3000` | Página «ReFind · Servidor base en funcionamiento» |
| `http://127.0.0.1:3000/health` | `{"status":"ok"}` |
| `http://127.0.0.1:3000/no-existe` | «Página no encontrada» |

**3. Detener el servidor.** En la terminal, pulsar **Ctrl+C**. Debe mostrar `ReFind detenido.`

Si al arrancar aparece `Revisar .env.development: ...`, completar ese archivo según el paso 7.2. Si el puerto 3000 está ocupado, cerrar el otro servidor de ReFind que esté abierto.

## 8. Comunicar el resultado

**Para qué:** dejar constancia de que tu equipo puede ejecutar las comprobaciones.

Enviar al responsable tu nombre, fecha, resultado de los scripts y commit obtenido con:

```powershell
git rev-parse HEAD
```

No incluir archivos `.env` ni contraseñas.

**Pendiente del responsable:** validar la instalación limpia y resolver el aviso de Argon2; completar la configuración de calidad y sus comandos `lint` y `format:check`. Esta guía no da esos trabajos por terminados.

## Referencias vigentes

Este recorrido usa el manifiesto y lockfile del clon. No ejecutar la preparación inicial de paquetes ni copiar ejemplos para recrear la aplicación. La comprobación `check:tests` valida herramientas; para comprobar el producto usar los comandos del [documento único de pruebas](Pruebas_sistema_ReFind.md#8-ejecución-y-comprobaciones-del-entorno). El despliegue sigue pendiente.
