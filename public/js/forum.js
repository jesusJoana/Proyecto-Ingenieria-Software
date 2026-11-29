(() => {
  const forum = document.querySelector("[data-forum]");
  if (!forum) return;
  const status = forum.querySelector("[data-forum-status]"),
    news = forum.querySelector("[data-news]");
  let latest = forum.dataset.latest,
    busyNews = false;
  async function get(url) {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok)
      throw new Error(
        response.status === 401
          ? "Tu sesión ha caducado. Vuelve a iniciar sesión."
          : "No se ha podido cargar el foro. Inténtalo de nuevo.",
      );
    return response.json();
  }
  function insert(list, html, descending = false) {
    const template = document.createElement("template");
    template.innerHTML = html;
    for (const el of [...template.content.children]) {
      if (el.dataset.message && document.getElementById(el.id)) continue;
      const before = [...list.children].find(
        (x) =>
          x.dataset.message &&
          (descending
            ? BigInt(x.dataset.message) < BigInt(el.dataset.message)
            : BigInt(x.dataset.message) > BigInt(el.dataset.message)),
      );
      list.insertBefore(el, before ?? null);
    }
  }
  function more(panel, next) {
    panel.dataset.loaded = "true";
    panel.dataset.next = next ?? "";
    const button = panel.querySelector("[data-more-replies]");
    button.hidden = !next;
  }
  async function replies(panel, after = null) {
    const data = await get(
      "/foro/hilo/" +
        panel.dataset.thread +
        "/respuestas" +
        (after ? "?after=" + after : ""),
    );
    insert(panel.querySelector("[data-reply-list]"), data.html);
    more(panel, data.next);
  }
  const initial = forum.querySelector("[data-initial-replies]");
  if (initial) {
    const panel = document.getElementById(
      "respuestas-" + initial.dataset.threadId,
    );
    panel.hidden = false;
    panel.querySelector("[data-reply-list]").append(...initial.childNodes);
    more(panel, initial.dataset.next);
    forum.querySelector("[data-replies]").setAttribute("aria-expanded", "true");
    initial.remove();
    if (forum.dataset.focus) {
      const target = document.getElementById("mensaje-" + forum.dataset.focus);
      target?.classList.add("forum-highlight");
      target?.scrollIntoView({ block: "center" });
    }
  }
  forum.addEventListener("click", async (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const isLoad = button.matches(
      "[data-replies],[data-more-replies],[data-more-comments],[data-news]",
    );
    if (!isLoad) return;
    button.disabled = true;
    status.textContent = "";
    try {
      if (button.matches("[data-replies]")) {
        const panel = document.getElementById(
          "respuestas-" + button.dataset.replies,
        );
        if (!panel.dataset.loaded) await replies(panel);
        panel.hidden = !panel.hidden;
        button.setAttribute("aria-expanded", String(!panel.hidden));
      } else if (button.matches("[data-more-replies]")) {
        const panel = button.closest("[data-thread]");
        await replies(panel, panel.dataset.next);
      } else {
        const refresh = button.matches("[data-news]");
        if (refresh && busyNews) return;
        busyNews = refresh;
        // Añadir nodos mantiene formularios y borradores existentes.
        const anchor = [...forum.querySelectorAll("[data-message]")].find(
          (x) => x.getBoundingClientRect().bottom > 100,
        );
        const top = anchor?.getBoundingClientRect().top;
        const data = await get(
          "/foro/comentarios" +
            (!refresh && button.dataset.before
              ? "?before=" + button.dataset.before
              : ""),
        );
        if (!initial)
          insert(forum.querySelector("[data-comments]"), data.html, true);
        if (refresh) {
          for (const panel of forum.querySelectorAll("[data-thread]")) {
            if (panel.hidden) continue;
            // Si aún quedan páginas, el botón sigue llevando a la siguiente; no se saltan respuestas.
            if (!panel.dataset.next) {
              const last = panel.querySelector(
                "[data-reply-list] > [data-message]:last-of-type",
              );
              await replies(panel, last?.dataset.message ?? null);
            }
          }
          for (const open of forum.querySelectorAll("[data-replies]")) {
            const m = await get("/foro/mensajes/" + open.dataset.replies);
            open.querySelector("[data-count]").textContent = m.reply_count;
          }
          latest = data.latest;
          news.hidden = true;
        }
        let load = forum.querySelector("[data-more-comments]");
        if (!initial) {
          if (!load && data.next) {
            load = document.createElement("button");
            load.type = "button";
            load.className = "btn btn-outline-secondary";
            load.dataset.moreComments = "";
            load.textContent = "Cargar más";
            forum.append(load);
          }
          if (load) {
            load.dataset.before = data.next ?? "";
            load.hidden = !data.next;
          }
        }
        if (forum.querySelector("[data-comments] > article"))
          forum.querySelector("[data-forum-empty]")?.remove();
        if (anchor && top !== undefined)
          window.scrollBy(0, anchor.getBoundingClientRect().top - top);
      }
    } catch (e) {
      status.textContent = e.message;
    } finally {
      button.disabled = false;
      busyNews = false;
    }
  });
  forum.addEventListener("submit", async (event) => {
    const form = event.target,
      textarea = form.querySelector("textarea");
    if (textarea && !textarea.value.trim()) {
      event.preventDefault();
      textarea.setCustomValidity("El mensaje no puede contener solo espacios.");
      textarea.reportValidity();
      return;
    }
    if (!form.matches("[data-vote]")) return;
    event.preventDefault();
    const buttons = [...form.querySelectorAll("button")];
    buttons.forEach((b) => (b.disabled = true));
    try {
      const data = new URLSearchParams(new FormData(form));
      data.set("value", event.submitter.value);
      const response = await fetch(form.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: data,
      });
      const result = await response
        .json()
        .catch(() => ({
          error: "Vuelve a iniciar sesión e inténtalo de nuevo.",
        }));
      if (!response.ok) throw new Error(result.error);
      for (const b of buttons) {
        const v = Number(b.dataset.value);
        b.value = result.own_vote === v ? "0" : String(v);
        b.setAttribute("aria-pressed", String(result.own_vote === v));
        b.querySelector("span").textContent =
          v === 1 ? result.likes : result.dislikes;
      }
      status.textContent = "";
    } catch (e) {
      status.textContent = e.message;
    } finally {
      buttons.forEach((b) => (b.disabled = false));
    }
  });
  forum.addEventListener("input", (event) => {
    if (event.target.matches("textarea")) event.target.setCustomValidity("");
  });
  async function poll() {
    if (document.hidden) return;
    try {
      const data = await get("/foro/novedades");
      news.hidden = data.latest === latest;
    } catch {
      /* Reintentar sin interrumpir la escritura. */
    }
  }
  const timer = setInterval(poll, 15000);
  window.addEventListener("pagehide", () => clearInterval(timer), {
    once: true,
  });
})();
