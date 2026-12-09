"""
Prepara ReFind para las pruebas de aceptación con Behave.

Behave prueba ReFind desde fuera, como un usuario:
- Antes de empezar arranca ReFind en el entorno e2e (node src/server.js e2e, base
  refind_e2e) y espera a que responda en /health. Al terminar lo para.
- Cada persona de un escenario es una sesión HTTP propia (requests.Session): abre
  formularios, toma su token CSRF y los envía, igual que haría un navegador.
- En e2e el correo está en modo console: ReFind escribe cada correo en su salida.
  Behave guarda esa salida para leer de ahí el enlace de recuperación.

Del archivo .env.e2e solo se lee PORT; nunca se leen ni muestran secretos.
"""
import re
import subprocess
import threading
import time
import uuid
from pathlib import Path
from urllib.parse import urlparse

import requests

ROOT = Path(__file__).resolve().parent.parent
CSRF = re.compile(r'name="_csrf" value="([^"]+)"')
LINK = re.compile(r"https?://\S+/restablecer-contrasena/[0-9a-f]{64}")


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

    def enviar(self, ruta, datos, formulario=None):
        """Abre el formulario (por defecto, la misma ruta), toma su CSRF y lo envía."""
        pagina = self.abrir(formulario or ruta)
        token = CSRF.search(pagina.text)
        assert token, f"No hay formulario con CSRF en {formulario or ruta}"
        return self.http.post(self.base + ruta, data={**datos, "_csrf": token.group(1)})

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


def before_all(context):
    context.servidor = Servidor(leer_puerto())
    context.servidor.arrancar()


def after_all(context):
    if hasattr(context, "servidor"):
        context.servidor.parar()


def before_scenario(context, scenario):
    # Cada escenario empieza sin personas: se crean con nombres y correos únicos.
    context.personas = {}
    context.persona = lambda nombre: context.personas.setdefault(
        nombre, Persona(context.servidor.base, nombre)
    )
