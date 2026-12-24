window.LC_WA = function (msg) { return "https://wa.me/918875472511?text=" + encodeURIComponent(msg); };
(function () {
  var f = document.getElementById("leadForm");
  if (!f) return;
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("leadName").value.trim();
    var course = document.getElementById("leadCourse").value;
    var msg = "नमस्ते सर, " + (name ? "मेरा नाम " + name + " है। " : "") +
      "मैं Laser Classes की वेबसाइट से आया हूँ। मुझे " + (course ? course + " की " : "कोर्स की ") + "जानकारी और फ्री डेमो क्लास चाहिए।";
    window.open(window.LC_WA(msg), "_blank", "noopener");
  });
})();

(function () {
  var header = document.getElementById("siteHeader");
  var bar = document.getElementById("scrollProg");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
    if (bar) {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
})();

(function () {
  var fab = document.querySelector(".fab-notes");
  if (!fab) return;
  var hero = document.querySelector(".hero");
  var contact = document.getElementById("footer-contact-heading");
  if (!hero || !contact) return;

  function update() {
    var heroRect = hero.getBoundingClientRect();
    var contactRect = contact.getBoundingClientRect();
    var heroGone = heroRect.bottom <= 0;
    var footerContactReached = contactRect.top <= window.innerHeight;
    if (heroGone && !footerContactReached) fab.classList.add("fab-visible");
    else fab.classList.remove("fab-visible");
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
})();

(function () {
  var modal = document.getElementById("imodal");
  if (!modal) return;
  var big = document.getElementById("ibig");
  function close() { modal.hidden = true; big.src = ""; }
  document.querySelectorAll(".gallery img.zoomable").forEach(function (img) {
    img.addEventListener("click", function () { big.src = img.src; big.alt = img.alt; modal.hidden = false; });
  });
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.classList.contains("vclose")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.querySelectorAll(".people, .gallery, .vgrid, .review-grid").forEach(function (row) {
    var pausedUntil = 0;
    function pause(ms) { pausedUntil = Date.now() + ms; }
    ["mouseenter", "touchstart", "focusin", "wheel", "pointerdown"].forEach(function (ev) {
      row.addEventListener(ev, function () { pause(8000); }, { passive: true });
    });
    row.addEventListener("scroll", function () { if (!row._auto) pause(4000); }, { passive: true });
    setInterval(function () {
      if (Date.now() < pausedUntil || !row.firstElementChild) return;
      var r = row.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      var gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      var step = row.firstElementChild.getBoundingClientRect().width + gap;
      row._auto = true;
      if (row.scrollLeft + row.clientWidth >= row.scrollWidth - 4) row.scrollTo({ left: 0, behavior: "smooth" });
      else row.scrollBy({ left: step, behavior: "smooth" });
      setTimeout(function () { row._auto = false; }, 900);
    }, 2500);
  });
})();

(function () {
  var modal = document.getElementById("vmodal"), box = modal.querySelector(".vbox");
  function close() { modal.hidden = true; box.innerHTML = ""; }
  function setThumb(c) { c.style.backgroundImage = "url(https://img.youtube.com/vi/" + c.dataset.id + "/hqdefault.jpg)"; }
  var thumbObs = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { setThumb(e.target); thumbObs.unobserve(e.target); } });
  }, { rootMargin: "300px" }) : null;
  document.querySelectorAll(".vcard").forEach(function (c) {
    thumbObs ? thumbObs.observe(c) : setThumb(c);
    c.addEventListener("click", function () {
      box.innerHTML = '<iframe src="https://www.youtube.com/embed/' + c.dataset.id + '?autoplay=1" title="Laser Classes video" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>';
      modal.hidden = false;
    });
  });
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.classList.contains("vclose")) close(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
})();

(function () {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  var items = document.querySelectorAll("main > section:not(.hero), .stats");
  var rev = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); } });
  }, { threshold: 0.05 });
  items.forEach(function (el) { el.classList.add("reveal"); rev.observe(el); });

  document.querySelectorAll(".stats dt").forEach(function (dt) {
    var m = dt.textContent.trim().match(/^(\d+)([+%]?)$/);
    if (!m) return;
    var target = +m[1], suffix = m[2], done = false;
    dt.textContent = "0" + suffix;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting || done) return;
        done = true; io.disconnect();
        var t0 = performance.now(), dur = 1400;
        (function tick(now) {
          var p = Math.min((now - t0) / dur, 1);
          dt.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.5 });
    io.observe(dt);
  });
})();

(function () {
  var modal = document.getElementById("waModal");
  if (!modal) return;
  var EXAMS = ["REET", "BSTC / PTET", "CET", "पटवारी / SI / VDO", "राजस्थान पुलिस", "4th Grade", "LDC", "RAS"];
  var nameEl = document.getElementById("waName"), chips = document.getElementById("waChips"), err = document.getElementById("waErr");
  var picked = "";
  EXAMS.forEach(function (x) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "wa-chip"; b.textContent = x; b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () {
      picked = x; err.textContent = "";
      Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute("aria-pressed", c === b ? "true" : "false"); });
    });
    chips.appendChild(b);
  });
  function open(e) { if (e) e.preventDefault(); err.textContent = ""; modal.hidden = false; }
  document.querySelectorAll(".openWaBtn").forEach(function (b) { b.addEventListener("click", open); });
  document.getElementById("waSend").addEventListener("click", function () {
    var name = nameEl.value.trim();
    if (!name) { err.textContent = "कृपया अपना नाम लिखें"; nameEl.focus(); return; }
    if (!picked) { err.textContent = "कृपया परीक्षा चुनें"; return; }
    var msg = "नमस्ते सर, मेरा नाम " + name + " है। मैं " + picked + " की तैयारी करना चाहता हूँ।";
    window.open(window.LC_WA(msg), "_blank", "noopener");
    modal.hidden = true;
  });
  modal.addEventListener("click", function (e) { if (e.target === modal || e.target.classList.contains("vclose")) modal.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") modal.hidden = true; });
})();

