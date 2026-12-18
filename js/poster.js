/* ==========================================================================
   FINIX — Theatrical Poster Art Engine & Shared Card Renderer
   Engineered by SILVA INDUSTRY
   ========================================================================== */

window.FINIX_MOTIFS = {
  atom: (c1, c2) => `
    <circle cx="150" cy="190" r="68" fill="none" stroke="${c1}" stroke-width="1.5" stroke-opacity="0.45"/>
    <ellipse cx="150" cy="190" rx="115" ry="38" transform="rotate(28 150 190)" fill="none" stroke="${c2}" stroke-width="1.8" stroke-opacity="0.7"/>
    <ellipse cx="150" cy="190" rx="115" ry="38" transform="rotate(-28 150 190)" fill="none" stroke="${c1}" stroke-width="1.8" stroke-opacity="0.65"/>
    <circle cx="150" cy="190" r="16" fill="${c2}" fill-opacity="0.9"/>`,
  eclipse: (c1, c2) => `
    <circle cx="150" cy="165" r="78" fill="#06070b" stroke="${c1}" stroke-width="3" stroke-opacity="0.85"/>
    <circle cx="150" cy="165" r="95" fill="none" stroke="${c2}" stroke-width="1.2" stroke-dasharray="6 8" stroke-opacity="0.5"/>
    <path d="M0 320 Q150 250 300 320 L300 440 L0 440 Z" fill="${c1}" fill-opacity="0.22"/>`,
  neon: (c1, c2) => `
    <rect x="48" y="85" width="204" height="240" rx="18" fill="none" stroke="${c1}" stroke-width="2" stroke-opacity="0.55"/>
    <rect x="66" y="105" width="168" height="200" rx="12" fill="none" stroke="${c2}" stroke-width="1.5" stroke-opacity="0.45"/>
    <line x1="30" y1="210" x2="270" y2="140" stroke="${c1}" stroke-width="2.5" stroke-opacity="0.7"/>`,
  horizon: (c1, c2) => `
    <circle cx="150" cy="185" r="56" fill="${c2}" fill-opacity="0.28"/>
    <path d="M0 245 L75 190 L138 228 L212 170 L300 245 L300 440 L0 440 Z" fill="${c1}" fill-opacity="0.28"/>
    <line x1="0" y1="245" x2="300" y2="245" stroke="${c2}" stroke-width="1.5" stroke-opacity="0.5"/>`,
  crown: (c1, c2) => `
    <polygon points="75,215 98,140 150,185 202,140 225,215" fill="none" stroke="${c1}" stroke-width="2.5" stroke-opacity="0.8"/>
    <circle cx="150" cy="175" r="88" fill="none" stroke="${c2}" stroke-width="1" stroke-dasharray="4 6" stroke-opacity="0.45"/>`,
  waves: (c1, c2) => `
    <path d="M0 210 Q75 170 150 210 T300 210" fill="none" stroke="${c1}" stroke-width="2.4" stroke-opacity="0.7"/>
    <path d="M0 245 Q75 205 150 245 T300 245" fill="none" stroke="${c2}" stroke-width="2" stroke-opacity="0.55"/>
    <path d="M0 280 Q75 240 150 280 T300 280" fill="none" stroke="${c1}" stroke-width="1.6" stroke-opacity="0.4"/>`,
  emblem: (c1, c2) => `
    <polygon points="150,82 228,150 150,268 72,150" fill="none" stroke="${c1}" stroke-width="2.2" stroke-opacity="0.75"/>
    <polygon points="150,108 202,152 150,234 98,152" fill="${c2}" fill-opacity="0.16" stroke="${c2}" stroke-width="1.5"/>`,
  orbit: (c1, c2) => `
    <circle cx="150" cy="180" r="46" fill="none" stroke="${c1}" stroke-width="2" stroke-opacity="0.7"/>
    <circle cx="150" cy="180" r="86" fill="none" stroke="${c2}" stroke-width="1.4" stroke-dasharray="10 6" stroke-opacity="0.55"/>
    <circle cx="222" cy="135" r="9" fill="${c1}"/>`,
  fire: (c1, c2) => `
    <path d="M150 92 C198 148 216 196 150 264 C84 196 102 148 150 92 Z" fill="${c1}" fill-opacity="0.22" stroke="${c1}" stroke-width="2"/>
    <path d="M150 135 C176 168 184 198 150 238 C116 198 124 168 150 135 Z" fill="${c2}" fill-opacity="0.35"/>`,
  crosshair: (c1, c2) => `
    <circle cx="150" cy="185" r="68" fill="none" stroke="${c1}" stroke-width="2" stroke-opacity="0.65"/>
    <line x1="150" y1="95" x2="150" y2="275" stroke="${c2}" stroke-width="1.5" stroke-opacity="0.55"/>
    <line x1="60" y1="185" x2="240" y2="185" stroke="${c2}" stroke-width="1.5" stroke-opacity="0.55"/>`,
  prism: (c1, c2) => `
    <polygon points="150,95 232,245 68,245" fill="${c1}" fill-opacity="0.16" stroke="${c1}" stroke-width="2.2"/>
    <line x1="30" y1="175" x2="145" y2="175" stroke="#fff" stroke-width="2" stroke-opacity="0.65"/>
    <line x1="168" y1="175" x2="280" y2="145" stroke="${c2}" stroke-width="2.2" stroke-opacity="0.75"/>`,
  stairs: (c1, c2) => `
    <path d="M40 270 H100 V230 H160 V190 H220 V150 H270" fill="none" stroke="${c1}" stroke-width="2.6" stroke-opacity="0.75"/>
    <path d="M40 295 H115 V255 H175 V215 H235 V175 H270" fill="none" stroke="${c2}" stroke-width="1.4" stroke-opacity="0.45"/>`,
  track: (c1, c2) => `
    <line x1="50" y1="300" x2="128" y2="100" stroke="${c1}" stroke-width="2.4" stroke-opacity="0.7"/>
    <line x1="250" y1="300" x2="172" y2="100" stroke="${c1}" stroke-width="2.4" stroke-opacity="0.7"/>
    <line x1="78" y1="240" x2="222" y2="240" stroke="${c2}" stroke-width="2" stroke-opacity="0.55"/>
    <line x1="100" y1="185" x2="200" y2="185" stroke="${c2}" stroke-width="2" stroke-opacity="0.55"/>`,
  lantern: (c1, c2) => `
    <ellipse cx="150" cy="180" rx="58" ry="74" fill="${c1}" fill-opacity="0.22" stroke="${c2}" stroke-width="2"/>
    <line x1="94" y1="158" x2="206" y2="158" stroke="${c2}" stroke-width="1.4" stroke-opacity="0.55"/>
    <line x1="94" y1="202" x2="206" y2="202" stroke="${c2}" stroke-width="1.4" stroke-opacity="0.55"/>`,
  comet: (c1, c2) => `
    <line x1="45" y1="110" x2="235" y2="235" stroke="${c1}" stroke-width="3" stroke-opacity="0.75"/>
    <line x1="75" y1="90" x2="250" y2="205" stroke="${c2}" stroke-width="1.6" stroke-opacity="0.55"/>
    <circle cx="235" cy="235" r="14" fill="${c2}" fill-opacity="0.9"/>`
};

