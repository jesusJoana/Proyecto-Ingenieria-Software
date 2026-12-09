# language: es
@HU-07 @RF8 @ACE-003 @recorrido-central @ACE-018
Característica: HU-07 Publicación de un hallazgo
  Como usuario que ha encontrado un objeto
  quiero publicarlo con sus datos generales
  para que su propietario pueda encontrarlo.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-07).

  Escenario: Publicación válida
    Dado que he iniciado sesión
    Cuando publico un hallazgo con categoría, tipo, universidad, campus, zona, fecha y detalles distintivos
    Entonces se crea el hallazgo con un título generado a partir del tipo y el campus
    Y yo quedo como autor según mi sesión

  Escenario: Errores del formulario
    Dado que estoy publicando un hallazgo
    Cuando envío el formulario con un campo obligatorio vacío
    Entonces veo el error en ese campo
    Y se conservan los valores que ya había escrito

  Escenario: Sin sesión
    Dado que soy un visitante
    Cuando intento publicar un hallazgo
    Entonces se me pide iniciar sesión

  Escenario: No se publican pérdidas
    Dado que he iniciado sesión
    Cuando intento publicar un objeto perdido
    Entonces no se crea la publicación
