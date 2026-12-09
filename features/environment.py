"""
Prepara ReFind para las pruebas de aceptación con Behave.

Behave prueba ReFind desde fuera, como un usuario:
- Antes de cada historia (.feature) arranca ReFind en el entorno e2e (node
  src/server.js e2e, base refind_e2e) y espera a que responda en /health; al
  terminarla lo para. Así el límite de intentos de acceso empieza de cero.
- Cada persona de un escenario es una sesión HTTP propia (requests.Session): abre
  formularios, toma su token CSRF y los envía, igual que haría un navegador.
- En e2e el correo está en modo console: ReFind escribe cada correo en su salida.
  Behave guarda esa salida para leer de ahí el enlace de recuperación.
- Cada Persona sabe hacer lo que hace un usuario: registrarse, iniciar sesión,
  publicar y retirar hallazgos, reclamarlos y actuar sobre una reclamación
  (aceptar, rechazar, cancelar, confirmar). a_la_vez() lanza varias acciones en
  el mismo instante para los escenarios de concurrencia.

Del archivo .env.e2e solo se lee PORT; nunca se leen ni muestran secretos.
"""
import re
import subprocess
import threading
import time
import uuid
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlparse

import requests

ROOT = Path(__file__).resolve().parent.parent
CSRF = re.compile(r'name="_csrf" value="([^"]+)"')
LINK = re.compile(r"https?://\S+/restablecer-contrasena/[0-9a-f]{64}")
ESTADO = re.compile(r'data-status="([a-z_]+)"')
CICLO = re.compile(r'name="cycle" value="([^"]*)"')
ID_FINAL = re.compile(r"/(?:publicaciones|reclamaciones)/(\d+)$")


def leer_puerto():
    """Puerto de ReFind en e2e (3001 si .env.e2e no lo indica)."""
    for linea in (ROOT / ".env.e2e").read_text(encoding="utf-8").splitlines():
        if linea.startswith("PORT="):
            return int(linea.split("=", 1)[1].strip())
    return 3001


class Servidor:
    """ReFind arrancado como proceso aparte, con su salida guardada línea a línea."""

    def __init__(self, puerto):
        self.base = f"http://127.0.0.1:{puerto}"
        self.salida = []
        self.proceso = None

    def arrancar(self):
        try:
            requests.get(f"{self.base}/health", timeout=1)
            raise RuntimeError(
                f"Ya hay un servidor escuchando en {self.base}. Páralo (por ejemplo, "
                "npm run start:e2e o las pruebas E2E) antes de ejecutar Behave."
            )
        except requests.ConnectionError:
            pass
        self.proceso = subprocess.Popen(
            ["node", "src/server.js", "e2e"],
            cwd=ROOT,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
        )
        threading.Thread(target=self._leer_salida, daemon=True).start()
        limite = time.monotonic() + 30
        while time.monotonic() < limite:
            if self.proceso.poll() is not None:
                raise RuntimeError("ReFind no ha arrancado:\n" + "".join(self.salida))
            try:
                if requests.get(f"{self.base}/health", timeout=1).status_code == 200:
                    return
            except requests.ConnectionError:
                time.sleep(0.3)
        raise RuntimeError("ReFind no responde en /health tras 30 s:\n" + "".join(self.salida))

    def _leer_salida(self):
        for linea in iter(self.proceso.stdout.readline, b""):
            self.salida.append(linea.decode("utf-8", "replace"))

    def parar(self):
        if self.proceso and self.proceso.poll() is None:
            self.proceso.terminate()
            try:
                self.proceso.wait(timeout=10)
            except subprocess.TimeoutExpired:
                self.proceso.kill()

    def enlace_de_recuperacion(self, email, desde=0, espera=10):
        """Ruta del último enlace de recuperación enviado a email desde la línea `desde`."""
        limite = time.monotonic() + espera
        while time.monotonic() < limite:
            texto = "".join(self.salida[desde:])
            for correo in reversed(texto.split("----- Correo")):
                if f"Para: {email}" in correo and (enlace := LINK.search(correo)):
                    return urlparse(enlace.group(0)).path
            time.sleep(0.2)
        raise AssertionError(f"No ha llegado ningún correo de recuperación a {email}")