(function () {
  var FIREBASE_CONFIG = {
    apiKey: "AIzaSyC4fqFmn65B3YnokGAmZ-8Z-D6o-iQflcw",
    authDomain: "laser-classes.firebaseapp.com",
    projectId: "laser-classes",
    appId: "1:493919135060:web:1e61ca0665920f428a54c1"
  };
  var COOLDOWN_MS = 24 * 60 * 60 * 1000;

  var section = document.getElementById("reviews");
  var grid = section && section.querySelector(".review-grid");
  var openBtn = document.getElementById("rvOpen");
  if (!grid || !openBtn || !FIREBASE_CONFIG.projectId) return;

  var modal = document.getElementById("rvModal"), msg = document.getElementById("rvMsg");
  var nameI = document.getElementById("rvName"), courseI = document.getElementById("rvCourse"), textI = document.getElementById("rvText");
  var hp = document.getElementById("rvHp"), send = document.getElementById("rvSend"), cnt = document.getElementById("rvCnt");
  var starsBox = document.getElementById("rvStars"), rating = 5, db = null, fs = null;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function stars(n) { return "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n); }

  function card(d) {
    var c = el("div", "review-card rc-dyn");
    if (d.id) c.dataset.rvId = d.id;
    var who = el("div", "rc-who");
    var av = el("div", "rc-av"); av.setAttribute("aria-hidden", "true");
    var info = el("div", "rc-info");
    var strong = el("strong", "", d.name);
    strong.appendChild(el("span", "rc-stars", " " + stars(d.rating || 5)));
    info.appendChild(strong);
    info.appendChild(el("span", "", d.course + (d.course === "अन्य" ? "" : " बैच")));
    who.appendChild(av); who.appendChild(info);
    c.appendChild(who);
    c.appendChild(el("p", "rc-text", "“" + d.text + "”"));

    var replyText = typeof d.reply === "string" ? d.reply.trim() : "";
    if (replyText) {
      var replyBox = el("div", "rc-reply");
      var replyLabel = el("strong", "", "Laser Classes का जवाब: ");
      replyBox.appendChild(replyLabel);
      replyBox.appendChild(document.createTextNode(replyText));
      c.appendChild(replyBox);
    }

    var more = el("button", "rc-more", "पूरा पढ़ें ⌄"); more.type = "button"; more.hidden = true;
    c.appendChild(more);
    return c;
  }

  for (var i = 1; i <= 5; i++) (function (n) {
    var b = el("button", "", "★"); b.type = "button";
    b.setAttribute("role", "radio"); b.setAttribute("aria-label", n + " स्टार");
    b.addEventListener("click", function () { rating = n; paint(); });
    starsBox.appendChild(b);
  })(i);
  function paint() { Array.prototype.forEach.call(starsBox.children, function (b, k) { b.className = k < rating ? "on" : ""; b.setAttribute("aria-checked", k < rating ? "true" : "false"); }); }
  paint();

  textI.addEventListener("input", function () { cnt.textContent = textI.value.length; });
  function setMsg(t, cls) { msg.textContent = t; msg.className = "rv-msg " + (cls || ""); }
  function openM() { setMsg(""); modal.hidden = false; document.documentElement.style.overflow = "hidden"; setTimeout(function () { nameI.focus(); }, 50); }
  function closeM() { modal.hidden = true; document.documentElement.style.overflow = ""; openBtn.focus(); }
  openBtn.addEventListener("click", openM);
  document.getElementById("rvClose").addEventListener("click", closeM);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeM(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !modal.hidden) closeM(); });

  function lastTime() { try { return parseInt(localStorage.getItem("lc_rv_t"), 10) || 0; } catch (e) { return 0; } }
  function markTime() { try { localStorage.setItem("lc_rv_t", String(Date.now())); } catch (e) {} }

  send.addEventListener("click", function () {
    if (hp.value) return;
    var name = nameI.value.trim(), text = textI.value.trim();
    if (name.length < 2) return setMsg("कृपया अपना नाम लिखें।", "err");
    if (text.length < 15) return setMsg("रिव्यू कम से कम 15 अक्षर का लिखें।", "err");
    if (Date.now() - lastTime() < COOLDOWN_MS) return setMsg("आप आज पहले ही रिव्यू दे चुके हैं। धन्यवाद!", "err");
    send.disabled = true; setMsg("भेजा जा रहा है...");
    var data = { name: name, course: courseI.value, text: text, rating: rating, approved: false, createdAt: fs.serverTimestamp() };
    fs.addDoc(fs.collection(db, "reviews"), data).then(function () {
      markTime();
      setMsg("धन्यवाद! आपका रिव्यू जाँच के लिए भेज दिया गया है। स्वीकृति के बाद वेबसाइट पर दिखेगा।", "ok");
      nameI.value = ""; textI.value = ""; cnt.textContent = "0";
      setTimeout(closeM, 1800);
    }).catch(function () { setMsg("रिव्यू नहीं जा पाया, कृपया थोड़ी देर बाद कोशिश करें।", "err"); })
      .then(function () { send.disabled = false; });
  });

  var started = false;
  function start() {
    if (started) return; started = true;
    var V = "https://www.gstatic.com/firebasejs/10.12.2/";
    Promise.all([import(V + "firebase-app.js"), import(V + "firebase-firestore.js")]).then(function (m) {
      fs = m[1];
      var app = (m[0].getApps && m[0].getApps().length) ? m[0].getApp() : m[0].initializeApp(FIREBASE_CONFIG);
      db = fs.getFirestore(app);
      openBtn.hidden = false;
      if (typeof window._lcOnFirebaseReady === "function") { window._lcOnFirebaseReady(fs, db); }
      return fs.getDocs(fs.query(fs.collection(db, "reviews"), fs.where("approved", "==", true), fs.limit(40)));
    }).then(function (snap) {
      var list = [];
      snap.forEach(function (d) { var data = d.data(); data.id = d.id; list.push(data); });
      list.sort(function (a, b) { return (b.createdAt ? b.createdAt.seconds : 0) - (a.createdAt ? a.createdAt.seconds : 0); });
      list.reverse().forEach(function (d) { grid.insertBefore(card(d), grid.firstChild); });
    }).catch(function () {});
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { ob.disconnect(); start(); } }, { rootMargin: "400px" }).observe(section);
  } else { start(); }
})();

(function () {
  var row = document.getElementById("resultsRow"), tabs = document.getElementById("yearTabs"), num = document.getElementById("selNum");
  if (row && num) {
    var figs = Array.prototype.slice.call(row.querySelectorAll("figure"));
    var total = parseInt(num.getAttribute("data-total"), 10) || figs.length;
    var years = [];
    figs.forEach(function (f) { var y = f.getAttribute("data-year"); if (y && years.indexOf(y) < 0) years.push(y); });
    years.sort().reverse();
    if (years.length > 1) {
      tabs.hidden = false;
      var all = document.createElement("button"); all.type = "button"; all.textContent = "सभी"; all.setAttribute("aria-pressed", "true"); tabs.appendChild(all);
      years.forEach(function (y) { var b = document.createElement("button"); b.type = "button"; b.textContent = y; b.setAttribute("aria-pressed", "false"); b.setAttribute("data-y", y); tabs.appendChild(b); });
      all.setAttribute("data-y", "");
      tabs.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        var y = b.getAttribute("data-y");
        Array.prototype.forEach.call(tabs.children, function (t) { t.setAttribute("aria-pressed", t === b ? "true" : "false"); });
        figs.forEach(function (f) { f.hidden = !!y && f.getAttribute("data-year") !== y; });
        row.scrollTo({ left: 0 });
      });
    }
    var shown = false;
    function count() {
      var t0 = performance.now(), dur = 1200;
      (function tick(now) {
        var p = Math.min((now - t0) / dur, 1);
        num.textContent = Math.round(total * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting && !shown) { shown = true; ob.disconnect(); count(); } }, { threshold: 0.4 }).observe(num);
    } else { num.textContent = total; }
  }

  var wrap = document.querySelector(".gal-wrap");
  if (wrap) {
    var g = wrap.querySelector(".gallery");
    function go(dir) {
      var gap = parseFloat(getComputedStyle(g).columnGap) || 16;
      g.scrollBy({ left: dir * (g.firstElementChild.getBoundingClientRect().width + gap), behavior: "smooth" });
    }
    wrap.querySelector(".prev").addEventListener("click", function () { go(-1); });
    wrap.querySelector(".next").addEventListener("click", function () { go(1); });
  }

  var COLORS = ["#1d4ed8", "#15803d", "#d9480f", "#7e22ce", "#c51d38", "#0e7490", "#b45309", "#be185d"];

  function nameOnly(strongEl) {
    var t = "";
    Array.prototype.forEach.call(strongEl.childNodes, function (n) {
      if (n.nodeType === 3) t += n.textContent;
    });
    return t.trim();
  }

  function initAvatar(card) {
    var who = card.querySelector(".rc-who");
    if (!who) return;
    var av = who.querySelector(".rc-av");
    var strong = who.querySelector("strong");
    if (!av || !strong || av.textContent) return;
    var name = nameOnly(strong);
    var ch = name ? Array.from(name)[0].toUpperCase() : "?";
    var sum = 0; for (var i = 0; i < name.length; i++) sum += name.charCodeAt(i);
    var color = COLORS[sum % COLORS.length];
    av.textContent = ch;
    av.style.setProperty("--av", color);
    card.style.setProperty("--rc", color);
  }

  function setupReadMore(card) {
    var p = card.querySelector(".rc-text");
    var btn = card.querySelector(".rc-more");
    if (!p || !btn || btn.dataset.ready) return;
    btn.dataset.ready = "1";
    function check() {
      p.classList.remove("expanded");
      requestAnimationFrame(function () {
        btn.hidden = p.scrollHeight <= p.clientHeight + 2;
      });
    }
    check();
    window.addEventListener("resize", check, { passive: true });
    btn.addEventListener("click", function () {
      var open = p.classList.toggle("expanded");
      btn.textContent = open ? "कम दिखाएं ⌃" : "पूरा पढ़ें ⌄";
    });
  }

  function enhanceCard(card) { initAvatar(card); setupReadMore(card); }

  var rg = document.querySelector(".review-grid");
  if (rg) {
    Array.prototype.forEach.call(rg.querySelectorAll(".review-card"), enhanceCard);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes, function (n) {
          if (n.nodeType === 1 && n.classList && n.classList.contains("review-card")) enhanceCard(n);
        });
      });
    }).observe(rg, { childList: true });
  }
})();