window.generatePosterSvgUri = function (item) {
  const [c1, bg, c2] = item.palette || ["#ff2e4c", "#0e111b", "#f5b942"];
  const motifFn = window.FINIX_MOTIFS[item.motif] || window.FINIX_MOTIFS.eclipse;
  const titleUpper = item.title.toUpperCase();
  const words = titleUpper.split(" ");
  let line1 = titleUpper;
  let line2 = "";
  if (titleUpper.length > 15 && words.length > 1) {
    const mid = Math.ceil(words.length / 2);
    line1 = words.slice(0, mid).join(" ");
    line2 = words.slice(mid).join(" ");
  }
  const safe1 = line1.replace(/&/g, "&amp;");
  const safe2 = line2.replace(/&/g, "&amp;");
  const safeDir = (item.director || "SILVA SELECTION").toUpperCase().replace(/&/g, "&amp;");

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 440" width="300" height="440">
    <defs>
      <radialGradient id="g1" cx="50%" cy="32%" r="72%">
        <stop offset="0%" stop-color="${c1}" stop-opacity="0.48"/>
        <stop offset="55%" stop-color="${bg}" stop-opacity="0.95"/>
        <stop offset="100%" stop-color="#05060a"/>
      </radialGradient>
      <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#000" stop-opacity="0.1"/>
        <stop offset="68%" stop-color="#05060a" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#05060a" stop-opacity="0.98"/>
      </linearGradient>
    </defs>
    <rect width="300" height="440" fill="url(#g1)"/>
    <g opacity="0.9">${motifFn(c1, c2)}</g>
    <rect width="300" height="440" fill="url(#g2)"/>
    <rect x="14" y="14" width="272" height="412" rx="14" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/>
    <text x="150" y="42" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-family="system-ui, sans-serif" font-size="9" font-weight="700" letter-spacing="3.5">${safeDir}</text>
    <text x="150" y="${line2 ? 352 : 374}" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="${line1.length > 14 ? 19 : 23}" font-weight="900" letter-spacing="1.2">${safe1}</text>
    ${line2 ? `<text x="150" y="380" text-anchor="middle" fill="#ffffff" font-family="system-ui, sans-serif" font-size="${line2.length > 14 ? 18 : 22}" font-weight="900" letter-spacing="1.2">${safe2}</text>` : ""}
    <text x="150" y="408" text-anchor="middle" fill="${c2}" font-family="system-ui, sans-serif" font-size="10" font-weight="700" letter-spacing="2.5">FINIX • ${item.year} • ${item.maxQuality}</text>
  </svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
};

