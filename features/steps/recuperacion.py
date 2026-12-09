"""
Pasos de HU-04 (recuperación de contraseña).

Cada función traduce una frase del .feature en lo que haría el usuario en ReFind.
Las personas y el servidor los prepara environment.py.
"""
import re

from behave import given, then, when

AVISO = re.compile(r'<div class="alert[^"]*"[^>]*>\s*(.*?)\s*</div>', re.S)
ENLACE_OLVIDO = re.compile(r'href="(/recuperar-contrasena)"[^>]*>\s*¿Has olvidado tu contraseña\?')
NUEVA = "Mi nueva contraseña 2"


def aviso(html):
    """Texto del primer aviso de la página (la respuesta que ve el usuario)."""
    encontrado = AVISO.search(html)
    return re.sub(r"\s+", " ", encontrado.group(1)) if encontrado else None


def pedir_enlace(persona, email):
    return persona.enviar("/recuperar-contrasena", {"email": email})


def recibir_enlace(context, persona):
    """La persona pide la recuperación y recibe el enlace en su correo (modo console)."""
    desde = len(context.servidor.salida)
    respuesta = pedir_enlace(persona, persona.email)
    assert respuesta.status_code == 200, respuesta.status_code
    return context.servidor.enlace_de_recuperacion(persona.email, desde)


def restablecer(persona, enlace, password):
    pagina = persona.abrir(enlace)
    assert pagina.status_code == 200, f"El enlace no abre el formulario ({pagina.status_code})"
    return persona.enviar(enlace, {"password": password, "confirm_password": password})


# Escenario: Solicitar el enlace


@given("que estoy en «¿Has olvidado tu contraseña?»")
def estoy_en_recuperar(context):
    visitante = context.persona("Visitante")
    acceso = visitante.abrir("/iniciar-sesion")
    enlace = ENLACE_OLVIDO.search(acceso.text)
    assert enlace, "La página de acceso no ofrece «¿Has olvidado tu contraseña?»"
    pagina = visitante.abrir(enlace.group(1))
    assert pagina.status_code == 200 and 'name="email"' in pagina.text


@when("indico un correo, exista o no una cuenta con él")
def indico_correos(context):
    ana = context.persona("Ana").registrarse()
    visitante = context.persona("Visitante")
    context.respuestas = {
        "existe": pedir_enlace(visitante, ana.email),
        "no existe": pedir_enlace(visitante, f"nadie-{ana.username}@example.test"),
    }


@then("veo la misma respuesta en ambos casos")
def misma_respuesta(context):
    existe, no_existe = context.respuestas["existe"], context.respuestas["no existe"]
    assert existe.status_code == no_existe.status_code == 200
    assert aviso(existe.text) == aviso(no_existe.text), (aviso(existe.text), aviso(no_existe.text))
    assert "Si el correo está registrado" in aviso(existe.text)


# Escenario: Restablecer con un enlace válido


@given("que he recibido un enlace de recuperación")
def he_recibido_enlace(context):
    ana = context.persona("Ana").registrarse()
    context.enlace = recibir_enlace(context, ana)


@when("lo abro y escribo una contraseña nueva válida")
def abro_y_cambio(context):
    respuesta = restablecer(context.persona("Ana"), context.enlace, NUEVA)
    assert "restablecida=ok" in respuesta.url, f"No se ha restablecido ({respuesta.status_code})"


@then("puedo entrar con la nueva contraseña")
def entro_con_la_nueva(context):
    ana = context.persona("Ana")
    assert ana.puede_entrar(NUEVA), "No se puede entrar con la contraseña nueva"
    assert not ana.puede_entrar(ana.password), "La contraseña antigua sigue sirviendo"


# Escenario: Reutilizar el enlace


@given("que ya he usado mi enlace de recuperación")
def ya_he_usado_enlace(context):
    he_recibido_enlace(context)
    abro_y_cambio(context)


@when("intento usarlo otra vez")
def intento_otra_vez(context):
    context.segundo_intento = context.persona("Ana").abrir(context.enlace)


@then("el enlace se rechaza")
def enlace_rechazado(context):
    respuesta = context.segundo_intento
    assert respuesta.status_code == 400, respuesta.status_code
    assert "El enlace no es válido o ha caducado" in respuesta.text
    assert 'name="password"' not in respuesta.text, "Sigue mostrando el formulario"
