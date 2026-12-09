# language: es
@HU-16 @RF13 @ACE-006 @recorrido-central @ACE-018
Característica: HU-16 Reclamación de un hallazgo
  Como persona que ha perdido un objeto
  quiero reclamar un hallazgo aportando detalles que solo conoce el dueño
  para demostrar que es mío.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-16).

  Escenario: Reclamación válida
    Dado que he iniciado sesión y veo un hallazgo disponible de otra persona
    Cuando lo reclamo con descripción, detalle distintivo, lugar y fecha de la pérdida
    Entonces se crea la reclamación pendiente
    Y se abre una conversación privada con el autor sin necesidad de ser amigos

  Escenario: Mi propio hallazgo
    Dado que soy el autor de un hallazgo
    Cuando intento reclamarlo
    Entonces la reclamación se rechaza

  Escenario: Una sola reclamación activa
    Dado que ya tengo una reclamación activa sobre un hallazgo
    Cuando envío otra reclamación sobre el mismo hallazgo, incluso a la vez
    Entonces solo existe una reclamación activa y una conversación

  Escenario: Hallazgo retirado
    Dado que un hallazgo está retirado
    Cuando intento reclamarlo
    Entonces la reclamación se rechaza
