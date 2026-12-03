/* ==========================================================================
   chatbot.js  -  Priyanka's chat window (runs on EVERY page).
   - Draws the round button + chat window
   - Sends the chat to /api/chat (see api/chat.js). The secret key is NOT here.
   - Settings (name, greeting, quick questions) are in data.js > CHATBOT
   ========================================================================== */
(function () {
  "use strict";

  var D = window.SITE_DATA, C = D.CHATBOT, S = D.SITE, A = window.AS, esc = A.esc;
  var history = [];      // the chat so far: [{role, content}]
  var busy = false;

  /* ---------- Build the window ---------- */
  var root = document.createElement("div");
  root.className = "pk";
  root.innerHTML =
    '<button class="pk-fab" id="pk-open" aria-label="Chat with ' + esc(C.name) + '" aria-expanded="false">' +
    '<span class="pk-av">' + esc(C.name.charAt(0)) + '</span><span class="pk-fab-text">Ask ' + esc(C.name) + "</span></button>" +
    '<section class="pk-win" id="pk-win" role="dialog" aria-label="Chat with ' + esc(C.name) + '" hidden>' +
    '<header class="pk-head"><span class="pk-av">' + esc(C.name.charAt(0)) + "</span>" +
    "<div><strong>" + esc(C.name) + '</strong><small><i class="pk-dot"></i>' + esc(C.subtitle) + "</small></div>" +
    '<button class="icon-btn" id="pk-close" aria-label="Close chat">✕</button></header>' +
    '<div class="pk-body" id="pk-body" aria-live="polite"></div>' +
    '<div class="pk-chips" id="pk-chips"></div>' +
    '<form class="pk-form" id="pk-form"><input id="pk-input" type="text" maxlength="500" placeholder="' + esc(C.placeholder) + '" autocomplete="off" aria-label="Your message">' +
    '<button class="pk-send" id="pk-send" aria-label="Send">➤</button></form></section>';
  document.body.appendChild(root);

  var win = document.getElementById("pk-win"), body = document.getElementById("pk-body"),
      input = document.getElementById("pk-input"), chips = document.getElementById("pk-chips"),
      fab = document.getElementById("pk-open");

  /* ---------- Show text safely (bold, lists, links) ---------- */
  function format(text) {
    var out = esc(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
      .replace(/([\w.+-]+@[\w-]+\.[\w.-]+[\w])/g, '<a href="mailto:$1">$1</a>')
      .replace(/^[-*] (.+)$/gm, "<li>$1</li>");
    out = out.replace(/(<li>.*<\/li>\n?)+/g, function (m) { return "<ul>" + m.replace(/\n/g, "") + "</ul>"; });
    return out.replace(/\n/g, "<br>").replace(/<\/ul><br>/g, "</ul>");
  }
  function addMsg(role, text) {
    var d = document.createElement("div");
    d.className = "pk-msg " + (role === "user" ? "me" : "bot");
    d.innerHTML = role === "user" ? esc(text) : format(text);
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  }
  function typing(on) {
    var t = document.getElementById("pk-typing");
    if (on && !t) {
      t = document.createElement("div"); t.id = "pk-typing"; t.className = "pk-msg bot pk-typing";
      t.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(t); body.scrollTop = body.scrollHeight;
    } else if (!on && t) { t.remove(); }
  }

  /* ---------- Open and close ---------- */
  function openChat() {
    win.hidden = false; fab.setAttribute("aria-expanded", "true"); root.classList.add("open");
    if (!body.children.length) { addMsg("bot", C.greeting); drawChips(); }
    setTimeout(function () { input.focus(); }, 60);
  }
  function closeChat() { win.hidden = true; fab.setAttribute("aria-expanded", "false"); root.classList.remove("open"); }
  fab.addEventListener("click", function () { win.hidden ? openChat() : closeChat(); });
  document.getElementById("pk-close").addEventListener("click", closeChat);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !win.hidden) closeChat(); });

  /* ---------- Quick question buttons ---------- */
  function drawChips() {
    chips.innerHTML = C.suggestions.map(function (q) { return '<button type="button" class="chip">' + esc(q) + "</button>"; }).join("");
  }
  chips.addEventListener("click", function (e) { var b = e.target.closest(".chip"); if (b) send(b.textContent); });

  /* ---------- Talk to the server ---------- */
  function ask(messages) {
    // The demo preview sets window.PRIYANKA_DEMO so it can answer without a server
    if (typeof window.PRIYANKA_DEMO === "function") return window.PRIYANKA_DEMO(messages);
    if (/PASTE-YOUR/.test(C.endpoint)) return Promise.reject(new Error("not_set"));   // endpoint not set yet
    return fetch(C.endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: messages }) })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (data) {
          if (!r.ok || !data.reply) { var err = new Error(data.error || "failed"); err.code = data.error; throw err; }
          return data.reply;
        });
      });
  }

  function send(text) {
    text = (text || "").trim();
    if (!text || busy) return;
    busy = true; chips.innerHTML = "";
    addMsg("user", text); history.push({ role: "user", content: text });
    input.value = ""; document.getElementById("pk-send").disabled = true; typing(true);

    ask(history).then(function (reply) {
      typing(false); addMsg("bot", reply); history.push({ role: "assistant", content: reply });
    }).catch(function (err) {
      typing(false); history.pop();   // remove the question that failed, so the chat stays clean
      var msg = err.code === "busy" ? "I am getting many messages right now. Please wait a little and try again."
        : "Sorry, I cannot answer right now. Please message Ajay on WhatsApp (" + S.phone + ") or email " + S.email + ".";
      addMsg("bot", msg);
    }).then(function () { busy = false; document.getElementById("pk-send").disabled = false; input.focus(); });
  }
  document.getElementById("pk-form").addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
})();
