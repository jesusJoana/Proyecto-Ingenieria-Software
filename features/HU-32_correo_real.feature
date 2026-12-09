# language: es
@HU-32 @RF4 @ACE-016 @manual
Característica: HU-32 Envío real del correo de recuperación
  Como usuario, quiero recibir el enlace de recuperación en mi bandeja de entrada,
  para no depender de que alguien lo copie de la consola del servidor.

  Se comprueban a mano (etiqueta @manual: Behave no los ejecuta por defecto).
  El primero necesita un buzón real; el segundo, un servidor SMTP caído, y
  ReFind solo lee la configuración del archivo .env.
  - Envío real: evidencia tests/evidence/HU-32-2026-12-07.md.
  - Fallo del servidor: también lo cubre
    tests/integration/password-reset-smtp-failure.test.js.

  Escenario: Envío por SMTP configurado
    Dado que el servidor tiene configurado un servidor SMTP real
    Cuando solicito recuperar la contraseña de mi cuenta
    Entonces recibo en mi correo un enlace válido de un solo uso

  Escenario: Fallo del servidor de correo
    Dado que el servidor SMTP no está disponible
    Cuando solicito recuperar la contraseña
    Entonces veo la misma respuesta genérica
    Y el fallo queda registrado sin mostrar detalles internos
