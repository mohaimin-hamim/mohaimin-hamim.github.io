/* ============================================================
   Mohaimin Hamim — site behaviour
   typing terminal · code rain · books grid · side ticker
   translate menu · PDF reader with page-flip sound
   ============================================================ */
(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Code rain (subtle, hero only) ---------- */
  var rain = document.getElementById("rainCanvas");
  if (rain && rain.getContext) {
    var rctx = rain.getContext("2d");
    var chars = "01<>/\\{}[]$#@abcdefXYZ";
    var drops = [];
    function sizeRain() {
      rain.width = rain.offsetWidth;
      rain.height = rain.offsetHeight;
      var cols = Math.floor(rain.width / 22);
      drops = [];
      for (var i = 0; i < cols; i++) drops.push(Math.random() * -40);
    }
    sizeRain();
    window.addEventListener("resize", sizeRain);
    setInterval(function () {
      rctx.fillStyle = "rgba(6,6,6,0.14)";
      rctx.fillRect(0, 0, rain.width, rain.height);
      rctx.font = "14px 'Share Tech Mono', monospace";
      for (var i = 0; i < drops.length; i++) {
        var ch = chars[Math.floor(Math.random() * chars.length)];
        rctx.fillStyle = Math.random() > 0.92 ? "#ff5560" : "#7a1420";
        rctx.fillText(ch, i * 22, drops[i] * 18);
        if (drops[i] * 18 > rain.height && Math.random() > 0.976) drops[i] = 0;
        drops[i]++;
      }
    }, 66);
  }

  /* ---------- Typing terminal ---------- */
  var script = [
    { cmd: "whoami", out: "mohaimin_hamim — author & lifelong learner" },
    { cmd: "cat mission.txt", out: "Learn cyber security. Teach it in Bengali. Free for everyone." },
    { cmd: "./read_book.sh --free", out: "Opening The Outlaw's Handbook ... 257 pages, Bangla edition" }
  ];
  var typedLines = document.getElementById("typedLines");
  var typedText = document.getElementById("typedText");
  var lineIdx = 0;

  function typeLine() {
    var item = script[lineIdx % script.length];
    var text = item.cmd, i = 0;
    typedText.textContent = "";
    (function typeChar() {
      if (i <= text.length) {
        typedText.textContent = text.slice(0, i++);
        setTimeout(typeChar, 46 + Math.random() * 60);
      } else {
        setTimeout(function () {
          var done = document.createElement("div");
          done.innerHTML = '<span class="prompt">$</span> ' + escapeHtml(item.cmd) +
                           '<br><span class="out">' + escapeHtml(item.out) + "</span>";
          typedLines.appendChild(done);
          while (typedLines.children.length > 2) typedLines.removeChild(typedLines.firstChild);
          typedText.textContent = "";
          lineIdx++;
          setTimeout(typeLine, 650);
        }, 420);
      }
    })();
  }
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  typeLine();

  /* ---------- Books grid + side ticker ---------- */
  var grid = document.getElementById("booksGrid");
  var ticker = document.getElementById("tickerTrack");

  BOOKS.forEach(function (book) {
    var card = document.createElement("article");
    card.className = "book-card";
    card.innerHTML =
      '<div class="book-cover" data-open-book="' + book.id + '" role="button" tabindex="0" aria-label="Read ' + escapeHtml(book.title) + '">' +
        '<img src="' + book.cover + '" alt="' + escapeHtml(book.title) + ' cover" loading="lazy">' +
        (book.badge ? '<span class="book-badge">' + escapeHtml(book.badge) + "</span>" : "") +
      "</div>" +
      '<div class="book-info">' +
        '<h3 class="book-title">' + escapeHtml(book.title) + "</h3>" +
        '<p class="book-subtitle">' + escapeHtml(book.subtitle) + "</p>" +
        '<div class="book-meta">' +
          "<span>📄 " + book.pages + " পেজ</span>" +
          "<span>🌐 " + escapeHtml(book.language) + "</span>" +
          "<span>🛡 " + escapeHtml(book.category) + "</span>" +
        "</div>" +
        '<p class="book-desc">' + escapeHtml(book.description) + "</p>" +
        '<div class="book-actions">' +
          '<button class="btn btn-red book-read-btn" type="button" data-open-book="' + book.id + '">📖 Read Now — পড়ুন</button>' +
        "</div>" +
      "</div>";
    grid.appendChild(card);
  });

  // Ticker: repeat covers so the loop is seamless (track scrolls -50%)
  var tickerItems = [];
  var repeats = Math.max(2, Math.ceil(8 / BOOKS.length));
  for (var r = 0; r < repeats * 2; r++) {
    BOOKS.forEach(function (book) { tickerItems.push(book); });
  }
  tickerItems.forEach(function (book) {
    var item = document.createElement("div");
    item.className = "ticker-item";
    item.setAttribute("data-open-book", book.id);
    item.setAttribute("title", book.title);
    item.innerHTML = '<img src="' + book.cover + '" alt="' + escapeHtml(book.title) + '" loading="lazy">';
    ticker.appendChild(item);
  });

  /* ---------- Translate menu (Google Translate) ---------- */
  var tBtn = document.getElementById("translateBtn");
  var tMenu = document.getElementById("translateMenu");
  var tLabel = document.getElementById("translateLabel");
  tBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    var open = tMenu.hidden;
    tMenu.hidden = !open;
    tBtn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", function () { tMenu.hidden = true; });
  tMenu.addEventListener("click", function (e) {
    var btn = e.target.closest("button[data-lang]");
    if (!btn) return;
    var lang = btn.getAttribute("data-lang");
    tLabel.textContent = btn.textContent.split(" (")[0];
    tMenu.hidden = true;
    var select = document.querySelector(".goog-te-combo");
    if (select) {
      select.value = lang;
      select.dispatchEvent(new Event("change"));
    } else {
      // Widget not loaded yet — set the cookie Google Translate reads, then reload
      document.cookie = "googtrans=/en/" + lang + ";path=/";
      location.reload();
    }
  });

  /* ============================================================
     PDF READER — continuous vertical scroll (like a normal PDF),
     full-width sharp pages, very soft page sound
     ============================================================ */
  var reader = document.getElementById("reader");
  var readerTitle = document.getElementById("readerTitle");
  var stage = document.getElementById("readerStage");
  var container = document.getElementById("pagesContainer");
  var readerLoading = document.getElementById("readerLoading");
  var pageInput = document.getElementById("pageInput");
  var pageTotal = document.getElementById("pageTotal");
  var progress = document.getElementById("readerProgress");
  var zoomLabel = document.getElementById("zoomLabel");
  var soundBtn = document.getElementById("soundToggle");

  var pdfDoc = null, totalPages = 1, currentPage = 1;
  var zoom = 1, soundOn = true, audioCtx = null;
  var pageEls = [], rendered = {}, rendering = {};
  var warmed = {};
  var lastSoundAt = 0, jumpTarget = null;

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "js/vendor/pdf.worker.min.js";
  }

  /* Very soft page-flip sound, synthesized (no audio file needed) */
  function flipSound() {
    if (!soundOn) return;
    var now = Date.now();
    if (now - lastSoundAt < 450) return;
    lastSoundAt = now;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var dur = 0.24, sr = audioCtx.sampleRate;
      var buffer = audioCtx.createBuffer(1, sr * dur, sr);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < data.length; i++) {
        var t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (1 - t * 0.6);
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buffer;
      var filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.9;
      filter.frequency.setValueAtTime(800, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2100, audioCtx.currentTime + dur * 0.55);
      filter.frequency.exponentialRampToValueAtTime(650, audioCtx.currentTime + dur);
      var gain = audioCtx.createGain();
      gain.gain.value = 0.07; /* very soft, as requested */
      src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      src.start();
    } catch (e) { /* sound is a bonus; never break reading */ }
  }

  function pageWidth() {
    var pad = window.innerWidth < 640 ? 14 : 56;
    return Math.min(stage.clientWidth - pad, 880) * zoom;
  }

  function layoutPages() {
    var w = pageWidth();
    pageEls.forEach(function (el) {
      el.style.width = w + "px";
      if (!rendered[el.dataset.page]) el.style.height = (w * 1.4142) + "px";
    });
  }

  var renderQueue = [], activeRenders = 0;
  function renderPage(num) {
    if (!pdfDoc || rendered[num] || rendering[num]) return;
    if (activeRenders >= 2) {
      if (renderQueue.indexOf(num) === -1) renderQueue.push(num);
      return;
    }
    rendering[num] = true;
    activeRenders++;
    pdfDoc.getPage(num).then(function (page) {
      var el = pageEls[num - 1];
      var w = pageWidth();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var vp1 = page.getViewport({ scale: 1 });
      var scale = (w * dpr) / vp1.width;
      var vp = page.getViewport({ scale: scale });
      var canvas = document.createElement("canvas");
      canvas.width = vp.width;
      canvas.height = vp.height;
      return page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise
        .then(function () {
          el.innerHTML = "";
          el.appendChild(canvas);
          el.style.height = "auto";
          rendered[num] = true;
          rendering[num] = false;
          activeRenders--;
          if (renderQueue.length) renderPage(renderQueue.shift());
        });
    }).catch(function () {
      rendering[num] = false;
      activeRenders--;
      if (renderQueue.length) renderPage(renderQueue.shift());
    });
  }

  function clearFarPages() {
    Object.keys(rendered).forEach(function (key) {
      var num = parseInt(key, 10);
      if (Math.abs(num - currentPage) > 8) {
        var el = pageEls[num - 1];
        el.innerHTML = '<span class="page-placeholder">' + num + "</span>";
        el.style.height = (pageWidth() * 1.4142) + "px";
        delete rendered[num];
      }
    });
  }

  var observer = null;
  function observePages() {
    if (observer) observer.disconnect();
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) renderPage(parseInt(entry.target.dataset.page, 10));
      });
    }, { root: stage, rootMargin: "70% 0px" });
    pageEls.forEach(function (el) { observer.observe(el); });
  }

  function setCurrentPage(num, fromScroll) {
    if (num === currentPage) return;
    currentPage = num;
    pageInput.value = num;
    progress.style.width = (num / totalPages * 100) + "%";
    if (fromScroll) flipSound();
    clearFarPages();
  }

  var scrollTick = false;
  stage.addEventListener("scroll", function () {
    if (scrollTick || !pdfDoc) return;
    scrollTick = true;
    requestAnimationFrame(function () {
      scrollTick = false;
      var mid = stage.scrollTop + stage.clientHeight / 2;
      var best = currentPage, bestDist = Infinity;
      var approx = Math.round((stage.scrollTop / Math.max(1, stage.scrollHeight)) * totalPages);
      for (var n = Math.max(1, approx - 4); n <= Math.min(totalPages, approx + 5); n++) {
        var el = pageEls[n - 1];
        if (!el) continue;
        var center = el.offsetTop + el.offsetHeight / 2;
        var dist = Math.abs(center - mid);
        if (dist < bestDist) { bestDist = dist; best = n; }
      }
      if (jumpTarget !== null && best !== jumpTarget) return; /* still travelling */
      jumpTarget = null;
      setCurrentPage(best, true);
    });
  }, { passive: true });

  function goToPage(num) {
    num = Math.max(1, Math.min(totalPages, num));
    var el = pageEls[num - 1];
    if (!el) return;
    jumpTarget = num;
    flipSound();
    stage.scrollTo({ top: el.offsetTop - 14, behavior: "smooth" });
    setTimeout(function () {
      jumpTarget = null;
      currentPage = num;
      pageInput.value = num;
      progress.style.width = (num / totalPages * 100) + "%";
    }, 650);
  }

  function openBook(book) {
    reader.hidden = false;
    document.body.style.overflow = "hidden";
    readerTitle.textContent = book.title.toUpperCase();
    readerLoading.style.display = "block";
    readerLoading.textContent = "Loading book… প্রথমবার একটু সময় লাগতে পারে";
    container.innerHTML = "";
    pageEls = []; rendered = {}; rendering = {};
    zoom = 1; zoomLabel.textContent = "100%";
    currentPage = 1; pageInput.value = 1;
    stage.scrollTop = 0;
    if (!window.pdfjsLib) {
      readerLoading.textContent = "Reader failed to load. Please refresh the page.";
      return;
    }
    var loadingTask = warmed[book.id] || pdfjsLib.getDocument({
      url: book.pdf,
      rangeChunkSize: 131072
    });
    warmed[book.id] = loadingTask;
    loadingTask.onProgress = function (p) {
      if (p.total) {
        var pct = Math.min(100, Math.round(p.loaded / p.total * 100));
        readerLoading.textContent = "Loading book… " + pct + "% · বই লোড হচ্ছে";
      }
    };
    loadingTask.promise.then(function (doc) {
      pdfDoc = doc;
      totalPages = doc.numPages;
      pageTotal.textContent = "/ " + totalPages;
      pageInput.max = totalPages;
      progress.style.width = (1 / totalPages * 100) + "%";
      for (var i = 1; i <= totalPages; i++) {
        var el = document.createElement("div");
        el.className = "pdf-page";
        el.dataset.page = i;
        el.innerHTML = '<span class="page-placeholder">' + i + "</span>";
        container.appendChild(el);
        pageEls.push(el);
      }
      layoutPages();
      readerLoading.style.display = "none";
      observePages();
      renderPage(1); renderPage(2);
    }).catch(function () {
      readerLoading.textContent = "Could not open the book. Please check your connection and try again.";
    });
  }

  function closeReader() {
    reader.hidden = true;
    document.body.style.overflow = "";
    if (observer) observer.disconnect();
    if (pdfDoc) { pdfDoc.destroy(); pdfDoc = null; }
    warmed = {};
    container.innerHTML = "";
    pageEls = []; rendered = {};
  }

  function warmUp(book) {
    if (!book || warmed[book.id] || !window.pdfjsLib) return;
    try {
      warmed[book.id] = pdfjsLib.getDocument({ url: book.pdf, rangeChunkSize: 131072 });
      warmed[book.id].promise.catch(function () { delete warmed[book.id]; });
    } catch (e) {}
  }
  ["pointerdown", "mouseenter"].forEach(function (evt) {
    document.addEventListener(evt, function (e) {
      var trigger = e.target.closest && e.target.closest("[data-open-book]");
      if (!trigger) return;
      warmUp(BOOKS.find(function (b) { return b.id === trigger.getAttribute("data-open-book"); }));
    }, true);
  });

  document.addEventListener("click", function (e) {
    var trigger = e.target.closest("[data-open-book]");
    if (!trigger) return;
    var book = BOOKS.find(function (b) { return b.id === trigger.getAttribute("data-open-book"); });
    if (book) openBook(book);
  });
  document.addEventListener("keydown", function (e) {
    if (reader.hidden) {
      if (e.key === "Enter" && document.activeElement &&
          document.activeElement.hasAttribute("data-open-book")) {
        document.activeElement.click();
      }
      return;
    }
    if (e.key === "Escape") closeReader();
    else if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); goToPage(currentPage + 1); }
    else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); goToPage(currentPage - 1); }
  });

  document.getElementById("readerClose").addEventListener("click", closeReader);
  pageInput.addEventListener("change", function () {
    var n = parseInt(pageInput.value, 10);
    if (!isNaN(n)) goToPage(n);
  });

  function applyZoom() {
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    var ratio = stage.scrollTop / Math.max(1, stage.scrollHeight);
    Object.keys(rendered).forEach(function (key) {
      var el = pageEls[parseInt(key, 10) - 1];
      el.innerHTML = '<span class="page-placeholder">' + key + "</span>";
    });
    rendered = {};
    layoutPages();
    stage.scrollTop = ratio * stage.scrollHeight;
    observePages();
    renderPage(currentPage);
  }
  document.getElementById("zoomIn").addEventListener("click", function () {
    zoom = Math.min(2.5, zoom + 0.25); applyZoom();
  });
  document.getElementById("zoomOut").addEventListener("click", function () {
    zoom = Math.max(0.6, zoom - 0.25); applyZoom();
  });
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "🔊" : "🔇";
    if (soundOn) flipSound();
  });

  var resizeTimer;
  window.addEventListener("resize", function () {
    if (reader.hidden || !pdfDoc) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(applyZoom, 300);
  });
})();
