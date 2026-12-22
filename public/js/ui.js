(() => {
  // <stdin>
  var all = (root, sel) => [...root.querySelectorAll(sel)];
  var behaviours = {};
  behaviours["theme-switch"] = (btn) => {
    const sync = () => btn.setAttribute("aria-pressed", String(document.documentElement.classList.contains("dark")));
    sync();
    btn.addEventListener("click", () => {
      const dark = !document.documentElement.classList.contains("dark");
      document.documentElement.classList.toggle("dark", dark);
      try {
        localStorage.setItem("theme", dark ? "dark" : "light");
      } catch {
      }
      sync();
    });
  };
  behaviours["code-copy"] = (root) => {
    const label = root.dataset.copyLabel || "Copy";
    const done = root.dataset.copiedLabel || "Copied";
    all(root, "div.highlight").forEach((box) => {
      const pre = box.querySelector("pre");
      if (!pre) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "code-copy";
      b.textContent = label;
      b.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(pre.innerText);
        } catch {
        }
        b.textContent = done;
        b.setAttribute("aria-live", "polite");
        setTimeout(() => b.textContent = label, 1600);
      });
      box.classList.add("relative");
      box.append(b);
    });
  };
  behaviours.dialog = (dlg) => {
    all(document, `[data-dialog-open="${dlg.id}"]`).forEach((b) => b.addEventListener("click", () => dlg.showModal()));
    all(dlg, "[data-dialog-close]").forEach((b) => b.addEventListener("click", () => dlg.close()));
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close();
    });
  };
  behaviours.search = (root) => {
    const input = root.querySelector("[data-search-input]");
    const status = root.querySelector("[data-search-status]");
    const list = root.querySelector("[data-search-results]");
    const tpl = root.querySelector("template[data-search-item]");
    const d = root.dataset;
    const norm = (s) => (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    let index = null;
    const load = () => index ?? (index = fetch(d.index).then((r) => r.json()).then((items) => items.map((it) => ({ ...it, t: norm(it.title), b: norm([it.tags.join(" "), it.summary, it.text].join(" ")) }))));
    const run = async () => {
      const q2 = input.value.trim();
      const url = new URL(location.href);
      q2 ? url.searchParams.set("q", q2) : url.searchParams.delete("q");
      history.replaceState(null, "", url);
      list.replaceChildren();
      if (!q2) return;
      const words = norm(q2).split(/\s+/);
      const hits = (await load()).map((it) => ({ it, score: words.every((w) => it.t.includes(w) || it.b.includes(w)) ? words.filter((w) => it.t.includes(w)).length + 1 : 0 })).filter((h) => h.score).sort((a, b) => b.score - a.score);
      const say = (tmpl) => tmpl.replace("{q}", q2).replace("{n}", hits.length);
      status.textContent = hits.length ? say(hits.length === 1 ? d.countOne : d.countOther) : say(d.none);
      for (const { it } of hits) {
        const li = tpl.content.cloneNode(true);
        const a = li.querySelector('[data-f="title"]');
        a.href = it.url;
        a.textContent = it.title;
        li.querySelector('[data-f="meta"]').textContent = [it.date, ...it.tags].join(" \xB7 ");
        li.querySelector('[data-f="summary"]').textContent = it.summary;
        list.append(li);
      }
    };
    let timer;
    input.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(run, 150);
    });
    input.form.addEventListener("submit", (e) => {
      e.preventDefault();
      run();
    });
    const q = new URLSearchParams(location.search).get("q");
    if (q) {
      input.value = q;
      run();
    }
  };
  var init = () => all(document, "[data-ui]").reverse().forEach((el) => el.dataset.ui.split(" ").forEach((b) => behaviours[b]?.(el)));
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
