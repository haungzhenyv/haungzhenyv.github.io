(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const state = {
    activeCategory: "全部",
    activePostId: null,
    readerFontSize: 16.5
  };

  const els = {
    brandName: document.getElementById("brand-name"),
    heroBannerImg: document.getElementById("hero-banner-img"),
    liveClock: document.getElementById("live-clock"),
    liveDate: document.getElementById("live-date"),
    galleryGrid: document.getElementById("gallery-grid"),
    categoryFilters: document.getElementById("category-filters"),
    postsGrid: document.getElementById("posts-grid"),
    shelfGrid: document.getElementById("shelf-grid"),
    footerYear: document.getElementById("footer-year"),
    footerGithub: document.getElementById("footer-github"),
    themeToggleBtn: document.getElementById("theme-toggle-btn"),
    themeIcon: document.getElementById("theme-icon"),
    themeLabel: document.getElementById("theme-label"),
    readerModal: document.getElementById("reader-modal"),
    readerScrollArea: document.getElementById("reader-scroll-area"),
    readingProgressBar: document.getElementById("reading-progress-bar"),
    readerCategory: document.getElementById("reader-category"),
    readerDate: document.getElementById("reader-date"),
    readerReadtime: document.getElementById("reader-readtime"),
    readerCoverWrap: document.getElementById("reader-cover-wrap"),
    readerCover: document.getElementById("reader-cover"),
    readerTitle: document.getElementById("reader-title"),
    readerExcerpt: document.getElementById("reader-excerpt"),
    readerContent: document.getElementById("reader-content"),
    closeReaderBtn: document.getElementById("close-reader-btn"),
    fontSmallerBtn: document.getElementById("font-smaller-btn"),
    fontLargerBtn: document.getElementById("font-larger-btn"),
    sharePostBtn: document.getElementById("share-post-btn"),
    openSearchBtn: document.getElementById("open-search-btn"),
    searchModal: document.getElementById("search-modal"),
    searchInput: document.getElementById("search-input"),
    searchResults: document.getElementById("search-results"),
    closeSearchBtn: document.getElementById("close-search-btn"),
    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxTag: document.getElementById("lightbox-tag"),
    lightboxTitle: document.getElementById("lightbox-title"),
    lightboxImg: document.getElementById("lightbox-img"),
    lightboxCaption: document.getElementById("lightbox-caption"),
    closeLightboxBtn: document.getElementById("close-lightbox-btn"),
    backendModal: document.getElementById("backend-modal"),
    openBackendBtn: document.getElementById("open-backend-btn"),
    closeBackendBtn: document.getElementById("close-backend-btn"),
    backendStatusDot: document.getElementById("backend-status-dot"),
    backendStatusText: document.getElementById("backend-status-text"),
    backendUrlInput: document.getElementById("backend-url-input"),
    backendProviderSelect: document.getElementById("backend-provider-select"),
    backendTokenInput: document.getElementById("backend-token-input"),
    backendTestBtn: document.getElementById("backend-test-btn"),
    backendSaveBtn: document.getElementById("backend-save-btn"),
    backendClearBtn: document.getElementById("backend-clear-btn"),
    backendTestResult: document.getElementById("backend-test-result"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function copyText(text, okMessage) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(okMessage),
        () => showToast("请手动复制地址栏链接")
      );
    } else {
      showToast("请手动复制地址栏链接");
    }
  }

  function updateClock() {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    if (els.liveClock) els.liveClock.textContent = `${hh}:${mm}`;
    if (els.liveDate) {
      els.liveDate.textContent = `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 · ${weekdays[now.getDay()]}`;
    }
  }

  function renderSiteChrome() {
    document.title = data.site.title;
    if (els.brandName) els.brandName.textContent = data.site.brandName;
    if (els.footerGithub) els.footerGithub.href = data.site.github;
    if (els.footerYear) els.footerYear.textContent = String(new Date().getFullYear());
  }

  function syncThemeVisuals() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    els.themeIcon.textContent = isDark ? "☀" : "☾";
    els.themeLabel.textContent = isDark ? "晴空模式" : "星夜模式";
    if (els.heroBannerImg) {
      els.heroBannerImg.src = isDark ? data.site.bannerNight : data.site.bannerDay;
      els.heroBannerImg.alt = isDark ? "星夜海港黄昏风景插画" : "晴空海岸风景插画";
    }
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem("hzy_theme", next);
    } catch (e) {}
    syncThemeVisuals();
  }

  function renderGallery() {
    if (!els.galleryGrid || !Array.isArray(data.gallery)) return;
    els.galleryGrid.innerHTML = "";
    data.gallery.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "gallery-card";
      card.innerHTML = `
        <div class="gallery-thumb">
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />
        </div>
        <div class="gallery-meta">
          <h3 class="gallery-title">${escapeHtml(item.title)}</h3>
          <p class="gallery-caption">${escapeHtml(item.caption)}</p>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(item));
      els.galleryGrid.appendChild(card);
    });
  }

  function openLightbox(item) {
    if (!els.lightboxModal) return;
    els.lightboxTag.textContent = item.tag;
    els.lightboxTitle.textContent = item.title;
    els.lightboxImg.src = item.image;
    els.lightboxImg.alt = item.title;
    els.lightboxCaption.textContent = item.caption;
    els.lightboxModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function syncBodyScrollLock() {
    const anyOpen = [els.readerModal, els.searchModal, els.lightboxModal, els.backendModal].some(
      (m) => m && !m.classList.contains("hidden")
    );
    document.body.style.overflow = anyOpen ? "hidden" : "";
  }

  function closeLightbox() {
    if (!els.lightboxModal) return;
    els.lightboxModal.classList.add("hidden");
    syncBodyScrollLock();
  }

  function renderCategoryFilters() {
    const categories = ["全部", ...new Set(data.posts.map((p) => p.category))];
    els.categoryFilters.innerHTML = "";
    categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill${state.activeCategory === cat ? " active" : ""}`;
      btn.textContent = cat;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(state.activeCategory === cat));
      btn.addEventListener("click", () => {
        state.activeCategory = cat;
        renderCategoryFilters();
        renderPosts();
      });
      els.categoryFilters.appendChild(btn);
    });
  }

  function renderPosts() {
    const filtered =
      state.activeCategory === "全部"
        ? data.posts
        : data.posts.filter((p) => p.category === state.activeCategory);

    els.postsGrid.innerHTML = "";
    filtered.forEach((post) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "post-card";
      const coverHtml = post.cover
        ? `<div class="post-cover"><img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.title)}" loading="lazy" /></div>`
        : "";
      card.innerHTML = `
        ${coverHtml}
        <div class="post-info">
          <div class="post-meta-row">
            <span class="tag-badge">${escapeHtml(post.category)}</span>
            <span class="meta-label">${escapeHtml(post.date)}</span>
          </div>
          <h3 class="post-title">${escapeHtml(post.title)}</h3>
          <p class="post-excerpt">${escapeHtml(post.excerpt)}</p>
        </div>
      `;
      card.addEventListener("click", () => openPost(post.id));
      els.postsGrid.appendChild(card);
    });
  }

  function renderShelf() {
    els.shelfGrid.innerHTML = "";
    data.shelf.forEach((item) => {
      const el = document.createElement(item.url ? "a" : "article");
      el.className = "shelf-card";
      if (item.url) {
        el.href = item.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      }
      el.innerHTML = `
        <div class="shelf-spine" style="background-color: ${escapeHtml(item.spineColor)};"></div>
        <span class="shelf-type">${escapeHtml(item.type)}</span>
        <h3 class="shelf-title">${escapeHtml(item.title)}${item.url ? " ↗" : ""}</h3>
        <p class="shelf-creator">${escapeHtml(item.creator)}</p>
        <p class="shelf-note">${escapeHtml(item.note)}</p>
      `;
      els.shelfGrid.appendChild(el);
    });
  }

  function openPost(postId, updateHash = true) {
    const post = data.posts.find((p) => p.id === postId);
    if (!post) return;
    state.activePostId = post.id;
    els.readerCategory.textContent = post.category;
    els.readerDate.textContent = post.date;
    els.readerReadtime.textContent = `约 ${post.readTime}`;
    if (post.cover && els.readerCoverWrap && els.readerCover) {
      els.readerCover.src = post.cover;
      els.readerCover.alt = post.title;
      els.readerCoverWrap.classList.remove("hidden");
    } else if (els.readerCoverWrap) {
      els.readerCoverWrap.classList.add("hidden");
    }
    els.readerTitle.textContent = post.title;
    els.readerExcerpt.textContent = post.excerpt;
    els.readerContent.innerHTML = post.content;
    els.readerScrollArea.scrollTop = 0;
    els.readingProgressBar.style.width = "0%";
    els.readerModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (updateHash) history.replaceState(null, "", `#post-${post.id}`);
  }

  function closeReader() {
    els.readerModal.classList.add("hidden");
    state.activePostId = null;
    syncBodyScrollLock();
    if (window.location.hash.startsWith("#post-")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function openSearch() {
    els.searchModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    els.searchInput.value = "";
    renderSearchResults("");
    setTimeout(() => els.searchInput.focus(), 20);
  }

  function closeSearch() {
    els.searchModal.classList.add("hidden");
    syncBodyScrollLock();
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = [];

    data.posts.forEach((p) => {
      if (!q || `${p.title} ${p.excerpt} ${p.category} ${p.content}`.toLowerCase().includes(q)) {
        matches.push({
          type: "随笔",
          title: p.title,
          sub: `${p.date} · ${p.category}`,
          action: () => {
            closeSearch();
            openPost(p.id);
          }
        });
      }
    });

    data.gallery.forEach((g) => {
      if (q && `${g.title} ${g.caption} ${g.tag}`.toLowerCase().includes(q)) {
        matches.push({
          type: "插画",
          title: g.title,
          sub: g.caption,
          action: () => {
            closeSearch();
            openLightbox(g);
          }
        });
      }
    });

    data.shelf.forEach((s) => {
      if (q && `${s.title} ${s.creator} ${s.note} ${s.type}`.toLowerCase().includes(q)) {
        matches.push({
          type: s.type,
          title: s.title,
          sub: `${s.creator} — ${s.note}`,
          action: () => {
            closeSearch();
            if (s.url) window.open(s.url, "_blank", "noopener,noreferrer");
            else document.getElementById("shelf").scrollIntoView();
          }
        });
      }
    });

    els.searchResults.innerHTML = "";
    if (!matches.length) {
      els.searchResults.innerHTML = '<div class="search-empty">站内没有匹配项，直接用全网搜索吧：</div>';
    } else {
      matches.forEach((m) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "search-result-item";
        btn.innerHTML = `
          <div>
            <div class="search-result-title">${escapeHtml(m.title)}</div>
            <div class="search-result-sub">${escapeHtml(m.sub)}</div>
          </div>
          <span class="tag-badge">${escapeHtml(m.type)}</span>
        `;
        btn.addEventListener("click", m.action);
        els.searchResults.appendChild(btn);
      });
    }

    if (q) {
      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "omni-modal-jump";
      jumpBtn.textContent = `在全网公开资源引擎中检索 「${query.trim()}」 →`;
      jumpBtn.addEventListener("click", () => {
        closeSearch();
        if (window.__runOmniSearch) window.__runOmniSearch(query.trim());
      });
      els.searchResults.appendChild(jumpBtn);
    }
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener("click", toggleTheme);

    els.closeReaderBtn.addEventListener("click", closeReader);
    els.readerModal.addEventListener("click", (e) => {
      if (e.target === els.readerModal) closeReader();
    });

    els.readerScrollArea.addEventListener("scroll", () => {
      const a = els.readerScrollArea;
      const max = a.scrollHeight - a.clientHeight;
      els.readingProgressBar.style.width = `${max > 0 ? Math.min(100, Math.round((a.scrollTop / max) * 100)) : 100}%`;
    });

    els.fontSmallerBtn.addEventListener("click", () => {
      state.readerFontSize = Math.max(14, state.readerFontSize - 1);
      document.documentElement.style.setProperty("--reader-font-size", `${state.readerFontSize}px`);
    });
    els.fontLargerBtn.addEventListener("click", () => {
      state.readerFontSize = Math.min(22, state.readerFontSize + 1);
      document.documentElement.style.setProperty("--reader-font-size", `${state.readerFontSize}px`);
    });
    els.sharePostBtn.addEventListener("click", () => copyText(window.location.href, "已复制链接！"));

    els.openSearchBtn.addEventListener("click", openSearch);
    els.closeSearchBtn.addEventListener("click", closeSearch);
    els.searchModal.addEventListener("click", (e) => {
      if (e.target === els.searchModal) closeSearch();
    });
    els.searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));
    els.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && els.searchInput.value.trim()) {
        const q = els.searchInput.value.trim();
        closeSearch();
        if (window.__runOmniSearch) window.__runOmniSearch(q);
      }
    });

    if (els.closeLightboxBtn && els.lightboxModal) {
      els.closeLightboxBtn.addEventListener("click", closeLightbox);
      els.lightboxModal.addEventListener("click", (e) => {
        if (e.target === els.lightboxModal) closeLightbox();
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.searchModal.classList.contains("hidden")) openSearch();
        else closeSearch();
      } else if (e.key === "/" && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        if (els.backendModal && !els.backendModal.classList.contains("hidden")) {
          if (window.__closeBackendModal) window.__closeBackendModal();
        } else if (els.lightboxModal && !els.lightboxModal.classList.contains("hidden")) closeLightbox();
        else if (!els.searchModal.classList.contains("hidden")) closeSearch();
        else if (!els.readerModal.classList.contains("hidden")) closeReader();
      }
    });
  }

  function handleInitialHash() {
    if (window.location.hash.startsWith("#post-")) {
      openPost(window.location.hash.slice("#post-".length), false);
    }
  }

  /* 轻盈二次元背景动效：日间飘落稀疏樱花，星夜微光闪烁星点 */
  function initAnimeBackground() {
    const canvas = document.getElementById("anime-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let petals = [];
    let stars = [];
    let rafId = null;
    let running = !reduceMotion;
    let tick = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      petals = Array.from({ length: 18 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 5 + Math.random() * 5,
        speedY: 0.35 + Math.random() * 0.45,
        speedX: 0.2 + Math.random() * 0.35,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.025,
        swayOffset: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.32
      }));

      stars = Array.from({ length: 42 }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.78,
        r: 0.8 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.015 + Math.random() * 0.02
      }));
    }

    function drawSakura() {
      tick += 0.012;
      petals.forEach((p) => {
        if (!reduceMotion) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(tick + p.swayOffset) * 0.35;
          p.angle += p.spin;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = `rgba(244, 152, 178, ${p.alpha})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }

    function drawStars() {
      stars.forEach((s) => {
        if (!reduceMotion) s.phase += s.speed;
        const alpha = 0.25 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.55;
        ctx.fillStyle = `rgba(226, 238, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    function frame() {
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (isDark) drawStars();
      else drawSakura();
    }

    function loop() {
      if (running) {
        frame();
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    window.addEventListener("resize", () => {
      resize();
      if (reduceMotion) frame();
    });

    document.addEventListener("visibilitychange", () => {
      if (reduceMotion) return;
      running = !document.hidden;
      if (running && rafId === null) loop();
    });

    resize();
    frame();
    if (running) loop();
  }

  /* 全网公开资源聚合搜索（8 源并发直出 + 64 引擎分类直达） */
  function initOmniSearch() {
    const form = document.getElementById("omni-form");
    const input = document.getElementById("omni-input");
    const clearBtn = document.getElementById("omni-clear-btn");
    const yandexBtn = document.getElementById("omni-yandex-btn");
    const quickChips = document.getElementById("omni-quick-chips");
    const historyRow = document.getElementById("omni-history-row");
    const tabsEl = document.getElementById("omni-source-tabs");
    const statusEl = document.getElementById("omni-status");
    const answerEl = document.getElementById("omni-answer");
    const resultsEl = document.getElementById("omni-results");
    const pinnedBar = document.getElementById("omni-pinned-bar");
    const groupFiltersEl = document.getElementById("omni-group-filters");
    const launchersEl = document.getElementById("omni-launchers");
    const launchHint = document.getElementById("omni-launch-hint");

    if (!form || !input || !resultsEl || !launchersEl) return;

    const BACKEND_STORAGE_KEYS = {
      url: "hzy_worker_url",
      token: "hzy_worker_token",
      provider: "hzy_worker_provider"
    };

    const PROVIDER_LABELS = {
      serper: "Google",
      tavily: "Tavily",
      brave: "Brave"
    };

    function normalizeWorkerUrl(raw) {
      const cleaned = String(raw || "").trim().replace(/\/+$/, "");
      if (!cleaned) return "";
      if (!/^https?:\/\//i.test(cleaned)) return "";
      return cleaned;
    }

    function getBackendConfig() {
      let storedUrl = "";
      let storedToken = "";
      let storedProvider = "";
      try {
        storedUrl = localStorage.getItem(BACKEND_STORAGE_KEYS.url) || "";
        storedToken = localStorage.getItem(BACKEND_STORAGE_KEYS.token) || "";
        storedProvider = localStorage.getItem(BACKEND_STORAGE_KEYS.provider) || "";
      } catch (e) {}
      const siteCfg = (data.site && data.site.searchBackend) || {};
      const workerUrl = normalizeWorkerUrl(storedUrl || siteCfg.workerUrl || "");
      const rawProvider = (storedProvider || siteCfg.defaultProvider || "auto").trim().toLowerCase();
      const provider = ["auto", "serper", "tavily", "brave"].includes(rawProvider) ? rawProvider : "auto";
      return {
        workerUrl,
        token: storedToken.trim(),
        provider
      };
    }

    function updateBackendStatusUi() {
      const cfg = getBackendConfig();
      const isConnected = Boolean(cfg.workerUrl);
      if (els.backendStatusDot) els.backendStatusDot.classList.toggle("connected", isConnected);
      if (els.backendStatusText) {
        els.backendStatusText.textContent = isConnected ? "自建引擎 · 已连接" : "自建引擎 · 未连接";
      }
      input.placeholder = isConnected
        ? "已连接自建全网引擎：搜全网网页、论文、代码、百科、图书…"
        : "搜全网论文、开源代码、百科、图书、图片…";
    }

    function setBackendFeedback(msg, kind) {
      if (!els.backendTestResult) return;
      els.backendTestResult.textContent = msg;
      els.backendTestResult.classList.remove("hidden", "ok", "err");
      if (kind) els.backendTestResult.classList.add(kind);
    }

    function openBackendModal() {
      if (!els.backendModal) return;
      const cfg = getBackendConfig();
      if (els.backendUrlInput) els.backendUrlInput.value = cfg.workerUrl;
      if (els.backendProviderSelect) els.backendProviderSelect.value = cfg.provider;
      if (els.backendTokenInput) els.backendTokenInput.value = cfg.token;
      if (els.backendTestResult) {
        els.backendTestResult.classList.add("hidden");
        els.backendTestResult.textContent = "";
      }
      els.backendModal.classList.remove("hidden");
      document.body.style.overflow = "hidden";
      if (els.backendUrlInput) setTimeout(() => els.backendUrlInput.focus(), 20);
    }

    function closeBackendModal() {
      if (!els.backendModal) return;
      els.backendModal.classList.add("hidden");
      syncBodyScrollLock();
    }

    window.__closeBackendModal = closeBackendModal;

    const SOURCE_META = [
      { key: "all", label: "全部" },
      { key: "web", label: "全网网页" },
      { key: "openalex", label: "OpenAlex" },
      { key: "epmc", label: "Europe PMC" },
      { key: "github", label: "GitHub" },
      { key: "hf", label: "Hugging Face" },
      { key: "wiki", label: "百科" },
      { key: "archive", label: "档案" },
      { key: "openlibrary", label: "图书" },
      { key: "local", label: "本站" }
    ];

    const PINNED_ENGINES = [
      { name: "Yandex", home: "https://yandex.com/", build: (q) => `https://yandex.com/search/?text=${encodeURIComponent(q)}` },
      { name: "Google", home: "https://www.google.com/", build: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
      { name: "Bing", home: "https://cn.bing.com/", build: (q) => `https://cn.bing.com/search?q=${encodeURIComponent(q)}` },
      { name: "Perplexity", home: "https://www.perplexity.ai/", build: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
      { name: "秘塔", home: "https://metaso.cn/", build: (q) => `https://metaso.cn/?q=${encodeURIComponent(q)}` },
      { name: "Scholar", home: "https://scholar.google.com/", build: (q) => `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}` },
      { name: "GitHub", home: "https://github.com/search", build: (q) => `https://github.com/search?q=${encodeURIComponent(q)}` },
      { name: "B站", home: "https://www.bilibili.com/", build: (q) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}` }
    ];

    const ENGINE_GROUPS = [
      {
        title: "综合全网",
        engines: [
          { name: "Yandex 俄罗斯", home: "https://yandex.com/", build: (q) => `https://yandex.com/search/?text=${encodeURIComponent(q)}` },
          { name: "Google", home: "https://www.google.com/", build: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
          { name: "Bing 必应", home: "https://cn.bing.com/", build: (q) => `https://cn.bing.com/search?q=${encodeURIComponent(q)}` },
          { name: "百度", home: "https://www.baidu.com/", build: (q) => `https://www.baidu.com/s?wd=${encodeURIComponent(q)}` },
          { name: "DuckDuckGo", home: "https://duckduckgo.com/", build: (q) => `https://duckduckgo.com/?q=${encodeURIComponent(q)}` },
          { name: "Brave Search", home: "https://search.brave.com/", build: (q) => `https://search.brave.com/search?q=${encodeURIComponent(q)}` },
          { name: "Startpage", home: "https://www.startpage.com/", build: (q) => `https://www.startpage.com/sp/search?query=${encodeURIComponent(q)}` },
          { name: "搜狗", home: "https://www.sogou.com/", build: (q) => `https://www.sogou.com/web?query=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "智能问答",
        engines: [
          { name: "Perplexity", home: "https://www.perplexity.ai/", build: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
          { name: "秘塔搜索", home: "https://metaso.cn/", build: (q) => `https://metaso.cn/?q=${encodeURIComponent(q)}` },
          { name: "Felo", home: "https://felo.ai/", build: (q) => `https://felo.ai/search?q=${encodeURIComponent(q)}` },
          { name: "Phind", home: "https://www.phind.com/", build: (q) => `https://www.phind.com/search?q=${encodeURIComponent(q)}` },
          { name: "You.com", home: "https://you.com/", build: (q) => `https://you.com/search?q=${encodeURIComponent(q)}` },
          { name: "Consensus", home: "https://consensus.app/", build: (q) => `https://consensus.app/results/?q=${encodeURIComponent(q)}` },
          { name: "Exa", home: "https://exa.ai/", build: (q) => `https://exa.ai/search?q=${encodeURIComponent(q)}` },
          { name: "Kimi", home: "https://kimi.moonshot.cn/", build: (q) => `https://kimi.moonshot.cn/?q=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "学术专利",
        engines: [
          { name: "Google Scholar", home: "https://scholar.google.com/", build: (q) => `https://scholar.google.com/scholar?q=${encodeURIComponent(q)}` },
          { name: "PubMed", home: "https://pubmed.ncbi.nlm.nih.gov/", build: (q) => `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(q)}` },
          { name: "arXiv", home: "https://arxiv.org/", build: (q) => `https://arxiv.org/search/?query=${encodeURIComponent(q)}&searchtype=all` },
          { name: "CNKI 知网", home: "https://www.cnki.net/", build: (q) => `https://kns.cnki.net/kns8s/defaultresult/index?kw=${encodeURIComponent(q)}` },
          { name: "Semantic Scholar", home: "https://www.semanticscholar.org/", build: (q) => `https://www.semanticscholar.org/search?q=${encodeURIComponent(q)}` },
          { name: "Europe PMC", home: "https://europepmc.org/", build: (q) => `https://europepmc.org/search?query=${encodeURIComponent(q)}` },
          { name: "Google Patents", home: "https://patents.google.com/", build: (q) => `https://patents.google.com/?q=${encodeURIComponent(q)}` },
          { name: "万方数据", home: "https://www.wanfangdata.com.cn/", build: (q) => `https://s.wanfangdata.com.cn/paper?q=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "开源代码",
        engines: [
          { name: "GitHub", home: "https://github.com/search", build: (q) => `https://github.com/search?q=${encodeURIComponent(q)}` },
          { name: "Gitee 码云", home: "https://gitee.com/", build: (q) => `https://so.gitee.com/?q=${encodeURIComponent(q)}` },
          { name: "Hugging Face", home: "https://huggingface.co/", build: (q) => `https://huggingface.co/search/full-text?q=${encodeURIComponent(q)}` },
          { name: "Kaggle", home: "https://www.kaggle.com/", build: (q) => `https://www.kaggle.com/search?q=${encodeURIComponent(q)}` },
          { name: "Stack Overflow", home: "https://stackoverflow.com/", build: (q) => `https://stackoverflow.com/search?q=${encodeURIComponent(q)}` },
          { name: "PyPI", home: "https://pypi.org/", build: (q) => `https://pypi.org/search/?q=${encodeURIComponent(q)}` },
          { name: "npm", home: "https://www.npmjs.com/", build: (q) => `https://www.npmjs.com/search?q=${encodeURIComponent(q)}` },
          { name: "Papers With Code", home: "https://paperswithcode.com/", build: (q) => `https://paperswithcode.com/search?q=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "书籍文档",
        engines: [
          { name: "Internet Archive", home: "https://archive.org/", build: (q) => `https://archive.org/search?query=${encodeURIComponent(q)}` },
          { name: "Open Library", home: "https://openlibrary.org/", build: (q) => `https://openlibrary.org/search?q=${encodeURIComponent(q)}` },
          { name: "古登堡 Gutenberg", home: "https://www.gutenberg.org/", build: (q) => `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(q)}` },
          { name: "DOAB 开放图书", home: "https://www.doabooks.org/", build: (q) => `https://directory.doabooks.org/discover?query=${encodeURIComponent(q)}` },
          { name: "Google Books", home: "https://books.google.com/", build: (q) => `https://www.google.com/search?tbm=bks&q=${encodeURIComponent(q)}` },
          { name: "豆瓣读书", home: "https://book.douban.com/", build: (q) => `https://search.douban.com/book/subject_search?search_text=${encodeURIComponent(q)}` },
          { name: "微信读书", home: "https://weread.qq.com/", build: (q) => `https://weread.qq.com/web/search/books?keyword=${encodeURIComponent(q)}` },
          { name: "维基文库", home: "https://zh.wikisource.org/", build: (q) => `https://zh.wikisource.org/w/index.php?search=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "社区问答",
        engines: [
          { name: "知乎", home: "https://www.zhihu.com/", build: (q) => `https://www.zhihu.com/search?type=content&q=${encodeURIComponent(q)}` },
          { name: "Reddit", home: "https://www.reddit.com/", build: (q) => `https://www.reddit.com/search/?q=${encodeURIComponent(q)}` },
          { name: "小红书", home: "https://www.xiaohongshu.com/", build: (q) => `https://www.xiaohongshu.com/search_result?keyword=${encodeURIComponent(q)}` },
          { name: "Hacker News", home: "https://hn.algolia.com/", build: (q) => `https://hn.algolia.com/?q=${encodeURIComponent(q)}` },
          { name: "V2EX", home: "https://www.v2ex.com/", build: (q) => `https://www.google.com/search?q=site:v2ex.com+${encodeURIComponent(q)}` },
          { name: "Quora", home: "https://www.quora.com/", build: (q) => `https://www.quora.com/search?q=${encodeURIComponent(q)}` },
          { name: "微博", home: "https://s.weibo.com/", build: (q) => `https://s.weibo.com/weibo?q=${encodeURIComponent(q)}` },
          { name: "稀土掘金", home: "https://juejin.cn/", build: (q) => `https://juejin.cn/search?query=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "视听课程",
        engines: [
          { name: "B站 Bilibili", home: "https://www.bilibili.com/", build: (q) => `https://search.bilibili.com/all?keyword=${encodeURIComponent(q)}` },
          { name: "YouTube", home: "https://www.youtube.com/", build: (q) => `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}` },
          { name: "中国大学 MOOC", home: "https://www.icourse163.org/", build: (q) => `https://www.icourse163.org/search.htm?search=${encodeURIComponent(q)}` },
          { name: "Coursera", home: "https://www.coursera.org/", build: (q) => `https://www.coursera.org/search?query=${encodeURIComponent(q)}` },
          { name: "MIT 公开课", home: "https://ocw.mit.edu/", build: (q) => `https://ocw.mit.edu/search/?q=${encodeURIComponent(q)}` },
          { name: "TED", home: "https://www.ted.com/", build: (q) => `https://www.ted.com/search?q=${encodeURIComponent(q)}` },
          { name: "网易云音乐", home: "https://music.163.com/", build: (q) => `https://music.163.com/#/search/m/?s=${encodeURIComponent(q)}` },
          { name: "豆瓣电影", home: "https://movie.douban.com/", build: (q) => `https://search.douban.com/movie/subject_search?search_text=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "图库设计",
        engines: [
          { name: "Yandex 搜图", home: "https://yandex.com/images/", build: (q) => `https://yandex.com/images/search?text=${encodeURIComponent(q)}` },
          { name: "Google 搜图", home: "https://images.google.com/", build: (q) => `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(q)}` },
          { name: "Wikimedia 图库", home: "https://commons.wikimedia.org/", build: (q) => `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(q)}` },
          { name: "Unsplash", home: "https://unsplash.com/", build: (q) => `https://unsplash.com/s/photos/${encodeURIComponent(q)}` },
          { name: "Pexels", home: "https://www.pexels.com/", build: (q) => `https://www.pexels.com/search/${encodeURIComponent(q)}/` },
          { name: "Pixabay", home: "https://pixabay.com/", build: (q) => `https://pixabay.com/images/search/${encodeURIComponent(q)}/` },
          { name: "花瓣网", home: "https://huaban.com/", build: (q) => `https://huaban.com/search?q=${encodeURIComponent(q)}` },
          { name: "Iconify 图标", home: "https://icon-sets.iconify.design/", build: (q) => `https://icon-sets.iconify.design/?query=${encodeURIComponent(q)}` }
        ]
      }
    ];

    const HISTORY_KEY = "hzy_omni_history";
    let currentTab = "all";
    let activeGroupFilter = "综合全网";
    let lastItems = [];
    let activeSearchSeq = 0;

    function getHistory() {
      try {
        const raw = localStorage.getItem(HISTORY_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr : [];
      } catch (e) {
        return [];
      }
    }

    function pushHistory(q) {
      const clean = q.trim();
      if (!clean) return;
      const next = [clean, ...getHistory().filter((item) => item !== clean)].slice(0, 6);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch (e) {}
      renderHistory();
    }

    function renderHistory() {
      if (!historyRow) return;
      const list = getHistory();
      if (!list.length) {
        historyRow.classList.add("hidden");
        historyRow.innerHTML = "";
        return;
      }
      historyRow.classList.remove("hidden");
      historyRow.innerHTML = '<span class="meta-label">最近</span>';
      list.forEach((term) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "omni-chip";
        btn.textContent = term;
        btn.addEventListener("click", () => runSearch(term));
        historyRow.appendChild(btn);
      });
      const clr = document.createElement("button");
      clr.type = "button";
      clr.className = "omni-history-clear";
      clr.textContent = "清空";
      clr.addEventListener("click", () => {
        try {
          localStorage.removeItem(HISTORY_KEY);
        } catch (e) {}
        renderHistory();
      });
      historyRow.appendChild(clr);
    }

    function renderPinnedBar() {
      if (!pinnedBar) return;
      pinnedBar.innerHTML = "";
      PINNED_ENGINES.forEach((eng) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pinned-engine-btn";
        btn.textContent = eng.name;
        btn.addEventListener("click", () => {
          const q = input.value.trim();
          if (q) pushHistory(q);
          window.open(q ? eng.build(q) : eng.home, "_blank", "noopener,noreferrer");
        });
        pinnedBar.appendChild(btn);
      });
    }

    function renderGroupFilters() {
      if (!groupFiltersEl) return;
      const total = ENGINE_GROUPS.reduce((acc, g) => acc + g.engines.length, 0);
      const opts = [...ENGINE_GROUPS.map((g) => ({ label: g.title, value: g.title })), { label: `全部 ${total}`, value: "全部" }];
      groupFiltersEl.innerHTML = "";
      opts.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `group-filter-pill${activeGroupFilter === opt.value ? " active" : ""}`;
        btn.textContent = opt.label;
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(activeGroupFilter === opt.value));
        btn.addEventListener("click", () => {
          activeGroupFilter = opt.value;
          renderGroupFilters();
          renderLaunchers();
        });
        groupFiltersEl.appendChild(btn);
      });
    }

    function renderLaunchers() {
      launchersEl.innerHTML = "";
      const isSingle = activeGroupFilter !== "全部";
      launchersEl.classList.toggle("single-group", isSingle);
      const groups = isSingle
        ? ENGINE_GROUPS.filter((g) => g.title === activeGroupFilter)
        : ENGINE_GROUPS;

      groups.forEach((grp) => {
        const box = document.createElement("div");
        box.className = "launcher-group";

        const head = document.createElement("div");
        head.className = "launcher-group-head";
        head.innerHTML = `<span class="launcher-group-title">${escapeHtml(grp.title)}</span>`;

        const openAllBtn = document.createElement("button");
        openAllBtn.type = "button";
        openAllBtn.className = "launcher-open-all";
        openAllBtn.textContent = "前 4 齐开 ↗";
        openAllBtn.addEventListener("click", () => {
          const q = input.value.trim();
          if (q) pushHistory(q);
          let blocked = false;
          grp.engines.slice(0, 4).forEach((eng) => {
            const win = window.open(q ? eng.build(q) : eng.home, "_blank", "noopener,noreferrer");
            if (!win) blocked = true;
          });
          if (blocked) showToast("浏览器拦截了连续弹窗，请在地址栏右侧允许本站弹出窗口");
        });
        head.appendChild(openAllBtn);

        const list = document.createElement("div");
        list.className = "launcher-btn-list";
        grp.engines.forEach((eng) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "launcher-btn";
          btn.textContent = eng.name;
          btn.addEventListener("click", () => {
            const q = input.value.trim();
            if (q) pushHistory(q);
            window.open(q ? eng.build(q) : eng.home, "_blank", "noopener,noreferrer");
          });
          list.appendChild(btn);
        });

        box.appendChild(head);
        box.appendChild(list);
        launchersEl.appendChild(box);
      });
    }

    function stripTags(html) {
      return String(html || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    }

    async function fetchJsonTimeout(url, ms = 8500, options = {}) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), ms);
      try {
        const res = await fetch(url, { ...options, signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
    }

    async function searchCustomWorker(q, cfg) {
      const endpoint = `${cfg.workerUrl}/search?q=${encodeURIComponent(q)}&provider=${encodeURIComponent(cfg.provider)}&limit=8`;
      const headers = {};
      if (cfg.token) headers["X-Search-Token"] = cfg.token;
      const json = await fetchJsonTimeout(endpoint, 10000, { headers });
      if (!json || json.ok !== true || !Array.isArray(json.results)) {
        throw new Error((json && json.error) || "Invalid worker response");
      }
      const pName = PROVIDER_LABELS[json.provider] || json.provider || "Web";
      const items = json.results.map((r) => ({
        source: "web",
        badge: `全网 · ${pName}`,
        badgeClass: "src-web",
        title: r.title || r.url || "Untitled Page",
        url: r.url || "",
        snippet: r.snippet || "",
        meta: [r.domain || "", r.date || ""].filter(Boolean)
      })).filter((it) => it.url);

      return {
        provider: json.provider || "",
        answer: typeof json.answer === "string" ? json.answer.trim() : "",
        items
      };
    }

    function renderAnswerCard(answer, provider) {
      if (!answerEl) return;
      if (!answer) {
        answerEl.classList.add("hidden");
        answerEl.innerHTML = "";
        return;
      }
      const pName = PROVIDER_LABELS[provider] || provider || "自建引擎";
      answerEl.innerHTML = `
        <div class="omni-answer-head">
          <span>即时摘要</span>
          <span class="meta-label">来源：${escapeHtml(pName)}</span>
        </div>
        <p class="omni-answer-body">${escapeHtml(answer)}</p>
      `;
      answerEl.classList.remove("hidden");
    }

    async function searchOpenAlex(q) {
      const json = await fetchJsonTimeout(`https://api.openalex.org/works?search=${encodeURIComponent(q)}&per-page=6`);
      const works = Array.isArray(json.results) ? json.results : [];
      return works.map((w) => {
        const authors = (w.authorships || []).slice(0, 3).map((a) => a.author && a.author.display_name).filter(Boolean).join(", ");
        const venue = w.primary_location && w.primary_location.source ? w.primary_location.source.display_name : "";
        const link = (w.open_access && w.open_access.oa_url) || w.doi || w.id;
        return {
          source: "openalex",
          badge: "OpenAlex",
          badgeClass: "src-openalex",
          title: w.display_name || "Untitled Paper",
          url: link,
          oaUrl: w.open_access && w.open_access.is_oa ? w.open_access.oa_url : "",
          snippet: [authors || "Unknown authors", venue].filter(Boolean).join(" · "),
          meta: [w.publication_year ? `${w.publication_year}` : "", typeof w.cited_by_count === "number" ? `被引 ${w.cited_by_count}` : ""].filter(Boolean)
        };
      });
    }

    async function searchEuropePMC(q) {
      const json = await fetchJsonTimeout(`https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=${encodeURIComponent(q)}&format=json&pageSize=6`);
      const list = (json.resultList && json.resultList.result) || [];
      return list.map((r) => {
        const link = r.pmcid
          ? `https://europepmc.org/article/PMC/${r.pmcid}`
          : r.pmid
            ? `https://europepmc.org/article/MED/${r.pmid}`
            : r.doi
              ? `https://doi.org/${r.doi}`
              : "https://europepmc.org/";
        return {
          source: "epmc",
          badge: "Europe PMC",
          badgeClass: "src-epmc",
          title: stripTags(r.title || "Untitled Article"),
          url: link,
          oaUrl: r.isOpenAccess === "Y" && r.pmcid ? `https://europepmc.org/article/PMC/${r.pmcid}` : "",
          snippet: [r.authorString || "Unknown authors", r.journalTitle].filter(Boolean).join(" · "),
          meta: [r.pubYear ? `${r.pubYear}` : "", typeof r.citedByCount === "number" ? `被引 ${r.citedByCount}` : ""].filter(Boolean)
        };
      });
    }

    async function searchGitHub(q) {
      const json = await fetchJsonTimeout(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&per_page=6`);
      const repos = Array.isArray(json.items) ? json.items : [];
      return repos.map((r) => ({
        source: "github",
        badge: "GitHub",
        badgeClass: "src-github",
        title: r.full_name,
        url: r.html_url,
        snippet: r.description || "开源代码仓库",
        meta: [`★ ${Number(r.stargazers_count || 0).toLocaleString()}`, r.language || "Code"]
      }));
    }

    async function searchHuggingFace(q) {
      const json = await fetchJsonTimeout(`https://huggingface.co/api/models?search=${encodeURIComponent(q)}&limit=6`);
      const models = Array.isArray(json) ? json : [];
      return models.map((m) => ({
        source: "hf",
        badge: "Hugging Face",
        badgeClass: "src-hf",
        title: m.id || m.modelId || "Model",
        url: `https://huggingface.co/${m.id || m.modelId}`,
        snippet: m.pipeline_tag ? `任务：${m.pipeline_tag}` : "开源模型与权重仓库",
        meta: [
          typeof m.downloads === "number" ? `下载 ${Number(m.downloads).toLocaleString()}` : "",
          typeof m.likes === "number" ? `♥ ${m.likes}` : ""
        ].filter(Boolean)
      }));
    }

    async function searchWikipedia(q) {
      const isZh = /[\u4e00-\u9fff]/.test(q);
      const lang = isZh ? "zh" : "en";
      const url = `https://${lang}.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=5&format=json&origin=*`;
      const json = await fetchJsonTimeout(url);
      const items = (json.query && json.query.search) || [];
      return items.map((it) => ({
        source: "wiki",
        badge: isZh ? "中文维基" : "Wikipedia",
        badgeClass: "src-wiki",
        title: it.title,
        url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(it.title.replace(/ /g, "_"))}`,
        snippet: stripTags(it.snippet),
        meta: ["百科词条", `${it.wordcount || 0} 词`]
      }));
    }

    async function searchArchive(q) {
      const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier,title,creator,mediatype,year,downloads&rows=6&output=json`;
      const json = await fetchJsonTimeout(url);
      const docs = (json.response && json.response.docs) || [];
      return docs.map((d) => ({
        source: "archive",
        badge: "Archive",
        badgeClass: "src-archive",
        title: Array.isArray(d.title) ? d.title[0] : (d.title || d.identifier),
        url: `https://archive.org/details/${encodeURIComponent(d.identifier)}`,
        snippet: d.creator ? `作者：${Array.isArray(d.creator) ? d.creator[0] : d.creator}` : "公共数字馆藏档案",
        meta: [d.mediatype || "archive", d.year ? `${d.year}` : ""].filter(Boolean)
      }));
    }

    async function searchOpenLibrary(q) {
      const json = await fetchJsonTimeout(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=6`);
      const docs = Array.isArray(json.docs) ? json.docs : [];
      return docs.map((b) => ({
        source: "openlibrary",
        badge: "Open Library",
        badgeClass: "src-openlibrary",
        title: b.title || "Untitled Book",
        url: `https://openlibrary.org${b.key || ""}`,
        snippet: (b.author_name && b.author_name.length ? `作者：${b.author_name.slice(0, 2).join(", ")}` : "公开图书目录") + (b.publisher && b.publisher[0] ? ` · ${b.publisher[0]}` : ""),
        meta: [b.first_publish_year ? `初版 ${b.first_publish_year}` : ""].filter(Boolean)
      }));
    }

    function searchLocal(q) {
      const lower = q.trim().toLowerCase();
      const out = [];
      data.posts.forEach((p) => {
        if (`${p.title} ${p.excerpt} ${p.category} ${p.content}`.toLowerCase().includes(lower)) {
          out.push({
            source: "local",
            badge: "本站随笔",
            badgeClass: "src-local",
            title: p.title,
            localPostId: p.id,
            snippet: p.excerpt,
            meta: [p.date, p.category]
          });
        }
      });
      data.gallery.forEach((g) => {
        if (`${g.title} ${g.caption} ${g.tag}`.toLowerCase().includes(lower)) {
          out.push({
            source: "local",
            badge: "本站插画",
            badgeClass: "src-local",
            title: g.title,
            url: "#gallery",
            snippet: g.caption,
            meta: [g.tag]
          });
        }
      });
      data.shelf.forEach((s) => {
        if (`${s.title} ${s.creator} ${s.note} ${s.type}`.toLowerCase().includes(lower)) {
          out.push({
            source: "local",
            badge: `收藏 · ${s.type}`,
            badgeClass: "src-local",
            title: s.title,
            url: s.url || "#shelf",
            snippet: `${s.creator} — ${s.note}`,
            meta: [s.type]
          });
        }
      });
      return out;
    }

    function renderTabs() {
      tabsEl.classList.remove("hidden");
      tabsEl.innerHTML = "";
      const hasWeb = Boolean(getBackendConfig().workerUrl) || lastItems.some((it) => it.source === "web");
      SOURCE_META.forEach((src) => {
        if (src.key === "web" && !hasWeb) return;
        const count = src.key === "all" ? lastItems.length : lastItems.filter((it) => it.source === src.key).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `omni-tab${currentTab === src.key ? " active" : ""}`;
        btn.innerHTML = `<span>${escapeHtml(src.label)}</span><span class="omni-tab-count">${count}</span>`;
        btn.addEventListener("click", () => {
          currentTab = src.key;
          renderTabs();
          renderResults();
        });
        tabsEl.appendChild(btn);
      });
    }

    function renderResults() {
      resultsEl.classList.remove("hidden");
      const visible = currentTab === "all" ? lastItems : lastItems.filter((it) => it.source === currentTab);
      resultsEl.innerHTML = "";
      if (!visible.length) {
        resultsEl.innerHTML = '<div class="search-empty" style="grid-column: 1 / -1;">当前标签暂无直出结果，可以切换其他来源或点击下方引擎直达。</div>';
        return;
      }
      visible.forEach((item) => {
        const card = document.createElement("article");
        card.className = "omni-result-card";
        const titleControl = item.localPostId
          ? `<button type="button" data-local-post="${escapeHtml(item.localPostId)}">${escapeHtml(item.title)}</button>`
          : item.url && item.url.startsWith("#")
            ? `<a href="${escapeHtml(item.url)}">${escapeHtml(item.title)}</a>`
            : `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.title)} ↗</a>`;
        const oaHtml = item.oaUrl
          ? `<a class="oa-pill" href="${escapeHtml(item.oaUrl)}" target="_blank" rel="noopener noreferrer">OA 全文</a>`
          : "";
        const metaHtml = (item.meta || []).map((m) => `<span>${escapeHtml(m)}</span>`).join(" · ");
        card.innerHTML = `
          <div>
            <div class="omni-result-top">
              <span class="source-badge ${escapeHtml(item.badgeClass)}">${escapeHtml(item.badge)}</span>
              ${oaHtml}
            </div>
            <h3 class="omni-result-title">${titleControl}</h3>
            <p class="omni-result-snippet">${escapeHtml(item.snippet)}</p>
          </div>
          <div class="omni-result-foot">${metaHtml}</div>
        `;
        const localBtn = card.querySelector("[data-local-post]");
        if (localBtn) localBtn.addEventListener("click", () => openPost(item.localPostId));
        resultsEl.appendChild(card);
      });
    }

    async function runSearch(rawQuery) {
      const q = rawQuery.trim();
      if (!q) {
        showToast("请输入关键词");
        input.focus();
        return;
      }
      const seq = ++activeSearchSeq;
      input.value = q;
      clearBtn.classList.remove("hidden");
      launchHint.textContent = `当前关键词：「${q}」`;
      pushHistory(q);

      const t0 = performance.now();
      currentTab = "all";
      lastItems = [];
      renderAnswerCard("", "");
      statusEl.classList.remove("hidden");
      statusEl.textContent = `正在检索「${q}」…`;
      tabsEl.classList.add("hidden");
      resultsEl.classList.remove("hidden");
      resultsEl.innerHTML = Array.from({ length: 4 }, () => '<div class="omni-skeleton"></div>').join("");

      const backendCfg = getBackendConfig();
      const tasks = [];
      if (backendCfg.workerUrl) {
        tasks.push({ name: "自建全网引擎", isWeb: true, fn: () => searchCustomWorker(q, backendCfg) });
      }
      tasks.push(
        { name: "OpenAlex", fn: () => searchOpenAlex(q) },
        { name: "Europe PMC", fn: () => searchEuropePMC(q) },
        { name: "GitHub", fn: () => searchGitHub(q) },
        { name: "Hugging Face", fn: () => searchHuggingFace(q) },
        { name: "Wikipedia", fn: () => searchWikipedia(q) },
        { name: "Archive", fn: () => searchArchive(q) },
        { name: "Open Library", fn: () => searchOpenLibrary(q) },
        { name: "本站", fn: () => Promise.resolve(searchLocal(q)) }
      );

      const settled = await Promise.allSettled(tasks.map((t) => t.fn()));
      if (seq !== activeSearchSeq) return;

      const failed = [];
      const bucketed = [];
      let webTop = [];
      let webAnswer = "";
      let webProvider = "";

      settled.forEach((res, idx) => {
        const task = tasks[idx];
        if (task.isWeb) {
          if (res.status === "fulfilled" && res.value && Array.isArray(res.value.items)) {
            webAnswer = res.value.answer || "";
            webProvider = res.value.provider || "";
            webTop = res.value.items.slice(0, 4);
            const rest = res.value.items.slice(4);
            if (rest.length) bucketed.push(rest);
          } else {
            failed.push(task.name);
          }
          return;
        }
        if (res.status === "fulfilled" && Array.isArray(res.value)) bucketed.push(res.value);
        else {
          bucketed.push([]);
          failed.push(task.name);
        }
      });

      const mixed = [...webTop];
      const maxLen = Math.max(0, ...bucketed.map((b) => b.length));
      for (let i = 0; i < maxLen; i++) {
        for (let b = 0; b < bucketed.length; b++) {
          if (bucketed[b][i]) mixed.push(bucketed[b][i]);
        }
      }

      lastItems = mixed;
      renderAnswerCard(webAnswer, webProvider);
      const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
      const warn = failed.length ? `（未响应节点：${failed.join(" / ")}，可用下方引擎直达）` : "";
      statusEl.textContent = `已汇总 ${lastItems.length} 条结果 · 耗时 ${elapsed}s ${warn}`;
      renderTabs();
      renderResults();
    }

    window.__runOmniSearch = runSearch;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      runSearch(input.value);
    });

    if (yandexBtn) {
      yandexBtn.addEventListener("click", () => {
        const q = input.value.trim();
        if (q) pushHistory(q);
        window.open(q ? `https://yandex.com/search/?text=${encodeURIComponent(q)}` : "https://yandex.com/", "_blank", "noopener,noreferrer");
      });
    }

    input.addEventListener("input", () => {
      const hasVal = input.value.trim().length > 0;
      clearBtn.classList.toggle("hidden", !hasVal);
      launchHint.textContent = hasVal ? `当前关键词：「${input.value.trim()}」` : "输入关键词后点击直接带词跳转";
    });

    clearBtn.addEventListener("click", () => {
      activeSearchSeq++;
      input.value = "";
      clearBtn.classList.add("hidden");
      tabsEl.classList.add("hidden");
      statusEl.classList.add("hidden");
      renderAnswerCard("", "");
      resultsEl.classList.add("hidden");
      resultsEl.innerHTML = "";
      launchHint.textContent = "输入关键词后点击直接带词跳转";
      input.focus();
    });

    if (els.openBackendBtn) els.openBackendBtn.addEventListener("click", openBackendModal);
    if (els.closeBackendBtn) els.closeBackendBtn.addEventListener("click", closeBackendModal);
    if (els.backendModal) {
      els.backendModal.addEventListener("click", (e) => {
        if (e.target === els.backendModal) closeBackendModal();
      });
    }

    if (els.backendTestBtn) {
      els.backendTestBtn.addEventListener("click", async () => {
        const rawUrl = els.backendUrlInput ? els.backendUrlInput.value : "";
        const cleanUrl = normalizeWorkerUrl(rawUrl);
        if (!cleanUrl) {
          setBackendFeedback("请输入有效的 Worker 地址（以 https:// 或 http:// 开头）。", "err");
          return;
        }
        setBackendFeedback("正在检测 Worker 节点状态…", "");
        try {
          const json = await fetchJsonTimeout(`${cleanUrl}/health`, 8000);
          if (!json || json.ok !== true) throw new Error("响应格式不匹配");
          const providers = Array.isArray(json.providers) && json.providers.length
            ? json.providers.join(", ")
            : "尚未配置任何 API Key";
          const tokenHint = json.tokenRequired ? " · 需要访问口令" : " · 无需口令";
          setBackendFeedback(`连接成功！已启用检索源：${providers}${tokenHint}`, "ok");
        } catch (err) {
          setBackendFeedback(`连接失败：${err && err.message ? err.message : "请检查地址、CORS 或网络"}`, "err");
        }
      });
    }

    if (els.backendSaveBtn) {
      els.backendSaveBtn.addEventListener("click", () => {
        const rawUrl = els.backendUrlInput ? els.backendUrlInput.value : "";
        const cleanUrl = normalizeWorkerUrl(rawUrl);
        if (!cleanUrl) {
          setBackendFeedback("保存失败：请输入以 https:// 或 http:// 开头的 Worker 地址。", "err");
          return;
        }
        const provider = els.backendProviderSelect ? els.backendProviderSelect.value : "auto";
        const token = els.backendTokenInput ? els.backendTokenInput.value.trim() : "";
        try {
          localStorage.setItem(BACKEND_STORAGE_KEYS.url, cleanUrl);
          localStorage.setItem(BACKEND_STORAGE_KEYS.provider, provider);
          if (token) localStorage.setItem(BACKEND_STORAGE_KEYS.token, token);
          else localStorage.removeItem(BACKEND_STORAGE_KEYS.token);
        } catch (e) {}
        updateBackendStatusUi();
        closeBackendModal();
        showToast("已保存并启用自建全网引擎");
      });
    }

    if (els.backendClearBtn) {
      els.backendClearBtn.addEventListener("click", () => {
        try {
          localStorage.removeItem(BACKEND_STORAGE_KEYS.url);
          localStorage.removeItem(BACKEND_STORAGE_KEYS.token);
          localStorage.removeItem(BACKEND_STORAGE_KEYS.provider);
        } catch (e) {}
        if (els.backendUrlInput) els.backendUrlInput.value = "";
        if (els.backendTokenInput) els.backendTokenInput.value = "";
        if (els.backendProviderSelect) els.backendProviderSelect.value = "auto";
        updateBackendStatusUi();
        setBackendFeedback("已断开并清空本地配置。", "");
        showToast("已断开自建全网引擎");
      });
    }

    if (quickChips) {
      quickChips.querySelectorAll("[data-q]").forEach((btn) => {
        btn.addEventListener("click", () => runSearch(btn.getAttribute("data-q") || ""));
      });
    }

    updateBackendStatusUi();
    renderPinnedBar();
    renderHistory();
    renderGroupFilters();
    renderLaunchers();
  }

  renderSiteChrome();
  updateClock();
  setInterval(updateClock, 15000);
  syncThemeVisuals();
  renderGallery();
  renderCategoryFilters();
  renderPosts();
  renderShelf();
  bindEvents();
  handleInitialHash();
  initAnimeBackground();
  initOmniSearch();
})();