window.getCountryInfo = function (countryId) {
  return (window.FINIX_COUNTRIES || []).find((c) => c.id === countryId) || { id: countryId, flag: "🌍", name_en: countryId, name_si: countryId };
};

window.getLocalizedTitle = function (item) {
  if (window.FINIX_LANG === "si" && item.title_si) {
    return item.title_si;
  }
  return item.title;
};

window.renderMovieCard = function (item, options = {}) {
  const isSeries = item.type === "series";
  const detailUrl = isSeries ? `series.html?open=${item.id}` : `movie.html?id=${item.id}`;
  const country = window.getCountryInfo(item.country);
  const posterSrc = window.generatePosterSvgUri(item);
  const inList = window.isInWatchlist ? window.isInWatchlist(item.id) : false;
  const displayTitle = window.getLocalizedTitle(item);
  const subInfo = isSeries
    ? `${item.seasons} ${window.t("series_seasons")} • ${item.episodes} ${window.t("series_episodes")}`
    : `${item.year} • ${item.runtime} ${window.t("min_unit")}`;

  const extraClass = options.rail ? "rail-item w-[178px] sm:w-[202px]" : "w-full";

  return `
    <article class="movie-card group ${extraClass}" data-id="${item.id}">
      <div class="relative aspect-[3/4.4] overflow-hidden bg-[#0a0c14]">
        ${item.heroImage
          ? `<img src="${item.heroImage}" alt="${item.title}" loading="lazy" class="poster-art w-full h-full object-cover opacity-85"/>
             <div class="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/35 to-transparent"></div>
             <div class="absolute bottom-3 left-3 right-3 pointer-events-none">
               <p class="font-display font-extrabold text-white text-base leading-tight drop-shadow-md">${displayTitle}</p>
             </div>`
          : `<img src="${posterSrc}" alt="${item.title}" loading="lazy" class="poster-art w-full h-full object-cover"/>`
        }

        <!-- Top Badges -->
        <div class="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
          <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide uppercase ${item.maxQuality === "2160p" ? "badge-4k" : "bg-black/75 text-white border border-white/15"}">
            ${item.maxQuality === "2160p" ? "4K HDR" : item.maxQuality}
          </span>
          <span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-black/75 backdrop-blur-md text-white border border-white/10 flex items-center gap-1">
            <span>${country.flag}</span>
            <span class="text-[#f5b942]">★ ${item.rating.toFixed(1)}</span>
          </span>
        </div>

        <!-- Hover Action Overlay -->
        <div class="poster-overlay absolute inset-0 bg-gradient-to-t from-[#06070b] via-[#06070b]/85 to-[#06070b]/35 p-3.5 flex flex-col justify-end gap-2">
          <div class="flex flex-wrap gap-1 mb-0.5">
            ${item.genres.slice(0, 2).map((g) => `<span class="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-200 font-medium">${g}</span>`).join("")}
          </div>
          <a href="${detailUrl}" class="btn-finix w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V3"/></svg>
            <span>${window.t("quick_download")}</span>
          </a>
          <div class="flex gap-1.5">
            <a href="${detailUrl}" class="flex-1 py-1.5 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white text-center transition">
              ${window.t("quick_details")}
            </a>
            <button onclick="event.preventDefault(); window.toggleWatchlist('${item.id}')" title="Watchlist" class="px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${inList ? "bg-[#ff2e4c]/25 border-[#ff2e4c] text-[#ff2e4c]" : "bg-white/10 border-white/10 text-white hover:bg-white/20"}">
              ${inList ? "✓" : "+"}
            </button>
          </div>
        </div>
      </div>

      <!-- Card Footer -->
      <a href="${detailUrl}" class="block p-3">
        <h3 class="font-display font-bold text-sm text-white truncate group-hover:text-[#ff2e4c] transition">${displayTitle}</h3>
        <div class="mt-1 flex items-center justify-between text-[11px] text-slate-400">
          <span class="truncate">${subInfo}</span>
          <span class="text-slate-500 font-medium">${item.country}</span>
        </div>
      </a>
    </article>
  `;
};
