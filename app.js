(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const state = {
    activeCategory: "全部",
    activePostId: null,
    readerFontSize: 17
  };

  const els = {
    brandName: document.getElementById("brand-name"),
    issueLabel: document.getElementById("issue-label"),
    greetingLabel: document.getElementById("greeting-label"),
    profileAvatar: document.getElementById("profile-avatar"),
    profileStatus: document.getElementById("profile-status"),
    profileName: document.getElementById("profile-name"),
    profileMeta: document.getElementById("profile-meta"),
    profileTagline: document.getElementById("profile-tagline"),
    profileBio: document.getElementById("profile-bio"),
    interestTags: document.getElementById("interest-tags"),
    githubLink: document.getElementById("github-link"),
    footerGithub: document.getElementById("footer-github"),
    emailLink: document.getElementById("email-link"),
    copyUrlBtn: document.getElementById("copy-url-btn"),
    nowUpdated: document.getElementById("now-updated"),
    nowList: document.getElementById("now-list"),
    categoryFilters: document.getElementById("category-filters"),
    postsGrid: document.getElementById("posts-grid"),
    projectsGrid: document.getElementById("projects-grid"),
    galleryGrid: document.getElementById("gallery-grid"),
    shelfGrid: document.getElementById("shelf-grid"),
    footerYear: document.getElementById("footer-year"),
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
    toast: document.getElementById("toast")
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add("hidden");
    }, 2200);
  }

  function updateGreeting() {
    const hour = new Date().getHours();
    let msg = "晚上好，欢迎来坐坐";
    if (hour >= 5 && hour < 11) msg = "早安，泡杯茶慢慢看";
    else if (hour >= 11 && hour < 14) msg = "午安，歇一会儿再忙";
    else if (hour >= 14 && hour < 18) msg = "下午好，客厅阳光正好";
    else if (hour >= 23 || hour < 5) msg = "夜深了，记得早点休息";
    els.greetingLabel.textContent = msg;
  }

  function renderProfile() {
    const p = data.profile;
    document.title = p.siteTitle;
    els.brandName.textContent = p.siteTitle.split("·").pop().trim();
    els.issueLabel.textContent = p.issueLabel;
    els.profileAvatar.src = p.avatar;
    els.profileStatus.textContent = p.status;
    els.profileName.textContent = p.displayName;
    els.profileMeta.textContent = `${p.handle} · ${p.location}`;
    els.profileTagline.textContent = p.tagline;
    els.profileBio.textContent = p.bio;

    els.interestTags.innerHTML = "";
    p.interests.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "interest-tag";
      span.textContent = tag;
      els.interestTags.appendChild(span);
    });

    if (p.links && p.links.github) {
      els.githubLink.href = p.links.github;
      els.footerGithub.href = p.links.github;
    }
    if (p.links && p.links.email) {
      els.emailLink.href = `mailto:${p.links.email}`;
      els.emailLink.classList.remove("hidden");
    }
    els.footerYear.textContent = String(new Date().getFullYear());
  }

  function renderNow() {
    els.nowUpdated.textContent = `更新于 ${data.now.updatedAt}`;
    els.nowList.innerHTML = "";
    data.now.items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "now-item";
      li.innerHTML = `
        <div class="now-item-label">${escapeHtml(item.label)}</div>
        <div class="now-item-title">${escapeHtml(item.title)}</div>
        <p class="now-item-detail">${escapeHtml(item.detail)}</p>
      `;
      els.nowList.appendChild(li);
    });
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
      const isFeat = post.featured && state.activeCategory === "全部";
      card.className = `post-card${isFeat ? " featured" : ""}`;
      const coverHtml = post.cover
        ? `<div class="post-cover"><img src="${escapeHtml(post.cover)}" alt="${escapeHtml(post.title)}" loading="lazy" /></div>`
        : "";
      card.innerHTML = `
        <div>
          ${coverHtml}
          <div class="post-meta-row">
            <span class="tag-badge">${escapeHtml(post.category)}</span>
            ${post.featured ? '<span class="tag-badge featured-badge">置顶推荐</span>' : ""}
            <span class="mono-label">${escapeHtml(post.date)}</span>
            <span class="mono-label">· ${escapeHtml(post.readTime)}</span>
          </div>
          <h3 class="post-title">${escapeHtml(post.title)}</h3>
          <p class="post-excerpt">${escapeHtml(post.excerpt)}</p>
        </div>
        <span class="post-read-more">展开阅读全文 →</span>
      `;
      card.addEventListener("click", () => openPost(post.id));
      els.postsGrid.appendChild(card);
    });
  }

  function renderProjects() {
    els.projectsGrid.innerHTML = "";
    data.projects.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "project-card";
      const tagsHtml = proj.tags.map((t) => `<span class="project-tag">${escapeHtml(t)}</span>`).join("");
      card.innerHTML = `
        <div>
          <span class="project-badge">${escapeHtml(proj.badge)}</span>
          <h3 class="project-title">${escapeHtml(proj.title)}</h3>
          <p class="project-summary">${escapeHtml(proj.summary)}</p>
        </div>
        <div class="project-footer">
          <div class="project-tags">${tagsHtml}</div>
          <a class="project-link" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener noreferrer">
            ${escapeHtml(proj.linkText)} ↗
          </a>
        </div>
      `;
      els.projectsGrid.appendChild(card);
    });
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
          <div class="gallery-meta-top">
            <span class="tag-badge">${escapeHtml(item.tag)}</span>
            <span class="mono-label">AI ARTWORK</span>
          </div>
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

  function closeLightbox() {
    if (!els.lightboxModal) return;
    els.lightboxModal.classList.add("hidden");
    if (els.readerModal.classList.contains("hidden") && els.searchModal.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  function renderShelf() {
    els.shelfGrid.innerHTML = "";
    data.shelf.forEach((item) => {
      const card = document.createElement("article");
      card.className = "shelf-card";
      card.innerHTML = `
        <div class="shelf-spine" style="background-color: ${escapeHtml(item.spineColor)};"></div>
        <span class="shelf-type">${escapeHtml(item.type)}</span>
        <h3 class="shelf-title">${escapeHtml(item.title)}</h3>
        <p class="shelf-creator">${escapeHtml(item.creator)}</p>
        <p class="shelf-note">${escapeHtml(item.note)}</p>
      `;
      els.shelfGrid.appendChild(card);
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
    if (updateHash) {
      history.replaceState(null, "", `#post-${post.id}`);
    }
  }

  function closeReader() {
    els.readerModal.classList.add("hidden");
    document.body.style.overflow = "";
    state.activePostId = null;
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
    if (els.readerModal.classList.contains("hidden")) {
      document.body.style.overflow = "";
    }
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const matches = [];

    data.posts.forEach((p) => {
      const text = `${p.title} ${p.excerpt} ${p.category} ${p.content}`.toLowerCase();
      if (!q || text.includes(q)) {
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

    data.projects.forEach((proj) => {
      const text = `${proj.title} ${proj.summary} ${proj.tags.join(" ")}`.toLowerCase();
      if (!q || text.includes(q)) {
        matches.push({
          type: "折腾",
          title: proj.title,
          sub: proj.summary,
          action: () => {
            closeSearch();
            window.open(proj.url, "_blank", "noopener,noreferrer");
          }
        });
      }
    });

    data.shelf.forEach((s) => {
      const text = `${s.title} ${s.creator} ${s.note} ${s.type}`.toLowerCase();
      if (q && text.includes(q)) {
        matches.push({
          type: s.type,
          title: s.title,
          sub: `${s.creator} — ${s.note}`,
          action: () => {
            closeSearch();
            document.getElementById("shelf").scrollIntoView();
          }
        });
      }
    });

    els.searchResults.innerHTML = "";
    if (!matches.length) {
      els.searchResults.innerHTML = '<div class="search-empty">没有找到匹配的内容，换个词试试？</div>';
      return;
    }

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

  function syncThemeButton() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    els.themeIcon.textContent = isDark ? "☀" : "✦";
    els.themeLabel.textContent = isDark ? "日光蓝图" : "深空科技";
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    try {
      localStorage.setItem("hzy_theme", next);
    } catch (e) {}
    syncThemeButton();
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

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function bindEvents() {
    els.themeToggleBtn.addEventListener("click", toggleTheme);

    els.copyUrlBtn.addEventListener("click", () => {
      copyText(window.location.origin + window.location.pathname, "已复制主页链接！");
    });

    els.closeReaderBtn.addEventListener("click", closeReader);
    els.readerModal.addEventListener("click", (e) => {
      if (e.target === els.readerModal) closeReader();
    });

    els.readerScrollArea.addEventListener("scroll", () => {
      const area = els.readerScrollArea;
      const max = area.scrollHeight - area.clientHeight;
      const pct = max > 0 ? Math.min(100, Math.round((area.scrollTop / max) * 100)) : 100;
      els.readingProgressBar.style.width = `${pct}%`;
    });

    els.fontSmallerBtn.addEventListener("click", () => {
      state.readerFontSize = Math.max(14, state.readerFontSize - 1);
      document.documentElement.style.setProperty("--reader-font-size", `${state.readerFontSize}px`);
    });
    els.fontLargerBtn.addEventListener("click", () => {
      state.readerFontSize = Math.min(22, state.readerFontSize + 1);
      document.documentElement.style.setProperty("--reader-font-size", `${state.readerFontSize}px`);
    });
    els.sharePostBtn.addEventListener("click", () => {
      copyText(window.location.href, "已复制这篇文章的直达链接！");
    });

    els.openSearchBtn.addEventListener("click", openSearch);
    els.closeSearchBtn.addEventListener("click", closeSearch);
    els.searchModal.addEventListener("click", (e) => {
      if (e.target === els.searchModal) closeSearch();
    });
    els.searchInput.addEventListener("input", (e) => renderSearchResults(e.target.value));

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
        if (els.lightboxModal && !els.lightboxModal.classList.contains("hidden")) closeLightbox();
        else if (!els.searchModal.classList.contains("hidden")) closeSearch();
        else if (!els.readerModal.classList.contains("hidden")) closeReader();
      }
    });
  }

  function handleInitialHash() {
    if (window.location.hash.startsWith("#post-")) {
      const id = window.location.hash.slice("#post-".length);
      openPost(id, false);
    }
  }

  function initTechBackground() {
    const canvas = document.getElementById("tech-bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes = [];
    let pulses = [];
    let rafId = null;
    let running = !reduceMotion;
    let angle = 0;

    const pointer = { x: -9999, y: -9999, active: false };
    const LINK_DIST = 148;
    const MOUSE_DIST = 185;

    function getPalette() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      return isDark
        ? {
            node: "rgba(125, 211, 252, 0.72)",
            nodeAccent: "rgba(224, 114, 83, 0.85)",
            link: "56, 189, 248",
            linkMaxAlpha: 0.24,
            mouseLink: "129, 140, 248",
            mouseGlow: "rgba(56, 189, 248, 0.14)",
            pulse: "#38BDF8",
            orbit: "rgba(56, 189, 248, 0.11)"
          }
        : {
            node: "rgba(2, 132, 199, 0.52)",
            nodeAccent: "rgba(184, 74, 46, 0.65)",
            link: "2, 132, 199",
            linkMaxAlpha: 0.15,
            mouseLink: "79, 70, 229",
            mouseGlow: "rgba(2, 132, 199, 0.08)",
            pulse: "#0284C7",
            orbit: "rgba(2, 132, 199, 0.09)"
          };
    }

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(82, Math.max(36, Math.floor((width * height) / 17000)));
      nodes = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.36,
        r: idx % 7 === 0 ? 2.4 : 1.5,
        accent: idx % 9 === 0
      }));
      pulses = [];
    }

    function drawOrbitalHud(pal) {
      const cx = width * 0.84;
      const cy = height * 0.22;
      const r1 = Math.min(width, height) * 0.16;
      const r2 = r1 * 1.38;

      ctx.save();
      ctx.strokeStyle = pal.orbit;
      ctx.lineWidth = 1;

      ctx.beginPath();
      ctx.setLineDash([4, 8]);
      ctx.arc(cx, cy, r1, angle, angle + Math.PI * 1.45);
      ctx.stroke();

      ctx.beginPath();
      ctx.setLineDash([2, 10]);
      ctx.arc(cx, cy, r2, -angle * 0.7, -angle * 0.7 + Math.PI * 1.15);
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy);
      ctx.lineTo(cx + 10, cy);
      ctx.moveTo(cx, cy - 10);
      ctx.lineTo(cx, cy + 10);
      ctx.stroke();
      ctx.restore();
    }

    function stepAndDraw() {
      const pal = getPalette();
      ctx.clearRect(0, 0, width, height);

      drawOrbitalHud(pal);

      if (pointer.active) {
        const grad = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, MOUSE_DIST);
        grad.addColorStop(0, pal.mouseGlow);
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, MOUSE_DIST, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion) {
        angle += 0.0022;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          else if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          else if (n.y > height + 20) n.y = -20;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.hypot(dx, dy);
          if (d < LINK_DIST) {
            const alpha = (1 - d / LINK_DIST) * pal.linkMaxAlpha;
            ctx.strokeStyle = `rgba(${pal.link}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (!reduceMotion && pulses.length < 14 && Math.random() < 0.0012) {
              pulses.push({ a, b, t: 0, speed: 0.015 + Math.random() * 0.015 });
            }
          }
        }

        if (pointer.active) {
          const md = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (md < MOUSE_DIST) {
            const mAlpha = (1 - md / MOUSE_DIST) * 0.38;
            ctx.strokeStyle = `rgba(${pal.mouseLink}, ${mAlpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.accent ? pal.nodeAccent : pal.node;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduceMotion && pulses.length) {
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.t += p.speed;
          if (p.t >= 1) {
            pulses.splice(i, 1);
            continue;
          }
          const px = p.a.x + (p.b.x - p.a.x) * p.t;
          const py = p.a.y + (p.b.y - p.a.y) * p.t;
          ctx.fillStyle = pal.pulse;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    function loop() {
      if (running) {
        stepAndDraw();
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    window.addEventListener("resize", () => {
      resize();
      if (reduceMotion) stepAndDraw();
    });

    window.addEventListener("mousemove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    });

    window.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    document.addEventListener("visibilitychange", () => {
      if (reduceMotion) return;
      running = !document.hidden;
      if (running && rafId === null) loop();
    });

    resize();
    stepAndDraw();
    if (running) loop();
  }

  renderProfile();
  renderNow();
  renderCategoryFilters();
  renderPosts();
  renderProjects();
  renderGallery();
  renderShelf();
  updateGreeting();
  syncThemeButton();
  bindEvents();
  handleInitialHash();
  initTechBackground();
})();
