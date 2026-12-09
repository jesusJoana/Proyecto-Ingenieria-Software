# language: es
@HU-18 @RF14 @RF25 @ACE-006 @ACE-007 @recorrido-central @ACE-018
Característica: HU-18 Decisión sobre una reclamación
  Como autor
  quiero aceptar o rechazar cada reclamación por separado
  para entregar el objeto solo a su propietario.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-18).

  Escenario: Rechazar con motivo
    Dado que tengo dos reclamaciones pendientes sobre mi hallazgo
    Cuando rechazo una indicando el motivo
    Entonces solo se cierra esa reclamación
    Y el hallazgo sigue disponible para la otra

  Escenario: Solo el autor decide
    Dado que soy reclamante de un hallazgo
    Cuando intento aceptar o rechazar mi propia reclamación
    Entonces la acción se rechaza
