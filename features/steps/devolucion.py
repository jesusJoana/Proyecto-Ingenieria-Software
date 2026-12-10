"""
Pasos de HU-25 (reserva y cancelación) y HU-26 (confirmación de la devolución).

Ana es la autora; Bea y Carlos reclaman el mismo hallazgo.

Los escenarios simultáneos se repiten en RONDAS hallazgos distintos. Dos peticiones
lanzadas "a la vez" no siempre coinciden en el servidor: a veces una termina antes de
que empiece la otra y no hay choque. Una sola ronda detectaba la falta de protecciones
solo 1 o 2 veces de cada 6; repitiendo, basta con que coincidan en una ronda para que
el escenario falle (ver docs/Manual_pruebas_ReFind.md, apartado 8).
"""
from behave import given, then, when

RONDAS = 20


def hallazgo_con_dos_reclamaciones(context):
    """Ana publica un hallazgo nuevo y Bea y Carlos lo reclaman."""
    hallazgo, _ = context.ana.publicar_hallazgo()
    return (
        hallazgo,
        context.bea.reclamar_hallazgo(hallazgo),
        context.carlos.reclamar_hallazgo(hallazgo),
    )


def con_dos_reclamaciones(context):
    context.ana = context.usuario("Ana")
    context.bea, context.carlos = context.usuario("Bea"), context.usuario("Carlos")
    context.hallazgo, context.de_bea, context.de_carlos = hallazgo_con_dos_reclamaciones(context)


def reserva_para_bea(context):
    con_dos_reclamaciones(context)
    assert context.ana.actuar(context.de_bea, "accept").status_code == 200
    assert context.ana.estado_hallazgo(context.hallazgo) == "reserved"


# HU-25 ---------------------------------------------------------------------------


@given("que mi hallazgo tiene dos reclamaciones pendientes")
@given("que mi hallazgo tiene varias reclamaciones pendientes")
def mi_hallazgo_con_reclamaciones(context):
    con_dos_reclamaciones(context)


@when("acepto una de ellas")
def acepto_una(context):
    assert context.ana.actuar(context.de_bea, "accept").status_code == 200


@then("el hallazgo queda reservado para esa persona")
def reservado_para_bea(context):
    assert context.ana.estado_hallazgo(context.hallazgo) == "reserved"
    assert context.bea.estado_reclamacion(context.de_bea) == "accepted"


@then("la otra reclamación pasa a en espera")
def la_otra_en_espera(context):
    assert context.carlos.estado_reclamacion(context.de_carlos) == "waiting"


@when("se aceptan dos a la vez")
def se_aceptan_a_la_vez(context):
    # Ana, desde dos pestañas, acepta la de Bea y la de Carlos en el mismo instante.
    # Se repite en RONDAS hallazgos; el primero es el del "Dado".
    pestanas = [context.ana.otra_sesion(), context.ana.otra_sesion()]
    context.rondas = []
    for ronda in range(RONDAS):
        hallazgo, de_bea, de_carlos = (
            (context.hallazgo, context.de_bea, context.de_carlos)
            if ronda == 0
            else hallazgo_con_dos_reclamaciones(context)
        )
        envios = context.a_la_vez(
            pestanas[0].preparar_accion(de_bea, "accept"),
            pestanas[1].preparar_accion(de_carlos, "accept"),
        )
        context.rondas.append((hallazgo, de_bea, de_carlos, envios))


@then("solo una queda aceptada")
def solo_una_aceptada(context):
    for ronda, (hallazgo, de_bea, de_carlos, envios) in enumerate(context.rondas, 1):
        for respuesta in envios:
            assert respuesta.status_code < 500, f"ronda {ronda}: error {respuesta.status_code}"
        estados = sorted([
            context.bea.estado_reclamacion(de_bea),
            context.carlos.estado_reclamacion(de_carlos),
        ])
        assert estados == ["accepted", "waiting"], f"ronda {ronda}: {estados}"
        assert context.ana.estado_hallazgo(hallazgo) == "reserved", f"ronda {ronda}"


