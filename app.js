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
      els.searchResults.innerHTML = '<div class="search-empty">本站内未匹配到内容，试试下面的全网公开资源聚合检索：</div>';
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
      jumpBtn.textContent = `在全网公开资源聚合引擎中检索 「${query.trim()}」 →`;
      jumpBtn.addEventListener("click", () => {
        closeSearch();
        if (window.__runOmniSearch) {
          window.__runOmniSearch(query.trim());
        }
      });
      els.searchResults.appendChild(jumpBtn);
    }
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

  function initOmniSearch() {
    const form = document.getElementById("omni-form");
    const input = document.getElementById("omni-input");
    const clearBtn = document.getElementById("omni-clear-btn");
    const yandexBtn = document.getElementById("omni-yandex-btn");
    const quickChips = document.getElementById("omni-quick-chips");
    const historyRow = document.getElementById("omni-history-row");
    const tabsEl = document.getElementById("omni-source-tabs");
    const statusEl = document.getElementById("omni-status");
    const resultsEl = document.getElementById("omni-results");
    const pinnedBar = document.getElementById("omni-pinned-bar");
    const groupFiltersEl = document.getElementById("omni-group-filters");
    const launchersEl = document.getElementById("omni-launchers");
    const launchHint = document.getElementById("omni-launch-hint");

    if (!form || !input || !resultsEl || !launchersEl) return;

    const SOURCE_META = [
      { key: "all", label: "全部结果" },
      { key: "openalex", label: "OpenAlex 论文" },
      { key: "epmc", label: "Europe PMC" },
      { key: "github", label: "GitHub 开源" },
      { key: "hf", label: "Hugging Face" },
      { key: "wiki", label: "公开百科" },
      { key: "archive", label: "数字档案" },
      { key: "openlibrary", label: "公开图书" },
      { key: "local", label: "本站内容" }
    ];

    const PINNED_ENGINES = [
      { name: "Yandex", home: "https://yandex.com/", build: (q) => `https://yandex.com/search/?text=${encodeURIComponent(q)}` },
      { name: "Google", home: "https://www.google.com/", build: (q) => `https://www.google.com/search?q=${encodeURIComponent(q)}` },
      { name: "Bing 必应", home: "https://cn.bing.com/", build: (q) => `https://cn.bing.com/search?q=${encodeURIComponent(q)}` },
      { name: "Perplexity", home: "https://www.perplexity.ai/", build: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
      { name: "秘塔 AI", home: "https://metaso.cn/", build: (q) => `https://metaso.cn/?q=${encodeURIComponent(q)}` },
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
        title: "AI 智能搜索",
        engines: [
          { name: "Perplexity", home: "https://www.perplexity.ai/", build: (q) => `https://www.perplexity.ai/search?q=${encodeURIComponent(q)}` },
          { name: "秘塔 AI 搜索", home: "https://metaso.cn/", build: (q) => `https://metaso.cn/?q=${encodeURIComponent(q)}` },
          { name: "Felo AI", home: "https://felo.ai/", build: (q) => `https://felo.ai/search?q=${encodeURIComponent(q)}` },
          { name: "Phind", home: "https://www.phind.com/", build: (q) => `https://www.phind.com/search?q=${encodeURIComponent(q)}` },
          { name: "You.com", home: "https://you.com/", build: (q) => `https://you.com/search?q=${encodeURIComponent(q)}` },
          { name: "Consensus 学术AI", home: "https://consensus.app/", build: (q) => `https://consensus.app/results/?q=${encodeURIComponent(q)}` },
          { name: "Exa AI", home: "https://exa.ai/", build: (q) => `https://exa.ai/search?q=${encodeURIComponent(q)}` },
          { name: "Kimi", home: "https://kimi.moonshot.cn/", build: (q) => `https://kimi.moonshot.cn/?q=${encodeURIComponent(q)}` }
        ]
      },
      {
        title: "学术与专利",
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
        title: "开源与代码",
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
        title: "书籍与文档",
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
        title: "社区与问答",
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
        title: "视听与课程",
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
        title: "图库与设计",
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
    let activeGroupFilter = "全部";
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
      historyRow.innerHTML = '<span class="mono-label">最近：</span>';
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
      pinnedBar.innerHTML = '<span class="mono-label">直达：</span>';
      PINNED_ENGINES.forEach((eng) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "pinned-engine-btn";
        btn.textContent = `${eng.name} ↗`;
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
      const totalEngines = ENGINE_GROUPS.reduce((acc, g) => acc + g.engines.length, 0);
      const options = [{ label: `全部 ${totalEngines}`, value: "全部" }, ...ENGINE_GROUPS.map((g) => ({ label: g.title, value: g.title }))];
      groupFiltersEl.innerHTML = "";
      options.forEach((opt) => {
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
      const groups = activeGroupFilter === "全部"
        ? ENGINE_GROUPS
        : ENGINE_GROUPS.filter((g) => g.title === activeGroupFilter);

      groups.forEach((grp) => {
        const box = document.createElement("div");
        box.className = "launcher-group";

        const head = document.createElement("div");
        head.className = "launcher-group-head";
        head.innerHTML = `<span class="launcher-group-title">${escapeHtml(grp.title)} (${grp.engines.length})</span>`;

        const openAllBtn = document.createElement("button");
        openAllBtn.type = "button";
        openAllBtn.className = "launcher-open-all";
        openAllBtn.textContent = "前 4 齐开 ↗";
        openAllBtn.title = "同时打开该分类前 4 个核心引擎（浏览器如拦截弹窗请点允许）";
        openAllBtn.addEventListener("click", () => {
          const q = input.value.trim();
          if (q) pushHistory(q);
          let blocked = false;
          grp.engines.slice(0, 4).forEach((eng) => {
            const win = window.open(q ? eng.build(q) : eng.home, "_blank", "noopener,noreferrer");
            if (!win) blocked = true;
          });
          if (blocked) {
            showToast("浏览器拦截了连续弹窗，请在地址栏右侧允许本站弹出窗口");
          }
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

    async function fetchJsonTimeout(url, ms = 8500) {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), ms);
      try {
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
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
          badge: "OpenAlex 论文",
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

    async function searchHuggingFace(q) {
      const json = await fetchJsonTimeout(`https://huggingface.co/api/models?search=${encodeURIComponent(q)}&limit=6`);
      const models = Array.isArray(json) ? json : [];
      return models.map((m) => ({
        source: "hf",
        badge: "Hugging Face 模型",
        badgeClass: "src-hf",
        title: m.id || m.modelId || "Model",
        url: `https://huggingface.co/${m.id || m.modelId}`,
        snippet: m.pipeline_tag ? `任务类型：${m.pipeline_tag}` : "开源 AI 模型与权重仓库",
        meta: [
          typeof m.downloads === "number" ? `下载 ${Number(m.downloads).toLocaleString()}` : "",
          typeof m.likes === "number" ? `♥ ${m.likes}` : ""
        ].filter(Boolean)
      }));
    }

    async function searchGitHub(q) {
      const json = await fetchJsonTimeout(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&per_page=6`);
      const repos = Array.isArray(json.items) ? json.items : [];
      return repos.map((r) => ({
        source: "github",
        badge: "GitHub 开源",
        badgeClass: "src-github",
        title: r.full_name,
        url: r.html_url,
        snippet: r.description || "No repository description provided.",
        meta: [`★ ${Number(r.stargazers_count || 0).toLocaleString()}`, r.language || "Code"]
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
        badge: isZh ? "中文维基百科" : "Wikipedia",
        badgeClass: "src-wiki",
        title: it.title,
        url: `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(it.title.replace(/ /g, "_"))}`,
        snippet: stripTags(it.snippet),
        meta: [`词条百科`, `${it.wordcount || 0} 词`]
      }));
    }

    async function searchArchive(q) {
      const url = `https://archive.org/advancedsearch.php?q=${encodeURIComponent(q)}&fl[]=identifier,title,creator,mediatype,year,downloads&rows=6&output=json`;
      const json = await fetchJsonTimeout(url);
      const docs = (json.response && json.response.docs) || [];
      return docs.map((d) => ({
        source: "archive",
        badge: "Internet Archive",
        badgeClass: "src-archive",
        title: Array.isArray(d.title) ? d.title[0] : (d.title || d.identifier),
        url: `https://archive.org/details/${encodeURIComponent(d.identifier)}`,
        snippet: d.creator ? `作者/上传者：${Array.isArray(d.creator) ? d.creator[0] : d.creator}` : "Internet Archive 公共数字馆藏档案",
        meta: [d.mediatype || "archive", d.year ? `${d.year}` : "", d.downloads ? `下载 ${d.downloads}` : ""].filter(Boolean)
      }));
    }

    async function searchOpenLibrary(q) {
      const json = await fetchJsonTimeout(`https://openlibrary.org/search.json?q=${encodeURIComponent(q)}&limit=6`);
      const docs = Array.isArray(json.docs) ? json.docs : [];
      return docs.map((b) => ({
        source: "openlibrary",
        badge: "Open Library 图书",
        badgeClass: "src-openlibrary",
        title: b.title || "Untitled Book",
        url: `https://openlibrary.org${b.key || ""}`,
        snippet: (b.author_name && b.author_name.length ? `作者：${b.author_name.slice(0, 2).join(", ")}` : "公开图书目录") + (b.publisher && b.publisher[0] ? ` · ${b.publisher[0]}` : ""),
        meta: [b.first_publish_year ? `初版 ${b.first_publish_year}` : "", b.edition_count ? `${b.edition_count} 个版本` : ""].filter(Boolean)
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
      data.projects.forEach((proj) => {
        if (`${proj.title} ${proj.summary} ${proj.tags.join(" ")}`.toLowerCase().includes(lower)) {
          out.push({
            source: "local",
            badge: "本站折腾",
            badgeClass: "src-local",
            title: proj.title,
            url: proj.url,
            snippet: proj.summary,
            meta: proj.tags.slice(0, 3)
          });
        }
      });
      data.shelf.forEach((s) => {
        if (`${s.title} ${s.creator} ${s.note} ${s.type}`.toLowerCase().includes(lower)) {
          out.push({
            source: "local",
            badge: `书影音 · ${s.type}`,
            badgeClass: "src-local",
            title: s.title,
            url: "#shelf",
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
      SOURCE_META.forEach((src) => {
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
        resultsEl.innerHTML = '<div class="search-empty" style="grid-column: 1 / -1;">当前分类下暂无直出结果，可以切换其他来源标签或点击下方 64 大引擎直达。</div>';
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
        if (localBtn) {
          localBtn.addEventListener("click", () => openPost(item.localPostId));
        }
        resultsEl.appendChild(card);
      });
    }

    async function runSearch(rawQuery) {
      const q = rawQuery.trim();
      if (!q) {
        showToast("先输入你想查的关键词吧");
        input.focus();
        return;
      }

      const seq = ++activeSearchSeq;
      input.value = q;
      clearBtn.classList.remove("hidden");
      launchHint.textContent = `当前关键词：「${q}」，点击任意引擎立即带词打开`;
      pushHistory(q);

      const t0 = performance.now();
      currentTab = "all";
      lastItems = [];

      statusEl.classList.remove("hidden");
      statusEl.textContent = `正在并发检索「${q}」：OpenAlex · Europe PMC · GitHub · Hugging Face · Wikipedia · Archive · Open Library · 本站…`;

      tabsEl.classList.add("hidden");
      resultsEl.classList.remove("hidden");
      resultsEl.innerHTML = Array.from({ length: 4 }, () => '<div class="omni-skeleton"></div>').join("");

      const omniEl = document.getElementById("omni-search");
      if (omniEl) {
        omniEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      const tasks = [
        { name: "OpenAlex", fn: () => searchOpenAlex(q) },
        { name: "Europe PMC", fn: () => searchEuropePMC(q) },
        { name: "GitHub", fn: () => searchGitHub(q) },
        { name: "Hugging Face", fn: () => searchHuggingFace(q) },
        { name: "Wikipedia", fn: () => searchWikipedia(q) },
        { name: "Archive", fn: () => searchArchive(q) },
        { name: "Open Library", fn: () => searchOpenLibrary(q) },
        { name: "本站", fn: () => Promise.resolve(searchLocal(q)) }
      ];

      const settled = await Promise.allSettled(tasks.map((t) => t.fn()));
      if (seq !== activeSearchSeq) return;

      const failedSources = [];
      const bucketed = [];
      settled.forEach((res, idx) => {
        if (res.status === "fulfilled" && Array.isArray(res.value)) {
          bucketed.push(res.value);
        } else {
          bucketed.push([]);
          failedSources.push(tasks[idx].name);
        }
      });

      // 交错混排，让“全部结果”同时呈现不同领域的公开资源
      const mixed = [];
      const maxLen = Math.max(0, ...bucketed.map((b) => b.length));
      for (let i = 0; i < maxLen; i++) {
        for (let b = 0; b < bucketed.length; b++) {
          if (bucketed[b][i]) mixed.push(bucketed[b][i]);
        }
      }

      lastItems = mixed;
      const elapsed = ((performance.now() - t0) / 1000).toFixed(2);
      const warnText = failedSources.length ? `（部分海外节点受网络限制未响应：${failedSources.join(" / ")}，可用下方引擎直达）` : "";
      statusEl.textContent = `「${q}」已聚合 ${lastItems.length} 条站内直出公开资源（耗时 ${elapsed}s）${warnText}`;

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
        const url = q ? `https://yandex.com/search/?text=${encodeURIComponent(q)}` : "https://yandex.com/";
        if (q) pushHistory(q);
        window.open(url, "_blank", "noopener,noreferrer");
      });
    }

    input.addEventListener("input", () => {
      const hasVal = input.value.trim().length > 0;
      clearBtn.classList.toggle("hidden", !hasVal);
      launchHint.textContent = hasVal
        ? `当前关键词：「${input.value.trim()}」，点击任意引擎立即带词打开`
        : "输入关键词后点击下方引擎，新标签页直接带词出结果";
    });

    clearBtn.addEventListener("click", () => {
      activeSearchSeq++;
      input.value = "";
      clearBtn.classList.add("hidden");
      tabsEl.classList.add("hidden");
      statusEl.classList.add("hidden");
      resultsEl.classList.add("hidden");
      resultsEl.innerHTML = "";
      launchHint.textContent = "输入关键词后点击下方引擎，新标签页直接带词出结果";
      input.focus();
    });

    if (quickChips) {
      quickChips.querySelectorAll("[data-q]").forEach((btn) => {
        btn.addEventListener("click", () => runSearch(btn.getAttribute("data-q") || ""));
      });
    }

    renderPinnedBar();
    renderHistory();
    renderGroupFilters();
    renderLaunchers();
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
  initOmniSearch();
})();
