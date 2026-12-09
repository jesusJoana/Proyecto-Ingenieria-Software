"""
Pasos de HU-16 (reclamar un hallazgo) y HU-18 (decidir sobre una reclamación).

Ana es la autora del hallazgo; Bea y Carlos lo reclaman.
"""
import re

from behave import given, then, when

RECLAMACION = re.compile(r'href="/reclamaciones/(\d+)"')


def hallazgo_de_ana(context):
    context.ana = context.usuario("Ana")
    context.hallazgo, context.datos = context.ana.publicar_hallazgo()
    return context.hallazgo


def reclamaciones_del_hallazgo(persona, hallazgo_titulo):
    """Números de las reclamaciones que la persona ve en «Mis reclamaciones» para ese hallazgo."""
    pagina = persona.abrir("/reclamaciones").text
    numeros = set()
    for tarjeta in pagina.split("<article")[1:]:
        if hallazgo_titulo in tarjeta:
            numeros.update(RECLAMACION.findall(tarjeta))
    return numeros


# HU-16 ---------------------------------------------------------------------------


@given("que he iniciado sesión y veo un hallazgo disponible de otra persona")
def veo_hallazgo_ajeno(context):
    hallazgo_de_ana(context)
    context.bea = context.usuario("Bea")
    pagina = context.bea.abrir(f"/publicaciones/{context.hallazgo}")
    assert context.bea.estado_hallazgo(context.hallazgo) == "available"
    assert f"/publicaciones/{context.hallazgo}/reclamar" in pagina.text, "No se ofrece reclamar"


@when("lo reclamo con descripción, detalle distintivo, lugar y fecha de la pérdida")
def lo_reclamo(context):
    context.reclamacion = context.bea.reclamar_hallazgo(context.hallazgo)


@then("se crea la reclamación pendiente")
def reclamacion_pendiente(context):
    assert context.bea.estado_reclamacion(context.reclamacion) == "pending"


@then("se abre una conversación privada con el autor sin necesidad de ser amigos")
def conversacion_con_el_autor(context):
    for persona in (context.bea, context.ana):
        pagina = persona.abrir(f"/reclamaciones/{context.reclamacion}")
        assert pagina.status_code == 200 and "Conversación privada" in pagina.text, persona.nombre
        assert 'name="body"' in pagina.text, f"{persona.nombre} no puede escribir en la conversación"
    tercero = context.usuario("Carlos").abrir(f"/reclamaciones/{context.reclamacion}")
    assert tercero.status_code == 404, "Una tercera persona puede abrir la conversación"


@given("que soy el autor de un hallazgo")
def soy_el_autor(context):
    hallazgo_de_ana(context)
    context.quien_reclama = context.ana


@when("intento reclamarlo")
def intento_reclamarlo(context):
    persona = context.quien_reclama
    context.formulario = persona.abrir(f"/publicaciones/{context.hallazgo}/reclamar")
    # También enviando el formulario directamente, sin pasar por la página.
    context.envio = persona.reclamar(context.hallazgo, token=persona.token("/publicaciones/nueva"))


@then("la reclamación se rechaza")
def reclamacion_rechazada(context):
    for respuesta in (context.formulario, context.envio):
        assert respuesta.status_code in (403, 409), respuesta.status_code
        assert "No se puede realizar la acción" in respuesta.text
    titulo = f"{context.datos['object_type']} encontrado en {context.datos['campus']}"
    assert reclamaciones_del_hallazgo(context.quien_reclama, titulo) == set(), "Se ha creado una reclamación"


@given("que ya tengo una reclamación activa sobre un hallazgo")
def ya_tengo_reclamacion(context):
    hallazgo_de_ana(context)
    context.bea = context.usuario("Bea")
    context.reclamacion = context.bea.reclamar_hallazgo(context.hallazgo)


@when("envío otra reclamación sobre el mismo hallazgo, incluso a la vez")
def otra_reclamacion_a_la_vez(context):
    # Bea, desde dos pestañas, envía el formulario otra vez en el mismo instante.
    pestanas = [context.bea.otra_sesion(), context.bea.otra_sesion()]
    tokens = [p.token("/publicaciones/nueva") for p in pestanas]
    context.envios = context.a_la_vez(
        *[lambda p=p, t=t: p.reclamar(context.hallazgo, token=t) for p, t in zip(pestanas, tokens)]
    )


@then("solo existe una reclamación activa y una conversación")
def una_sola_reclamacion(context):
    for respuesta in context.envios:
        assert respuesta.status_code < 500, respuesta.status_code
    titulo = f"{context.datos['object_type']} encontrado en {context.datos['campus']}"
    assert reclamaciones_del_hallazgo(context.bea, titulo) == {context.reclamacion}
    assert reclamaciones_del_hallazgo(context.ana, titulo) == {context.reclamacion}
    assert context.bea.estado_reclamacion(context.reclamacion) == "pending"


@given("que un hallazgo está retirado")
def hallazgo_retirado(context):
    hallazgo_de_ana(context)
    context.ana.retirar(context.hallazgo)
    assert context.ana.estado_hallazgo(context.hallazgo) == "withdrawn"
    context.quien_reclama = context.usuario("Bea")


# HU-18 ---------------------------------------------------------------------------


@given("que tengo dos reclamaciones pendientes sobre mi hallazgo")
def dos_pendientes(context):
    hallazgo_de_ana(context)
    context.bea, context.carlos = context.usuario("Bea"), context.usuario("Carlos")
    context.de_bea = context.bea.reclamar_hallazgo(context.hallazgo)
    context.de_carlos = context.carlos.reclamar_hallazgo(context.hallazgo)


@when("rechazo una indicando el motivo")
def rechazo_con_motivo(context):
    respuesta = context.ana.actuar(context.de_bea, "reject", "Los detalles no coinciden con los del objeto")
    assert respuesta.status_code == 200, respuesta.status_code


@then("solo se cierra esa reclamación")
def solo_se_cierra_esa(context):
    assert context.bea.estado_reclamacion(context.de_bea) == "rejected"
    assert context.carlos.estado_reclamacion(context.de_carlos) == "pending"


@then("el hallazgo sigue disponible para la otra")
def sigue_disponible(context):
    assert context.carlos.estado_hallazgo(context.hallazgo) == "available"


@given("que soy reclamante de un hallazgo")
def soy_reclamante(context):
    hallazgo_de_ana(context)
    context.bea = context.usuario("Bea")
    context.reclamacion = context.bea.reclamar_hallazgo(context.hallazgo)


@when("intento aceptar o rechazar mi propia reclamación")
def intento_decidir(context):
    context.intentos = [
        context.bea.actuar(context.reclamacion, "accept"),
        context.bea.actuar(context.reclamacion, "reject", "Me la rechazo yo"),
    ]


@then("la acción se rechaza")
def accion_rechazada(context):
    for respuesta in context.intentos:
        assert respuesta.status_code == 403, respuesta.status_code
        assert "Solo el autor puede decidir sobre la reclamación." in respuesta.text
    assert context.bea.estado_reclamacion(context.reclamacion) == "pending"
    assert context.ana.estado_hallazgo(context.hallazgo) == "available"
