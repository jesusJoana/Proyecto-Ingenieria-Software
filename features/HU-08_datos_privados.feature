# language: es
@HU-08 @RF8 @RF3 @ACE-003 @recorrido-central @ACE-018
Característica: HU-08 Datos privados del hallazgo
  Como autor
  quiero que los detalles distintivos, las fotos y el lugar exacto solo los vea yo
  para poder comprobar quién es el verdadero propietario.

  Escenarios copiados del backlog (docs/Backlog_historias_ReFind.md, HU-08).

  Escenario: Otra persona consulta mi hallazgo
    Dado que he publicado un hallazgo con detalles distintivos y foto
    Cuando un visitante u otra cuenta consulta el detalle, la lista, el mapa o la portada
    Entonces no recibe ninguno de los datos privados

  Escenario: Acceso a la foto privada
    Dado que he publicado un hallazgo con foto
    Cuando otra persona intenta abrir la dirección de la foto
    Entonces el acceso se deniega
    Y yo sí puedo verla
