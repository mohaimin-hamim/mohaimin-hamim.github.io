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
     PDF READER — PDF.js, page flip animation + sound
     ============================================================ */
  var reader = document.getElementById("reader");
  var readerTitle = document.getElementById("readerTitle");
  var stage = document.getElementById("readerStage");
  var pageWrap = document.getElementById("pageWrap");
  var canvas = document.getElementById("pageCanvas");
  var loading = document.getElementById("pageLoading");
  var pageInput = document.getElementById("pageInput");
  var pageTotal = document.getElementById("pageTotal");
  var progress = document.getElementById("readerProgress");
  var zoomLabel = document.getElementById("zoomLabel");
  var prevBtn = document.getElementById("pagePrev");
  var nextBtn = document.getElementById("pageNext");
  var soundBtn = document.getElementById("soundToggle");

  var pdfDoc = null, currentPage = 1, totalPages = 1;
  var zoom = 1, rendering = false, pendingPage = null;
  var soundOn = true, audioCtx = null;

  if (window.pdfjsLib) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  /* Page-flip sound, synthesized (no audio file needed) */
  function flipSound() {
    if (!soundOn) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var dur = 0.28, sr = audioCtx.sampleRate;
      var buffer = audioCtx.createBuffer(1, sr * dur, sr);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < data.length; i++) {
        var t = i / data.length;
        data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (1 - t * 0.55);
      }
      var src = audioCtx.createBufferSource();
      src.buffer = buffer;
      var filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 0.9;
      filter.frequency.setValueAtTime(900, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(2600, audioCtx.currentTime + dur * 0.55);
      filter.frequency.exponentialRampToValueAtTime(700, audioCtx.currentTime + dur);
      var gain = audioCtx.createGain();
      gain.gain.value = 0.5;
      src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      src.start();
    } catch (e) { /* sound is a bonus; never break reading */ }
  }

  function fitScale(page) {
    var vp = page.getViewport({ scale: 1 });
    var availW = Math.min(stage.clientWidth - 150, 920);
    var availH = stage.clientHeight - 36;
    if (window.innerWidth < 640) availW = stage.clientWidth - 110;
    return Math.min(availW / vp.width, availH / vp.height);
  }

  function renderPage(num, direction) {
    if (!pdfDoc) return;
    if (rendering) { pendingPage = { num: num, dir: direction }; return; }
    rendering = true;
    loading.classList.add("show");
    pdfDoc.getPage(num).then(function (page) {
      var scale = fitScale(page) * zoom;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var vp = page.getViewport({ scale: scale * dpr });
      canvas.width = vp.width;
      canvas.height = vp.height;
      canvas.style.width = (vp.width / dpr) + "px";
      canvas.style.height = (vp.height / dpr) + "px";
      return page.render({ canvasContext: canvas.getContext("2d"), viewport: vp }).promise;
    }).then(function () {
      rendering = false;
      loading.classList.remove("show");
      currentPage = num;
      pageInput.value = num;
      progress.style.width = (num / totalPages * 100) + "%";
      prevBtn.disabled = num <= 1;
      nextBtn.disabled = num >= totalPages;
      if (direction) {
        pageWrap.classList.remove("flip-next", "flip-prev");
        void pageWrap.offsetWidth; // restart animation
        pageWrap.classList.add(direction > 0 ? "flip-next" : "flip-prev");
        flipSound();
      }
      if (pendingPage) {
        var p = pendingPage; pendingPage = null;
        renderPage(p.num, p.dir);
      }
    }).catch(function () {
      rendering = false;
      loading.textContent = "Could not load this page. Check your connection and try again.";
    });
  }

  function goTo(num, direction) {
    num = Math.max(1, Math.min(totalPages, num));
    if (num === currentPage && direction) return;
    renderPage(num, direction);
  }

  function openBook(book) {
    reader.hidden = false;
    document.body.style.overflow = "hidden";
    readerTitle.textContent = book.title.toUpperCase();
    loading.textContent = "Loading book… প্রথমবার একটু সময় লাগতে পারে";
    loading.classList.add("show");
    zoom = 1; zoomLabel.textContent = "100%";
    currentPage = 1;
    if (!window.pdfjsLib) {
      loading.textContent = "Reader failed to load. Please refresh the page.";
      return;
    }
    pdfjsLib.getDocument({
      url: book.pdf,
      rangeChunkSize: 262144,
      disableAutoFetch: true
    }).promise.then(function (doc) {
      pdfDoc = doc;
      totalPages = doc.numPages;
      pageTotal.textContent = "/ " + totalPages;
      pageInput.max = totalPages;
      renderPage(1, 0);
    }).catch(function () {
      loading.textContent = "Could not open the book. Please check your connection and try again.";
    });
  }

  function closeReader() {
    reader.hidden = true;
    document.body.style.overflow = "";
    if (pdfDoc) { pdfDoc.destroy(); pdfDoc = null; }
  }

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
    else if (e.key === "ArrowRight") goTo(currentPage + 1, 1);
    else if (e.key === "ArrowLeft") goTo(currentPage - 1, -1);
  });

  document.getElementById("readerClose").addEventListener("click", closeReader);
  prevBtn.addEventListener("click", function () { goTo(currentPage - 1, -1); });
  nextBtn.addEventListener("click", function () { goTo(currentPage + 1, 1); });
  pageInput.addEventListener("change", function () {
    var n = parseInt(pageInput.value, 10);
    if (!isNaN(n)) goTo(n, n > currentPage ? 1 : -1);
  });
  document.getElementById("zoomIn").addEventListener("click", function () {
    zoom = Math.min(2.5, zoom + 0.25);
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    renderPage(currentPage, 0);
  });
  document.getElementById("zoomOut").addEventListener("click", function () {
    zoom = Math.max(0.5, zoom - 0.25);
    zoomLabel.textContent = Math.round(zoom * 100) + "%";
    renderPage(currentPage, 0);
  });
  soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.textContent = soundOn ? "🔊" : "🔇";
    if (soundOn) flipSound();
  });

  /* Swipe to turn pages */
  var touchX = null;
  stage.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (dx < -55) goTo(currentPage + 1, 1);
    else if (dx > 55) goTo(currentPage - 1, -1);
    touchX = null;
  }, { passive: true });

  var resizeTimer;
  window.addEventListener("resize", function () {
    if (reader.hidden || !pdfDoc) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () { renderPage(currentPage, 0); }, 250);
  });
})();
