/* Menu, tabs, dashboard viewer and small arrivals. The page still reads fine if this file fails to load. */
(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- Menu on small screens ---------- */

  const nav = $("#nav");
  const menu = $(".menu");
  const narrow = window.matchMedia("(max-width: 1000px)");
  const fold = (closed) => {
    nav.classList.toggle("folded", closed);
    menu.setAttribute("aria-expanded", String(!closed));
  };
  const setMenu = () => {
    menu.hidden = !narrow.matches;
    fold(true);
  };
  setMenu();
  narrow.addEventListener("change", setMenu);
  menu.addEventListener("click", () => fold(menu.getAttribute("aria-expanded") === "true"));
  nav.addEventListener("click", (e) => e.target.closest("a") && fold(true));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      fold(true);
      menu.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".site-head")) fold(true);
  });

  /* ---------- Tabs ---------- */

  const groups = $$("[data-tabs]").map((root) => {
    const panels = $$("[data-tab]", root);
    const list = document.createElement("div");
    list.className = "tablist";
    list.setAttribute("role", "tablist");
    list.setAttribute("aria-label", root.dataset.label);
    const always = root.dataset.tabs === "always";
    if (!always) list.setAttribute("aria-orientation", "vertical");

    const buttons = panels.map((panel) => {
      const b = document.createElement("button");
      b.type = "button";
      b.id = `tab-${panel.id}`;
      b.setAttribute("role", "tab");
      b.setAttribute("aria-controls", panel.id);
      b.textContent = panel.dataset.tab;
      b.addEventListener("click", () => select(panel.id));
      list.append(b);
      return b;
    });
    const line = document.createElement("span");
    if (always) {
      line.className = "tab-line";
      list.append(line);
    }

    let current = panels[0].id;
    let on = false;
    let drawn = false; // the line under the open tab is placed once the page has been laid out

    const placeLine = () => {
      drawn = true;
      const b = buttons[panels.findIndex((p) => p.id === current)];
      line.style.left = b.offsetLeft + "px";
      line.style.width = b.offsetWidth + "px";
    };

    function select(id) {
      current = id;
      if (!on) return;
      panels.forEach((p, i) => {
        const yes = p.id === id;
        p.hidden = !yes;
        buttons[i].setAttribute("aria-selected", String(yes));
        buttons[i].tabIndex = yes ? 0 : -1;
      });
      if (always && drawn) placeLine();
      root.dispatchEvent(new Event("tabchange"));
    }

    function turn(state) {
      if (state === on) return;
      on = state;
      root.classList.toggle("on", on);
      panels.forEach((p, i) => {
        const heading = $(":scope > h2", p); // the tab itself is the title now
        if (heading) heading.classList.toggle("sr-only", on);
        if (on) {
          p.setAttribute("role", "tabpanel");
          p.setAttribute("aria-labelledby", buttons[i].id);
        } else {
          p.removeAttribute("role");
          p.removeAttribute("aria-labelledby");
          p.hidden = false;
        }
      });
      if (on) {
        root.prepend(list);
        select(current);
      } else {
        list.remove();
      }
    }

    list.addEventListener("keydown", (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      const n = panels.length;
      const i = panels.findIndex((p) => p.id === current);
      const next = step ? (i + step + n) % n : e.key === "Home" ? 0 : e.key === "End" ? n - 1 : null;
      if (next === null) return;
      e.preventDefault();
      select(panels[next].id);
      buttons[next].focus();
    });

    if (always) {
      turn(true);
      new ResizeObserver(placeLine).observe(list);
    } else {
      const wide = window.matchMedia("(min-width: 1001px)");
      const sync = () => turn(wide.matches);
      sync();
      wide.addEventListener("change", sync);
    }
    return { root, panels, select, get current() { return current; } };
  });

  // A link to something inside a closed tab opens that tab first
  const openFor = (hash) => {
    const target = hash.length > 1 && document.getElementById(hash.slice(1));
    if (!target) return null;
    for (const g of groups) {
      const panel = g.panels.find((p) => p.contains(target));
      if (panel) g.select(panel.id);
    }
    return target;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) openFor(a.hash);
  });
  window.addEventListener("hashchange", () => openFor(location.hash));
  if (location.hash) {
    const target = openFor(location.hash);
    if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant", block: "start" }));
  }

  /* ---------- Mark the current section in the menu ---------- */

  const links = new Map($$('#nav a[href^="#"]').map((a) => [a.hash.slice(1), a]));
  const background = groups.find((g) => g.root.closest("#background"));
  const areas = [["work"], ["projects"], ["dashboards", "projects"], ["skills"], ["background"], ["contact"]];
  let here = null;
  const mark = () => {
    const y = window.innerHeight * 0.4;
    let found = null;
    for (const [id, as] of areas) {
      const start = id === "contact" ? $(".dusk") : document.getElementById(id); // the sunset belongs to Contact
      if (start.getBoundingClientRect().top <= y) found = as || id;
    }
    if (found === "background") found = background.current === "certificates" ? "certificates" : "experience";
    if (found === here) return;
    here = found;
    links.forEach((a, id) => (id === here ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  let queued = false;
  window.addEventListener("scroll", () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; mark(); });
  }, { passive: true });
  background.root.addEventListener("tabchange", () => here && mark());
  setTimeout(mark, 300);

  /* ---------- Pictures and charts come alive the first time you reach them ---------- */

  if ("IntersectionObserver" in window && !calm.matches) {
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e) => {
        e.target.classList.remove("waiting");
        seen.unobserve(e.target);
      });
    }, { threshold: 0.3 });
    $$("[data-arrive]").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) return; // already in view: leave it alone
      el.classList.add("waiting");
      seen.observe(el);
    });
  }

  /* ---------- Resume links appear only when the file is really there ---------- */

  const resumeLinks = $$("[data-resume]");
  if (resumeLinks.length && location.protocol.startsWith("http")) {
    fetch(resumeLinks[0].href, { method: "HEAD" })
      .then((r) => {
        const isPdf = (r.headers.get("content-type") || "").includes("pdf");
        if (r.ok && isPdf) resumeLinks.forEach((a) => (a.hidden = false));
      })
      .catch(() => {});
  }

  /* ---------- Copy the email address ---------- */

  const copy = $("[data-copy]");
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    const label = copy.textContent;
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.textContent = "Address copied";
      } catch {
        copy.textContent = "Couldn’t copy, please select it";
      }
      setTimeout(() => (copy.textContent = label), 2500);
    });
  }

  /* ---------- Dashboards open full size. Without this, the links open the image itself. ---------- */

  const viewer = $(".viewer");
  if (viewer && viewer.showModal) {
    const image = viewer.appendChild(document.createElement("img"));
    $$(".shot").forEach((link) => {
      link.addEventListener("click", (e) => {
        if (e.ctrlKey || e.metaKey || e.shiftKey) return; // let people open a new tab
        e.preventDefault();
        image.src = link.href;
        image.alt = $("img", link).alt;
        $("#viewer-title").textContent = link.closest("[data-tab]").dataset.tab;
        viewer.showModal();
      });
    });
    $("[data-close]", viewer).addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (e) => {
      if (e.target === viewer) viewer.close(); // click outside the picture
    });
    viewer.addEventListener("close", () => image.removeAttribute("src"));
  }
})();
