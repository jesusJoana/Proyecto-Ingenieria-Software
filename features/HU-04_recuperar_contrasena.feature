# language: es
@HU-04 @RF4 @ACE-002
Característica: HU-04 Recuperación de contraseña
  Como usuario que ha olvidado su contraseña,
  quiero recibir un enlace para restablecerla,
  para volver a entrar en mi cuenta.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-04).

  Escenario: Solicitar el enlace
    Dado que estoy en «¿Has olvidado tu contraseña?»
    Cuando indico un correo, exista o no una cuenta con él
    Entonces veo la misma respuesta en ambos casos

  Escenario: Restablecer con un enlace válido
    Dado que he recibido un enlace de recuperación
    Cuando lo abro y escribo una contraseña nueva válida
    Entonces puedo entrar con la nueva contraseña

  Escenario: Reutilizar el enlace
    Dado que ya he usado mi enlace de recuperación
    Cuando intento usarlo otra vez
    Entonces el enlace se rechaza
