/* City of Williams — accessible navigation & small enhancements.
   Everything works without JS; JS only adds the mobile toggle and submenus. */
(function () {
  "use strict";
  var doc = document;
  doc.documentElement.classList.add("js");

  // ----- Mobile menu toggle -----
  var toggle = doc.querySelector(".nav-toggle");
  var nav = doc.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
      if (!open) {
        var first = nav.querySelector("a, button");
        if (first) first.focus();
      }
    });
  }

  // ----- Disclosure submenus (WAI-ARIA disclosure pattern) -----
  var subToggles = doc.querySelectorAll(".submenu-toggle");
  function closeAll(except) {
    subToggles.forEach(function (b) {
      if (b !== except) {
        b.setAttribute("aria-expanded", "false");
        var m = doc.getElementById(b.getAttribute("aria-controls"));
        if (m) m.classList.remove("is-open");
      }
    });
  }
  subToggles.forEach(function (btn) {
    var menu = doc.getElementById(btn.getAttribute("aria-controls"));
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      closeAll(btn);
      btn.setAttribute("aria-expanded", String(!open));
      if (menu) menu.classList.toggle("is-open", !open);
    });
  });

  // Escape closes menus and returns focus
  doc.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var openBtn = doc.querySelector('.submenu-toggle[aria-expanded="true"]');
    if (openBtn) { closeAll(); openBtn.focus(); return; }
    if (toggle && toggle.getAttribute("aria-expanded") === "true") {
      toggle.click(); toggle.focus();
    }
  });

  // Click outside closes desktop dropdowns
  doc.addEventListener("click", function (e) {
    if (!e.target.closest(".primary-nav")) closeAll();
  });
  // Focus leaving a dropdown closes it (desktop)
  doc.querySelectorAll(".has-submenu").forEach(function (li) {
    li.addEventListener("focusout", function (e) {
      if (window.matchMedia("(min-width: 960px)").matches && !li.contains(e.relatedTarget)) {
        var b = li.querySelector(".submenu-toggle");
        if (b) { b.setAttribute("aria-expanded", "false"); }
        var m = li.querySelector(".submenu");
        if (m) m.classList.remove("is-open");
      }
    });
  });

  // ----- Dismissible alert (remembered per browser) -----
  var alertBar = doc.querySelector(".alert-bar");
  if (alertBar) {
    var key = "alert-dismissed:" + (alertBar.dataset.alertId || "");
    try { if (localStorage.getItem(key)) alertBar.hidden = true; } catch (err) {}
    var close = alertBar.querySelector(".alert-bar__close");
    if (close) close.addEventListener("click", function () {
      alertBar.hidden = true;
      try { localStorage.setItem(key, "1"); } catch (err) {}
      var main = doc.getElementById("main");
      if (main) main.focus();
    });
  }

  // ----- Accessible contact form validation -----
  var form = doc.querySelector("form[data-validate]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var firstBad = null;
      form.querySelectorAll("[required]").forEach(function (f) {
        var err = doc.getElementById(f.id + "-error");
        var bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
        f.setAttribute("aria-invalid", bad ? "true" : "false");
        if (err) err.hidden = !bad;
        if (bad && !firstBad) firstBad = f;
      });
      var status = doc.getElementById("form-status");
      if (firstBad) { firstBad.focus(); return; }
      if (status) {
        status.hidden = false;
        status.textContent = "Thank you. Your message has been received. City staff typically respond within two business days.";
        status.focus();
      }
      form.reset();
    });
  }

  // Footer year
  var y = doc.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();