class Persona:
    """Una persona usando ReFind: su propia sesión, como un navegador aparte."""

    def __init__(self, base, nombre):
        self.base = base
        self.nombre = nombre
        self.http = requests.Session()
        marca = uuid.uuid4().hex[:10]
        self.username = f"{nombre.lower()}_{marca}"
        self.email = f"{nombre.lower()}-{marca}@example.test"
        self.password = "Contraseña de prueba 1"

    def abrir(self, ruta):
        return self.http.get(self.base + ruta)

    def token(self, formulario):
        """Abre un formulario y devuelve su token CSRF."""
        pagina = self.abrir(formulario)
        token = CSRF.search(pagina.text)
        assert token, f"No hay formulario con CSRF en {formulario} ({pagina.status_code})"
        return token.group(1)

    def enviar(self, ruta, datos, formulario=None, archivos=None, token=None):
        """Envía un formulario con su CSRF (lo toma de `formulario`, por defecto la misma ruta)."""
        token = token or self.token(formulario or ruta)
        return self.http.post(self.base + ruta, data={**datos, "_csrf": token}, files=archivos)

    def registrarse(self):
        respuesta = self.enviar(
            "/registro",
            {
                "username": self.username,
                "first_name": self.nombre,
                "last_name": "Prueba",
                "email": self.email,
                "password": self.password,
                "confirm_password": self.password,
            },
        )
        assert "registro=ok" in respuesta.url, f"No se ha podido registrar a {self.nombre}"
        return self

    def puede_entrar(self, password):
        """Inicia sesión en una sesión nueva; True si ReFind la acepta."""
        nueva = Persona(self.base, self.nombre)
        nueva.email = self.email
        pagina = nueva.abrir("/iniciar-sesion")
        token = CSRF.search(pagina.text).group(1)
        respuesta = nueva.http.post(
            self.base + "/iniciar-sesion",
            data={"email": self.email, "password": password, "_csrf": token},
            allow_redirects=False,
        )
        return respuesta.status_code == 303 and respuesta.headers.get("Location") == "/"


    # --- Sesión -----------------------------------------------------------------

    def entrar(self):
        """Inicia sesión en su propia sesión (la persona ya está registrada)."""
        respuesta = self.http.post(
            self.base + "/iniciar-sesion",
            data={"email": self.email, "password": self.password, "_csrf": self.token("/iniciar-sesion")},
            allow_redirects=False,
        )
        assert respuesta.status_code == 303, f"{self.nombre} no ha podido iniciar sesión"
        return self

    def otra_sesion(self):
        """La misma persona en otra pestaña o dispositivo: otra sesión, ya iniciada."""
        copia = Persona(self.base, self.nombre)
        copia.username, copia.email, copia.password = self.username, self.email, self.password
        return copia.entrar()

    # --- Hallazgos ---------------------------------------------------------------

    def datos_hallazgo(self, **cambios):
        """Un hallazgo válido. El tipo lleva una marca única para encontrarlo en la búsqueda."""
        return {
            "category": "accessories",
            "object_type": f"Cartera {uuid.uuid4().hex[:8]}",
            "university": "Universidad CEU San Pablo",
            "campus": "Moncloa",
            "general_area": "Biblioteca",
            "found_from": (date.today() - timedelta(days=1)).isoformat(),
            "distinguishing_details": f"Cartera negra con el DNI de su dueña {uuid.uuid4().hex[:8]}",
            "exact_location": f"Mesa {uuid.uuid4().hex[:6]} de la segunda planta",
            **cambios,
        }

    def publicar(self, datos, fotos=()):
        archivos = [("photo", (f"foto{i}.png", foto, "image/png")) for i, foto in enumerate(fotos)]
        return self.enviar("/publicaciones", datos, formulario="/publicaciones/nueva", archivos=archivos or None)

    def publicar_hallazgo(self, fotos=(), **cambios):
        """Publica un hallazgo válido y devuelve su número y los datos enviados."""
        datos = self.datos_hallazgo(**cambios)
        respuesta = self.publicar(datos, fotos)
        encontrado = ID_FINAL.search(respuesta.url)
        assert encontrado, f"No se ha publicado el hallazgo ({respuesta.status_code})"
        return encontrado.group(1), datos

    def estado_hallazgo(self, hallazgo):
        return ESTADO.search(self.abrir(f"/publicaciones/{hallazgo}").text).group(1)

    def retirar(self, hallazgo, motivo="Ya se lo he devuelto en persona"):
        ruta = f"/publicaciones/{hallazgo}/retirar"
        return self.enviar(ruta, {"reason": motivo, "confirm": "1"})

    # --- Reclamaciones -----------------------------------------------------------

    def datos_reclamacion(self):
        return {
            "description": "Es mi cartera negra de piel, la perdí estudiando",
            "distinguishing_details": "Lleva mi DNI y una foto de mi perro",
            "lost_location": "Biblioteca de Moncloa",
            "date_unknown": "1",
        }

    def reclamar(self, hallazgo, token=None):
        ruta = f"/publicaciones/{hallazgo}/reclamar"
        return self.enviar(ruta, self.datos_reclamacion(), token=token)

    def reclamar_hallazgo(self, hallazgo):
        """Reclama un hallazgo y devuelve el número de la reclamación."""
        respuesta = self.reclamar(hallazgo)
        encontrado = ID_FINAL.search(respuesta.url)
        assert encontrado, f"{self.nombre} no ha podido reclamar ({respuesta.status_code})"
        return encontrado.group(1)

    def estado_reclamacion(self, reclamacion):
        return ESTADO.search(self.abrir(f"/reclamaciones/{reclamacion}").text).group(1)

    def preparar_accion(self, reclamacion, accion, motivo=""):
        """Abre la reclamación y prepara el envío de una acción (aceptar, rechazar, cancelar, confirmar)."""
        pagina = self.abrir(f"/reclamaciones/{reclamacion}").text
        datos = {"_csrf": CSRF.search(pagina).group(1)}
        if motivo:
            datos["reason"] = motivo
        if accion == "confirm":
            datos.update({"confirm": "1", "cycle": CICLO.search(pagina).group(1)})
        ruta = f"{self.base}/reclamaciones/{reclamacion}/acciones/{accion}"
        return lambda: self.http.post(ruta, data=datos)

    def actuar(self, reclamacion, accion, motivo=""):
        return self.preparar_accion(reclamacion, accion, motivo)()


