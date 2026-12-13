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
      card.innerHTML = `
        <div>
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
    els.themeIcon.textContent = isDark ? "☀" : "☾";
    els.themeLabel.textContent = isDark ? "日光纸感" : "深夜台灯";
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

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (els.searchModal.classList.contains("hidden")) openSearch();
        else closeSearch();
      } else if (e.key === "/" && !e.ctrlKey && !e.metaKey && document.activeElement.tagName !== "INPUT") {
        e.preventDefault();
        openSearch();
      } else if (e.key === "Escape") {
        if (!els.searchModal.classList.contains("hidden")) closeSearch();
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

  renderProfile();
  renderNow();
  renderCategoryFilters();
  renderPosts();
  renderProjects();
  renderShelf();
  updateGreeting();
  syncThemeButton();
  bindEvents();
  handleInitialHash();
})();
