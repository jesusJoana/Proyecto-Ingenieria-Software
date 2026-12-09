# language: es
@HU-26 @RF24 @RF17 @ACE-007 @recorrido-central @ACE-018
Característica: HU-26 Confirmación de la devolución
  Como autor y como reclamante, queremos confirmar cada uno nuestra parte de la entrega
  para dejar constancia de que el objeto se ha devuelto.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-26).

  Escenario: Ambas confirmaciones
    Dado que hay una reserva aceptada
    Cuando el autor confirma la entrega y el reclamante confirma la recepción
    Entonces la reclamación se completa y el hallazgo queda devuelto
    Y las demás reclamaciones activas se cierran por entrega a otra persona

  Escenario: Una sola confirmación
    Dado que hay una reserva aceptada
    Cuando solo una de las partes confirma
    Entonces la reserva se mantiene a la espera de la otra confirmación
    Y el hallazgo no se marca como devuelto

  Escenario: Confirmaciones simultáneas
    Dado que hay una reserva aceptada
    Cuando ambas partes confirman a la vez
    Entonces se completa una sola entrega
