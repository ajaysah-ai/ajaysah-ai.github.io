/* ==========================================================================
   home.js  -  Fills the home page (index.html) with content from data.js.
   Parts: services, about, skills, GitHub projects, steps, FAQ, contact.
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA, S = D.SITE, A = window.AS, esc = A.esc;
  function $(sel) { return document.querySelector(sel); }

  /* ---------- Service cards (each one opens its own page) ---------- */
  $("#services-grid").innerHTML = D.SERVICES.map(function (s) {
    return '<a class="card service-card c-' + s.color + ' reveal" href="' + A.serviceUrl(s.slug) + '">' +
      '<div class="service-icon" aria-hidden="true">' + s.icon + "</div>" +
      "<h3>" + esc(s.title) + "</h3><p>" + esc(s.short) + "</p>" +
      '<span class="card-link">See details <i>→</i></span></a>';
  }).join("");

  /* ---------- About, education, certificates ---------- */
  $("#about-text").innerHTML = D.ABOUT.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
    '<p><strong>' + esc(D.OPEN_TO) + "</strong></p>" +
    '<div class="btn-row"><a class="btn btn-ghost" href="' + esc(S.cvFile) + '" target="_blank" rel="noopener">Download my CV</a></div>';

  $("#education-list").innerHTML = D.EDUCATION.map(function (e) {
    return "<li><strong>" + esc(e.title) + "</strong><small>" + esc(e.place) + " | " + esc(e.year) + "</small></li>";
  }).join("");
  $("#cert-list").innerHTML = D.CERTIFICATES.map(function (c) {
    return "<li><strong>" + esc(c.title) + "</strong><small>" + esc(c.by) + " | " + esc(c.date) + "</small></li>";
  }).join("");

  /* ---------- Skills (tabs) ---------- */
  var tabs = $("#skill-tabs"), panel = $("#skill-panel");
  tabs.innerHTML = D.SKILLS.map(function (g, i) {
    return '<button class="tab" role="tab" aria-selected="' + (i === 0) + '" data-i="' + i + '">' + esc(g.group) + "</button>";
  }).join("");
  function showSkills(i) {
    panel.innerHTML = '<div class="chips skill-panel">' + D.SKILLS[i].items.map(function (n) { return '<span class="chip">' + esc(n) + "</span>"; }).join("") + "</div>";
    Array.prototype.forEach.call(tabs.children, function (t, k) { t.setAttribute("aria-selected", k === i); });
  }
  tabs.addEventListener("click", function (e) { var b = e.target.closest(".tab"); if (b) showSkills(+b.getAttribute("data-i")); });
  showSkills(0);

  /* ---------- How I work ---------- */
  $("#steps-list").innerHTML = D.STEPS.map(function (s) {
    return "<li class='reveal'><h3>" + esc(s.t) + "</h3><p>" + esc(s.d) + "</p></li>";
  }).join("");

  /* ---------- FAQ + contact ---------- */
  $("#faq-list").innerHTML = A.faqHTML(D.FAQS);
  var params = new URLSearchParams(location.search);
  A.renderContactForm($("#contact-form"), params.get("service"));

  $("#contact-links").innerHTML =
    '<a href="' + A.waUrl() + '" target="_blank" rel="noopener"><span class="ci">💬</span>WhatsApp: ' + esc(S.phone) + "</a>" +
    '<a href="mailto:' + esc(S.email) + '"><span class="ci">✉️</span>' + esc(S.email) + "</a>" +
    '<a href="' + esc(S.social.linkedin) + '" target="_blank" rel="noopener"><span class="ci">in</span>LinkedIn</a>' +
    '<a href="' + esc(S.social.github) + '" target="_blank" rel="noopener"><span class="ci">⌥</span>GitHub</a>';

  /* ---------- Projects: load all public repos from GitHub, newest first ---------- */
  var repoGrid = $("#repo-grid"), repoSearch = $("#repo-search"), repos = [];

  function showSkeletons() {
    repoGrid.innerHTML = '<div class="skeleton"></div><div class="skeleton"></div><div class="skeleton"></div>';
  }
  function dateText(iso) {
    return new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
  }
  function drawRepos() {
    var q = repoSearch.value.trim().toLowerCase();
    var list = repos.filter(function (r) {
      return !q || (r.name + " " + (r.description || "") + " " + (r.language || "")).toLowerCase().indexOf(q) > -1;
    });
    if (!list.length) { repoGrid.innerHTML = '<div class="empty">No project found. Try another word.</div>'; return; }
    repoGrid.innerHTML = list.map(function (r) {
      return '<a class="card repo" href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' +
        "<h3>" + esc(r.name.replace(/[-_]/g, " ")) + "</h3>" +
        "<p>" + esc(r.description || "No description yet.") + "</p>" +
        '<div class="repo-meta">' +
        (r.language ? '<span><i class="lang-dot"></i>' + esc(r.language) + "</span>" : "") +
        "<span>★ " + r.stargazers_count + "</span><span>Created " + dateText(r.created_at) + "</span>" +
        (r.homepage ? "<span>Live demo</span>" : "") + "</div></a>";
    }).join("");
  }
  function loadRepos() {
    showSkeletons();
    var url = "https://api.github.com/users/" + encodeURIComponent(S.githubUser) + "/repos?per_page=100&sort=created&direction=desc&type=owner";
    fetch(url).then(function (r) { if (!r.ok) throw new Error("GitHub " + r.status); return r.json(); })
      .then(function (data) {
        repos = data.filter(function (r) {
          return !(S.hideForkedRepos && r.fork) && S.hideRepos.indexOf(r.name) === -1;
        }).sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); }); // newest first
        drawRepos();
      })
      .catch(function () {
        repoGrid.innerHTML = '<div class="empty">Projects could not load right now. ' +
          '<a href="' + esc(S.social.github) + '" target="_blank" rel="noopener"><u>Open my GitHub</u></a> to see them.</div>';
      });
  }
  repoSearch.addEventListener("input", drawRepos);
  loadRepos();

  /* ---------- Finish ---------- */
  A.startReveal();
  A.photoFallback();
})();