(function () {
  var fab = document.getElementById("aiFab");
  var box = document.getElementById("aiBox");
  var hint = document.getElementById("aiHint");
  var closeBtn = document.getElementById("aiClose");
  var msgs = document.getElementById("aiMsgs");
  var form = document.getElementById("aiForm");
  var input = document.getElementById("aiInput");
  var chips = document.getElementById("aiChips");
  if (!fab || !box || !msgs || !form || !input) return;

  var SUNDAY_TEST_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScMvmnZyRDrfdLeQP11vuADLgIXU5W1l3kXiFU5fVjV0DxQOA/viewform?usp=dialog";
  var WORKER_URL = "https://laser-sahayak.laserclassesjhalawar.workers.dev";
  var APP_URL = "https://play.google.com/store/apps/details?id=com.hkfywo.mrblyu";
  var TG_URL = "https://t.me/Laserclasses01";
  var chatHistory = [];

  function formatBotText(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/^\s*[-*]\s+/gm, "• ");
  }

  function askGemini(q, onDone, onFail) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;

    fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: q, history: chatHistory.slice(-6) }),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (d) {
          if (!r.ok) throw { status: r.status, detail: d.detail || d.error || "" };
          return d;
        });
      })
      .then(function (d) {
        if (timer) clearTimeout(timer);
        if (d && d.reply) {
          chatHistory.push({ role: "user", text: q }, { role: "model", text: String(d.reply) });
          if (chatHistory.length > 12) chatHistory = chatHistory.slice(-12);
          onDone(String(d.reply));
        } else {
          onFail({ status: 0 });
        }
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        onFail(err || { status: 0 });
      });
  }

  var MINI_AV_SVG = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">' +
    '<line x1="20" y1="4" x2="20" y2="9.5" stroke="#0a1450" stroke-width="2.5" stroke-linecap="round"/>' +
    '<circle cx="20" cy="4" r="2.6" fill="#e8590c"/>' +
    '<rect x="4" y="15.5" width="3.5" height="7" rx="1.75" fill="#0a1450"/>' +
    '<rect x="32.5" y="15.5" width="3.5" height="7" rx="1.75" fill="#0a1450"/>' +
    '<rect x="8.5" y="9.5" width="23" height="19" rx="7" fill="#0a1450"/>' +
    '<rect x="12" y="13.5" width="16" height="9.5" rx="4.5" fill="#1f3bb3"/>' +
    '<circle cx="16.5" cy="18.2" r="2.1" fill="#ffd45e"/>' +
    '<circle cx="23.5" cy="18.2" r="2.1" fill="#ffd45e"/>' +
    '<path d="M16.8 25.2c1 1.1 2.1 1.5 3.2 1.5s2.2-.4 3.2-1.5" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M11 35.5c0-3.2 4-5.2 9-5.2s9 2 9 5.2" fill="#0a1450"/>' +
    '</svg>';

  var hintShowTimer = setTimeout(function () { if (hint && box.hidden) hint.classList.add("show"); }, 2500);
  var hintHideTimer = setTimeout(function () { if (hint) hint.classList.remove("show"); }, 9000);
  function hideHint() { clearTimeout(hintShowTimer); clearTimeout(hintHideTimer); if (hint) hint.classList.remove("show"); }

  var WA = { label: "💬 WhatsApp पर सर से बात करें", fn: "openWa" };
  var CALL = { label: "📞 अभी कॉल करें", href: "tel:+918875472511" };
  var SUNDAY_FORM_L = { label: "📝 संडे टेस्ट फॉर्म भरें", href: SUNDAY_TEST_FORM_URL, ext: true };
  var TEACHERS_L = { label: "👨‍🏫 सभी शिक्षक देखें", href: "#teachers" };
  var BOOKS_L = { label: "📚 फ्री बुक्स व नोट्स खोलें", href: "notes.html#books" };
  var EXAMS_L = { label: "📄 सिलेबस व टेस्ट पेपर खोलें", href: "notes.html#exams" };
  var NOTES_L = { label: "📂 फ्री नोट्स लाइब्रेरी खोलें", fn: "openNotes" };

  var EX = [[/REET/, 0], [/BSTC/, 1], [/CET/, 2], [/VDO/, 3], [/पुलिस/, 4], [/LDC/, 5], [/PTET/, 6], [/4th/, 7], [/पटवारी/, 8]];
  var BK = [[/करंट/, 0], [/हिन्दी|हिंदी/, 1], [/भूगोल/, 2], [/इतिहास/, 3], [/संस्कृति/, 4], [/कंप्यूटर|कम्प्यूटर/, 5], [/पॉलिटी|राजनीति/, 6], [/शिक्षण/, 7]];

  function pick(list, label) {
    for (var i = 0; i < list.length; i++) if (list[i][0].test(label)) return list[i][1];
    return -1;
  }

  function dest(a) {
    var f = a.fn, l = a.label, i;
    if (/^open(Reet|Bstc|Cet|Vdo|Police|Ldc|Ptet|4th|Patwari)Notes$/.test(f)) {
      i = pick(EX, l);
      return i < 0 ? "notes.html#exams" : "notes.html#exams-" + i;
    }
    if (/^openBookFolder\d+$/.test(f)) {
      i = pick(BK, l);
      return i < 0 ? "notes.html#books" : "notes.html#books-" + i;
    }
    if (f === "openBooks") return "notes.html#books";
    if (/सिलेबस|टेस्ट|पेपर/.test(l)) return "notes.html#exams";
    return "notes.html";
  }

  function bookSteps(subName) {
    return "📥 **" + subName + " के फ्री नोट्स/बुक डाउनलोड करने के स्टेप:**\n" +
      "1. स्क्रीन के ऊपर मेन्यू में **'FREE GIFT'** या नीचे दाईं ओर **'📂 फ्री नोट्स'** बटन पर क्लिक करें।\n" +
      "2. वहाँ आपको **दो सेक्शन** मिलेंगे — **📄 सिलेबस व टेस्ट पेपर** और **📚 फ्री बुक्स व नोट्स**।\n" +
      "3. **'📚 फ्री बुक्स व नोट्स'** सेक्शन पर क्लिक करें और **" + subName + "** चुनकर सीधे PDF डाउनलोड करें!\n\nया नीचे दिए गए सीधे बटन से अभी खोलें:";
  }

  function syllabusSteps(examName) {
    return "📄 **" + examName + " का सिलेबस व टेस्ट पेपर डाउनलोड करने के स्टेप:**\n" +
      "1. ऊपर मेन्यू में **'FREE GIFT'** या नीचे दाईं ओर **'📂 फ्री नोट्स'** बटन पर क्लिक करें।\n" +
      "2. वहाँ **दो सेक्शन** दिखेंगे — **'📄 सिलेबस व टेस्ट पेपर'** पर क्लिक करें।\n" +
      "3. अब **" + examName + "** चुनें और सिलेबस PDF व 15 फ्री मॉडल टेस्ट पेपर डाउनलोड करें!\n\nया नीचे दिए गए सीधे लिंक से अभी डाउनलोड करें:";
  }

  /* Intent Regexes (Hindi + Hinglish + Common Typos) */
  var DOWNLOAD_INTENT_RE = /(download|downlod|dounload|dwnload|डाउनलोड|डाऊनलोड|कैसे\s*मिले|कहाँ\s*मिले|कहां\s*मिले|kaha\s*mile|kahan\s*mile|kaise\s*mile|kese\s*mile|कैसे\s*निकाल|link|लिंक|free|फ्री|पीडीएफ|pdf|बुक|बुक्स|book|books|मटेरियल|material|लाइब्रेरी|library)/i;
  var NOTES_WORD_RE = /(notes|nots|note|not\b|नोट्स|नोट\b|book|books|buk|बुक|बुक्स|किताब|pdf|पीडीएफ|material|मटेरियल|मॉडल\s*पेपर|model\s*paper|test\s*paper|टेस्ट\s*पेपर)/i;
  var SYLLABUS_WORD_RE = /(syllabus|silbus|silebus|sylabus|syllbus|सिलेबस|सलेबस|पाठ्यक्रम)/i;
  /* Sirf tab Gemini par bhejo jab user "notes bana kar do / likho" bole aur "download" na bole */
  var CREATE_NOTES_RE = /(बनाकर|बना\s*कर|बना\s*दो|बनाओ|लिखो|लिख\s*कर|तैयार\s*करो|bana\s*kar|banakar|bana\s*do|banao|likho|likh\s*kar|create|make|write|prepare|short\s*notes|शॉर्ट\s*नोट्स)/i;

  /* Priority 1: Strict Offline Website Router (Gemini NEVER interferes here) */
  function matchWebsiteOffline(raw, norm) {
    var txt = raw + " " + norm;
    var wantsDownload = DOWNLOAD_INTENT_RE.test(txt);
    var hasNotesWord = NOTES_WORD_RE.test(txt);
    var hasSyllabusWord = SYLLABUS_WORD_RE.test(txt);
    var wantsCreateNotes = CREATE_NOTES_RE.test(txt) && !/(download|downlod|dounload|डाउनलोड|डाऊनलोड|फ्री\s*नोट्स)/i.test(txt);

    /* 1. Teachers (Offline Instant Answers) */
    var TEACHERS = [
      { re: /(मनीष|manish|संस्थापक|निदेशक|founder|director)/i, ans: "👨‍🏫 **मनीष कुलारिया सर** लेज़र क्लासेज झालावाड़ (Laser Classes Jhalawar) के **संस्थापक एवं निदेशक** हैं। वे सभी प्रतियोगी परीक्षाओं (REET, BSTC, CET, पटवारी, SI, VDO आदि) के लिए **सामान्य हिन्दी** पढ़ाते हैं।", acts: [TEACHERS_L, WA] },
      { re: /(मनोज|मेरोठा|manoj|merotha)/i, ans: "🗺️ **मनोज मेरोठा सर** लेज़र क्लासेज झालावाड़ में प्रतियोगी परीक्षाओं के लिए **राजस्थान भूगोल (Rajasthan Geography)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(नवीन|naveen|navin)/i, ans: "🏰 **नवीन सुमन सर** लेज़र क्लासेज झालावाड़ में प्रतियोगी परीक्षाओं के लिए **राजस्थान इतिहास (Rajasthan History)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(सिसोदिया|sisodia|आर\s*एस\s*सिसोदिया|rs\s*sisodia)/i, ans: "⚖️ **आर. एस. सिसोदिया सर** लेज़र क्लासेज झालावाड़ में **संविधान एवं राजव्यवस्था (Polity & Constitution)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(लोकेश|lokesh)/i, ans: "🧮 **लोकेश गुर्जर सर** लेज़र क्लासेज झालावाड़ में **रीज़निंग एवं गणित (Reasoning & Maths)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(हरिओम|hariom)/i, ans: "🎭 **हरिओम सुमन सर** लेज़र क्लासेज झालावाड़ में **राजस्थान कला और संस्कृति (Rajasthan Art & Culture)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(दुर्गालाल|durgalal)/i, ans: "📜 **दुर्गालाल राठोर सर** लेज़र क्लासेज झालावाड़ में **संस्कृत (Sanskrit)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(सुष्मिता|sushmita)/i, ans: "🌏 **सुष्मिता मैम** लेज़र क्लासेज झालावाड़ में **भारत का भूगोल (Indian Geography)** पढ़ाती हैं।", acts: [TEACHERS_L] },
      { re: /(भानूप्रताप|भानुप्रताप|bhanupratap|bhanu\s*pratap|bhanu\s*sir)/i, ans: "💻 **भानूप्रताप सिंह सर** लेज़र क्लासेज झालावाड़ में **कंप्यूटर (Computer)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(लखन|lakhan)/i, ans: "🔬 **लखन राठोर सर** लेज़र क्लासेज झालावाड़ में **विज्ञान (Science)** पढ़ाते हैं।", acts: [TEACHERS_L] },
      { re: /(भूपेंद्र|भूपेन्द्र|bhupendra)/i, ans: "⚙️ **भूपेंद्र सर (Bhupendra Kumar Lodha)** लेज़र क्लासेज झालावाड़ के **वेबसाइट, ऐप एवं ऑनलाइन सिस्टम एडमिनिस्ट्रेटर** हैं।", acts: [TEACHERS_L] },
      { re: /(सभी\s*शिक्षक|कौन\s*कौन\s*से\s*शिक्षक|teachers\s*list|faculty|फैकल्टी|टीचर\s*कौन|शिक्षक\s*कौन)/i, ans: "👨‍🏫 **लेज़र क्लासेज झालावाड़ के अनुभवी शिक्षक:**\n• मनीष कुलारिया सर (सामान्य हिन्दी)\n• आर. एस. सिसोदिया सर (संविधान)\n• लोकेश गुर्जर सर (रीज़निंग व गणित)\n• नवीन सुमन सर (राजस्थान इतिहास)\n• मनोज मेरोठा सर (राजस्थान भूगोल)\n• हरिओम सुमन सर (कला व संस्कृति)\n• दुर्गालाल राठोर सर (संस्कृत)\n• सुष्मिता मैम (भारत का भूगोल)\n• भानूप्रताप सिंह सर (कंप्यूटर)\n• लखन राठोर सर (विज्ञान)", acts: [TEACHERS_L, WA] }
    ];
    for (var ti = 0; ti < TEACHERS.length; ti++) {
      if (TEACHERS[ti].re.test(txt)) return TEACHERS[ti];
    }

    /* 2. Sunday Test Form */
    if (/(संडे\s*टेस्ट|sunday\s*test|रविवार\s*टेस्ट|omr\s*टेस्ट|omr\s*test|टेस्ट\s*फॉर्म|test\s*form|test\s*registration|टेस्ट\s*रजिस्ट्रेशन|google\s*form|गूगल\s*फॉर्म)/i.test(txt)) {
      return {
        ans: "📝 **रविवार OMR टेस्ट का फॉर्म भरने के स्टेप:**\n1. स्क्रीन के ऊपर मेन्यू में पीले रंग के **'📝 SUNDAY TEST'** बटन या होमपेज पर **'रविवार OMR टेस्ट'** बॉक्स में **'अभी रजिस्टर करें'** पर क्लिक करें।\n2. खुले हुए Google Form में अपना नाम, मोबाइल नंबर और बैच भरकर Submit कर दें (सिर्फ 1 मिनट लगेगा)।\n\nसीधे फॉर्म खोलने के लिए नीचे क्लिक करें:",
        acts: [SUNDAY_FORM_L, WA]
      };
    }

    /* 3. WhatsApp kaise karein */
    if (/(whatsapp|watsp|watsap|whastapp|whatsap|वाट्सएप|व्हाट्सएप|वॉट्सऐप|सर\s*से\s*बात\s*कैसे|मैसेज\s*कैसे\s*कर)/i.test(txt)) {
      return {
        ans: "💬 **सर से WhatsApp पर बात करने के आसान स्टेप:**\n1. स्क्रीन के **नीचे दाईं ओर (Right Side Corner)** में हरे रंग का **WhatsApp** बटन है, उस पर क्लिक करें।\n2. खुले हुए बॉक्स में **अपना नाम** लिखें।\n3. अपनी **परीक्षा चुनें** (जैसे REET, BSTC, CET आदि) और **'WhatsApp पर भेजें'** पर क्लिक करें — मैसेज अपने आप सर (88754 72511) को सेंड हो जाएगा!\n\nया नीचे दिए बटन से अभी WhatsApp बॉक्स खोलें:",
        acts: [{ label: "💬 अभी WhatsApp पॉपअप खोलें", fn: "openWa" }, CALL]
      };
    }

    /* 3.5. Vacancy, Exam Date, Form Date, Admit Card & Result (Strict Offline - No Syllabus/No Fake Dates) */
    if (/(वैकेंसी|वेकेंसी|भर्ती|vacancy|vacency|bharti|विज्ञप्ति|notification|नोटिफिकेशन|फॉर्म\s*कब|form\s*kab|आवेदन\s*कब|exam\s*date|परीक्षा\s*तिथि|परीक्षा\s*कब|एग्जाम\s*कब|result\s*kab|रिजल्ट\s*कब|रिज़ल्ट\s*कब|एडमिट\s*कार्ड|admit\s*card|कब\s*आएगी|कब\s*आयेगी|कब\s*तक\s*आ\s*सकती|कब\s*आ\s*सकती|कब\s*होगी|कब\s*होगा)/i.test(txt) && !/(संडे\s*टेस्ट|sunday\s*test|रविवार\s*टेस्ट|ऑफ़िस|ऑफिस|कोचिंग|बैच|batch|क्लास|class|डेमो|demo)/i.test(txt)) {
      return {
        ans: "📢 **भर्ती / परीक्षा तिथि की सूचना:**\nमेरे पास अभी इसकी कोई आधिकारिक तारीख या सूचना नहीं है, इसलिए मैं कोई पक्की डेट नहीं बता सकता।\n\nकृपया सटीक और ताज़ा अपडेट के लिए संबंधित विभाग की **आधिकारिक वेबसाइट** (जैसे RSSB, RPSC, BSER या राजस्थान पुलिस) को नियमित रूप से देखते रहें।",
        acts: [{ label: "📢 Telegram अपडेट्स ज्वाइन करें", href: TG_URL, ext: true }, WA]
      };
    }

    /* 4. Subject-wise Books / Notes Download (Skip ONLY if user asks Gemini to create/write notes) */
    if (!wantsCreateNotes && (hasNotesWord || wantsDownload)) {
      var SUBJECT_BOOKS = [
        { re: /(हिंदी|हिन्दी|hindi)/i, ans: bookSteps("सामान्य हिन्दी"), acts: [{ label: "📂 हिन्दी फ़ोल्डर खोलें", fn: "openBookFolder0" }, { label: "⬇ हिन्दी PDF 2 डाउनलोड करें", href: "pdf/books/hindi/pdf2.pdf", pdf: true }, BOOKS_L] },
        { re: /(पर्यावरण|paryavaran|pryavaran|\bevs\b|environment)/i, ans: bookSteps("पर्यावरण अध्ययन (EVS)"), acts: [BOOKS_L, NOTES_L] },
        { re: /(मनोविज्ञान|शिक्षण|सोशियोलॉजी|सोशियोलोजी|psychology|sociology|shikshan|pedagogy)/i, ans: bookSteps("शिक्षण अभिरुचि / मनोविज्ञान"), acts: [{ label: "📂 शिक्षण फ़ोल्डर खोलें", href: "notes.html#books-7" }, BOOKS_L] },
        { re: /(भूगोल|ज्योग्राफी|bhugol|geography|\bgeo\b)/i, ans: bookSteps("राजस्थान भूगोल"), acts: [{ label: "📂 राजस्थान भूगोल फ़ोल्डर खोलें", fn: "openBookFolder1" }, { label: "⬇ भूगोल PDF 2 डाउनलोड करें", href: "pdf/books/rj-geography/pdf2.pdf", pdf: true }, BOOKS_L] },
        { re: /(इतिहास|हिस्ट्री|itihas|history)/i, ans: bookSteps("राजस्थान इतिहास"), acts: [{ label: "📂 राजस्थान इतिहास फ़ोल्डर खोलें", fn: "openBookFolder2" }, { label: "⬇ इतिहास नोट्स PDF डाउनलोड करें", href: "pdf/books/rj-history/pdf1.pdf", pdf: true }, BOOKS_L] },
        { re: /(कला\s*संस्कृति|कला\s*और\s*संस्कृति|संस्कृति|कल्चर|sanskriti|culture)/i, ans: bookSteps("राजस्थान कला व संस्कृति"), acts: [{ label: "📂 कला व संस्कृति फ़ोल्डर खोलें", fn: "openBookFolder3" }, { label: "⬇ संस्कृति नोट्स PDF डाउनलोड करें", href: "pdf/books/rj-culture/pdf1.pdf", pdf: true }, BOOKS_L] },
        { re: /(कंप्यूटर|कम्प्यूटर|computer)/i, ans: bookSteps("कंप्यूटर"), acts: [{ label: "📂 कंप्यूटर फ़ोल्डर खोलें", fn: "openBookFolder4" }, { label: "⬇ कंप्यूटर PDF 2 डाउनलोड करें", href: "pdf/books/computer/pdf2.pdf", pdf: true }, BOOKS_L] },
        { re: /(करंट|current\s*affair|current\s*gk|501|500\s*mcq|1000\s*mcq)/i, ans: bookSteps("राजस्थान करंट अफेयर"), acts: [{ label: "📂 करंट अफेयर फ़ोल्डर खोलें", fn: "openBookFolder0" }, { label: "⚡ भाग-2: प्रश्न 501–1000 PDF", href: "pdf/books/current-affairs/rajasthan-ca-501-1000.pdf", pdf: true }, BOOKS_L] },
        { re: /(पॉलिटी|राजनीति|संविधान|polity|rajniti|constitution)/i, ans: bookSteps("राजनीति / पॉलिटी"), acts: [{ label: "📂 राजनीति / पॉलिटी फ़ोल्डर खोलें", fn: "openBookFolder5" }, { label: "⬇ पॉलिटी PDF 2 डाउनलोड करें", href: "pdf/books/polity/pdf2.pdf", pdf: true }, BOOKS_L] }
      ];
      for (var si = 0; si < SUBJECT_BOOKS.length; si++) {
        if (SUBJECT_BOOKS[si].re.test(txt)) return SUBJECT_BOOKS[si];
      }
    }

    /* 5. Exam-wise Syllabus & Test Paper Download */
    if (!wantsCreateNotes && (hasSyllabusWord || hasNotesWord || wantsDownload)) {
      var EXAM_DOCS = [
        { re: /(cet|सीईटी|सीइटी)/i, ans: syllabusSteps("CET (12+ व Graduation)"), acts: [{ label: "📄 CET 12+ सिलेबस PDF", href: "pdf/cet/12th/syllabus.pdf", pdf: true }, { label: "📄 CET Graduation सिलेबस PDF", href: "pdf/cet/graduation/syllabus.pdf", pdf: true }, { label: "📂 CET टेस्ट पेपर खोलें", fn: "openCetNotes" }] },
        { re: /(reet|रीट|\bret\b)/i, ans: syllabusSteps("REET (Level 1 व Level 2)"), acts: [{ label: "📄 REET L1 Pre सिलेबस PDF", href: "pdf/reet/level1-pre-syllabus.pdf", pdf: true }, { label: "📄 REET L1 Mains सिलेबस PDF", href: "pdf/reet/level1-mains-syllabus.pdf", pdf: true }, { label: "📄 REET L2 Pre सिलेबस PDF", href: "pdf/reet/level2-pre-syllabus.pdf", pdf: true }, { label: "📄 REET L2 Mains सिलेबस PDF", href: "pdf/reet/level2-mains-syllabus.pdf", pdf: true }] },
        { re: /(bstc|बीएसटीसी|bstsi)/i, ans: syllabusSteps("BSTC"), acts: [{ label: "📄 BSTC सिलेबस PDF डाउनलोड करें", href: "pdf/bstc/syllabus.pdf", pdf: true }, { label: "📂 BSTC 15 टेस्ट पेपर खोलें", fn: "openBstcNotes" }] },
        { re: /(vdo|वीडीओ|ग्राम\s*विकास)/i, ans: syllabusSteps("VDO"), acts: [{ label: "📄 VDO सिलेबस PDF डाउनलोड करें", href: "pdf/vdo/syllabus.pdf", pdf: true }, { label: "📂 VDO टेस्ट पेपर खोलें", fn: "openVdoNotes" }] },
        { re: /(police|pulis|पुलिस)/i, ans: syllabusSteps("राजस्थान पुलिस"), acts: [{ label: "📄 राजस्थान पुलिस सिलेबस PDF", href: "pdf/rj-police/syllabus.pdf", pdf: true }, { label: "📂 पुलिस टेस्ट पेपर खोलें", fn: "openPoliceNotes" }] },
        { re: /(ldc|एलडीसी)/i, ans: syllabusSteps("राजस्थान LDC"), acts: [{ label: "📄 LDC सिलेबस PDF डाउनलोड करें", href: "pdf/ldc/syllabus.pdf", pdf: true }, { label: "📂 LDC टेस्ट पेपर खोलें", fn: "openLdcNotes" }] },
        { re: /(ptet|पीटीईटी)/i, ans: syllabusSteps("राजस्थान PTET"), acts: [{ label: "📄 PTET सिलेबस PDF डाउनलोड करें", href: "pdf/ptet/syllabus.pdf", pdf: true }, { label: "📂 PTET टेस्ट पेपर खोलें", fn: "openPtetNotes" }] },
        { re: /(4th\s*grade|fourth\s*grade|चतुर्थ\s*श्रेणी)/i, ans: syllabusSteps("राजस्थान 4th Grade"), acts: [{ label: "📄 4th Grade सिलेबस PDF", href: "pdf/4th-grade/syllabus.pdf", pdf: true }, { label: "📂 4th Grade टेस्ट पेपर खोलें", fn: "open4thNotes" }] },
        { re: /(patwari|पटवारी)/i, ans: syllabusSteps("राजस्थान पटवारी"), acts: [{ label: "📄 पटवारी सिलेबस PDF डाउनलोड करें", href: "pdf/patwari/syllabus.pdf", pdf: true }, { label: "📂 पटवारी टेस्ट पेपर खोलें", fn: "openPatwariNotes" }] }
      ];
      for (var ei = 0; ei < EXAM_DOCS.length; ei++) {
        if (EXAM_DOCS[ei].re.test(txt)) return EXAM_DOCS[ei];
      }
    }

    /* 6. General Syllabus Download */
    if (!wantsCreateNotes && hasSyllabusWord) {
      return {
        ans: "📄 **किसी भी परीक्षा का सिलेबस डाउनलोड करने के स्टेप:**\n1. स्क्रीन के ऊपर मेन्यू में **'FREE GIFT'** या नीचे दाईं ओर **'📂 फ्री नोट्स'** बटन पर क्लिक करें।\n2. वहाँ आपको **दो सेक्शन** मिलेंगे — **'📄 सिलेबस व टेस्ट पेपर'** और **'📚 फ्री बुक्स व नोट्स'**।\n3. **'📄 सिलेबस व टेस्ट पेपर'** पर क्लिक करें और अपनी परीक्षा (REET, BSTC, CET, पटवारी, VDO, पुलिस, LDC, PTET, 4th Grade) चुनकर सिलेबस PDF डाउनलोड करें!",
        acts: [EXAMS_L, BOOKS_L]
      };
    }

    /* 7. General Notes / Books / PDF / Model Paper Download */
    if (!wantsCreateNotes && (hasNotesWord || /(फ्री\s*गिफ्ट|free\s*gift|स्टडी\s*लाइब्रेरी|study\s*library)/i.test(txt))) {
      return {
        ans: "📥 **फ्री नोट्स, बुक्स और मॉडल पेपर डाउनलोड करने के स्टेप:**\n1. स्क्रीन के ऊपर मेन्यू में **'FREE GIFT'** या नीचे दाईं ओर **'📂 फ्री नोट्स'** बटन पर क्लिक करें।\n2. वहाँ आपको **दो सेक्शन** मिलेंगे:\n   • **📄 सिलेबस व टेस्ट पेपर:** परीक्षा के अनुसार सिलेबस व 15 मॉडल पेपर के लिए।\n   • **📚 फ्री बुक्स व नोट्स:** विषय के अनुसार (हिन्दी, पर्यावरण, भूगोल, इतिहास, संस्कृति, कंप्यूटर, पॉलिटी, करंट अफेयर) बुक व नोट्स के लिए।\n3. अपनी पसंद का सेक्शन और विषय चुनें और सीधे PDF डाउनलोड करें!",
        acts: [BOOKS_L, EXAMS_L]
      };
    }

    /* 8. Review kaise likhein */
    if (/(review|रिव्यू|rating|रेटिंग|feedback|फीडबैक)/i.test(txt)) {
      return {
        ans: "⭐ **वेबसाइट पर रिव्यू लिखने के स्टेप:**\n1. होमपेज पर **'विद्यार्थियों की राय'** सेक्शन में जाएँ।\n2. वहाँ **'✍️ रिव्यू लिखें'** बटन पर क्लिक करें।\n3. अपना नाम, बैच, स्टार रेटिंग और अनुभव लिखकर **'रिव्यू भेजें'** दबा दें।",
        acts: [{ label: "⭐ रिव्यू सेक्शन पर जाएँ", href: "#reviews" }]
      };
    }

    /* 9. App & Telegram */
    if (/(मोबाइल\s*ऐप|mobile\s*app|\bapp\b|ऐप\s*डाउनलोड|play\s*store|प्ले\s*स्टोर)/i.test(txt)) {
      return {
        ans: "📱 **Laser Classes का मोबाइल ऐप डाउनलोड करने के स्टेप:**\nहोमपेज पर सबसे ऊपर पीले रंग का **'ऐप डाउनलोड करें'** बटन है (या नीचे दिए बटन से सीधे Google Play Store से डाउनलोड करें)। ऐप पर ऑनलाइन मॉक टेस्ट और स्टडी मटेरियल उपलब्ध है।",
        acts: [{ label: "📱 Play Store से ऐप डाउनलोड करें", href: APP_URL, ext: true }]
      };
    }
    if (/(telegram|टेलीग्राम|चैनल\s*ज्वाइन)/i.test(txt)) {
      return {
        ans: "📢 **Laser Classes का आधिकारिक Telegram चैनल (@Laserclasses01):**\nहोमपेज के ऊपर नीले **'Telegram चैनल ज्वाइन करें'** बटन या नीचे दिए लिंक से सीधे ज्वाइन करें।",
        acts: [{ label: "📢 Telegram चैनल ज्वाइन करें", href: TG_URL, ext: true }]
      };
    }

    /* 10. Demo Class & Admission */
    if (/(demo|dmo|डेमो|फ्री\s*क्लास|free\s*class|ट्रायल|admission|admison|एडमिशन|प्रवेश)/i.test(txt)) {
      return {
        ans: "🎯 **3 दिन की फ्री डेमो क्लास और एडमिशन के 4 आसान स्टेप:**\n1. नीचे दाईं ओर **WhatsApp** या **कॉल (88754 72511)** करके संपर्क करें।\n2. संस्थान आकर **3 दिन की फ्री डेमो क्लास** लें और पढ़ाने का तरीका देखें।\n3. संतुष्ट होने पर ऑफ़िस में फीस जमा करके एडमिशन पक्का करें।\n4. बैच जॉइन करें — क्लास, रविवार OMR टेस्ट और ऐप शुरू!",
        acts: [{ label: "💬 फ्री डेमो बुक करें", fn: "openWa" }, { label: "📝 एडमिशन सेक्शन देखें", href: "#admission" }, CALL]
      };
    }

    /* 11. Courses & RAS Batch */
    if (/(कौन\s*कौन\s*से\s*कोर्स|कोर्स\s*लिस्ट|courses|kors|कौन\s*से\s*बैच|batch\s*list|नया\s*बैच)/i.test(txt)) {
      return {
        ans: "📚 **Laser Classes Jhalawar के प्रमुख कोर्स (सुबह व शाम दोनों पारियों में):**\n• BSTC एवं PTET\n• REET (ग्रेड 1, 2, 3)\n• CET (12+ व Graduation), पटवारी, SI, VDO, LDC\n• राजस्थान पुलिस एवं 4th Grade\n• RAS फाउंडेशन बैच (Prelims + Mains)",
        acts: [{ label: "📚 कोर्स सेक्शन देखें", href: "#courses" }, WA]
      };
    }
    if (/(\bras\b|आरएएस|आर\.ए\.एस)/i.test(txt) && /(बैच|batch|कोर्स|course|जानकारी|क्लास|class|फीस|fees|तैयारी|लेज़र|laser)/i.test(txt)) {
      return {
        ans: "🏛️ **Laser Classes Jhalawar में RAS फाउंडेशन बैच:**\nयहाँ RAS (Prelims + Mains) की संपूर्ण तैयारी, नियमित टेस्ट और व्यक्तिगत मार्गदर्शन उपलब्ध है। नए बैच व समय की जानकारी के लिए सीधे सर से संपर्क करें:",
        acts: [{ label: "💬 RAS बैच की जानकारी लें", fn: "openWa" }, CALL]
      };
    }

    /* 12. Address, Timing, Phone, Fees */
    if (/(पता|address|adrs|location|लोकेशन|कहाँ\s*है|कहां\s*है|timing|समय|कब\s*खुल|ऑफ़िस|ऑफिस|phone|number|नंबर|call|कॉल|संपर्क|contact)/i.test(txt)) {
      return {
        ans: "📍 **लेज़र क्लासेज झालावाड़ का पता व समय:**\n• **पता:** यूनियन बैंक के सामने, तांगा अड्डा, मंगलपुरा, झालावाड़, राजस्थान (326001)\n• **फ़ोन / WhatsApp:** 88754 72511, 92521 20834\n• **समय:** सोमवार से शनिवार (सुबह 7:00 से शाम 7:00 बजे तक) | रविवार: केवल OMR टेस्ट व डाउट सत्र",
        acts: [CALL, WA, { label: "📍 मैप व संपर्क देखें", href: "#footer-contact-heading" }]
      };
    }
    if (/(फीस|fees|fee|किस्त|installment|खर्च|चार्ज)/i.test(txt)) {
      return {
        ans: "💰 **फीस की जानकारी:**\nसभी कोर्स के लिए उचित और किफ़ायती फीस रखी गई है। अपने कोर्स की सटीक फीस व डिस्काउंट जानने के लिए सीधे WhatsApp या कॉल करें:",
        acts: [{ label: "💬 WhatsApp पर फीस पूछें", fn: "openWa" }, CALL]
      };
    }

    return null;
  }

  var WORD_MAP = { "not": "notes", "nots": "notes", "silbus": "syllabus", "silebus": "syllabus", "watsp": "whatsapp", "watsap": "whatsapp", "ret": "reet", "bstsi": "bstc", "pulis": "police", "pepar": "paper", "downlod": "download", "dounload": "download", "buk": "book" };

  function normalizeHindi(str) {
    return String(str || "").toLowerCase().replace(/[?!.,।|"'`~@#$%^&*()_+=\[\]{};:<>\/-]+/g, " ").replace(/\s+/g, " ").trim().split(" ").map(function (t) {
      return Object.prototype.hasOwnProperty.call(WORD_MAP, t) ? WORD_MAP[t] : t;
    }).join(" ");
  }

  var unknownStreak = 0, replyTimer = null;
  function removeTyping() { var old = document.getElementById("aiTyping"); if (old) old.remove(); }
  function showTyping() {
    removeTyping();
    var wrap = document.createElement("div"); wrap.className = "ai-row bot"; wrap.id = "aiTyping";
    var av = document.createElement("div"); av.className = "ai-m-av"; av.innerHTML = MINI_AV_SVG;
    var dots = document.createElement("div"); dots.className = "ai-typing"; dots.innerHTML = "<i></i><i></i><i></i>";
    wrap.appendChild(av); wrap.appendChild(dots); msgs.appendChild(wrap); msgs.scrollTop = msgs.scrollHeight;
  }

  function addMsg(text, who, acts) {
    var row = document.createElement("div"); row.className = "ai-row " + who;
    if (who === "bot") { var av = document.createElement("div"); av.className = "ai-m-av"; av.innerHTML = MINI_AV_SVG; row.appendChild(av); }
    var d = document.createElement("div"); d.className = "ai-m";
    if (who === "bot") d.innerHTML = formatBotText(text);
    else d.textContent = text;
    if (acts && acts.length) {
      var bar = document.createElement("div"); bar.className = "ai-act";
      acts.forEach(function (rawAct) {
        var a = (rawAct && rawAct.fn && rawAct.fn !== "openWa") ? { label: rawAct.label, href: dest(rawAct) } : rawAct;
        if (a.fn === "openWa") {
          var b = document.createElement("button"); b.type = "button"; b.textContent = a.label;
          b.addEventListener("click", function () { closeChat(); var wb = document.querySelector(".openWaBtn"); if (wb) wb.click(); });
          bar.appendChild(b);
        } else if (a.href) {
          var lk = document.createElement("a"); lk.href = a.href; lk.textContent = a.label;
          if (a.pdf || a.ext) { lk.target = "_blank"; lk.rel = "noopener"; }
          else if (a.href.indexOf("notes.html") === 0) {
            lk.addEventListener("click", function (e) {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault(); closeChat();
              if (typeof window.LC_GO_NOTES === "function") window.LC_GO_NOTES(); else window.location.assign(a.href);
            });
          } else { lk.addEventListener("click", function () { closeChat(); }); }
          bar.appendChild(lk);
        }
      });
      d.appendChild(bar);
    }
    if (who === "bot" && "speechSynthesis" in window) {
      var spBtn = document.createElement("button");
      spBtn.type = "button";
      spBtn.className = "ai-speak";
      spBtn.textContent = "🔊 सुनें";
      spBtn.addEventListener("click", function () { toggleSpeak(text, spBtn); });
      d.appendChild(spBtn);
    }
    row.appendChild(d); msgs.appendChild(row); msgs.scrollTop = msgs.scrollHeight;
  }

  /* Text-to-Speech (Bolkar sunana - Natural Hindi Voice) */
  var activeSpeakBtn = null;
  var speakSession = 0;
  var cachedHindiVoice = null;

  function pickBestHindiVoice() {
    if (!("speechSynthesis" in window) || !window.speechSynthesis.getVoices) return null;
    var voices = window.speechSynthesis.getVoices() || [];
    if (!voices.length) return cachedHindiVoice;
    var best = null, bestScore = -999;
    for (var i = 0; i < voices.length; i++) {
      var v = voices[i];
      var lang = String(v.lang || "").toLowerCase();
      var name = String(v.name || "").toLowerCase();
      if (!/^hi\b/.test(lang) && name.indexOf("hindi") === -1 && name.indexOf("हिन्दी") === -1) continue;
      var score = 0;
      if (lang === "hi-in") score += 20;
      if (/(natural|neural|online)/i.test(name)) score += 100;
      if (/(swara|madhur|lekha|google)/i.test(name)) score += 60;
      if (!v.localService) score += 25;
      if (/(espeak|hemant|kalpana)/i.test(name)) score -= 30;
      if (score > bestScore) { bestScore = score; best = v; }
    }
    if (best) cachedHindiVoice = best;
    return best;
  }

  if ("speechSynthesis" in window) {
    pickBestHindiVoice();
    if ("onvoiceschanged" in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = pickBestHindiVoice;
    }
  }

  function stopSpeak() {
    speakSession += 1;
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    if (activeSpeakBtn) {
      activeSpeakBtn.classList.remove("speaking");
      activeSpeakBtn.textContent = "🔊 सुनें";
      activeSpeakBtn = null;
    }
  }

  function cleanForSpeech(t) {
    return String(t || "")
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/\*\*/g, "")
      .replace(/[*_`#]/g, "")
      .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, " ")
      .replace(/\n+\s*[•\-]\s*/g, "। ")
      .replace(/\n+/g, "। ")
      .replace(/[•]/g, " ")
      .replace(/\s*([।?!])\s*/g, "$1 ")
      .replace(/([।.?!]\s*){2,}/g, "। ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function splitSpeechChunks(text) {
    var parts = text.match(/[^।.?!]+[।.?!]*/g) || [text];
    var chunks = [], cur = "";
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim();
      if (!p) continue;
      if (cur && (cur.length + p.length + 1) > 165) {
        chunks.push(cur);
        cur = p;
      } else {
        cur = cur ? (cur + " " + p) : p;
      }
    }
    if (cur) chunks.push(cur);
    return chunks;
  }

  function toggleSpeak(text, btn) {
    if (!("speechSynthesis" in window)) return;
    if (activeSpeakBtn === btn) { stopSpeak(); return; }
    stopSpeak();
    var clean = cleanForSpeech(text);
    if (!clean) return;

    var mySession = speakSession;
    var chunks = splitSpeechChunks(clean);
    var bestVoice = pickBestHindiVoice();

    activeSpeakBtn = btn;
    btn.classList.add("speaking");
    btn.textContent = "⏹ रोकें";

    var idx = 0;
    function speakNext() {
      if (mySession !== speakSession) return;
      if (idx >= chunks.length) {
        if (activeSpeakBtn === btn) stopSpeak();
        return;
      }
      var u = new SpeechSynthesisUtterance(chunks[idx++]);
      u.lang = "hi-IN";
      u.rate = 0.96;
      u.pitch = 1.03;
      u.volume = 1.0;
      if (bestVoice) u.voice = bestVoice;
      u.onend = function () {
        if (mySession === speakSession) speakNext();
      };
      u.onerror = function () {
        if (mySession === speakSession && activeSpeakBtn === btn) stopSpeak();
      };
      window.speechSynthesis.speak(u);
    }
    speakNext();
  }

  function showNetworkFallback(err) {
    unknownStreak += 1;
    var msgText;
    if (err && err.status === 429) {
      msgText = "अभी ज़्यादा सवाल आने की वजह से AI कुछ देर के लिए व्यस्त है। कृपया 1 मिनट बाद प्रयास करें या सीधे सर से WhatsApp पर बात करें:";
    } else if (unknownStreak >= 2) {
      msgText = "नेटवर्क की वजह से जवाब नहीं आ पाया। आप सीधे सर से WhatsApp पर बात कर सकते हैं:";
    } else {
      msgText = "अभी जवाब लोड नहीं हो पाया, कृपया दोबारा कोशिश करें या नीचे से नोट्स/WhatsApp खोलें।";
    }
    addMsg(msgText, "bot", [WA, { label: "📂 फ्री नोट्स खोलें", fn: "openNotes" }]);
  }

  function reply(q) {
    if (replyTimer) clearTimeout(replyTimer);
    showTyping();

    var raw = String(q || "").toLowerCase().trim();
    var norm = normalizeHindi(raw);
    var offlineHit = matchWebsiteOffline(raw, norm);

    if (offlineHit) {
      replyTimer = setTimeout(function () {
        removeTyping(); unknownStreak = 0;
        addMsg(offlineHit.ans, "bot", offlineHit.acts);
      }, 380);
    } else {
      askGemini(
        q,
        function (aiReply) {
          removeTyping(); unknownStreak = 0;
          addMsg(aiReply, "bot");
        },
        function (err) {
          removeTyping();
          showNetworkFallback(err);
        }
      );
    }
  }

  /* Mobile keyboard & viewport handler */
  input.setAttribute("enterkeyhint", "send");
  var vv = window.visualViewport;
  function resetChatPos() {
    box.style.top = "";
    box.style.bottom = "";
    box.style.height = "";
    box.style.maxHeight = "";
  }
  function fitMobileChat() {
    if (box.hidden) return;
    if (window.innerWidth > 767 || !vv) { resetChatPos(); return; }
    var kbOpen = (window.innerHeight - vv.height) > 100;
    if (kbOpen) {
      var pad = 8;
      box.style.setProperty("top", Math.max(pad, Math.round(vv.offsetTop + pad)) + "px", "important");
      box.style.setProperty("bottom", "auto", "important");
      box.style.setProperty("height", Math.max(200, Math.round(vv.height - pad * 2)) + "px", "important");
      box.style.setProperty("max-height", "none", "important");
      setTimeout(function () { msgs.scrollTop = msgs.scrollHeight; }, 60);
    } else {
      resetChatPos();
    }
  }
  if (vv) {
    vv.addEventListener("resize", fitMobileChat);
    vv.addEventListener("scroll", fitMobileChat);
  }
  window.addEventListener("resize", fitMobileChat);
  input.addEventListener("focus", function () {
    setTimeout(fitMobileChat, 120);
    setTimeout(fitMobileChat, 350);
  });
  input.addEventListener("blur", function () {
    setTimeout(fitMobileChat, 200);
  });

  var greeted = false;
  function openChat() {
    hideHint(); box.hidden = false; resetChatPos();
    if (!greeted) { greeted = true; addMsg("नमस्ते! 🙏 मैं Laser Sahayak हूँ।\nवेबसाइट गाइड, फ्री नोट्स, सिलेबस या पढ़ाई से जुड़ा कोई भी सवाल पूछिए।", "bot"); }
    setTimeout(fitMobileChat, 80);
  }
  function closeChat() {
    stopSpeak();
    box.hidden = true;
    input.blur();
    resetChatPos();
  }

  /* Voice-to-Text (Mic button) */
  var micBtn = document.getElementById("aiMic");
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (micBtn && SR) {
    micBtn.hidden = false;
    var recog = new SR();
    recog.lang = "hi-IN";
    recog.interimResults = false;
    recog.maxAlternatives = 1;
    var isListening = false;

    var MIC_ICON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 10.5a6.5 6.5 0 0 0 13 0"/><line x1="12" y1="17" x2="12" y2="21.5"/><line x1="8.5" y1="21.5" x2="15.5" y2="21.5"/></svg>';
    var STOP_ICON_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2.5"/></svg>';

    function stopMicUI() {
      isListening = false;
      micBtn.classList.remove("listening");
      micBtn.innerHTML = MIC_ICON_SVG;
      input.placeholder = "अपना सवाल यहाँ बोलें या लिखें...";
    }

    micBtn.addEventListener("click", function () {
      stopSpeak();
      if (isListening) { try { recog.stop(); } catch (e) {} stopMicUI(); return; }
      try {
        isListening = true;
        micBtn.classList.add("listening");
        micBtn.innerHTML = STOP_ICON_SVG;
        input.placeholder = "बोलिए, मैं सुन रहा हूँ...";
        recog.start();
      } catch (e) { stopMicUI(); }
    });

    recog.onresult = function (ev) {
      var spoken = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript.trim() : "";
      stopMicUI();
      if (spoken) {
        input.value = spoken;
        input.focus();
      }
    };
    recog.onerror = recog.onend = function () { stopMicUI(); };
  }

  fab.addEventListener("click", function (e) { e.preventDefault(); if (box.hidden) openChat(); else closeChat(); });
  if (closeBtn) closeBtn.addEventListener("click", function (e) { e.preventDefault(); closeChat(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !box.hidden) closeChat(); });
  if (chips) chips.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; var q = b.getAttribute("data-q") || b.textContent; addMsg(q, "usr"); reply(q); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var q = input.value.trim(); if (!q) return;
    input.value = ""; addMsg(q, "usr"); reply(q);
  });
})();

(function () {
  var overlay = document.getElementById("pageGoAnim");
  var navigating = false;
  function goToNotesPage() {
    if (navigating) return; navigating = true;
    if (!overlay || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) { window.location.assign("notes.html"); return; }
    overlay.classList.add("show"); overlay.setAttribute("aria-hidden", "false");
    setTimeout(function () { window.location.assign("notes.html"); }, 280);
  }
  window.addEventListener("pageshow", function () { navigating = false; if (overlay) { overlay.classList.remove("show"); overlay.setAttribute("aria-hidden", "true"); } });
  document.querySelectorAll('a[href="notes.html"]').forEach(function (linkEl) {
    linkEl.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault(); e.stopPropagation(); goToNotesPage();
    });
  });
  window.LC_GO_NOTES = goToNotesPage;
})();

(function () {
  var themeBtn = document.getElementById("themeToggle"), themeIc = document.getElementById("themeIc"), themeTx = document.getElementById("themeTx");
  function syncThemeUI() {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (themeIc) themeIc.textContent = isDark ? "☀️" : "🌙";
    if (themeTx) themeTx.textContent = isDark ? "लाइट" : "डार्क";
    if (themeBtn) themeBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
  }
  syncThemeUI();
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var isDark = document.documentElement.getAttribute("data-theme") === "dark";
    if (isDark) { document.documentElement.removeAttribute("data-theme"); try { localStorage.setItem("lc_theme_v1", "light"); } catch (e) {} }
    else { document.documentElement.setAttribute("data-theme", "dark"); try { localStorage.setItem("lc_theme_v1", "dark"); } catch (e) {} }
    syncThemeUI();
  });

  var tBox = document.getElementById("stTimer"), tLbl = document.getElementById("stTimerLbl");
  var dEl = document.getElementById("stDays"), hEl = document.getElementById("stHours"), mEl = document.getElementById("stMins"), sEl = document.getElementById("stSecs");
  var regBtn = document.getElementById("stRegBtn");
  var ST_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScMvmnZyRDrfdLeQP11vuADLgIXU5W1l3kXiFU5fVjV0DxQOA/viewform?usp=dialog";

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function updateCountdown() {
    var now = new Date(), day = now.getDay(), hrs = now.getHours();

    /* Registration Button: Saturday 6:00 PM (18:00) se Sunday 10:00 AM (10:00) tak active */
    if (regBtn) {
      var isRegOpen = (day === 6 && hrs >= 18) || (day === 0 && hrs < 10);
      if (isRegOpen) {
        regBtn.href = ST_FORM_URL;
        regBtn.target = "_blank";
        regBtn.rel = "noopener";
        regBtn.textContent = "🟢 अभी रजिस्टर करें (खुला है!)";
        regBtn.style.pointerEvents = "auto";
        regBtn.style.opacity = "1";
        regBtn.style.animation = "";
        regBtn.removeAttribute("aria-disabled");
      } else {
        regBtn.removeAttribute("href");
        regBtn.removeAttribute("target");
        regBtn.textContent = "🔒 शनिवार 6:00 PM से रविवार 10:00 AM तक";
        regBtn.style.pointerEvents = "none";
        regBtn.style.opacity = "0.75";
        regBtn.style.animation = "none";
        regBtn.setAttribute("aria-disabled", "true");
      }
    }

    if (!tBox || !dEl) return;
    if (day === 0 && hrs >= 9 && hrs < 12) {
      if (tLbl) tLbl.textContent = "";
      tBox.style.display = "block";
      tBox.innerHTML = '<span class="st-live-msg">🔥 आज का रविवार OMR टेस्ट चल रहा है — अगले रविवार के लिए अभी रजिस्टर करें!</span>';
      return;
    }
    var target = new Date(now), daysAhead = (7 - day) % 7;
    if (daysAhead === 0 && hrs >= 12) daysAhead = 7;
    target.setDate(now.getDate() + daysAhead); target.setHours(9, 0, 0, 0);
    var totalSec = Math.floor(Math.max(0, target.getTime() - now.getTime()) / 1000);
    dEl.textContent = pad(Math.floor(totalSec / 86400));
    hEl.textContent = pad(Math.floor((totalSec % 86400) / 3600));
    mEl.textContent = pad(Math.floor((totalSec % 3600) / 60));
    sEl.textContent = pad(totalSec % 60);
  }
  updateCountdown(); setInterval(updateCountdown, 1000);

  var fGrid = document.getElementById("finderGrid"), fTabs = document.querySelectorAll(".finder-tabs button");
  var FINDER_DATA = {
    "12th": [
      { name: "🎓 BSTC", desc: "शिक्षक बनने का पहला कदम (12वीं के बाद)", href: "notes.html#exams-1", c: "#15803d" },
      { name: "📋 CET 12+", desc: "LDC, कांस्टेबल व अन्य 12वीं स्तर की भर्तियाँ", href: "notes.html#exams-2", c: "#d9480f" },
      { name: "🛡️ पुलिस", desc: "कांस्टेबल भर्ती की संपूर्ण लिखित तैयारी", href: "notes.html#exams-4", c: "#c51d38" },
      { name: "🗂️ LDC", desc: "लिपिक ग्रेड-II व कनिष्ठ सहायक परीक्षा", href: "notes.html#exams-5", c: "#0e7490" },
      { name: "🏫 PTET", desc: "4 वर्षीय व 2 वर्षीय B.Ed प्रवेश परीक्षा", href: "notes.html#exams-6", c: "#b45309" },
      { name: "📝 4th Grade", desc: "चतुर्थ श्रेणी कर्मचारी परीक्षा विशेष बैच", href: "notes.html#exams-7", c: "#be185d" }
    ],
    "grad": [
      { name: "📚 REET", desc: "ग्रेड-3 शिक्षक पात्रता व मुख्य परीक्षा", href: "notes.html#exams-0", c: "#1d4ed8" },
      { name: "📋 CET Grad", desc: "पटवारी, VDO व स्नातक स्तरीय भर्तियाँ", href: "notes.html#exams-2", c: "#d9480f" },
      { name: "📜 पटवारी", desc: "राजस्व मंडल पटवारी संपूर्ण सिलेबस व टेस्ट", href: "notes.html#exams-8", c: "#4d7c0f" },
      { name: "🏛️ VDO", desc: "ग्राम विकास अधिकारी प्री व मेन्स तैयारी", href: "notes.html#exams-3", c: "#7e22ce" },
      { name: "🏛️ RAS", desc: "Prelims + Mains संपूर्ण गाइडेंस व टेस्ट", href: "#wa", c: "#0a1450" },
      { name: "⭐ पुलिस SI", desc: "सब-इंस्पेक्टर हिन्दी व GK विशेष बैच", href: "#wa", c: "#c51d38" }
    ]
  };
  function renderFinder(qual) {
    if (!fGrid) return;
    var list = FINDER_DATA[qual] || FINDER_DATA["12th"];
    fGrid.innerHTML = "";
    list.forEach(function (item) {
      var card = document.createElement("div"); card.className = "f-item"; card.style.setProperty("--fc", item.c);
      var top = document.createElement("div");
      var st = document.createElement("strong"); st.textContent = item.name;
      var sm = document.createElement("small"); sm.textContent = item.desc;
      top.appendChild(st); top.appendChild(sm); card.appendChild(top);
      var a = document.createElement("a"); a.className = "f-link";
      if (item.href === "#wa") {
        a.href = "#footer-contact-heading"; a.textContent = "💬 बैच जानकारी लें →";
        a.addEventListener("click", function (e) { e.preventDefault(); var wb = document.querySelector(".openWaBtn"); if (wb) wb.click(); });
      } else { a.href = item.href; a.textContent = window.innerWidth <= 767 ? "खोलें →" : "📄 सिलेबस व टेस्ट →"; }
      card.appendChild(a); fGrid.appendChild(card);
    });
  }
  fTabs.forEach(function (b) {
    b.addEventListener("click", function () {
      var q = b.getAttribute("data-qual");
      fTabs.forEach(function (t) { t.setAttribute("aria-pressed", t === b ? "true" : "false"); });
      renderFinder(q);
    });
  });
  renderFinder("12th");
})();

(function () {
  document.querySelectorAll("#courses .course-card").forEach(function (card) {
    function openCourseWa() { var wb = document.querySelector(".openWaBtn"); if (wb) wb.click(); }
    card.addEventListener("click", openCourseWa);
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openCourseWa(); } });
  });
})();