def a_la_vez(*envios):
    """Lanza varios envíos ya preparados en el mismo instante (hilos que salen juntos)."""
    salida = threading.Barrier(len(envios))
    resultados = [None] * len(envios)

    def lanzar(i, envio):
        salida.wait()
        resultados[i] = envio()

    hilos = [threading.Thread(target=lanzar, args=(i, e)) for i, e in enumerate(envios)]
    for hilo in hilos:
        hilo.start()
    for hilo in hilos:
        hilo.join()
    return resultados


def before_feature(context, feature):
    # Un ReFind nuevo para cada historia: así el límite de intentos de acceso
    # (30 cada 15 minutos) empieza de cero y una historia no afecta a la siguiente.
    context.servidor = Servidor(leer_puerto())
    context.servidor.arrancar()


def after_feature(context, feature):
    if getattr(context, "servidor", None):
        context.servidor.parar()
        context.servidor = None


def before_scenario(context, scenario):
    # Cada escenario empieza sin personas: se crean con nombres y correos únicos.
    context.personas = {}
    context.persona = lambda nombre: context.personas.setdefault(
        nombre, Persona(context.servidor.base, nombre)
    )
    context.usuario = lambda nombre: (
        context.personas[nombre]
        if nombre in context.personas
        else context.persona(nombre).registrarse().entrar()
    )
    context.a_la_vez = a_la_vez
