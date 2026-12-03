/* ==========================================================================
   service-page.js  -  Builds ONE service page from data.js.
   Each file in /services has  <body data-service="slug">  and this script
   finds that service in data.js and draws the page.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA, A = window.AS, esc = A.esc;
  var slug = document.body.getAttribute("data-service");
  var s = D.SERVICES.filter(function (x) { return x.slug === slug; })[0];
  var root = document.getElementById("service-root");

  // Unknown service name: show a friendly message with a way back
  if (!s) {
    root.innerHTML = '<div class="wrap section"><h1>Service not found</h1><p>Please go back to the <a href="' + A.homeUrl("#services") + '"><u>services list</u></a>.</p></div>';
    return;
  }

  document.title = s.title + " | " + D.SITE.name;
  var others = D.SERVICES.filter(function (x) { return x.slug !== slug; });
  var waText = "Hello Ajay, I want to talk about " + s.title + ".";

  root.innerHTML =
    /* --- Top: title, short text, buttons --- */
    '<section class="svc-hero c-' + s.color + '"><div class="wrap grid-hero">' +
    "<div>" +
    '<p class="crumbs"><a href="' + A.homeUrl("") + '">Home</a> / <a href="' + A.homeUrl("#services") + '">Services</a> / ' + esc(s.title) + "</p>" +
    "<h1>" + esc(s.title) + "</h1>" +
    '<p class="lead" style="font-size:1.2rem;font-weight:600">' + esc(s.tagline) + "</p>" +
    '<p style="color:var(--muted);max-width:560px">' + esc(s.intro) + "</p>" +
    '<div class="btn-row">' +
    '<a class="btn btn-primary" href="#contact">Ask about this service</a>' +
    '<a class="btn btn-ghost" href="' + A.waUrl(waText) + '" target="_blank" rel="noopener">Chat on WhatsApp</a></div>' +
    "</div>" +
    // Optional picture: put assets/images/services/<slug>.png to show it here
    '<div class="svc-art' + (s.color === "mix" ? " mixbg" : "") + '" aria-hidden="true">' + s.icon +
    '<img src="' + A.BASE + "assets/images/services/" + esc(s.slug) + '.png" alt="" onerror="this.remove()"></div>' +
    "</div></section>" +

    /* --- What you get --- */
    '<section class="section"><div class="wrap c-' + s.color + '">' +
    '<div class="section-head"><h2>What you get</h2></div>' +
    '<div class="grid cols-3">' + s.features.map(function (f) {
      return '<div class="card feature static reveal"><h3>' + esc(f.t) + "</h3><p>" + esc(f.d) + "</p></div>";
    }).join("") + "</div></div></section>" +

    /* --- Tools and who it is for --- */
    '<section class="section alt"><div class="wrap grid cols-2 c-' + s.color + '">' +
    '<div><h2>Tools I use</h2><div class="chips">' + s.tools.map(function (t) { return '<span class="chip">' + esc(t) + "</span>"; }).join("") + "</div></div>" +
    "<div><h2>Good for</h2><ul class='timeline'>" + s.goodFor.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div>" +
    "</div></section>" +

    /* --- How I work (same steps as home) --- */
    '<section class="section"><div class="wrap"><div class="section-head"><h2>How we work together</h2></div>' +
    '<ol class="steps">' + D.STEPS.map(function (st) { return "<li class='reveal'><h3>" + esc(st.t) + "</h3><p>" + esc(st.d) + "</p></li>"; }).join("") + "</ol></div></section>" +

    /* --- FAQ for this service --- */
    '<section class="section alt"><div class="wrap"><div class="section-head"><h2>Questions about this service</h2></div>' + A.faqHTML(s.faqs) + "</div></section>" +

    /* --- Contact form --- */
    '<section class="section" id="contact"><div class="wrap contact-grid">' +
    "<div><h2>Tell me what you need</h2><p>Share your problem or idea. I will reply with simple next steps. Pricing is made after we talk, so please contact me for a quote.</p>" +
    '<div class="contact-list">' +
    '<a href="' + A.waUrl(waText) + '" target="_blank" rel="noopener"><span class="ci">💬</span>WhatsApp: ' + esc(D.SITE.phone) + "</a>" +
    '<a href="mailto:' + esc(D.SITE.email) + '?subject=' + encodeURIComponent(s.title) + '"><span class="ci">✉️</span>' + esc(D.SITE.email) + "</a></div></div>" +
    '<div id="contact-form"></div></div></section>' +

    /* --- Other services --- */
    '<section class="section alt"><div class="wrap"><div class="section-head"><h2>Other services</h2></div><div class="grid cols-2">' +
    others.map(function (o) {
      return '<a class="card service-card c-' + o.color + '" href="' + A.serviceUrl(o.slug) + '"><div class="service-icon" aria-hidden="true">' + o.icon +
        "</div><h3>" + esc(o.title) + "</h3><p>" + esc(o.tagline) + '</p><span class="card-link">See details <i>→</i></span></a>';
    }).join("") + "</div></div></section>";

  A.renderContactForm(document.getElementById("contact-form"), slug);
  A.startReveal();
})();