@given("que hay una reserva sin confirmaciones de entrega")
def reserva_sin_confirmaciones(context):
    reserva_para_bea(context)
    assert context.carlos.estado_reclamacion(context.de_carlos) == "waiting"


@when("cancelo la reserva indicando el motivo")
def cancelo_la_reserva(context):
    respuesta = context.ana.actuar(context.de_bea, "cancel", "No hemos podido quedar para la entrega")
    assert respuesta.status_code == 200, respuesta.status_code


@then("el hallazgo vuelve a disponible")
def vuelve_a_disponible(context):
    assert context.ana.estado_hallazgo(context.hallazgo) == "available"
    assert context.bea.estado_reclamacion(context.de_bea) == "cancelled"


@then("las reclamaciones en espera vuelven a pendientes")
def en_espera_a_pendientes(context):
    assert context.carlos.estado_reclamacion(context.de_carlos) == "pending"


# HU-26 ---------------------------------------------------------------------------


@given("que hay una reserva aceptada")
def hay_reserva_aceptada(context):
    reserva_para_bea(context)


@when("el autor confirma la entrega y el reclamante confirma la recepción")
def ambos_confirman(context):
    assert context.ana.actuar(context.de_bea, "confirm").status_code == 200
    assert context.bea.actuar(context.de_bea, "confirm").status_code == 200


@then("la reclamación se completa y el hallazgo queda devuelto")
def completada_y_devuelto(context):
    assert context.bea.estado_reclamacion(context.de_bea) == "completed"
    assert context.ana.estado_hallazgo(context.hallazgo) == "returned"


@then("las demás reclamaciones activas se cierran por entrega a otra persona")
def las_demas_cerradas(context):
    assert context.carlos.estado_reclamacion(context.de_carlos) == "closed_delivered"


@when("solo una de las partes confirma")
def solo_una_confirma(context):
    assert context.ana.actuar(context.de_bea, "confirm").status_code == 200


@then("la reserva se mantiene a la espera de la otra confirmación")
def reserva_se_mantiene(context):
    assert context.bea.estado_reclamacion(context.de_bea) == "accepted"
    pagina = context.bea.abrir(f"/reclamaciones/{context.de_bea}").text
    assert "/acciones/confirm" in pagina, "Bea ya no puede confirmar la recepción"


@then("el hallazgo no se marca como devuelto")
def no_devuelto(context):
    assert context.ana.estado_hallazgo(context.hallazgo) == "reserved"


@when("ambas partes confirman a la vez")
def confirman_a_la_vez(context):
    # Se repite en RONDAS reservas; la primera es la del "Dado".
    context.rondas = []
    for ronda in range(RONDAS):
        if ronda == 0:
            hallazgo, de_bea, de_carlos = context.hallazgo, context.de_bea, context.de_carlos
        else:
            hallazgo, de_bea, de_carlos = hallazgo_con_dos_reclamaciones(context)
            assert context.ana.actuar(de_bea, "accept").status_code == 200, f"ronda {ronda + 1}"
        envios = context.a_la_vez(
            context.ana.preparar_accion(de_bea, "confirm"),
            context.bea.preparar_accion(de_bea, "confirm"),
        )
        context.rondas.append((hallazgo, de_bea, de_carlos, envios))


@then("se completa una sola entrega")
def una_sola_entrega(context):
    for ronda, (hallazgo, de_bea, de_carlos, envios) in enumerate(context.rondas, 1):
        for respuesta in envios:
            assert respuesta.status_code == 200, f"ronda {ronda}: error {respuesta.status_code}"
        assert context.bea.estado_reclamacion(de_bea) == "completed", f"ronda {ronda}"
        assert context.ana.estado_hallazgo(hallazgo) == "returned", f"ronda {ronda}"
        assert context.carlos.estado_reclamacion(de_carlos) == "closed_delivered", f"ronda {ronda}"
