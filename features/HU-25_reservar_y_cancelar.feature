# language: es
@HU-25 @RF17 @RF25 @ACE-007 @recorrido-central @ACE-018
Característica: HU-25 Reserva y cancelación
  Como autor
  quiero que aceptar una reclamación reserve el objeto para esa persona, y poder cancelar la reserva
  para no comprometerlo con dos personas a la vez.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-25).

  Escenario: Aceptar una reclamación
    Dado que mi hallazgo tiene dos reclamaciones pendientes
    Cuando acepto una de ellas
    Entonces el hallazgo queda reservado para esa persona
    Y la otra reclamación pasa a en espera

  Escenario: Aceptaciones simultáneas
    Dado que mi hallazgo tiene varias reclamaciones pendientes
    Cuando se aceptan dos a la vez
    Entonces solo una queda aceptada

  Escenario: Cancelar sin confirmaciones
    Dado que hay una reserva sin confirmaciones de entrega
    Cuando cancelo la reserva indicando el motivo
    Entonces el hallazgo vuelve a disponible
    Y las reclamaciones en espera vuelven a pendientes
