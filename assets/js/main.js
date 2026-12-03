/* ==========================================================================
   main.js  -  Runs on EVERY page.
   What it does:
     1. Helpers (safe text, links)
     2. Page loader + smooth page change
     3. Header and footer (built from data.js, so they are the same everywhere)
     4. Search (services, skills, FAQ, sections)
     5. FAQ accordion
     6. Query form (WhatsApp + email + web form)
     7. Scroll reveal and photo fallback
   Other files:  home.js (home page only)   service-page.js (service pages only)
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA;
  var S = D.SITE;
  var BASE = document.body.getAttribute("data-base") || "";   // "" on home, "../" inside /services

  /* ---------- 1. Helpers ---------- */

  // Make text safe before it goes into HTML
  function esc(text) {
    return String(text == null ? "" : text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function serviceUrl(slug) { return BASE + "services/" + slug + ".html"; }
  function homeUrl(hash) { return BASE + "index.html" + (hash || ""); }
  function waUrl(text) { return "https://wa.me/" + S.whatsappNumber + "?text=" + encodeURIComponent(text || "Hello Ajay, I want to talk about a project."); }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  /* ---------- 2. Page loader + smooth page change ---------- */
  var loaderStart = Date.now();
  function hideLoader() {
    var loader = $("#page-loader");
    if (!loader) return;
    // keep it visible for at least 700ms so the animation can be seen
    var wait = Math.max(0, 700 - (Date.now() - loaderStart));
    setTimeout(function () { loader.classList.add("done"); }, wait);
  }
  window.addEventListener("load", hideLoader);
  window.addEventListener("pageshow", function (e) { if (e.persisted) hideLoader(); }); // back button

  // Show the loader again when going to another page of this site
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    var samePage = url.pathname === location.pathname;
    if (url.origin !== location.origin || samePage || !/\.html$|\/$/.test(url.pathname)) return;
    e.preventDefault();
    var loader = $("#page-loader");
    if (loader) { loader.classList.remove("done"); loaderStart = Date.now(); }
    setTimeout(function () { location.href = a.href; }, 280);
  });

  /* ---------- 3. Header and footer ---------- */
  function buildHeader() {
    var el = $("#site-header");
    if (!el) return;
    var here = document.body.getAttribute("data-page") || "";
    el.outerHTML =
      '<header class="site-header"><div class="wrap">' +
      '<a class="logo" href="' + homeUrl("") + '" aria-label="' + esc(S.name) + ' home"><span class="logo-mark">AS</span>' + esc(S.name) + "</a>" +
      '<nav class="nav" id="nav" aria-label="Main">' +
      '<a href="' + homeUrl("#services") + '"' + (here === "service" ? ' aria-current="page"' : "") + ">Services</a>" +
      '<a href="' + homeUrl("#about") + '">About</a>' +
      '<a href="' + homeUrl("#skills") + '">Skills</a>' +
      '<a href="' + homeUrl("#projects") + '">Projects</a>' +
      '<a href="' + homeUrl("#process") + '">How I work</a>' +
      '<a href="' + homeUrl("#faq") + '">FAQ</a>' +
      '<a href="' + homeUrl("#contact") + '">Contact</a>' +
      "</nav>" +
      '<div class="header-tools">' +
      '<button class="icon-btn" id="search-open" aria-label="Search the site" title="Search (press /)">🔍</button>' +
      '<button class="icon-btn menu-btn" id="menu-btn" aria-label="Open menu" aria-expanded="false">☰</button>' +
      "</div></div></header>";

    $("#menu-btn").addEventListener("click", function () {
      var open = $("#nav").classList.toggle("open");
      this.setAttribute("aria-expanded", open);
    });
    $("#nav").addEventListener("click", function (e) { if (e.target.tagName === "A") this.classList.remove("open"); });
  }

  function buildFooter() {
    var el = $("#site-footer");
    if (!el) return;
    var links = D.SERVICES.map(function (s) { return '<li><a href="' + serviceUrl(s.slug) + '">' + esc(s.title) + "</a></li>"; }).join("");
    el.outerHTML =
      '<footer class="site-footer"><div class="wrap"><div class="footer-grid">' +
      "<div><h3>" + esc(S.name) + "</h3><p>" + esc(S.role) + "</p><p>" + esc(S.location) + "</p></div>" +
      "<div><h3>Services</h3><ul>" + links + "</ul></div>" +
      '<div><h3>Contact</h3><ul>' +
      '<li><a href="' + waUrl() + '" target="_blank" rel="noopener">WhatsApp: ' + esc(S.phone) + "</a></li>" +
      '<li><a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a></li>" +
      '<li><a href="' + esc(S.social.linkedin) + '" target="_blank" rel="noopener">LinkedIn</a></li>' +
      '<li><a href="' + esc(S.social.github) + '" target="_blank" rel="noopener">GitHub</a></li>' +
      '<li><a href="' + esc(S.social.x) + '" target="_blank" rel="noopener">X</a></li>' +
      "</ul></div></div>" +
      '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + " " + esc(S.name) + ". All rights reserved.</span>" +
      '<a href="' + BASE + esc(S.cvFile) + '" target="_blank" rel="noopener">Download my CV</a></div>' +
      "</div></footer>";
  }

  /* ---------- 4. Search ---------- */

  // Build one list of everything that can be found
  function buildIndex() {
    var list = [];
    D.SERVICES.forEach(function (s) {
      list.push({
        type: "Service", title: s.title, color: s.color, url: serviceUrl(s.slug),
        text: [s.short, s.tagline, s.intro, s.tools.join(" "), s.features.map(function (f) { return f.t + " " + f.d; }).join(" ")].join(" ")
      });
    });
    D.SKILLS.forEach(function (g) {
      g.items.forEach(function (name) {
        list.push({ type: "Skill", title: name, color: "blue", url: homeUrl("#skills"), text: g.group });
      });
    });
    D.FAQS.concat(D.SERVICES.reduce(function (all, s) { return all.concat(s.faqs); }, [])).forEach(function (f) {
      list.push({ type: "FAQ", title: f.q, color: "green", url: homeUrl("#faq"), text: f.a });
    });
    [["About me", "#about", D.ABOUT.join(" ")], ["Projects on GitHub", "#projects", "projects repositories code github"],
     ["How I work", "#process", D.STEPS.map(function (s) { return s.t + " " + s.d; }).join(" ")],
     ["Contact and query form", "#contact", "contact whatsapp email phone message query hire quote"]].forEach(function (p) {
      list.push({ type: "Page", title: p[0], color: "orange", url: homeUrl(p[1]), text: p[2] });
    });
    return list;
  }

  // Wrap matching words in <mark>
  function highlight(text, words) {
    var out = esc(text);
    words.forEach(function (w) {
      if (!w) return;
      var safe = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      out = out.replace(new RegExp("(" + safe + ")", "ig"), "<mark>$1</mark>");
    });
    return out;
  }

  function runSearch(query, index) {
    var words = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    return index.map(function (item) {
      var title = item.title.toLowerCase(), text = item.text.toLowerCase(), score = 0, all = true;
      words.forEach(function (w) {
        if (title.indexOf(w) > -1) score += 3;
        else if (text.indexOf(w) > -1) score += 1;
        else all = false;
      });
      return { item: item, score: all ? score : 0 };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 8).map(function (r) { return r.item; });
  }

  function buildSearch() {
    var overlay = document.createElement("div");
    overlay.className = "search-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Search");
    overlay.innerHTML =
      '<div class="search-box"><div class="search-input-row">' +
      '<span aria-hidden="true">🔍</span>' +
      '<input id="search-input" type="search" placeholder="Search services, skills, FAQ..." autocomplete="off" aria-label="Search">' +
      '<div class="spinner" id="search-spin" aria-hidden="true"></div>' +
      '<button class="icon-btn" id="search-close" aria-label="Close search">✕</button></div>' +
      '<div class="search-results" id="search-results" aria-live="polite"></div></div>';
    document.body.appendChild(overlay);

    var input = $("#search-input"), results = $("#search-results"), spin = $("#search-spin");
    var index = buildIndex(), timer;

    function showStart() {
      results.innerHTML = '<div class="search-hint">Try: automation, chatbot, React, FAQ</div>' +
        D.SERVICES.map(function (s) {
          return '<a class="result c-' + s.color + '" href="' + serviceUrl(s.slug) + '"><i class="dot"></i><span><strong>' +
            esc(s.title) + "</strong><small>" + esc(s.tagline) + "</small></span><em>Service</em></a>";
        }).join("");
    }
    function open() { overlay.classList.add("open"); input.value = ""; showStart(); setTimeout(function () { input.focus(); }, 30); }
    function close() { overlay.classList.remove("open"); }

    // Wait a moment after typing, show the spinner, then show results
    input.addEventListener("input", function () {
      clearTimeout(timer);
      var q = input.value.trim();
      if (!q) { spin.classList.remove("on"); showStart(); return; }
      spin.classList.add("on");
      timer = setTimeout(function () {
        var found = runSearch(q, index), words = q.toLowerCase().split(/\s+/);
        spin.classList.remove("on");
        results.innerHTML = found.length ? found.map(function (r) {
          return '<a class="result c-' + r.color + '" href="' + r.url + '"><i class="dot"></i><span><strong>' +
            highlight(r.title, words) + "</strong><small>" + highlight(r.text.slice(0, 110), words) + "...</small></span><em>" + r.type + "</em></a>";
        }).join("") : '<div class="search-hint">Nothing found for "' + esc(q) + '". Try a shorter word, or contact me directly.</div>';
      }, 260);
    });

    $("#search-open").addEventListener("click", open);
    $("#search-close").addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay || e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) {
      var typing = /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "");
      if (e.key === "Escape") close();
      if (e.key === "/" && !typing) { e.preventDefault(); open(); }
    });
  }

  /* ---------- 5. FAQ accordion ---------- */
  var faqCount = 0;   // gives every FAQ list its own id numbers
  function faqHTML(items) {
    var n = ++faqCount;
    return '<div class="faq">' + items.map(function (f, i) {
      return '<div class="faq-item"><button class="faq-q" aria-expanded="false" aria-controls="faq-a-' + n + "-" + i + '">' +
        esc(f.q) + '<span aria-hidden="true">+</span></button>' +
        '<div class="faq-a" id="faq-a-' + n + "-" + i + '"><div><p>' + esc(f.a) + "</p></div></div></div>";
    }).join("") + "</div>";
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".faq-q");
    if (!btn) return;
    var item = btn.parentNode, open = item.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });

  /* ---------- 6. Query form ---------- */
  function renderContactForm(target, presetSlug) {
    if (!target) return;
    var options = '<option value="">Not sure yet</option>' + D.SERVICES.map(function (s) {
      return '<option value="' + esc(s.title) + '"' + (s.slug === presetSlug ? " selected" : "") + ">" + esc(s.title) + "</option>";
    }).join("");
    target.innerHTML =
      '<form class="form-card" novalidate>' +
      '<div class="form-row"><div class="field"><label for="f-name">Your name</label><input id="f-name" name="name" required autocomplete="name"></div>' +
      '<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required autocomplete="email"></div></div>' +
      '<div class="form-row"><div class="field"><label for="f-phone">Phone (optional)</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"></div>' +
      '<div class="field"><label for="f-service">Service</label><select id="f-service" name="service">' + options + "</select></div></div>" +
      '<div class="field"><label for="f-msg">Your query</label><textarea id="f-msg" name="message" required placeholder="Tell me about your problem or idea."></textarea></div>' +
      '<input class="hp" type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn btn-primary" type="submit">Send query</button>' +
      '<div class="form-msg" role="status"></div></form>';

    var form = $("form", target), msg = $(".form-msg", form), btn = $("button[type=submit]", form);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.className = "form-msg";
      var name = form.name.value.trim(), email = form.email.value.trim(), text = form.message.value.trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email) || !text) {
        msg.className = "form-msg err"; msg.textContent = "Please fill your name, a correct email and your query."; return;
      }
      if (/PASTE_YOUR/.test(S.web3formsKey)) {
        msg.className = "form-msg err";
        msg.textContent = "The form is not connected yet. Please use WhatsApp or email for now."; return;
      }
      // Loading state on the button
      var oldLabel = btn.innerHTML;
      btn.disabled = true; btn.innerHTML = '<i class="spin"></i> Sending...';

      fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: S.web3formsKey,
          subject: "New query from " + name + " (website)",
          from_name: "Website query form",
          name: name, email: email, phone: form.phone.value.trim(),
          service: form.service.value, message: text,
          botcheck: form.botcheck.checked
        })
      }).then(function (r) { return r.json(); }).then(function (res) {
        if (res.success) {
          msg.className = "form-msg ok";
          msg.textContent = "Message sent. Thank you, " + name + "! I will reply to " + email + " soon.";
          form.reset();
        } else { throw new Error(res.message || "Failed"); }
      }).catch(function () {
        msg.className = "form-msg err";
        msg.textContent = "Message not sent. Please check your internet and try again, or use WhatsApp.";
      }).then(function () { btn.disabled = false; btn.innerHTML = oldLabel; });
    });
  }

  /* ---------- 7. Scroll reveal and photo fallback ---------- */
  function startReveal() {
    var items = $all(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { items.forEach(function (i) { i.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (i) { io.observe(i); });
  }

  // If the photo file is missing, show the initials instead of a broken image
  function photoFallback() {
    $all("img[data-fallback]").forEach(function (img) {
      function swap() { var d = document.createElement("div"); d.className = "initials"; d.textContent = img.getAttribute("data-fallback"); img.replaceWith(d); }
      img.addEventListener("error", swap);
      if (img.complete && img.naturalWidth === 0) swap();
    });
  }

  /* ---------- Start ---------- */
  buildHeader();
  buildFooter();
  buildSearch();

  // Share a few helpers with home.js and service-page.js
  window.AS = { esc: esc, serviceUrl: serviceUrl, homeUrl: homeUrl, waUrl: waUrl, faqHTML: faqHTML,
                renderContactForm: renderContactForm, startReveal: startReveal, photoFallback: photoFallback, BASE: BASE };
})();
