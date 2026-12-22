/* =============================================================
   Jubin Institute of Ayurved Nursing — vanilla JS, no dependencies.
   Each feature is guard-claused so a missing element never breaks the rest.
   ============================================================= */
(function () {
  "use strict";

  /* ---------- CONFIG ----------
     LEAD_ENDPOINT: paste the Google Apps Script web-app URL here once it is set up
     (see docs-jubin-ayurvedic-nursing-institute/04-lead-form.md). While it is empty
     the form runs in demo mode: it validates, logs the lead to the console and shows
     the thank-you screen without sending anything. */
  var CONFIG = {
    LEAD_ENDPOINT: "",
    WHATSAPP_NUMBER: "919001357335",
    INSTITUTE: "Jubin Institute of Ayurved Nursing"
  };

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- mobile navigation ---------- */
  function initMobileNav() {
    var toggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    function close() {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    }
    function open() {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) close();
      else open();
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        close();
        toggle.focus();
      }
    });
    var mq = window.matchMedia("(min-width: 981px)");
    (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function () {
      if (mq.matches) close();
    });
  }

  /* ---------- compact header on scroll ---------- */
  function initHeaderScroll() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var ticking = false;
    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  /* ---------- smooth in-page anchor scrolling ---------- */
  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');
    if (!links.length) return;
    links.forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        var target = document.getElementById(id.slice(1));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
        if (typeof target.focus === "function") {
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
        }
      });
    });
  }

  /* ---------- scroll reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- count-up statistics ---------- */
  function initCountUp() {
    var nums = document.querySelectorAll(".stat__num[data-count]");
    if (!nums.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) return;

    function run(el) {
      var target = parseFloat(el.getAttribute("data-count")) || 0;
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      // Years (e.g. 2025) count up from a nearby value instead of zero.
      var from = target > 1900 ? target - 25 : 0;
      var duration = 1500;
      var start = null;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = prefix + Math.round(from + (target - from) * eased) + suffix;
        if (p < 1) window.requestAnimationFrame(step);
        else el.textContent = prefix + target + suffix;
      }
      window.requestAnimationFrame(step);
    }

    nums.forEach(function (el) {
      var t = parseFloat(el.getAttribute("data-count")) || 0;
      el.textContent = (el.getAttribute("data-prefix") || "") + (t > 1900 ? t - 25 : 0) + (el.getAttribute("data-suffix") || "");
    });

    var io = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          run(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- enquiry drawer ---------- */
  var drawerApi = null;

  function initDrawer() {
    var drawer = document.getElementById("enquiry-drawer");
    var backdrop = document.querySelector(".drawer-backdrop");
    if (!drawer || !backdrop) return;
    var lastFocus = null;
    var courseSelect = document.getElementById("f-course");

    function focusables() {
      return Array.prototype.filter.call(
        drawer.querySelectorAll('a[href], button:not([disabled]), input:not([type="hidden"]):not([tabindex="-1"]), select, textarea'),
        function (el) { return el.offsetParent !== null; }
      );
    }

    function open(course) {
      lastFocus = document.activeElement;
      if (course && courseSelect) {
        for (var i = 0; i < courseSelect.options.length; i++) {
          if (courseSelect.options[i].text === course) { courseSelect.selectedIndex = i; break; }
        }
      }
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
      window.setTimeout(function () {
        var first = document.getElementById("f-name");
        var success = document.getElementById("enquiry-success");
        if (success && !success.hidden) {
          var t = document.getElementById("success-title");
          if (t) t.focus();
        } else if (first) {
          first.focus();
        }
      }, reduceMotion ? 0 : 320);
    }

    function close() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-apply]");
      if (trigger) {
        e.preventDefault();
        open(trigger.getAttribute("data-course"));
        return;
      }
      if (e.target.closest("[data-drawer-close]")) {
        e.preventDefault();
        close();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!drawer.classList.contains("is-open")) return;
      if (e.key === "Escape") { close(); return; }
      if (e.key === "Tab") {
        var f = focusables();
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // Open straight away when the URL asks for it: ...#apply-now or ?apply=1
    if (window.location.hash === "#apply-now" || /[?&]apply=1/.test(window.location.search)) {
      open();
    }

    drawerApi = { open: open, close: close };
  }

  /* ---------- enquiry form ---------- */
  function initEnquiryForm() {
    var form = document.getElementById("enquiry-form");
    if (!form) return;
    var success = document.getElementById("enquiry-success");
    var status = document.getElementById("form-status");
    var submit = document.getElementById("enquiry-submit");
    var consentWrap = document.getElementById("consent-wrap");
    // Read inputs via form.elements: on the form itself, ".name" is the form's own name attribute.
    var F = form.elements;

    function setError(input, msg) {
      var field = input.closest(".field");
      if (!field) return;
      var out = field.querySelector(".field__error");
      field.classList.toggle("has-error", !!msg);
      input.setAttribute("aria-invalid", msg ? "true" : "false");
      if (out) out.textContent = msg || "";
    }

    function cleanPhone(v) {
      var d = String(v || "").replace(/\D/g, "");
      if (d.length === 12 && d.indexOf("91") === 0) d = d.slice(2);
      if (d.length === 11 && d.charAt(0) === "0") d = d.slice(1);
      return d;
    }

    function validate() {
      var ok = true;
      var name = F.name.value.trim();
      var phone = cleanPhone(F.phone.value);
      var email = F.email.value.trim();
      var course = F.course.value;

      if (name.length < 2) { setError(F.name, "Please enter your full name."); ok = false; }
      else setError(F.name, "");

      if (!/^[6-9]\d{9}$/.test(phone)) { setError(F.phone, "Please enter a valid 10-digit mobile number."); ok = false; }
      else setError(F.phone, "");

      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError(F.email, "Please enter a valid email, or leave it blank."); ok = false; }
      else setError(F.email, "");

      if (!course) { setError(F.course, "Please select a course."); ok = false; }
      else setError(F.course, "");

      var consent = F.consent.checked;
      if (consentWrap) consentWrap.classList.toggle("has-error", !consent);
      if (!consent) ok = false;

      return ok;
    }

    function utm() {
      var out = {};
      try {
        var p = new URLSearchParams(window.location.search);
        ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"].forEach(function (k) {
          if (p.get(k)) out[k] = p.get(k);
        });
      } catch (err) { /* older browsers: skip */ }
      return out;
    }

    function showSuccess(lead) {
      form.hidden = true;
      if (!success) return;
      success.hidden = false;
      var first = lead.name.split(" ")[0];
      var msg = document.getElementById("success-msg");
      if (msg) msg.textContent = "Thank you, " + first + ". Our admission team will call you on +91 " + lead.phone + " shortly.";
      var wa = document.getElementById("success-wa");
      if (wa) {
        var text = "Hello, I am " + lead.name + ". I just sent an enquiry on your website for " +
          lead.course + ". Please share admission details.";
        wa.href = "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
      }
      var t = document.getElementById("success-title");
      if (t) t.focus();
    }

    // Live re-validation once the user has tried to submit
    var tried = false;
    form.addEventListener("input", function () { if (tried) validate(); });
    form.addEventListener("change", function () { if (tried) validate(); });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      tried = true;
      if (status) status.textContent = "";

      // Bots fill the hidden honeypot field: pretend success, send nothing.
      if (F.website && F.website.value) { showSuccess({ name: "there", phone: "", course: "" }); return; }

      if (!validate()) {
        var bad = form.querySelector('[aria-invalid="true"]') || (F.consent.checked ? null : F.consent);
        if (bad) bad.focus();
        return;
      }

      var lead = {
        name: F.name.value.trim(),
        phone: cleanPhone(F.phone.value),
        email: F.email.value.trim(),
        course: F.course.value,
        city: F.city.value.trim(),
        stream: F.stream.value,
        message: F.message.value.trim(),
        consent: "yes",
        page: window.location.href.split("#")[0],
        referrer: document.referrer || "",
        submitted_at: new Date().toISOString(),
        institute: CONFIG.INSTITUTE
      };
      var u = utm();
      for (var k in u) if (Object.prototype.hasOwnProperty.call(u, k)) lead[k] = u[k];

      if (!CONFIG.LEAD_ENDPOINT) {
        // Demo mode: nothing is sent anywhere yet.
        if (window.console) console.info("[demo] enquiry captured (not sent):", lead);
        showSuccess(lead);
        return;
      }

      submit.disabled = true;
      var label = submit.firstChild.nodeValue;
      submit.firstChild.nodeValue = "Sending… ";

      // Apps Script web apps accept a simple text/plain POST without a CORS preflight.
      fetch(CONFIG.LEAD_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(lead)
      }).then(function () {
        showSuccess(lead);
      }).catch(function () {
        if (status) status.textContent = "Sorry, we could not send your enquiry. Please call +91 90013 57335 or try again.";
      }).then(function () {
        submit.disabled = false;
        submit.firstChild.nodeValue = label;
      });
    });

    // Reset the form when the drawer is reopened after a successful submission
    document.addEventListener("click", function (e) {
      if (!e.target.closest("[data-apply]")) return;
      if (success && !success.hidden) {
        form.reset();
        tried = false;
        form.querySelectorAll(".has-error").forEach(function (el) { el.classList.remove("has-error"); });
        form.hidden = false;
        success.hidden = true;
      }
    }, true);
  }

  /* ---------- hero slider ----------
     Cross-fades .hero-slide elements on a loop. The outgoing slide keeps class
     is-leaving until the fade ends, so it stays visible underneath (no dark dip) and
     its zoom animation does not jump. Pauses while the tab is hidden; with reduced
     motion there is no autoplay, only the dots. */
  function initHeroSlider() {
    var root = document.querySelector("[data-hero-slider]");
    if (!root) return;
    var slides = root.querySelectorAll(".hero-slide");
    var dots = root.querySelectorAll(".hero-dot");
    if (slides.length < 2) return;

    var INTERVAL = 6000, FADE = 1200;
    var current = 0, timer = null, leaveTimer = null;

    function show(next) {
      if (next === current) return;
      var prev = slides[current];
      window.clearTimeout(leaveTimer);
      slides.forEach(function (s) { s.classList.remove("is-leaving"); });
      prev.classList.remove("is-active");
      prev.classList.add("is-leaving");
      slides[next].classList.add("is-active");
      leaveTimer = window.setTimeout(function () { prev.classList.remove("is-leaving"); }, FADE);
      dots.forEach(function (d, i) {
        if (i === next) d.setAttribute("aria-current", "true");
        else d.removeAttribute("aria-current");
      });
      current = next;
    }

    function stop() { window.clearInterval(timer); timer = null; }
    function start() {
      if (reduceMotion || timer) return;
      timer = window.setInterval(function () { show((current + 1) % slides.length); }, INTERVAL);
    }

    dots.forEach(function (dot, i) {
      dot.addEventListener("click", function () { stop(); show(i); start(); });
    });
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  /* ---------- footer year ---------- */
  function initYear() {
    var el = document.querySelector("[data-year]");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------- boot ---------- */
  function init() {
    initMobileNav();
    initHeaderScroll();
    initHeroSlider();
    initSmoothScroll();
    initReveal();
    initCountUp();
    initDrawer();
    initEnquiryForm();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
