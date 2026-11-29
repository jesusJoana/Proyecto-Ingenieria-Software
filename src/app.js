/**
 * Aplicación Express de ReFind.
 *
 * createApp(config) monta el servidor, pero no lo arranca: lo arranca
 * src/server.js. Así las pruebas pueden usar la misma aplicación sin abrir
 * un puerto.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import pg from "pg";
import { createSessionMiddleware } from "./session.js";
import { createAuthRouter } from "./auth/routes.js";
import { csrfToken } from "./auth/security.js";
import { createFriendsRouter } from "./friends/routes.js";
import { createPostsRouter } from "./posts/routes.js";
import { createPasswordResetRouter } from "./auth/password-reset-routes.js";
import { createMailer } from "./mail.js";
import { blockLegacyPostPhotos } from "./posts/legacy-photo-privacy.js";
import { createPostsService } from "./posts/service.js";
import { createClaimsRouter } from "./claims/routes.js";
import { createActivityRouter } from "./activity/routes.js";
import { createForumRouter } from "./forum/routes.js";
import { protectAvatars } from "./auth/avatar-privacy.js";
import { CATEGORIES, STATUSES } from "./posts/validation.js";
import { createReverseGeocoder } from "./posts/geocoding.js";

// Carpeta raíz del proyecto, para localizar vistas y recursos.
const root = fileURLToPath(new URL("..", import.meta.url));

/**
 * @param {ReturnType<import('./config.js').readConfig>} config
 * @param {{ mailer?: ReturnType<typeof createMailer> }} [options]
 *   mailer: envío de correos; las pruebas pasan uno falso que guarda los mensajes.
 */
export function createApp(config, { mailer = createMailer(config) } = {}) {
  // Conexiones a PostgreSQL compartidas por toda la aplicación.
  const pool = new pg.Pool({ connectionString: config.DATABASE_URL });

  // Sesiones guardadas en la tabla "session".
  const sessions = createSessionMiddleware({
    secret: config.SESSION_SECRET,
    pool,
    pruneExpired: config.APP_ENV !== "test",
  });

  const app = express();
  app.disable("x-powered-by"); // No revelar que el servidor usa Express.

  // Vistas EJS en la carpeta views/.
  app.set("view engine", "ejs");
  app.set("views", path.join(root, "views"));

  // Leer los datos de los formularios HTML (limitados a 32 KB).
  app.use(express.urlencoded({ extended: false, limit: "32kb" }));

  // Recursos estáticos: Bootstrap desde node_modules y los propios en public/.
  app.use(
    "/vendor/bootstrap",
    express.static(path.join(root, "node_modules", "bootstrap", "dist")),
  );
  app.use(
    "/vendor/leaflet",
    express.static(path.join(root, "node_modules", "leaflet", "dist")),
  );
  app.use(blockLegacyPostPhotos);
  app.use(sessions.middleware);
  app.use(protectAvatars(pool));
  app.use(express.static(path.join(root, "public")));

  // Sesiones de usuario.

  // Dejar disponible en todas las vistas si hay un usuario conectado.
  app.use(async (req, res, next) => {
    res.locals.userId = req.session.userId ?? null;
    res.locals.accountUsername = null;
    res.locals.accountAvatarFilename = null;
    // La portada anónima no crea sesión; el token se necesita allí solo para salir.
    res.locals.csrf = req.session.userId ? csrfToken(req) : null;
    if (req.session.userId) {
      const {
        rows: [account],
      } = await pool.query(
        "SELECT username, avatar_filename FROM users WHERE id = $1",
        [req.session.userId],
      );
      res.locals.accountUsername = account?.username ?? null;
      res.locals.accountAvatarFilename = account?.avatar_filename ?? null;
      res.set("Cache-Control", "no-store");
    }
    next();
  });

  app.use(createAuthRouter(pool));
  app.use(createPasswordResetRouter(pool, mailer));
  app.use(createFriendsRouter(pool));
  app.use(createPostsRouter(pool, config.APP_ENV, { reverseGeocode: createReverseGeocoder(config.GEOCODER_URL) }));
  app.use(createClaimsRouter(pool, config.APP_ENV));
  app.use(createActivityRouter(pool));
  app.use(createForumRouter(pool));

  // Página de inicio.
  app.get("/", async (req, res) => {
    const { posts } = await createPostsService(pool).search({}, 6);
    res.render("index", {
      title: "ReFind",
      posts,
      categories: CATEGORIES,
      statuses: STATUSES,
    });
  });

  // Comprobación de funcionamiento: responde ok si PostgreSQL contesta.
  app.get("/health", async (req, res) => {
    await pool.query("SELECT 1");
    res.json({ status: "ok" });
  });

  // Cualquier otra dirección: página no encontrada.
  app.use((req, res) => {
    res.status(404).render("error", {
      title: "Página no encontrada",
      message: "La página que buscas no existe.",
    });
  });

  // Errores inesperados: se registran en la terminal del servidor y el usuario
  // ve un mensaje genérico, sin detalles internos (requisito 16).
  app.use((error, req, res, next) => {
    console.error(error);
    if (res.headersSent) return next(error);
    res.status(500).render("error", {
      title: "Error inesperado",
      message: "Ha ocurrido un error. Inténtalo de nuevo más tarde.",
    });
  });

  return {
    app,
    pool,
    // Cierra las conexiones y temporizadores al apagar el servidor o terminar las pruebas.
    async close() {
      await sessions.store.close();
      await pool.end();
    },
  };
}
