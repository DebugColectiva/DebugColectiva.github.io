/* ==========================================================================
   Debug Colectiva · Teoría de cambio
   Comportamiento de la página teoria-de-cambio.html
   - Pestañas con enlaces directos (#problema, #br-a1, #r1, ...)
   - Limpieza de espacios de imagen cuando falta el archivo
   ========================================================================== */
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tabs = [].slice.call(document.querySelectorAll(".tab"));
  var panels = [].slice.call(document.querySelectorAll(".panel"));
  var list = document.querySelector(".tablist");
  var anchor = document.getElementById("tabs-top");
  var ids = tabs.map(function (t) { return t.dataset.tab; });

  /* ---------- Pestañas ---------- */
  function show(id, userAction) {
    if (ids.indexOf(id) < 0) id = ids[0];
    tabs.forEach(function (t) {
      var on = t.dataset.tab === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      if (on && userAction && list) {
        list.scrollTo({
          left: t.offsetLeft - (list.clientWidth - t.offsetWidth) / 2,
          behavior: reduce ? "auto" : "smooth"
        });
      }
    });
    panels.forEach(function (p) { p.hidden = p.dataset.panel !== id; });
    if (userAction) {
      try { history.replaceState(null, "", "#" + id); } catch (e) { /* sin historial */ }
    }
    return id;
  }

  function scrollToTabs() {
    if (!anchor) return;
    var y = anchor.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }

  function flash(el) {
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
  }

  /* Va a una pestaña y, si se indica, a un elemento dentro de ella. */
  function go(tabId, targetId) {
    show(tabId, true);
    var el = targetId && document.getElementById(targetId);
    if (el) {
      if (el.tagName === "DETAILS") el.open = true;
      el.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
      flash(el);
    } else {
      scrollToTabs();
    }
  }

  /* Abre lo que indique el hash: una pestaña o un elemento de cualquier panel. */
  function openFromHash(userAction) {
    var h = (location.hash || "").slice(1);
    if (!h) { show(ids[0], false); return; }
    if (ids.indexOf(h) >= 0) { show(h, userAction); return; }
    var el = document.getElementById(h);
    var panel = el && el.closest(".panel");
    if (panel) {
      go(panel.dataset.panel, h);
    } else {
      show(ids[0], false);
    }
  }

  document.addEventListener("click", function (e) {
    var jump = e.target.closest && e.target.closest("[data-goto]");
    if (jump) {
      e.preventDefault();
      go(jump.dataset.goto, jump.dataset.focus);
      return;
    }
    var tab = e.target.closest && e.target.closest(".tab");
    if (tab) {
      show(tab.dataset.tab, true);
      scrollToTabs();
    }
  });

  if (list) {
    list.addEventListener("keydown", function (e) {
      var i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
      else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      if (next !== null) {
        e.preventDefault();
        tabs[next].focus();
        show(tabs[next].dataset.tab, true);
      }
    });
  }

  window.addEventListener("hashchange", function () { openFromHash(true); });
  openFromHash(false);

  /* ---------- Espacios de imagen ----------
     Cada espacio tiene un <img>. Si el archivo existe, se ve la imagen.
     Si no existe, se quita el <img> y queda visible el recuadro con la
     indicación de qué imagen poner y con qué medidas. */
  [].slice.call(document.querySelectorAll(".slot img, .avatar img, .brand-logo img")).forEach(function (img) {
    function drop() { if (img.parentNode) img.parentNode.removeChild(img); }
    if (img.complete) {
      if (img.naturalWidth === 0) drop();
    } else {
      img.addEventListener("error", drop, { once: true });
    }
  });

  /* ---------- Año del pie ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
