(function () {
  "use strict";

  const I18N = window.BERGBAU_I18N;
  const DATA = window.BERGBAU_DATA;
  if (!I18N || !DATA) {
    console.error("BERGBAU_I18N or BERGBAU_DATA not loaded.");
    return;
  }

  const STORAGE_KEY_THEME = "bergbau_setzkasten_theme";
  const STORAGE_KEY_EXPLORED = "bergbau_setzkasten_explored";
  const STORAGE_KEY_LANG = "bergbau_setzkasten_lang";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const state = {
    lang: loadLang(),
    activeId: null,
    activeCategory: null,
    activeTourId: null,
    tourIndex: 0,
    markerMode: "numbers",
    loupeActive: false,
    catalogCategory: "all",
    catalogQuery: "",
    explored: loadExplored(),
    simO2Deficient: false,
    subItem: null // { itemId, index }
  };

  const el = {
    html: document.documentElement,
    brandHome: document.getElementById("brand-home-link"),
    progressLabel: document.getElementById("progress-label"),
    progressFill: document.getElementById("progress-fill"),
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    themeLabel: document.getElementById("theme-label"),

    vitrineFrame: document.getElementById("vitrine-frame"),
    hotspotOverlay: document.getElementById("hotspot-overlay"),
    loupeToggle: document.getElementById("loupe-toggle"),
    loupeLens: document.getElementById("loupe-lens"),
    tooltip: document.getElementById("vitrine-tooltip"),
    activeFilterChip: document.getElementById("active-filter-chip"),
    activeFilterText: document.getElementById("active-filter-text"),

    tourBanner: document.getElementById("tour-banner"),
    tourStepLabel: document.getElementById("tour-step-label"),
    tourBannerTitle: document.getElementById("tour-banner-title"),
    tourBannerNote: document.getElementById("tour-banner-note"),
    tourPrevBtn: document.getElementById("tour-prev-btn"),
    tourNextBtn: document.getElementById("tour-next-btn"),
    tourExitBtn: document.getElementById("tour-exit-btn"),

    overviewPanel: document.getElementById("overview-panel"),
    overviewLead: document.getElementById("overview-lead"),
    categoryFilters: document.getElementById("category-filters"),
    clearCategoryBtn: document.getElementById("clear-category-btn"),
    tourCards: document.getElementById("tour-cards"),
    synthesisText: document.getElementById("synthesis-text"),

    dossierPanel: document.getElementById("dossier-panel"),
    dossierNum: document.getElementById("dossier-num"),
    dossierCat: document.getElementById("dossier-cat"),
    dossierUnnumbered: document.getElementById("dossier-unnumbered"),
    prevItemBtn: document.getElementById("prev-item-btn"),
    nextItemBtn: document.getElementById("next-item-btn"),
    backOverviewBtn: document.getElementById("back-overview-btn"),
    dossierPrimaryTitle: document.getElementById("dossier-primary-title"),
    dossierSecondaryTitle: document.getElementById("dossier-secondary-title"),
    dossierSummary: document.getElementById("dossier-summary"),
    specimenViewport: document.getElementById("specimen-viewport"),
    specimenZoomBtn: document.getElementById("specimen-zoom-btn"),
    dossierEra: document.getElementById("dossier-era"),
    dossierMaterials: document.getElementById("dossier-materials"),
    dossierJargon: document.getElementById("dossier-jargon"),
    dossierVisual: document.getElementById("dossier-visual"),
    componentsHint: document.getElementById("components-hint"),
    dossierComponents: document.getElementById("dossier-components"),
    dossierPractical: document.getElementById("dossier-practical"),
    dossierScience: document.getElementById("dossier-science"),
    dossierEquations: document.getElementById("dossier-equations"),
    dossierCultural: document.getElementById("dossier-cultural"),
    relatedFooter: document.getElementById("related-footer"),
    relatedPills: document.getElementById("related-pills"),

    aureoleSim: document.getElementById("aureole-simulator"),
    simSlider: document.getElementById("sim-ch4-slider"),
    simReadout: document.getElementById("sim-ch4-readout"),
    simO2Toggle: document.getElementById("sim-o2-toggle"),
    simAureoleCone: document.getElementById("sim-aureole-cone"),
    simFlameBead: document.getElementById("sim-flame-bead"),
    simStatusCard: document.getElementById("sim-status-card"),
    simStatusTitle: document.getElementById("sim-status-title"),
    simStatusDesc: document.getElementById("sim-status-desc"),

    catalogSearch: document.getElementById("catalog-search"),
    catalogFilters: document.getElementById("catalog-filters"),
    catalogTbody: document.getElementById("catalog-tbody"),
    catalogEmpty: document.getElementById("catalog-empty"),
    glossaryGrid: document.getElementById("glossary-grid"),
    archiveLegendBtn: document.getElementById("archive-legend-btn"),
    archiveListBtn: document.getElementById("archive-list-btn"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),

    subitemModal: document.getElementById("subitem-modal"),
    subitemBackdrop: document.getElementById("subitem-backdrop"),
    subitemClose: document.getElementById("subitem-close"),
    subitemParentPill: document.getElementById("subitem-parent-pill"),
    subitemCounter: document.getElementById("subitem-counter"),
    subitemPrevBtn: document.getElementById("subitem-prev-btn"),
    subitemNextBtn: document.getElementById("subitem-next-btn"),
    subitemViewport: document.getElementById("subitem-viewport"),
    subitemZoomBtn: document.getElementById("subitem-zoom-btn"),
    subitemTitle: document.getElementById("subitem-title"),
    subitemSubtitle: document.getElementById("subitem-subtitle"),
    subitemEra: document.getElementById("subitem-era"),
    subitemMaterials: document.getElementById("subitem-materials"),
    subitemVisual: document.getElementById("subitem-visual"),
    subitemDetails: document.getElementById("subitem-details"),

    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxStage: document.getElementById("lightbox-stage"),
    lightboxCaption: document.getElementById("lightbox-caption")
  };

  const itemMap = new Map(DATA.items.map((item) => [item.id, item]));
  const categoryMap = new Map(I18N.categories.map((cat) => [cat.id, cat]));

  function loadLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LANG);
      if (saved === "de" || saved === "en") return saved;
    } catch (_) {
      // Ignore
    }
    return "de";
  }

  function saveLang(lang) {
    try {
      localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch (_) {
      // Ignore
    }
  }

  function T(key, vars = {}) {
    const table = I18N.ui[state.lang] || I18N.ui.de;
    let str = table[key] !== undefined ? table[key] : (I18N.ui.de[key] || key);
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
    }
    return str;
  }

  function L(val) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      return val[state.lang] !== undefined ? val[state.lang] : (val.de || val.en || "");
    }
    return val || "";
  }

  function primaryName(item) {
    return state.lang === "de" ? item.german : item.english;
  }

  function secondaryName(item) {
    return state.lang === "de" ? item.english : item.german;
  }

  function loadExplored() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_EXPLORED);
      const arr = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(arr) ? arr : []);
    } catch (_) {
      return new Set();
    }
  }

  function saveExplored() {
    try {
      localStorage.setItem(STORAGE_KEY_EXPLORED, JSON.stringify([...state.explored]));
    } catch (_) {
      // Ignore
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem(STORAGE_KEY_THEME);
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (_) {
      saved = "dark";
    }
    applyTheme(saved);
  }

  function applyTheme(theme) {
    el.html.setAttribute("data-theme", theme);
    el.themeLabel.textContent = theme === "dark" ? T("themeDark") : T("themeLight");
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (_) {
      // Ignore
    }
  }

  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "de";
    saveLang(state.lang);

    el.html.setAttribute("lang", state.lang);
    document.title = T("pageTitle");

    el.langToggle.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === state.lang);
    });

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.textContent = T(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.setAttribute("placeholder", T(node.getAttribute("data-i18n-placeholder")));
    });

    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      node.setAttribute("title", T(node.getAttribute("data-i18n-title")));
    });

    el.subitemClose.setAttribute("aria-label", T("subitemCloseLabel"));
    el.lightboxClose.setAttribute("aria-label", T("lightboxCloseLabel"));
    el.archiveLegendBtn.setAttribute("data-lightbox-caption", T("archiveLegendCaption"));
    el.archiveListBtn.setAttribute("data-lightbox-caption", T("archiveListCaption"));

    const curTheme = el.html.getAttribute("data-theme") || "dark";
    el.themeLabel.textContent = curTheme === "dark" ? T("themeDark") : T("themeLight");

    updateProgress();
    renderHotspots();
    renderOverview();
    initCatalogAndGlossary();
    renderTourBanner();
    syncHotspotClasses();

    if (state.activeId) {
      const item = itemMap.get(state.activeId);
      if (item) renderDossier(item);
    }

    if (state.subItem) {
      renderSubItemModal();
    }
  }

  function updateProgress() {
    const numberedExplored = DATA.items.filter(
      (item) => !item.unnumbered && state.explored.has(item.id)
    ).length;
    el.progressLabel.textContent = T("exploredFmt", { count: numberedExplored });
    el.progressFill.style.width = `${Math.round((numberedExplored / 24) * 100)}%`;
  }

  function createSvgEl(tag, attrs) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    return node;
  }

  function renderHotspots() {
    el.hotspotOverlay.innerHTML = "";
    const sorted = [...DATA.items].sort(
      (a, b) => (a.hotspot.zOrder || 1) - (b.hotspot.zOrder || 1)
    );

    sorted.forEach((item) => {
      const hs = item.hotspot;
      const g = createSvgEl("g", {
        class: "hotspot-group",
        "data-id": item.id,
        "data-category": item.category,
        "data-unnumbered": item.unnumbered ? "true" : "false",
        role: "button",
        tabindex: "0",
        "aria-label": `#${item.number}: ${primaryName(item)} (${secondaryName(item)})`
      });

      if (hs.type === "polygon" && hs.points) {
        g.appendChild(
          createSvgEl("polygon", {
            class: "hotspot-shape",
            points: hs.points
          })
        );
      } else if (Array.isArray(hs.rects)) {
        hs.rects.forEach((r) => {
          g.appendChild(
            createSvgEl("rect", {
              class: "hotspot-shape",
              x: r.x * 10,
              y: r.y * 20,
              width: r.w * 10,
              height: r.h * 20,
              rx: 6
            })
          );
        });
      }

      if (Array.isArray(hs.badges)) {
        hs.badges.forEach((b) => {
          const badgeG = createSvgEl("g", {
            class: "hotspot-badge",
            transform: `translate(${b.x * 10}, ${b.y * 20})`
          });
          badgeG.appendChild(
            createSvgEl("circle", {
              class: "hotspot-badge-circle",
              r: 18.5
            })
          );
          const text = createSvgEl("text", {
            class: "hotspot-badge-text",
            x: 0,
            y: 0.5
          });
          text.textContent = String(item.number);
          badgeG.appendChild(text);
          g.appendChild(badgeG);
        });
      }

      g.addEventListener("click", () => selectItem(item.id));
      g.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem(item.id);
        }
      });

      g.addEventListener("mouseenter", (e) => showTooltip(item, e));
      g.addEventListener("mousemove", (e) => moveTooltip(e));
      g.addEventListener("mouseleave", hideTooltip);

      el.hotspotOverlay.appendChild(g);
    });
  }

  function showTooltip(item, event) {
    if (state.loupeActive) return;
    el.tooltip.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = `#${item.number}`;
    const span = document.createElement("span");
    span.textContent = primaryName(item);
    el.tooltip.appendChild(strong);
    el.tooltip.appendChild(span);
    el.tooltip.hidden = false;
    moveTooltip(event);
  }

  function moveTooltip(event) {
    if (state.loupeActive || el.tooltip.hidden) return;
    const rect = el.vitrineFrame.getBoundingClientRect();
    const x = Math.min(Math.max(event.clientX - rect.left, 16), rect.width - 140);
    const y = Math.max(event.clientY - rect.top, 42);
    el.tooltip.style.left = `${x}px`;
    el.tooltip.style.top = `${y}px`;
  }

  function hideTooltip() {
    el.tooltip.hidden = true;
  }

  function syncHotspotClasses() {
    const tour = state.activeTourId
      ? I18N.tours.find((t) => t.id === state.activeTourId)
      : null;

    const groups = el.hotspotOverlay.querySelectorAll(".hotspot-group");
    groups.forEach((g) => {
      const id = g.getAttribute("data-id");
      const cat = g.getAttribute("data-category");
      const isActive = id === state.activeId;
      const inTour = tour ? tour.stops.includes(id) : true;
      const inCat = state.activeCategory ? cat === state.activeCategory : true;
      const dimmed = !(inTour && inCat) && !isActive;

      g.classList.toggle("is-active", isActive);
      g.classList.toggle("is-dimmed", dimmed);
      g.classList.toggle("is-tour-stop", Boolean(tour && inTour));
    });

    if (tour) {
      el.activeFilterChip.hidden = false;
      el.activeFilterText.textContent = T("tourPrefix", { name: L(tour.title) });
    } else if (state.activeCategory) {
      const catObj = categoryMap.get(state.activeCategory);
      el.activeFilterChip.hidden = false;
      el.activeFilterText.textContent = T("filterPrefix", {
        name: catObj ? L(catObj.label) : state.activeCategory
      });
    } else {
      el.activeFilterChip.hidden = true;
    }
  }

  function buildCropSvg(crop, label) {
    const vbX = crop.x * 10;
    const vbY = crop.y * 20;
    const vbW = crop.w * 10;
    const vbH = crop.h * 20;
    const svg = createSvgEl("svg", {
      viewBox: `${vbX} ${vbY} ${vbW} ${vbH}`,
      preserveAspectRatio: "xMidYMid meet",
      role: "img",
      "aria-label": label
    });
    const img = createSvgEl("image", {
      href: "assets/schaukasten.jpg",
      x: 0,
      y: 0,
      width: 1000,
      height: 2000
    });
    svg.appendChild(img);
    return svg;
  }

  function selectItem(id, options = {}) {
    const item = itemMap.get(String(id));
    if (!item) return;

    state.activeId = item.id;
    state.explored.add(item.id);
    saveExplored();
    updateProgress();

    if (state.activeTourId && !options.fromTourStep) {
      const tour = I18N.tours.find((t) => t.id === state.activeTourId);
      if (tour) {
        const idx = tour.stops.indexOf(item.id);
        if (idx !== -1) state.tourIndex = idx;
      }
    }

    renderDossier(item);
    renderTourBanner();
    syncHotspotClasses();
    syncCatalogSelection();

    if (!options.skipHash) {
      try {
        history.replaceState(null, "", `#item-${item.id}`);
      } catch (_) {
        window.location.hash = `item-${item.id}`;
      }
    }

    if (options.scrollToStage) {
      document.getElementById("vitrine-stage").scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (window.innerWidth <= 1024 && !options.initialLoad) {
      document.getElementById("dossier-column").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function showOverview(clearTour = false) {
    state.activeId = null;
    if (clearTour) {
      state.activeTourId = null;
      state.tourIndex = 0;
    }
    el.dossierPanel.hidden = true;
    el.overviewPanel.hidden = false;
    renderTourBanner();
    syncHotspotClasses();
    syncCatalogSelection();

    try {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } catch (_) {
      // Ignore
    }
  }

  function renderDossier(item) {
    el.overviewPanel.hidden = true;
    el.dossierPanel.hidden = false;

    const cat = categoryMap.get(item.category);
    el.dossierNum.textContent = `#${item.number}`;
    el.dossierCat.textContent = cat ? L(cat.label) : item.category;
    el.dossierUnnumbered.hidden = !item.unnumbered;

    el.dossierPrimaryTitle.textContent = primaryName(item);
    el.dossierSecondaryTitle.textContent = secondaryName(item);
    el.dossierSummary.textContent = L(item.summary);

    el.specimenViewport.innerHTML = "";
    el.specimenViewport.appendChild(
      buildCropSvg(item.hotspot.crop, `#${item.number} ${primaryName(item)}`)
    );

    el.dossierEra.textContent = L(item.era);
    el.dossierMaterials.textContent = L(item.materials);

    el.dossierJargon.innerHTML = "";
    (item.jargon || []).forEach((term) => {
      const chip = document.createElement("span");
      chip.className = "jargon-chip";
      chip.textContent = term;
      el.dossierJargon.appendChild(chip);
    });

    el.dossierVisual.textContent = L(item.visual);

    // Interactive Set Component Cards
    if (Array.isArray(item.components) && item.components.length > 0) {
      el.componentsHint.hidden = false;
      el.dossierComponents.hidden = false;
      el.dossierComponents.innerHTML = "";

      item.components.forEach((comp, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "component-card";
        card.setAttribute("data-comp-index", String(idx));

        const thumb = document.createElement("div");
        thumb.className = "component-thumb";
        thumb.appendChild(buildCropSvg(comp.crop, L(comp.label)));

        const body = document.createElement("div");
        body.className = "component-body";

        const title = document.createElement("strong");
        title.textContent = L(comp.label);

        const teaser = document.createElement("span");
        teaser.className = "component-teaser";
        teaser.textContent = L(comp.teaser);

        const cta = document.createElement("span");
        cta.className = "component-cta";
        cta.textContent = T("componentCta");

        body.appendChild(title);
        body.appendChild(teaser);
        body.appendChild(cta);

        card.appendChild(thumb);
        card.appendChild(body);

        card.addEventListener("click", () => openSubItemModal(item.id, idx));
        el.dossierComponents.appendChild(card);
      });
    } else {
      el.componentsHint.hidden = true;
      el.dossierComponents.hidden = true;
      el.dossierComponents.innerHTML = "";
    }

    el.dossierPractical.textContent = L(item.practical);
    el.dossierScience.textContent = L(item.science);

    if (Array.isArray(item.equations) && item.equations.length > 0) {
      el.dossierEquations.hidden = false;
      el.dossierEquations.innerHTML = "";
      item.equations.forEach((eq) => {
        const box = document.createElement("div");
        box.className = "equation-card";
        const t = document.createElement("div");
        t.className = "equation-title";
        t.textContent = L(eq.title);
        const f = document.createElement("div");
        f.className = "equation-formula";
        f.textContent = eq.formula;
        const n = document.createElement("div");
        n.className = "equation-note";
        n.textContent = L(eq.note);
        box.appendChild(t);
        box.appendChild(f);
        box.appendChild(n);
        el.dossierEquations.appendChild(box);
      });
    } else {
      el.dossierEquations.hidden = true;
      el.dossierEquations.innerHTML = "";
    }

    if (item.interactiveWidget === "aureole-simulator") {
      el.aureoleSim.hidden = false;
      updateAureoleSimulator();
    } else {
      el.aureoleSim.hidden = true;
    }

    el.dossierCultural.textContent = L(item.cultural);

    el.relatedPills.innerHTML = "";
    if (Array.isArray(item.related) && item.related.length > 0) {
      el.relatedFooter.hidden = false;
      item.related.forEach((relId) => {
        const target = itemMap.get(relId);
        if (!target) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "related-pill";
        const num = document.createElement("span");
        num.className = "pill-num";
        num.textContent = `#${target.number}`;
        const name = document.createElement("span");
        name.textContent = primaryName(target);
        btn.appendChild(num);
        btn.appendChild(name);
        btn.addEventListener("click", () => selectItem(target.id));
        el.relatedPills.appendChild(btn);
      });
    } else {
      el.relatedFooter.hidden = true;
    }
  }

  function stepItem(delta) {
    const idx = DATA.items.findIndex((i) => i.id === state.activeId);
    if (idx === -1) {
      selectItem(DATA.items[0].id);
      return;
    }
    const nextIdx = (idx + delta + DATA.items.length) % DATA.items.length;
    selectItem(DATA.items[nextIdx].id);
  }

  // Sub-Item Detail Modal
  function openSubItemModal(itemId, index) {
    const item = itemMap.get(itemId);
    if (!item || !Array.isArray(item.components) || !item.components[index]) return;
    state.subItem = { itemId, index };
    renderSubItemModal();
    el.subitemModal.hidden = false;
    el.subitemClose.focus();
  }

  function renderSubItemModal() {
    if (!state.subItem) return;
    const item = itemMap.get(state.subItem.itemId);
    if (!item || !Array.isArray(item.components)) return;
    const comps = item.components;
    const idx = Math.max(0, Math.min(state.subItem.index, comps.length - 1));
    state.subItem.index = idx;
    const comp = comps[idx];

    el.subitemParentPill.textContent = T("subitemParentPrefix", { num: item.number });
    el.subitemCounter.textContent = T("subitemCounterFmt", {
      cur: idx + 1,
      total: comps.length
    });

    const single = comps.length <= 1;
    el.subitemPrevBtn.disabled = single;
    el.subitemNextBtn.disabled = single;

    el.subitemViewport.innerHTML = "";
    el.subitemViewport.appendChild(buildCropSvg(comp.crop, L(comp.label)));

    el.subitemTitle.textContent = L(comp.label);
    const otherLangLabel =
      state.lang === "de" ? comp.label.en || "" : comp.label.de || "";
    el.subitemSubtitle.textContent = otherLangLabel;

    el.subitemEra.textContent = L(comp.era);
    el.subitemMaterials.textContent = L(comp.materials);
    el.subitemVisual.textContent = L(comp.visual);
    el.subitemDetails.textContent = L(comp.details);
  }

  function stepSubItem(delta) {
    if (!state.subItem) return;
    const item = itemMap.get(state.subItem.itemId);
    if (!item || !Array.isArray(item.components) || item.components.length === 0) return;
    const total = item.components.length;
    state.subItem.index = (state.subItem.index + delta + total) % total;
    renderSubItemModal();
  }

  function closeSubItemModal() {
    state.subItem = null;
    el.subitemModal.hidden = true;
    el.subitemViewport.innerHTML = "";
  }

  // Overview & Category Filtering
  function renderOverview() {
    el.overviewLead.textContent = T("overviewLead");
    el.synthesisText.textContent = L(I18N.synthesis);

    el.categoryFilters.innerHTML = "";
    I18N.categories.forEach((cat) => {
      const count = DATA.items.filter((i) => i.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      if (state.activeCategory === cat.id) btn.classList.add("is-active");
      btn.setAttribute("data-cat-id", cat.id);
      btn.innerHTML = `<span>${escapeHtml(L(cat.label))}</span><span class="filter-count">${count}</span>`;
      btn.addEventListener("click", () => toggleCategoryFilter(cat.id));
      el.categoryFilters.appendChild(btn);
    });

    el.clearCategoryBtn.hidden = !state.activeCategory;

    el.tourCards.innerHTML = "";
    I18N.tours.forEach((tour) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tour-card";
      btn.innerHTML = `
        <div class="tour-card-meta">
          <span>${escapeHtml(T("tourCardBadge"))}</span>
          <span>${escapeHtml(T("tourStopsCount", { n: tour.stops.length }))}</span>
        </div>
        <h3 class="tour-card-title">${escapeHtml(L(tour.title))}</h3>
        <p class="tour-card-german">${escapeHtml(L(tour.subtitle))}</p>
        <p class="tour-card-desc">${escapeHtml(L(tour.summary))}</p>
      `;
      btn.addEventListener("click", () => startTour(tour.id));
      el.tourCards.appendChild(btn);
    });
  }

  function toggleCategoryFilter(catId) {
    state.activeTourId = null;
    state.activeCategory = state.activeCategory === catId ? null : catId;
    syncCategoryChips();
    syncHotspotClasses();
    renderTourBanner();
  }

  function clearFiltersAndTours() {
    state.activeCategory = null;
    state.activeTourId = null;
    state.tourIndex = 0;
    syncCategoryChips();
    syncHotspotClasses();
    renderTourBanner();
  }

  function syncCategoryChips() {
    el.categoryFilters.querySelectorAll(".filter-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-cat-id") === state.activeCategory);
    });
    el.clearCategoryBtn.hidden = !state.activeCategory;
  }

  // Guided Tour Controller
  function startTour(tourId) {
    const tour = I18N.tours.find((t) => t.id === tourId);
    if (!tour || tour.stops.length === 0) return;
    state.activeCategory = null;
    state.activeTourId = tour.id;
    state.tourIndex = 0;
    syncCategoryChips();
    selectItem(tour.stops[0], { fromTourStep: true });
  }

  function stepTour(delta) {
    const tour = I18N.tours.find((t) => t.id === state.activeTourId);
    if (!tour) return;
    state.tourIndex = (state.tourIndex + delta + tour.stops.length) % tour.stops.length;
    selectItem(tour.stops[state.tourIndex], { fromTourStep: true });
  }

  function exitTour() {
    state.activeTourId = null;
    state.tourIndex = 0;
    renderTourBanner();
    syncHotspotClasses();
  }

  function renderTourBanner() {
    if (!state.activeTourId) {
      el.tourBanner.hidden = true;
      return;
    }
    const tour = I18N.tours.find((t) => t.id === state.activeTourId);
    if (!tour) {
      el.tourBanner.hidden = true;
      return;
    }
    const stopId = tour.stops[state.tourIndex];
    el.tourBanner.hidden = false;
    el.tourStepLabel.textContent = T("tourStepFmt", {
      cur: state.tourIndex + 1,
      total: tour.stops.length,
      id: stopId
    });
    el.tourBannerTitle.textContent = L(tour.title);
    const noteObj = tour.notes && tour.notes[stopId];
    el.tourBannerNote.textContent = noteObj ? L(noteObj) : L(tour.summary);
  }

  // Magnifying Loupe
  function toggleLoupe() {
    state.loupeActive = !state.loupeActive;
    el.loupeToggle.setAttribute("aria-pressed", String(state.loupeActive));
    el.vitrineFrame.classList.toggle("is-loupe-active", state.loupeActive);
    if (!state.loupeActive) {
      el.loupeLens.hidden = true;
    } else {
      hideTooltip();
    }
  }

  function handleLoupeMove(event) {
    if (!state.loupeActive) return;
    const rect = el.vitrineFrame.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    if (px < 0 || py < 0 || px > rect.width || py > rect.height) {
      el.loupeLens.hidden = true;
      return;
    }
    const zoom = 2.6;
    const radius = 88;
    el.loupeLens.hidden = false;
    el.loupeLens.style.left = `${px}px`;
    el.loupeLens.style.top = `${py}px`;
    el.loupeLens.style.backgroundImage = "url('assets/schaukasten.jpg')";
    el.loupeLens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
    el.loupeLens.style.backgroundPosition = `${-(px * zoom - radius)}px ${-(py * zoom - radius)}px`;
  }

  // Interactive Methane Aureole Simulator
  function updateAureoleSimulator() {
    const ch4 = parseFloat(el.simSlider.value);
    el.simReadout.textContent = state.lang === "de"
      ? `${ch4.toFixed(1).replace(".", ",")} Vol.-%`
      : `${ch4.toFixed(1)}% vol.`;

    if (state.simO2Deficient) {
      el.simFlameBead.setAttribute("rx", "3.6");
      el.simFlameBead.setAttribute("ry", "2.6");
      el.simFlameBead.setAttribute("opacity", "0.22");
      el.simAureoleCone.setAttribute("opacity", "0");
      el.simStatusCard.setAttribute("data-level", "o2");
      el.simStatusTitle.textContent = T("simO2Title");
      el.simStatusDesc.textContent = T("simO2Desc");
      return;
    }

    el.simFlameBead.setAttribute("rx", "6");
    el.simFlameBead.setAttribute("ry", "5");
    el.simFlameBead.setAttribute("opacity", "1");

    if (ch4 <= 0.1) {
      el.simAureoleCone.setAttribute("opacity", "0");
      el.simStatusCard.setAttribute("data-level", "safe");
      el.simStatusTitle.textContent = T("simSafeTitle");
      el.simStatusDesc.textContent = T("simSafeDesc");
    } else if (ch4 <= 1.2) {
      const tipY = 158 - ch4 * 17;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 78,166 102,166`);
      el.simAureoleCone.setAttribute("opacity", (0.28 + ch4 * 0.25).toFixed(2));
      el.simStatusCard.setAttribute("data-level", "caution");
      el.simStatusTitle.textContent = T("simCautionTitle");
      el.simStatusDesc.textContent = T("simCautionDesc");
    } else if (ch4 <= 2.6) {
      const tipY = 156 - ch4 * 17;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 75,166 105,166`);
      el.simAureoleCone.setAttribute("opacity", "0.78");
      el.simStatusCard.setAttribute("data-level", "warning");
      el.simStatusTitle.textContent = T("simWarnTitle");
      el.simStatusDesc.textContent = T("simWarnDesc");
    } else if (ch4 < 4.4) {
      const tipY = 154 - ch4 * 22;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 72,166 108,166`);
      el.simAureoleCone.setAttribute("opacity", "0.92");
      el.simStatusCard.setAttribute("data-level", "danger");
      el.simStatusTitle.textContent = T("simCritTitle");
      el.simStatusDesc.textContent = T("simCritDesc");
    } else {
      el.simAureoleCone.setAttribute("points", "90,42 68,166 112,166");
      el.simAureoleCone.setAttribute("opacity", "1");
      el.simStatusCard.setAttribute("data-level", "danger");
      el.simStatusTitle.textContent = T("simDangerTitle");
      el.simStatusDesc.textContent = T("simDangerDesc");
    }
  }

  // Catalog & Glossary
  function initCatalogAndGlossary() {
    el.catalogFilters.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-chip";
    if (state.catalogCategory === "all") allBtn.classList.add("is-active");
    allBtn.setAttribute("data-cat", "all");
    allBtn.textContent = T("allLabel", { n: DATA.items.length });
    allBtn.addEventListener("click", () => setCatalogCategory("all"));
    el.catalogFilters.appendChild(allBtn);

    I18N.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      if (state.catalogCategory === cat.id) btn.classList.add("is-active");
      btn.setAttribute("data-cat", cat.id);
      btn.textContent = L(cat.label);
      btn.addEventListener("click", () => setCatalogCategory(cat.id));
      el.catalogFilters.appendChild(btn);
    });

    renderCatalogTable();
    renderGlossary();
  }

  function setCatalogCategory(catId) {
    state.catalogCategory = catId;
    el.catalogFilters.querySelectorAll(".filter-chip").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-cat") === catId);
    });
    renderCatalogTable();
  }

  function renderCatalogTable() {
    const q = state.catalogQuery.trim().toLowerCase();
    const filtered = DATA.items.filter((item) => {
      if (state.catalogCategory !== "all" && item.category !== state.catalogCategory) {
        return false;
      }
      if (!q) return true;
      const compWords = Array.isArray(item.components)
        ? item.components.flatMap((c) => [c.label.de, c.label.en, c.teaser.de, c.teaser.en])
        : [];
      const haystack = [
        String(item.number),
        item.german,
        item.english,
        item.era.de,
        item.era.en,
        item.materials.de,
        item.materials.en,
        item.summary.de,
        item.summary.en,
        ...(item.jargon || []),
        ...compWords
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    el.catalogTbody.innerHTML = "";
    el.catalogEmpty.hidden = filtered.length > 0;

    filtered.forEach((item) => {
      const cat = categoryMap.get(item.category);
      const tr = document.createElement("tr");
      tr.className = "catalog-row";
      if (item.id === state.activeId) tr.classList.add("is-active");
      tr.setAttribute("data-id", item.id);
      tr.tabIndex = 0;
      tr.innerHTML = `
        <td class="cat-num-cell">#${item.number}</td>
        <td class="cat-german-cell">${escapeHtml(item.german)}</td>
        <td class="cat-english-cell">${escapeHtml(item.english)}</td>
        <td>${escapeHtml(cat ? L(cat.label) : item.category)}</td>
        <td>${escapeHtml(L(item.era))}</td>
      `;
      tr.addEventListener("click", () => selectItem(item.id, { scrollToStage: true }));
      tr.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectItem(item.id, { scrollToStage: true });
        }
      });
      el.catalogTbody.appendChild(tr);
    });
  }

  function syncCatalogSelection() {
    el.catalogTbody.querySelectorAll(".catalog-row").forEach((row) => {
      row.classList.toggle("is-active", row.getAttribute("data-id") === state.activeId);
    });
  }

  function renderGlossary() {
    el.glossaryGrid.innerHTML = "";
    I18N.glossary.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "glossary-card";

      const head = document.createElement("div");
      head.className = "glossary-head";
      const term = document.createElement("span");
      term.className = "glossary-term";
      term.textContent = entry.term;
      const sub = document.createElement("span");
      sub.className = "glossary-en";
      sub.textContent = L(entry.subtitle);
      head.appendChild(term);
      head.appendChild(sub);

      const def = document.createElement("p");
      def.className = "glossary-def";
      def.textContent = L(entry.definition);

      const links = document.createElement("div");
      links.className = "glossary-links";
      entry.itemIds.forEach((id) => {
        const target = itemMap.get(id);
        if (!target) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "glossary-item-btn";
        btn.textContent = `#${target.number} ${primaryName(target).split(" (")[0]}`;
        btn.addEventListener("click", () => selectItem(target.id, { scrollToStage: true }));
        links.appendChild(btn);
      });

      card.appendChild(head);
      card.appendChild(def);
      card.appendChild(links);
      el.glossaryGrid.appendChild(card);
    });
  }

  function switchTab(tabName) {
    document.querySelectorAll(".ref-tab").forEach((btn) => {
      const active = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".ref-panel").forEach((panel) => {
      const active = panel.id === `tab-${tabName}`;
      panel.classList.toggle("is-active", active);
      panel.hidden = !active;
    });
  }

  // Lightbox Modal
  function openImageLightbox(src, caption) {
    el.lightboxStage.innerHTML = "";
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption;
    el.lightboxStage.appendChild(img);
    el.lightboxCaption.textContent = caption;
    el.lightboxModal.hidden = false;
    el.lightboxClose.focus();
  }

  function openCropLightbox(crop, caption) {
    el.lightboxStage.innerHTML = "";
    el.lightboxStage.appendChild(buildCropSvg(crop, caption));
    el.lightboxCaption.textContent = caption;
    el.lightboxModal.hidden = false;
    el.lightboxClose.focus();
  }

  function closeLightbox() {
    el.lightboxModal.hidden = true;
    el.lightboxStage.innerHTML = "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function handleHashRouting() {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#item-")) {
      const id = hash.slice(6);
      if (itemMap.has(id)) {
        selectItem(id, { skipHash: true, initialLoad: true });
      }
    }
  }

  function bindEvents() {
    el.langToggle.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    el.themeToggle.addEventListener("click", () => {
      const current = el.html.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    el.brandHome.addEventListener("click", (e) => {
      e.preventDefault();
      showOverview(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.querySelectorAll("[data-marker-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.getAttribute("data-marker-mode");
        state.markerMode = mode;
        el.vitrineFrame.setAttribute("data-marker-mode", mode);
        document.querySelectorAll("[data-marker-mode]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
      });
    });

    el.loupeToggle.addEventListener("click", toggleLoupe);
    el.vitrineFrame.addEventListener("pointermove", handleLoupeMove);
    el.vitrineFrame.addEventListener("pointerleave", () => {
      el.loupeLens.hidden = true;
      hideTooltip();
    });

    el.activeFilterChip.addEventListener("click", clearFiltersAndTours);
    el.clearCategoryBtn.addEventListener("click", clearFiltersAndTours);

    el.tourPrevBtn.addEventListener("click", () => stepTour(-1));
    el.tourNextBtn.addEventListener("click", () => stepTour(1));
    el.tourExitBtn.addEventListener("click", exitTour);

    el.prevItemBtn.addEventListener("click", () => stepItem(-1));
    el.nextItemBtn.addEventListener("click", () => stepItem(1));
    el.backOverviewBtn.addEventListener("click", () => showOverview(false));

    el.specimenZoomBtn.addEventListener("click", () => {
      const item = itemMap.get(state.activeId);
      if (item) {
        openCropLightbox(
          item.hotspot.crop,
          `#${item.number} — ${primaryName(item)} (${secondaryName(item)})`
        );
      }
    });

    // Sub-Item Modal Events
    el.subitemBackdrop.addEventListener("click", closeSubItemModal);
    el.subitemClose.addEventListener("click", closeSubItemModal);
    el.subitemPrevBtn.addEventListener("click", () => stepSubItem(-1));
    el.subitemNextBtn.addEventListener("click", () => stepSubItem(1));
    el.subitemZoomBtn.addEventListener("click", () => {
      if (!state.subItem) return;
      const item = itemMap.get(state.subItem.itemId);
      const comp = item && item.components && item.components[state.subItem.index];
      if (comp) {
        openCropLightbox(comp.crop, `#${item.number} · ${L(comp.label)}`);
      }
    });

    // Simulator
    el.simSlider.addEventListener("input", () => {
      if (state.simO2Deficient) {
        state.simO2Deficient = false;
        el.simO2Toggle.setAttribute("aria-pressed", "false");
      }
      updateAureoleSimulator();
    });

    el.simO2Toggle.addEventListener("click", () => {
      state.simO2Deficient = !state.simO2Deficient;
      el.simO2Toggle.setAttribute("aria-pressed", String(state.simO2Deficient));
      updateAureoleSimulator();
    });

    // Reference tabs & jumps
    document.querySelectorAll(".ref-tab").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
    });

    document.querySelectorAll("[data-tab-jump]").forEach((link) => {
      link.addEventListener("click", () => {
        switchTab(link.getAttribute("data-tab-jump"));
      });
    });

    el.catalogSearch.addEventListener("input", (e) => {
      state.catalogQuery = e.target.value;
      renderCatalogTable();
    });

    document.querySelectorAll("[data-lightbox-img]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openImageLightbox(
          btn.getAttribute("data-lightbox-img"),
          btn.getAttribute("data-lightbox-caption") || ""
        );
      });
    });

    el.lightboxBackdrop.addEventListener("click", closeLightbox);
    el.lightboxClose.addEventListener("click", closeLightbox);

    el.resetProgressBtn.addEventListener("click", () => {
      state.explored.clear();
      if (state.activeId) state.explored.add(state.activeId);
      saveExplored();
      updateProgress();
    });

    window.addEventListener("hashchange", handleHashRouting);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (!el.lightboxModal.hidden) {
          closeLightbox();
          return;
        }
        if (!el.subitemModal.hidden) {
          closeSubItemModal();
          return;
        }
        if (state.loupeActive) {
          toggleLoupe();
          return;
        }
      }

      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!el.lightboxModal.hidden) return;

      if (!el.subitemModal.hidden) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          stepSubItem(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          stepSubItem(1);
        }
        return;
      }

      if (state.activeId && e.key === "ArrowLeft") {
        e.preventDefault();
        stepItem(-1);
      } else if (state.activeId && e.key === "ArrowRight") {
        e.preventDefault();
        stepItem(1);
      }
    });
  }

  function init() {
    initTheme();
    applyLanguage(state.lang);
    bindEvents();
    handleHashRouting();
    syncHotspotClasses();
  }

  init();
})();
