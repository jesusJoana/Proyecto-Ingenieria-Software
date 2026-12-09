"""
Pasos de HU-07 (publicar un hallazgo) y HU-08 (datos privados del hallazgo).

Ana publica; Bea es otra cuenta y el Visitante no tiene sesión.
"""
import re
import struct
import zlib

from behave import given, then, when

FOTO = re.compile(r"/publicaciones/\d+/fotos/[0-9a-f-]{36}")


def png(lado=8):
    """Una imagen PNG pequeña y válida, hecha a mano (sin depender de otras librerías)."""
    def bloque(tipo, datos):
        return struct.pack(">I", len(datos)) + tipo + datos + struct.pack(">I", zlib.crc32(tipo + datos))

    filas = b"".join(b"\x00" + b"\x20\x60\xa0" * lado for _ in range(lado))
    cabecera = struct.pack(">IIBBBBB", lado, lado, 8, 2, 0, 0, 0)
    return (b"\x89PNG\r\n\x1a\n" + bloque(b"IHDR", cabecera)
            + bloque(b"IDAT", zlib.compress(filas)) + bloque(b"IEND", b""))


def campo_con_error(html, campo):
    entrada = re.search(rf'<input[^>]*name="{campo}"[^>]*>', html).group(0)
    return 'aria-invalid="true"' in entrada


# HU-07 ---------------------------------------------------------------------------


@given("que he iniciado sesión")
def he_iniciado_sesion(context):
    context.yo = context.usuario("Ana")


@when("publico un hallazgo con categoría, tipo, universidad, campus, zona, fecha y detalles distintivos")
def publico_hallazgo(context):
    # Se envía además un autor falso: ReFind debe ignorarlo y usar la sesión.
    context.hallazgo, context.datos = context.yo.publicar_hallazgo(author_id="1")


@then("se crea el hallazgo con un título generado a partir del tipo y el campus")
def titulo_generado(context):
    pagina = context.persona("Visitante").abrir(f"/publicaciones/{context.hallazgo}")
    titulo = f"{context.datos['object_type']} encontrado en {context.datos['campus']}"
    assert pagina.status_code == 200 and titulo in pagina.text, titulo


@then("yo quedo como autor según mi sesión")
def soy_el_autor(context):
    mia = context.yo.abrir(f"/publicaciones/{context.hallazgo}").text
    assert "Tus datos privados" in mia, "La autora no ve su hallazgo como suyo"
    ajena = context.usuario("Bea").abrir(f"/publicaciones/{context.hallazgo}").text
    assert "Tus datos privados" not in ajena, "Otra cuenta aparece como autora"


@given("que estoy publicando un hallazgo")
def estoy_publicando(context):
    context.yo = context.usuario("Ana")
    assert context.yo.abrir("/publicaciones/nueva").status_code == 200


@when("envío el formulario con un campo obligatorio vacío")
def envio_campo_vacio(context):
    context.datos = context.yo.datos_hallazgo(general_area="")
    context.respuesta = context.yo.publicar(context.datos)


@then("veo el error en ese campo")
def error_en_el_campo(context):
    assert context.respuesta.status_code == 422, context.respuesta.status_code
    assert campo_con_error(context.respuesta.text, "general_area"), "La zona no aparece marcada con error"
    assert not campo_con_error(context.respuesta.text, "object_type"), "Marca con error un campo correcto"


@then("se conservan los valores que ya había escrito")
def valores_conservados(context):
    for campo in ("object_type", "university", "campus", "distinguishing_details"):
        assert context.datos[campo] in context.respuesta.text, f"Se ha perdido {campo}"


@given("que soy un visitante")
def soy_visitante(context):
    context.visitante = context.persona("Visitante")


@when("intento publicar un hallazgo")
def intento_publicar(context):
    context.formulario = context.visitante.abrir("/publicaciones/nueva")
    context.envio = context.visitante.http.post(
        context.visitante.base + "/publicaciones", data={"object_type": "Llaves"}
    )


@then("se me pide iniciar sesión")
def se_pide_sesion(context):
    # Tanto abrir el formulario como enviarlo llevan a «Iniciar sesión».
    assert context.formulario.url.endswith("/iniciar-sesion"), context.formulario.url
    assert context.envio.url.endswith("/iniciar-sesion"), context.envio.url


@when("intento publicar un objeto perdido")
def intento_publicar_perdido(context):
    context.datos = context.yo.datos_hallazgo(kind="lost")
    context.respuesta = context.yo.publicar(context.datos)


@then("no se crea la publicación")
def no_se_crea(context):
    assert context.respuesta.status_code == 422, context.respuesta.status_code
    assert "Solo se pueden publicar objetos encontrados." in context.respuesta.text
    busqueda = context.yo.abrir(f"/publicaciones?q={context.datos['object_type']}")
    assert "No hay objetos que coincidan con tu búsqueda." in busqueda.text, "Aparece publicado en la búsqueda"


# HU-08 ---------------------------------------------------------------------------


@given("que he publicado un hallazgo con detalles distintivos y foto")
@given("que he publicado un hallazgo con foto")
def he_publicado_con_foto(context):
    context.yo = context.usuario("Ana")
    context.hallazgo, context.datos = context.yo.publicar_hallazgo(fotos=[png()])
    mia = context.yo.abrir(f"/publicaciones/{context.hallazgo}").text
    context.foto = FOTO.search(mia).group(0)


@when("un visitante u otra cuenta consulta el detalle, la lista, el mapa o la portada")
def otros_consultan(context):
    tipo = context.datos["object_type"]
    rutas = [f"/publicaciones/{context.hallazgo}", f"/publicaciones?q={tipo}", f"/objetos-por-zonas?q={tipo}", "/"]
    context.paginas = {}
    for nombre, persona in (("visitante", context.persona("Visitante")), ("otra cuenta", context.usuario("Bea"))):
        for ruta in rutas:
            context.paginas[(nombre, ruta)] = persona.abrir(ruta)
    detalle = context.paginas[("visitante", f"/publicaciones/{context.hallazgo}")]
    assert tipo in detalle.text, "El detalle público no muestra el hallazgo"


@then("no recibe ninguno de los datos privados")
def sin_datos_privados(context):
    privados = [context.datos["distinguishing_details"], context.datos["exact_location"], context.foto]
    for (quien, ruta), pagina in context.paginas.items():
        assert pagina.status_code == 200, (quien, ruta, pagina.status_code)
        for dato in privados:
            assert dato not in pagina.text, f"{quien} ve un dato privado en {ruta}"


@when("otra persona intenta abrir la dirección de la foto")
def otros_abren_foto(context):
    context.foto_otra_cuenta = context.usuario("Bea").abrir(context.foto)
    context.foto_visitante = context.persona("Visitante").abrir(context.foto)


@then("el acceso se deniega")
def acceso_denegado(context):
    assert context.foto_otra_cuenta.status_code == 404, context.foto_otra_cuenta.status_code
    assert not context.foto_otra_cuenta.headers.get("Content-Type", "").startswith("image/")
    assert context.foto_visitante.url.endswith("/iniciar-sesion"), context.foto_visitante.url


@then("yo sí puedo verla")
def yo_veo_la_foto(context):
    foto = context.yo.abrir(context.foto)
    assert foto.status_code == 200 and foto.headers["Content-Type"].startswith("image/"), foto.status_code
