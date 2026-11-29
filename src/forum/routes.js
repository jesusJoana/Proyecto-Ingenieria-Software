import { Router } from "express";
import { randomUUID } from "node:crypto";
import { requireAuth } from "../session.js";
import { verifyCsrf } from "../auth/security.js";
import { createForumService } from "./service.js";
import { ForumError, id, revision, vote } from "./validation.js";
export function createForumRouter(pool) {
  const router = Router(),
    service = createForumService(pool);
  router.use("/foro", requireAuth, (req, res, next) => {
    res.set("Cache-Control", "private, no-store");
    res.locals.newKey = randomUUID;
    next();
  });
  const renderFragment = (res, items) =>
    new Promise((resolve, reject) =>
      res.render("partials/forum-items", { items }, (error, html) =>
        error ? reject(error) : resolve(html),
      ),
    );
  router.get("/foro", async (req, res) => {
    const latest = await service.latest(),
      result = await service.list(req.session.userId);
    res.render("forum", {
      title: "Foro de la comunidad",
      ...result,
      latest,
      root: null,
      replies: null,
      focus: null,
    });
  });
  router.get("/foro/comentarios", async (req, res) => {
    const latest = await service.latest(),
      result = await service.list(req.session.userId, req.query.before ?? null);
    res.json({
      html: await renderFragment(res, result.items),
      next: result.next,
      latest,
    });
  });
  router.get("/foro/novedades", async (req, res) =>
    res.json({ latest: await service.latest() }),
  );
  router.get("/foro/hilo/:id", async (req, res) => {
    const latest = await service.latest();
    const root = await service.get(req.session.userId, req.params.id);
    if (root.root_id)
      return res.redirect(
        303,
        `/foro/hilo/${root.root_id}?focus=${root.id}#mensaje-${root.id}`,
      );
    const replies = await service.replies(
      req.session.userId,
      root.id,
      null,
      req.query.focus ?? null,
    );
    res.render("forum", {
      title: "Conversación del foro",
      items: [root],
      next: null,
      latest,
      root,
      replies,
      focus: req.query.focus ?? null,
    });
  });
  router.get("/foro/hilo/:id/respuestas", async (req, res) => {
    const result = await service.replies(
      req.session.userId,
      req.params.id,
      req.query.after ?? null,
    );
    res.json({
      html: await renderFragment(res, result.items),
      next: result.next,
    });
  });
  router.get("/foro/mensajes/:id", async (req, res) =>
    res.json(await service.get(req.session.userId, req.params.id)),
  );
  router.use("/foro", (req, res, next) => {
    if (req.method === "POST" && !req.is("application/x-www-form-urlencoded"))
      return res
        .status(415)
        .render("error", {
          title: "Solo texto",
          message: "El foro no admite fotografías ni archivos adjuntos.",
        });
    next();
  });
  router.post("/foro/comentarios", verifyCsrf, async (req, res) => {
    const allowed = ["body", "parent", "request_key", "_csrf"];
    if (Object.keys(req.body).some((k) => !allowed.includes(k)))
      throw new ForumError(422, "El foro solo admite texto.");
    const m = await service.create(
      req.session.userId,
      req.body.body,
      req.body.parent || null,
      req.body.request_key,
    );
    res.redirect(
      303,
      `/foro/hilo/${m.root_id ?? m.id}${m.root_id ? "?focus=" + m.id : ""}#mensaje-${m.id}`,
    );
  });
  router.post("/foro/:id/:action", verifyCsrf, async (req, res) => {
    const messageId = id(req.params.id),
      expected = revision(req.body.revision);
    let m;
    if (req.params.action === "editar")
      m = await service.edit(
        req.session.userId,
        messageId,
        req.body.body,
        expected,
      );
    else if (req.params.action === "eliminar")
      m = await service.remove(req.session.userId, messageId, expected);
    else if (req.params.action === "valorar") {
      m = await service.vote(
        req.session.userId,
        messageId,
        vote(req.body.value),
        expected,
      );
      if (req.get("Accept") === "application/json")
        return res.json(await service.get(req.session.userId, m.id));
    } else throw new ForumError(404, "Acción no encontrada.");
    res.redirect(
      303,
      `/foro/hilo/${m.root_id ?? m.id}${m.root_id ? "?focus=" + m.id : ""}#mensaje-${m.id}`,
    );
  });
  router.use((error, req, res, next) => {
    if (!(error instanceof ForumError)) return next(error);
    if (req.get("Accept") === "application/json")
      return res.status(error.status).json({ error: error.message });
    res
      .status(error.status)
      .render("error", {
        title: "No se ha podido completar la acción",
        message: error.message,
      });
  });
  return router;
}
