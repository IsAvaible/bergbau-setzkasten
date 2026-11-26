(function () {
  "use strict";

  const DATA = window.BERGBAU_DATA;
  if (!DATA) {
    console.error("BERGBAU_DATA not loaded.");
    return;
  }

  const STORAGE_KEY_THEME = "bergbau_setzkasten_theme";
  const STORAGE_KEY_EXPLORED = "bergbau_setzkasten_explored";
  const SVG_NS = "http://www.w3.org/2000/svg";

  const state = {
    activeId: null,
    activeCategory: null,
    activeTourId: null,
    tourIndex: 0,
    markerMode: "numbers",
    loupeActive: false,
    catalogCategory: "all",
    catalogQuery: "",
    explored: loadExplored(),
    simO2Deficient: false
  };

  // DOM References
  const el = {
    html: document.documentElement,
    brandHome: document.getElementById("brand-home-link"),
    progressLabel: document.getElementById("progress-label"),
    progressFill: document.getElementById("progress-fill"),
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
    dossierGerman: document.getElementById("dossier-german"),
    dossierEnglish: document.getElementById("dossier-english"),
    dossierSummary: document.getElementById("dossier-summary"),
    specimenViewport: document.getElementById("specimen-viewport"),
    specimenZoomBtn: document.getElementById("specimen-zoom-btn"),
    dossierEra: document.getElementById("dossier-era"),
    dossierMaterials: document.getElementById("dossier-materials"),
    dossierJargon: document.getElementById("dossier-jargon"),
    dossierVisual: document.getElementById("dossier-visual"),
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
    resetProgressBtn: document.getElementById("reset-progress-btn"),

    lightboxModal: document.getElementById("lightbox-modal"),
    lightboxBackdrop: document.getElementById("lightbox-backdrop"),
    lightboxClose: document.getElementById("lightbox-close"),
    lightboxStage: document.getElementById("lightbox-stage"),
    lightboxCaption: document.getElementById("lightbox-caption")
  };

  const itemMap = new Map(DATA.items.map((item) => [item.id, item]));
  const categoryMap = new Map(DATA.categories.map((cat) => [cat.id, cat]));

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
      // Ignore storage failures under strict file:// settings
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
    el.themeLabel.textContent = theme === "dark" ? "Unter Tage" : "Über Tage";
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (_) {
      // Ignore
    }
  }

  function updateProgress() {
    const numberedExplored = DATA.items.filter(
      (item) => !item.unnumbered && state.explored.has(item.id)
    ).length;
    el.progressLabel.textContent = `${numberedExplored} / 24 explored`;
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
        "aria-label": `Artifact #${item.number}: ${item.german} (${item.english})`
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
    span.textContent = item.german;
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
      ? DATA.tours.find((t) => t.id === state.activeTourId)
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

    // Sync active filter chip in vitrine toolbar
    if (tour) {
      el.activeFilterChip.hidden = false;
      el.activeFilterText.textContent = `Tour: ${tour.title}`;
    } else if (state.activeCategory) {
      const catObj = categoryMap.get(state.activeCategory);
      el.activeFilterChip.hidden = false;
      el.activeFilterText.textContent = `Filter: ${catObj ? catObj.label : state.activeCategory}`;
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

    // Update tour index if currently inside this tour and user clicked a stop directly
    if (state.activeTourId && !options.fromTourStep) {
      const tour = DATA.tours.find((t) => t.id === state.activeTourId);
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
    el.dossierCat.textContent = cat ? `${cat.label} · ${cat.german}` : item.category;
    el.dossierUnnumbered.hidden = !item.unnumbered;

    el.dossierGerman.textContent = item.german;
    el.dossierEnglish.textContent = item.english;
    el.dossierSummary.textContent = item.summary;

    // Specimen cropped close-up
    el.specimenViewport.innerHTML = "";
    el.specimenViewport.appendChild(
      buildCropSvg(item.hotspot.crop, `Close-up of #${item.number} ${item.english}`)
    );

    el.dossierEra.textContent = item.era;
    el.dossierMaterials.textContent = item.materials;

    el.dossierJargon.innerHTML = "";
    (item.jargon || []).forEach((term) => {
      const chip = document.createElement("span");
      chip.className = "jargon-chip";
      chip.textContent = term;
      el.dossierJargon.appendChild(chip);
    });

    el.dossierVisual.textContent = item.visual;

    // Optional structured sub-components
    if (Array.isArray(item.components) && item.components.length > 0) {
      el.dossierComponents.hidden = false;
      el.dossierComponents.innerHTML = "";
      item.components.forEach((comp) => {
        const card = document.createElement("div");
        card.className = "component-card";
        const strong = document.createElement("strong");
        strong.textContent = comp.label;
        const span = document.createElement("span");
        span.textContent = comp.detail;
        card.appendChild(strong);
        card.appendChild(span);
        el.dossierComponents.appendChild(card);
      });
    } else {
      el.dossierComponents.hidden = true;
      el.dossierComponents.innerHTML = "";
    }

    el.dossierPractical.textContent = item.practical;
    el.dossierScience.textContent = item.science;

    // Optional equations / technical cards
    if (Array.isArray(item.equations) && item.equations.length > 0) {
      el.dossierEquations.hidden = false;
      el.dossierEquations.innerHTML = "";
      item.equations.forEach((eq) => {
        const box = document.createElement("div");
        box.className = "equation-card";
        const t = document.createElement("div");
        t.className = "equation-title";
        t.textContent = eq.title;
        const f = document.createElement("div");
        f.className = "equation-formula";
        f.textContent = eq.formula;
        const n = document.createElement("div");
        n.className = "equation-note";
        n.textContent = eq.note;
        box.appendChild(t);
        box.appendChild(f);
        box.appendChild(n);
        el.dossierEquations.appendChild(box);
      });
    } else {
      el.dossierEquations.hidden = true;
      el.dossierEquations.innerHTML = "";
    }

    // Interactive Aureole Simulator for #17
    if (item.interactiveWidget === "aureole-simulator") {
      el.aureoleSim.hidden = false;
      updateAureoleSimulator();
    } else {
      el.aureoleSim.hidden = true;
    }

    el.dossierCultural.textContent = item.cultural;

    // Related artifacts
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
        name.textContent = target.english;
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

  // Overview Content & Category Filtering
  function renderOverview() {
    el.overviewLead.textContent = DATA.meta.description;
    el.synthesisText.textContent = DATA.synthesis;

    el.categoryFilters.innerHTML = "";
    DATA.categories.forEach((cat) => {
      const count = DATA.items.filter((i) => i.category === cat.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.setAttribute("data-cat-id", cat.id);
      btn.innerHTML = `<span>${cat.label}</span><span class="filter-count">${count}</span>`;
      btn.addEventListener("click", () => toggleCategoryFilter(cat.id));
      el.categoryFilters.appendChild(btn);
    });

    el.tourCards.innerHTML = "";
    DATA.tours.forEach((tour) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tour-card";
      btn.innerHTML = `
        <div class="tour-card-meta">
          <span>GUIDED TOUR</span>
          <span>${tour.stops.length} STOPS</span>
        </div>
        <h3 class="tour-card-title">${tour.title}</h3>
        <p class="tour-card-german">${tour.german}</p>
        <p class="tour-card-desc">${tour.summary}</p>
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
    const chips = el.categoryFilters.querySelectorAll(".filter-chip");
    chips.forEach((chip) => {
      chip.classList.toggle("is-active", chip.getAttribute("data-cat-id") === state.activeCategory);
    });
    el.clearCategoryBtn.hidden = !state.activeCategory;
  }

  // Guided Tour Controller
  function startTour(tourId) {
    const tour = DATA.tours.find((t) => t.id === tourId);
    if (!tour || tour.stops.length === 0) return;
    state.activeCategory = null;
    state.activeTourId = tour.id;
    state.tourIndex = 0;
    syncCategoryChips();
    selectItem(tour.stops[0], { fromTourStep: true });
  }

  function stepTour(delta) {
    const tour = DATA.tours.find((t) => t.id === state.activeTourId);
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
    const tour = DATA.tours.find((t) => t.id === state.activeTourId);
    if (!tour) {
      el.tourBanner.hidden = true;
      return;
    }
    const stopId = tour.stops[state.tourIndex];
    el.tourBanner.hidden = false;
    el.tourStepLabel.textContent = `Guided Tour · Stop ${state.tourIndex + 1} of ${tour.stops.length} (#${stopId})`;
    el.tourBannerTitle.textContent = tour.title;
    el.tourBannerNote.textContent = (tour.notes && tour.notes[stopId]) || tour.summary;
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
    const radius = 88; // half of 176px lens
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
    el.simReadout.textContent = `${ch4.toFixed(1)}% vol.`;

    if (state.simO2Deficient) {
      el.simFlameBead.setAttribute("rx", "3.6");
      el.simFlameBead.setAttribute("ry", "2.6");
      el.simFlameBead.setAttribute("opacity", "0.22");
      el.simAureoleCone.setAttribute("opacity", "0");
      el.simStatusCard.setAttribute("data-level", "o2");
      el.simStatusTitle.textContent = "Matte Wetter — Oxygen Deficiency (<16–17% O₂)";
      el.simStatusDesc.textContent =
        "In oxygen-depleted or CO₂-rich air (typically pooling near the floor), the benzine flame shrinks, dims, and extinguishes—giving an unmistakable optical warning before asphyxiation occurs.";
      return;
    }

    el.simFlameBead.setAttribute("rx", "6");
    el.simFlameBead.setAttribute("ry", "5");
    el.simFlameBead.setAttribute("opacity", "1");

    if (ch4 <= 0.1) {
      el.simAureoleCone.setAttribute("opacity", "0");
      el.simStatusCard.setAttribute("data-level", "safe");
      el.simStatusTitle.textContent = "Wetter einwandfrei — Clean Mine Air";
      el.simStatusDesc.textContent =
        "Only the lowered yellow-blue wick bead burns steadily (~21% O₂, 0% CH₄). No methane Aureole is visible.";
    } else if (ch4 <= 1.2) {
      const tipY = 158 - ch4 * 17;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 78,166 102,166`);
      el.simAureoleCone.setAttribute("opacity", (0.28 + ch4 * 0.25).toFixed(2));
      el.simStatusCard.setAttribute("data-level", "caution");
      el.simStatusTitle.textContent = "Faint Methane Cap (~1% CH₄)";
      el.simStatusDesc.textContent =
        "A pale, incomplete blue halo forms just above the test bead. Indicates minor Grubengas emission; deputies monitor airflow closely.";
    } else if (ch4 <= 2.6) {
      const tipY = 156 - ch4 * 17;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 75,166 105,166`);
      el.simAureoleCone.setAttribute("opacity", "0.78");
      el.simStatusCard.setAttribute("data-level", "warning");
      el.simStatusTitle.textContent = "Distinct Blue Aureole (~1.5–2.6% CH₄) — Increase Ventilation";
      el.simStatusDesc.textContent =
        "A crisp, sharp-edged blue triangle rises 6–10 mm above the wick. Statutory threshold exceeded in many districts: electrical equipment must be de-energized and fresh airflow increased.";
    } else if (ch4 < 4.4) {
      const tipY = 154 - ch4 * 22;
      el.simAureoleCone.setAttribute("points", `90,${tipY.toFixed(1)} 72,166 108,166`);
      el.simAureoleCone.setAttribute("opacity", "0.92");
      el.simStatusCard.setAttribute("data-level", "danger");
      el.simStatusTitle.textContent = "Critical Firedamp Accumulation (3.0–4.2% CH₄)";
      el.simStatusDesc.textContent =
        "An elongated blue spire climbs toward the upper wire gauze. Crews must withdraw immediately and cease all blasting or cutting.";
    } else {
      el.simAureoleCone.setAttribute("points", "90,42 68,166 112,166");
      el.simAureoleCone.setAttribute("opacity", "1");
      el.simStatusCard.setAttribute("data-level", "danger");
      el.simStatusTitle.textContent = "Lower Explosive Limit Reached (≥4.4–5.0% CH₄) — Evacuate!";
      el.simStatusDesc.textContent =
        "Methane fills the glass cylinder and burns right up into the double wire gauze! The Wolf lamp's mesh conducts heat away to prevent external ignition, giving the deputy seconds to lower the lamp gently and evacuate.";
    }
  }

  // Lower Reference Section: Catalog, Glossary, Tabs
  function initCatalogAndGlossary() {
    // Catalog filter pills
    el.catalogFilters.innerHTML = "";
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.className = "filter-chip is-active";
    allBtn.setAttribute("data-cat", "all");
    allBtn.textContent = `All (${DATA.items.length})`;
    allBtn.addEventListener("click", () => setCatalogCategory("all"));
    el.catalogFilters.appendChild(allBtn);

    DATA.categories.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-chip";
      btn.setAttribute("data-cat", cat.id);
      btn.textContent = cat.label;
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
      const haystack = [
        String(item.number),
        item.german,
        item.english,
        item.era,
        item.materials,
        item.summary,
        ...(item.jargon || [])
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
        <td>${escapeHtml(cat ? cat.label : item.category)}</td>
        <td>${escapeHtml(item.era)}</td>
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
    DATA.glossary.forEach((entry) => {
      const card = document.createElement("article");
      card.className = "glossary-card";

      const head = document.createElement("div");
      head.className = "glossary-head";
      const term = document.createElement("span");
      term.className = "glossary-term";
      term.textContent = entry.term;
      const en = document.createElement("span");
      en.className = "glossary-en";
      en.textContent = entry.en;
      head.appendChild(term);
      head.appendChild(en);

      const def = document.createElement("p");
      def.className = "glossary-def";
      def.textContent = entry.definition;

      const links = document.createElement("div");
      links.className = "glossary-links";
      entry.itemIds.forEach((id) => {
        const target = itemMap.get(id);
        if (!target) return;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "glossary-item-btn";
        btn.textContent = `#${target.number} ${target.english.split(" (")[0]}`;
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

  function openCropLightbox(item) {
    el.lightboxStage.innerHTML = "";
    el.lightboxStage.appendChild(
      buildCropSvg(item.hotspot.crop, `Enlarged detail of #${item.number} ${item.english}`)
    );
    el.lightboxCaption.textContent = `#${item.number} — ${item.german} (${item.english})`;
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

  // Wire Event Listeners
  function bindEvents() {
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
      if (item) openCropLightbox(item);
    });

    // Simulator events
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

    // Reference section tabs & jumps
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
        if (state.loupeActive) {
          toggleLoupe();
          return;
        }
      }

      const tag = document.activeElement ? document.activeElement.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!el.lightboxModal.hidden) return;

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
    renderHotspots();
    renderOverview();
    initCatalogAndGlossary();
    updateProgress();
    bindEvents();
    handleHashRouting();
    syncHotspotClasses();
  }

  init();
})();
