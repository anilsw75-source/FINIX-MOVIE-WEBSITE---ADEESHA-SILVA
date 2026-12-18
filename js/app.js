/* ==========================================================================
   FINIX — Shared App Shell, State (Watchlist, Downloads, Search, Modals)
   Engineered by SILVA INDUSTRY
   ========================================================================== */

(function () {
  const WATCHLIST_KEY = "finix_watchlist";
  const DOWNLOADS_KEY = "finix_downloads";
  const RECENT_KEY = "finix_recent";
  const USER_KEY = "finix_user";

  window.getWatchlist = () => JSON.parse(localStorage.getItem(WATCHLIST_KEY) || '["oppenheimer","machan-srilanka","parasite-korea"]');
  window.isInWatchlist = (id) => window.getWatchlist().includes(id);

  window.toggleWatchlist = function (id) {
    let list = window.getWatchlist();
    const exists = list.includes(id);
    if (exists) {
      list = list.filter((x) => x !== id);
      window.showToast(window.FINIX_LANG === "si" ? "ලැයිස්තුවෙන් ඉවත් කරන ලදී" : "Removed from My List", "info");
    } else {
      list.unshift(id);
      window.showToast(window.FINIX_LANG === "si" ? "මගේ ලැයිස්තුවට එක් කරන ලදී" : "Added to My List", "success");
    }
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(list));
    window.updateNavBadges();
    window.dispatchEvent(new CustomEvent("finix:statechange"));
  };

  window.getDownloads = () => JSON.parse(localStorage.getItem(DOWNLOADS_KEY) || "[]");
  window.saveDownloads = (arr) => {
    localStorage.setItem(DOWNLOADS_KEY, JSON.stringify(arr));
    window.updateNavBadges();
    window.dispatchEvent(new CustomEvent("finix:statechange"));
  };

  window.addRecentView = function (id) {
    let rec = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
    rec = [id, ...rec.filter((x) => x !== id)].slice(0, 10);
    localStorage.setItem(RECENT_KEY, JSON.stringify(rec));
  };
  window.getRecentViews = () => JSON.parse(localStorage.getItem(RECENT_KEY) || '["oppenheimer","dune-part-two","machan-srilanka"]');

  window.showToast = function (message, type = "success") {
    let container = document.getElementById("finix-toast-root");
    if (!container) {
      container = document.createElement("div");
      container.id = "finix-toast-root";
      container.className = "fixed bottom-5 right-5 z-[100] flex flex-col gap-2.5 max-w-sm";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    const accent = type === "success" ? "border-[#ff2e4c]/60 text-white" : type === "gold" ? "border-[#f5b942]/60 text-[#f5b942]" : "border-white/20 text-slate-200";
    toast.className = `toast-enter glass-panel px-4 py-3 rounded-xl border ${accent} shadow-2xl flex items-center gap-3 text-sm font-medium`;
    toast.innerHTML = `
      <span class="w-2 h-2 rounded-full ${type === "gold" ? "bg-[#f5b942]" : "bg-[#ff2e4c]"} shrink-0"></span>
      <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  };

  window.updateNavBadges = function () {
    const wlCount = window.getWatchlist().length;
    const dlCount = window.getDownloads().length;
    const badgeEl = document.getElementById("nav-hub-count");
    if (badgeEl) {
      badgeEl.textContent = wlCount + dlCount;
    }
  };

  window.renderNavbar = function (activePage) {
    const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
    const navHtml = `
      <header id="finix-navbar" class="glass-nav fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <!-- Brand Logo -->
          <div class="flex items-center gap-7">
            <a href="index.html" class="flex items-center gap-2.5 group shrink-0">
              <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff2e4c] via-[#e11d48] to-[#f59e0b] p-[1.5px] shadow-lg shadow-[#ff2e4c]/25 group-hover:scale-105 transition">
                <div class="w-full h-full rounded-[10px] bg-[#08090f] flex items-center justify-center">
                  <svg class="w-5 h-5 text-[#ff2e4c]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M5 4h14l-2 4H9v3h7l-1.5 3.5H9V20H5V4zm11.5 11.5L21 20h-4.5l-2.5-3.2 2.5-1.3z"/>
                  </svg>
                </div>
              </div>
              <div class="leading-none">
                <span class="font-display font-black text-xl tracking-wider text-white">FINIX</span>
                <span class="block text-[9px] font-bold tracking-[0.22em] text-[#f5b942] uppercase">SILVA INDUSTRY</span>
              </div>
            </a>

            <!-- Desktop Navigation -->
            <nav class="hidden lg:flex items-center gap-1">
              <a href="index.html" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition ${activePage === "home" ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}" data-i18n="nav_home">Home</a>
              <a href="movies.html" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition ${activePage === "movies" ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}" data-i18n="nav_movies">All Movies</a>
              <a href="series.html" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition ${activePage === "series" ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}" data-i18n="nav_series">Series & Anime</a>
              <div class="relative group">
                <button class="px-3.5 py-2 rounded-lg text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 flex items-center gap-1 transition">
                  <span data-i18n="nav_countries">Countries</span>
                  <svg class="w-3.5 h-3.5 opacity-70" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 9l-7 7-7-7"/></svg>
                </button>
                <div class="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-200 absolute left-0 top-full pt-2 w-72">
                  <div class="glass-panel rounded-2xl p-2.5 shadow-2xl grid grid-cols-2 gap-1">
                    ${(window.FINIX_COUNTRIES || []).map((c) => `
                      <a href="movies.html?country=${encodeURIComponent(c.id)}" class="flex items-center gap-2 px-2.5 py-2 rounded-xl hover:bg-white/10 text-xs font-semibold text-slate-200 transition">
                        <span class="text-base">${c.flag}</span>
                        <span class="truncate">${window.FINIX_LANG === "si" ? c.name_si : c.name_en}</span>
                      </a>
                    `).join("")}
                  </div>
                </div>
              </div>
              <a href="downloads.html" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition flex items-center gap-2 ${activePage === "downloads" ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}">
                <span data-i18n="nav_downloads">Downloads & List</span>
                <span id="nav-hub-count" class="px-1.5 py-0.5 text-[10px] font-extrabold rounded-full bg-[#ff2e4c] text-white">0</span>
              </a>
              <a href="about.html" class="px-3.5 py-2 rounded-lg text-sm font-semibold transition ${activePage === "about" ? "text-white bg-white/10" : "text-slate-300 hover:text-white hover:bg-white/5"}" data-i18n="nav_about">SILVA Industry</a>
            </nav>
          </div>

          <!-- Right Controls -->
          <div class="flex items-center gap-2.5">
            <!-- Quick Search Trigger -->
            <button onclick="window.openGlobalSearch()" class="hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-400 hover:text-white text-xs transition w-48 lg:w-60 justify-between">
              <span class="flex items-center gap-2 truncate">
                <svg class="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
                <span class="truncate" data-i18n="nav_search_placeholder">Search movies...</span>
              </span>
              <kbd class="hidden md:inline-block px-1.5 py-0.5 text-[10px] rounded bg-white/10 text-slate-300 font-mono">⌘K</kbd>
            </button>
            <button onclick="window.openGlobalSearch()" class="sm:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-slate-200">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            </button>

            <!-- Bilingual Switcher (EN / සිං) -->
            <div class="flex items-center p-1 rounded-xl bg-white/5 border border-white/10" role="group" aria-label="Language Switcher">
              <button data-lang-btn="en" onclick="window.setLanguage('en')" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition">EN</button>
              <button data-lang-btn="si" onclick="window.setLanguage('si')" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition">සිං</button>
            </div>

            <!-- Sign In / User Pill -->
            <button onclick="window.openSignInModal()" class="hidden md:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border border-white/10 bg-white/5 hover:bg-white/15 text-white transition">
              <span class="w-2 h-2 rounded-full ${user ? "bg-emerald-400" : "bg-[#f5b942]"}"></span>
              <span>${user ? user.name : `<span data-i18n="nav_signin">Sign In</span>`}</span>
            </button>

            <!-- Mobile Menu Toggle -->
            <button onclick="document.getElementById('finix-mobile-drawer').classList.toggle('hidden')" class="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
            </button>
          </div>
        </div>

        <!-- Mobile Drawer -->
        <div id="finix-mobile-drawer" class="hidden lg:hidden border-t border-white/10 bg-[#07080d]/95 backdrop-blur-xl px-4 py-4 space-y-2">
          <a href="index.html" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${activePage === "home" ? "bg-[#ff2e4c]/20 text-white" : "text-slate-300"}" data-i18n="nav_home">Home</a>
          <a href="movies.html" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${activePage === "movies" ? "bg-[#ff2e4c]/20 text-white" : "text-slate-300"}" data-i18n="nav_movies">All Movies</a>
          <a href="series.html" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${activePage === "series" ? "bg-[#ff2e4c]/20 text-white" : "text-slate-300"}" data-i18n="nav_series">Series & Anime</a>
          <a href="downloads.html" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${activePage === "downloads" ? "bg-[#ff2e4c]/20 text-white" : "text-slate-300"}" data-i18n="nav_downloads">Downloads & List</a>
          <a href="about.html" class="block px-3 py-2.5 rounded-xl text-sm font-semibold ${activePage === "about" ? "bg-[#ff2e4c]/20 text-white" : "text-slate-300"}" data-i18n="nav_about">SILVA Industry</a>
        </div>
      </header>
    `;

    const navTarget = document.getElementById("finix-nav-root");
    if (navTarget) navTarget.innerHTML = navHtml;

    window.addEventListener("scroll", () => {
      const hdr = document.getElementById("finix-navbar");
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 24);
    });
  };

  window.renderFooter = function () {
    const footerHtml = `
      <footer class="relative z-10 border-t border-white/10 bg-[#05060a] mt-20">
        <div class="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div class="space-y-4">
              <div class="flex items-center gap-2.5">
                <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-[#ff2e4c] to-[#f59e0b] flex items-center justify-center font-display font-black text-white">F</div>
                <div>
                  <span class="font-display font-black text-xl tracking-wider text-white">FINIX</span>
                  <span class="block text-[10px] font-bold tracking-[0.22em] text-[#f5b942] uppercase">BY SILVA INDUSTRY</span>
                </div>
              </div>
              <p class="text-sm text-slate-400 leading-relaxed" data-i18n="footer_tagline"></p>
              <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs font-semibold">
                <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All 6 Global CDN Mirrors Online</span>
              </div>
            </div>

            <div>
              <h4 class="font-display font-bold text-white mb-4" data-i18n="footer_explore">Explore FINIX</h4>
              <ul class="space-y-2.5 text-sm text-slate-400">
                <li><a href="index.html" class="hover:text-[#ff2e4c] transition" data-i18n="nav_home">Home</a></li>
                <li><a href="movies.html" class="hover:text-[#ff2e4c] transition" data-i18n="nav_movies">All Movies</a></li>
                <li><a href="series.html" class="hover:text-[#ff2e4c] transition" data-i18n="nav_series">Series & Anime</a></li>
                <li><a href="downloads.html" class="hover:text-[#ff2e4c] transition" data-i18n="nav_downloads">Downloads & List</a></li>
              </ul>
            </div>

            <div>
              <h4 class="font-display font-bold text-white mb-4" data-i18n="footer_regions">Top Regions</h4>
              <ul class="grid grid-cols-2 gap-2 text-sm text-slate-400">
                ${(window.FINIX_COUNTRIES || []).slice(0, 8).map((c) => `
                  <li><a href="movies.html?country=${encodeURIComponent(c.id)}" class="hover:text-white transition flex items-center gap-1.5"><span>${c.flag}</span><span>${c.id}</span></a></li>
                `).join("")}
              </ul>
            </div>

            <div>
              <h4 class="font-display font-bold text-white mb-4" data-i18n="footer_company">SILVA INDUSTRY</h4>
              <ul class="space-y-2.5 text-sm text-slate-400">
                <li><a href="about.html" class="hover:text-[#ff2e4c] transition" data-i18n="about_title">About SILVA INDUSTRY</a></li>
                <li><a href="about.html#request" class="hover:text-[#ff2e4c] transition" data-i18n="about_req_title">Request a Movie</a></li>
                <li class="pt-2 flex items-center gap-2">
                  <button onclick="window.setLanguage('en')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/10">English</button>
                  <button onclick="window.setLanguage('si')" class="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-slate-200 border border-white/10">සිංහල</button>
                </li>
              </ul>
            </div>
          </div>

          <div class="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© 2026 <strong class="text-slate-300">FINIX</strong> — <span data-i18n="footer_rights">All rights reserved. Crafted by SILVA INDUSTRY.</span></p>
            <p class="font-semibold tracking-wider text-slate-400">ENGINEERED BY <span class="text-[#f5b942]">SILVA INDUSTRY</span></p>
          </div>
        </div>
      </footer>
    `;
    const target = document.getElementById("finix-footer-root");
    if (target) target.innerHTML = footerHtml;
  };

  // Global Search Modal (Ctrl+K)
  window.openGlobalSearch = function () {
    let modal = document.getElementById("finix-search-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "finix-search-modal";
      modal.className = "fixed inset-0 z-[90] bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4";
      modal.innerHTML = `
        <div class="glass-panel w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-white/15">
          <div class="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
            <svg class="w-5 h-5 text-[#ff2e4c]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
            <input id="finix-global-search-input" type="text" class="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-sm sm:text-base" placeholder="${window.t("nav_search_placeholder")}" />
            <button onclick="document.getElementById('finix-search-modal').classList.add('hidden')" class="px-2 py-1 rounded-lg bg-white/10 text-xs text-slate-300 hover:text-white">ESC</button>
          </div>
          <div id="finix-global-search-results" class="max-h-[60vh] overflow-y-auto p-3 space-y-1.5"></div>
        </div>
      `;
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
      const inp = document.getElementById("finix-global-search-input");
      inp.addEventListener("input", () => renderGlobalSearchResults(inp.value));
    }
    modal.classList.remove("hidden");
    const inp = document.getElementById("finix-global-search-input");
    inp.value = "";
    inp.focus();
    renderGlobalSearchResults("");
  };

  function renderGlobalSearchResults(query) {
    const q = query.trim().toLowerCase();
    const items = window.FINIX_ALL_ITEMS.filter((item) => {
      if (!q) return item.trending || item.rating >= 8.4;
      return (
        item.title.toLowerCase().includes(q) ||
        (item.title_si && item.title_si.toLowerCase().includes(q)) ||
        item.country.toLowerCase().includes(q) ||
        item.director.toLowerCase().includes(q) ||
        item.genres.some((g) => g.toLowerCase().includes(q)) ||
        item.cast.some((c) => c.toLowerCase().includes(q))
      );
    }).slice(0, 8);

    const box = document.getElementById("finix-global-search-results");
    if (!items.length) {
      box.innerHTML = `<div class="py-10 text-center text-slate-400 text-sm">${window.t("no_results_title")}</div>`;
      return;
    }
    box.innerHTML = items.map((item) => {
      const url = item.type === "series" ? `series.html?open=${item.id}` : `movie.html?id=${item.id}`;
      const c = window.getCountryInfo(item.country);
      return `
        <a href="${url}" class="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-white/10 transition group">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${item.heroImage || window.generatePosterSvgUri(item)}" class="w-11 h-14 object-cover rounded-lg border border-white/10 shrink-0" alt=""/>
            <div class="min-w-0">
              <p class="font-display font-bold text-white text-sm truncate group-hover:text-[#ff2e4c]">${window.getLocalizedTitle(item)}</p>
              <p class="text-xs text-slate-400 truncate">${c.flag} ${item.country} • ${item.year} • ${item.genres.join(", ")}</p>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <span class="text-xs font-bold text-[#f5b942]">★ ${item.rating.toFixed(1)}</span>
            <span class="px-2 py-0.5 rounded bg-white/10 text-[10px] font-bold text-slate-200">${item.maxQuality}</span>
          </div>
        </a>
      `;
    }).join("");
  }

  // Trailer Preview Modal
  window.openTrailerModal = function (id) {
    const item = window.FINIX_ALL_ITEMS.find((x) => x.id === id) || window.FINIX_MOVIES[0];
    let modal = document.getElementById("finix-trailer-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "finix-trailer-modal";
      modal.className = "fixed inset-0 z-[95] bg-black/85 backdrop-blur-lg flex items-center justify-center p-4";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
    }
    const country = window.getCountryInfo(item.country);
    const bg = item.heroImage || window.generatePosterSvgUri(item);
    modal.innerHTML = `
      <div class="glass-panel w-full max-w-4xl rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
        <div class="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div class="flex items-center gap-3">
            <span class="px-2.5 py-1 rounded-lg bg-[#ff2e4c] text-white text-[10px] font-extrabold tracking-widest uppercase">4K TRAILER</span>
            <h3 class="font-display font-bold text-white text-lg">${window.getLocalizedTitle(item)} (${item.year})</h3>
          </div>
          <button onclick="document.getElementById('finix-trailer-modal').classList.add('hidden')" class="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center">✕</button>
        </div>
        <div class="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
          <img src="${bg}" class="w-full h-full object-cover opacity-55 scale-105 blur-[1px]" alt=""/>
          <div class="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          <div class="relative z-10 text-center max-w-lg px-6 space-y-4">
            <div class="w-20 h-20 mx-auto rounded-full bg-[#ff2e4c]/90 flex items-center justify-center shadow-2xl shadow-[#ff2e4c]/50 pulse-ring relative">
              <svg class="w-9 h-9 text-white translate-x-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <p class="font-display font-extrabold text-2xl text-white">${item.title} — Official Preview</p>
            <p class="text-sm text-slate-300">${country.flag} ${item.country} • ${item.director} • ${item.genres.join(" / ")}</p>
            <div class="pt-2 flex flex-wrap justify-center gap-3">
              <a href="movie.html?id=${item.id}#download-studio" class="btn-finix px-5 py-2.5 rounded-xl text-sm font-bold">${window.t("hero_watch_download")}</a>
            </div>
          </div>
          <!-- Simulated Cinema Timeline Bar -->
          <div class="absolute bottom-0 left-0 right-0 px-6 py-3 bg-black/75 flex items-center gap-4 text-xs text-slate-300">
            <span>00:42</span>
            <div class="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
              <div class="h-full w-1/3 bg-[#ff2e4c] rounded-full"></div>
            </div>
            <span>02:24 • 4K HDR</span>
          </div>
        </div>
      </div>
    `;
    modal.classList.remove("hidden");
  };

  // Sign In Modal
  window.openSignInModal = function () {
    let modal = document.getElementById("finix-signin-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "finix-signin-modal";
      modal.className = "fixed inset-0 z-[95] bg-black/80 backdrop-blur-md flex items-center justify-center p-4";
      modal.addEventListener("click", (e) => {
        if (e.target === modal) modal.classList.add("hidden");
      });
      document.body.appendChild(modal);
    }
    modal.innerHTML = `
      <div class="glass-panel w-full max-w-md rounded-3xl p-7 border border-white/15 shadow-2xl space-y-5">
        <div class="flex items-center justify-between">
          <div>
            <h3 class="font-display font-extrabold text-xl text-white" data-i18n="signin_title">${window.t("signin_title")}</h3>
            <p class="text-xs text-slate-400 mt-1" data-i18n="signin_sub">${window.t("signin_sub")}</p>
          </div>
          <button onclick="document.getElementById('finix-signin-modal').classList.add('hidden')" class="w-8 h-8 rounded-full bg-white/10 text-white">✕</button>
        </div>
        <form onsubmit="event.preventDefault(); const n = this.username.value.trim() || 'FINIX VIP'; localStorage.setItem('${USER_KEY}', JSON.stringify({name: n})); document.getElementById('finix-signin-modal').classList.add('hidden'); window.renderNavbar(window.CURRENT_PAGE); window.applyI18n(); window.updateNavBadges(); window.showToast('Welcome to FINIX, ' + n + '!');" class="space-y-4">
          <div>
            <label class="block text-xs font-semibold text-slate-300 mb-1.5">Display Name</label>
            <input name="username" type="text" placeholder="Adeesha Silva" class="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:outline-none focus:border-[#ff2e4c]" />
          </div>
          <button type="submit" class="btn-finix w-full py-3 rounded-xl text-sm font-bold" data-i18n="signin_btn">${window.t("signin_btn")}</button>
        </form>
        <p class="text-[11px] text-center text-slate-500">Powered by SILVA INDUSTRY Cloud Sync</p>
      </div>
    `;
    modal.classList.remove("hidden");
  };

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      window.openGlobalSearch();
    }
    if (e.key === "Escape") {
      ["finix-search-modal", "finix-trailer-modal", "finix-signin-modal"].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
      });
    }
  });

  window.initFinixShell = function (activePage) {
    window.CURRENT_PAGE = activePage;
    window.renderNavbar(activePage);
    window.renderFooter();
    window.applyI18n();
    window.updateNavBadges();
  };
})();
