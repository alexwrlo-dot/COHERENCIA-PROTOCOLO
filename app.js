/**
 * COHERENCIA PRO — Lógica Principal de la Aplicación PWA
 * Arquitectura Vanilla ES6+ sin dependencias externas • 100% Offline-First
 */

(function () {
  "use strict";

  const DATA = window.COHERENCE_DATA;
  const STORAGE_KEYS = {
    FONT_LEVEL: "coherencia_font_level",
    THEME: "coherencia_glass_theme",
    PINNED_CARDS: "coherencia_pinned_cards",
    SAVED_LIMBIC_CARDS: "coherencia_saved_limbic_cards"
  };

  // Estado reactivo ligero
  const state = {
    currentView: "inicio",
    fontLevel: parseInt(localStorage.getItem(STORAGE_KEYS.FONT_LEVEL) || "1", 10),
    theme: localStorage.getItem(STORAGE_KEYS.THEME) || "fusion",
    activePhase: "todas",
    specificCardNums: null, // Usado al pulsar un paso concreto del PRT
    specificStepLabel: "",
    opSearchQuery: "",
    glossaryQuery: "",
    liveSymptomText: "",
    focusCardIndex: 0,
    pinnedCards: JSON.parse(localStorage.getItem(STORAGE_KEYS.PINNED_CARDS) || '["01","07","08","18","25"]'),
    savedLimbicCards: JSON.parse(localStorage.getItem(STORAGE_KEYS.SAVED_LIMBIC_CARDS) || "[]"),
    timerSeconds: 50 * 60,
    timerRunning: false,
    timerInterval: null,
    notifiedTenMin: false,
    deferredInstallPrompt: null
  };

  // Utilidad segura para escapar HTML
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Notificación Toast
  let toastTimeout = null;
  function showToast(msg) {
    const toast = document.getElementById("appToast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 2700);
  }

  // Copiar texto al portapapeles con fallback
  async function copyText(text, successMsg = "Copiado al portapapeles") {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch (err) {
      showToast("No se pudo copiar automáticamente");
    }
  }

  /* ========================================================================
     1. SISTEMA DE ACCESIBILIDAD: AGRANDAR TEXTO A 3 NIVELES
     ======================================================================== */
  function applyFontLevel(level, announce = false) {
    const validLevel = [1, 2, 3].includes(level) ? level : 1;
    state.fontLevel = validLevel;
    document.documentElement.setAttribute("data-font-level", String(validLevel));
    localStorage.setItem(STORAGE_KEYS.FONT_LEVEL, String(validLevel));

    const labels = { 1: "Nivel 1/3", 2: "Nivel 2/3", 3: "Nivel 3/3" };
    const names = { 1: "Estándar (100%)", 2: "Grande (118%)", 3: "Extra Grande (136%)" };

    const cycleLabel = document.getElementById("fontCycleLabel");
    if (cycleLabel) cycleLabel.textContent = labels[validLevel];

    document.querySelectorAll(".font-level-btn").forEach((btn) => {
      const isMatch = parseInt(btn.dataset.level, 10) === validLevel;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", isMatch ? "true" : "false");
    });

    if (announce) {
      showToast(`Tamaño de texto: Nivel ${validLevel} — ${names[validLevel]}`);
    }
  }

  function initFontSizer() {
    applyFontLevel(state.fontLevel, false);

    document.querySelectorAll(".font-level-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFontLevel(parseInt(btn.dataset.level, 10), true);
      });
    });

    const cycleBtn = document.getElementById("btnFontCycle");
    if (cycleBtn) {
      cycleBtn.addEventListener("click", () => {
        const nextLevel = state.fontLevel >= 3 ? 1 : state.fontLevel + 1;
        applyFontLevel(nextLevel, true);
      });
    }
  }

  /* ========================================================================
     2. SELECTOR DE ATMÓSFERA GLAMORFISMO (Fusión / Foto 1 / Foto 2)
     ======================================================================== */
  function applyTheme(themeName, announce = false) {
    const validThemes = ["fusion", "coral", "cosmos"];
    const chosen = validThemes.includes(themeName) ? themeName : "fusion";
    state.theme = chosen;
    document.documentElement.setAttribute("data-theme", chosen);
    localStorage.setItem(STORAGE_KEYS.THEME, chosen);

    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.classList.toggle("active", dot.dataset.setTheme === chosen);
    });

    if (announce) {
      const titles = {
        fusion: "Atmósfera Fusión Glamorfismo",
        coral: "Atmósfera Brisa Coral & Cobalto",
        cosmos: "Atmósfera Cosmos Iridiscente"
      };
      showToast(titles[chosen]);
    }
  }

  function initThemeSwitcher() {
    applyTheme(state.theme, false);
    document.querySelectorAll(".theme-dot").forEach((dot) => {
      dot.addEventListener("click", () => applyTheme(dot.dataset.setTheme, true));
    });
  }

  /* ========================================================================
     3. TEMPORIZADOR DE SESIÓN (50 MIN + ALERTA ÚLTIMOS 10 MIN)
     ======================================================================== */
  function updateTimerUI() {
    const mins = Math.floor(state.timerSeconds / 60);
    const secs = state.timerSeconds % 60;
    const display = document.getElementById("timerDisplay");
    const pill = document.getElementById("sessionTimerPill");
    const toggleBtn = document.getElementById("btnTimerToggle");

    if (display) {
      display.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
    if (toggleBtn) {
      toggleBtn.textContent = state.timerRunning ? "⏸" : "▶";
    }
    if (pill) {
      const inLastTen = state.timerSeconds <= 10 * 60 && state.timerSeconds > 0;
      pill.classList.toggle("last-ten-alert", inLastTen);
      if (inLastTen && !state.notifiedTenMin && state.timerRunning) {
        state.notifiedTenMin = true;
        showToast("⏰ Últimos 10 min: Momento de co-crear la Tarjeta Límbica");
      }
    }
  }

  function initSessionTimer() {
    const toggleBtn = document.getElementById("btnTimerToggle");
    const resetBtn = document.getElementById("btnTimerReset");

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        if (state.timerRunning) {
          clearInterval(state.timerInterval);
          state.timerRunning = false;
        } else {
          state.timerRunning = true;
          state.timerInterval = setInterval(() => {
            if (state.timerSeconds > 0) {
              state.timerSeconds -= 1;
              updateTimerUI();
            } else {
              clearInterval(state.timerInterval);
              state.timerRunning = false;
              updateTimerUI();
              showToast("Sesión de 50 minutos completada");
            }
          }, 1000);
        }
        updateTimerUI();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        clearInterval(state.timerInterval);
        state.timerRunning = false;
        state.timerSeconds = 50 * 60;
        state.notifiedTenMin = false;
        updateTimerUI();
        showToast("Temporizador reiniciado a 50:00");
      });
    }
    updateTimerUI();
  }

  /* ========================================================================
     4. NAVEGACIÓN SPA RESPONSIVA (ESCRITORIO + DOCK MÓVIL)
     ======================================================================== */
  function navigateTo(viewId, options = {}) {
    const validViews = ["inicio", "tarjetas", "guias", "exploracion", "didactico", "laboratorio"];
    const target = validViews.includes(viewId) ? viewId : "inicio";
    state.currentView = target;

    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${target}`);
    });

    document.querySelectorAll(".nav-tab, .dock-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === target);
    });

    if (options.filterPhase) {
      state.activePhase = options.filterPhase;
      state.specificCardNums = null;
      state.specificStepLabel = "";
      syncPhaseFilterPills();
      renderOperationalCards();
    }

    if (options.specificCards) {
      state.specificCardNums = options.specificCards;
      state.specificStepLabel = options.stepLabel || "";
      state.activePhase = "todas";
      syncPhaseFilterPills();
      renderOperationalCards();
    }

    if (history.replaceState) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function syncPhaseFilterPills() {
    document.querySelectorAll("#opPhaseFilters .filter-pill").forEach((pill) => {
      pill.classList.toggle("active", !state.specificCardNums && pill.dataset.phase === state.activePhase);
    });
  }

  function initNavigation() {
    document.querySelectorAll(".nav-tab, .dock-btn").forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.target));
    });

    document.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const phase = btn.dataset.filterPhase || null;
        navigateTo(btn.dataset.goto, phase ? { filterPhase: phase } : {});
      });
    });

    const homeLink = document.getElementById("brandHomeLink");
    if (homeLink) {
      homeLink.addEventListener("click", (e) => {
        e.preventDefault();
        navigateTo("inicio");
      });
    }

    const initialHash = (window.location.hash || "").replace("#", "");
    if (initialHash) navigateTo(initialHash);
  }

  /* ========================================================================
     5. RENDERIZADO DE TARJETAS OPERATIVAS (26), FIJADAS Y MODO ENFOQUE
     ======================================================================== */
  function createOperationalCardHTML(card) {
    const isStarred = state.pinnedCards.includes(card.num);
    return `
      <article class="op-card glass-card" data-phase="${escapeHtml(card.phase)}" data-num="${escapeHtml(card.num)}">
        <div>
          <div class="op-card-header">
            <div class="op-num-group">
              <span class="op-num">#${escapeHtml(card.num)}</span>
              <span class="op-phase-badge">${escapeHtml(card.phaseLabel)}</span>
            </div>
            <button type="button" class="star-btn ${isStarred ? "starred" : ""}" data-star-num="${escapeHtml(card.num)}" title="${isStarred ? "Quitar de fijadas" : "Fijar tarjeta para sesión"}" aria-label="Fijar tarjeta ${escapeHtml(card.num)}">
              ★
            </button>
          </div>
          <h3 class="op-title">${escapeHtml(card.title)}</h3>
        </div>

        <div class="consigna-box">
          <span class="consigna-label">Consigna en Vivo</span>
          <p class="consigna-text">${escapeHtml(card.consigna)}</p>
        </div>

        <p class="op-action-note">${escapeHtml(card.action)}</p>

        <div class="op-card-footer">
          <button type="button" class="card-btn" data-copy-num="${escapeHtml(card.num)}">
            Copiar consigna
          </button>
          <button type="button" class="card-btn focus-btn" data-focus-num="${escapeHtml(card.num)}">
            Modo Enfoque ⤢
          </button>
        </div>
      </article>
    `;
  }

  function renderOperationalCards() {
    const grid = document.getElementById("operationalCardsGrid");
    if (!grid) return;

    const q = state.opSearchQuery.trim().toLowerCase();
    let list = DATA.operationalCards.filter((c) => {
      if (state.specificCardNums && state.specificCardNums.length > 0) {
        if (!state.specificCardNums.includes(c.num)) return false;
      } else if (state.activePhase === "favoritas") {
        if (!state.pinnedCards.includes(c.num)) return false;
      } else if (state.activePhase !== "todas" && c.phase !== state.activePhase) {
        return false;
      }

      if (!q) return true;
      const haystack = `${c.num} ${c.title} ${c.phaseLabel} ${c.consigna} ${c.action} ${(c.tags || []).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });

    let headerNotice = "";
    if (state.specificCardNums) {
      headerNotice = `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 0.85rem 1.1rem; display:flex; align-items:center; justify-content:space-between; gap:0.75rem; flex-wrap:wrap;">
          <span style="font-size:0.88rem; font-weight:600;">Mostrando tarjetas del <strong>${escapeHtml(state.specificStepLabel)}</strong> (${list.length} tarjetas)</span>
          <button type="button" class="card-btn" id="btnClearStepFilter">Ver las 26 tarjetas</button>
        </div>
      `;
    }

    if (list.length === 0) {
      grid.innerHTML = headerNotice + `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 1.6rem; text-align:center;">
          <p style="font-size:0.95rem; color:var(--text-secondary);">No se encontraron tarjetas con ese filtro. Prueba limpiar la búsqueda o cambiar de fase.</p>
        </div>
      `;
    } else {
      grid.innerHTML = headerNotice + list.map(createOperationalCardHTML).join("");
    }

    const clearBtn = document.getElementById("btnClearStepFilter");
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        state.specificCardNums = null;
        state.specificStepLabel = "";
        state.activePhase = "todas";
        syncPhaseFilterPills();
        renderOperationalCards();
      });
    }
  }

  function renderPinnedCards() {
    const container = document.getElementById("pinnedCardsContainer");
    if (!container) return;

    const pinnedList = DATA.operationalCards.filter((c) => state.pinnedCards.includes(c.num));
    if (pinnedList.length === 0) {
      container.innerHTML = `
        <div class="glass-panel" style="grid-column: 1 / -1; padding: 1.35rem;">
          <p style="font-size:0.88rem; color:var(--text-secondary);">Aún no tienes tarjetas fijadas. Pulsa el icono ★ en cualquiera de las 26 tarjetas operativas para fijarla aquí.</p>
        </div>
      `;
      return;
    }
    container.innerHTML = pinnedList.map(createOperationalCardHTML).join("");
  }

  function togglePinCard(num) {
    const idx = state.pinnedCards.indexOf(num);
    if (idx >= 0) {
      state.pinnedCards.splice(idx, 1);
      showToast(`Tarjeta #${num} quitada de fijadas`);
    } else {
      state.pinnedCards.push(num);
      state.pinnedCards.sort();
      showToast(`★ Tarjeta #${num} fijada en tu panel de sesión`);
    }
    localStorage.setItem(STORAGE_KEYS.PINNED_CARDS, JSON.stringify(state.pinnedCards));
    renderOperationalCards();
    renderPinnedCards();
  }

  // Modo Enfoque en Vivo
  function openFocusModalByNum(num) {
    const idx = DATA.operationalCards.findIndex((c) => c.num === num);
    if (idx === -1) return;
    state.focusCardIndex = idx;
    updateFocusModalContent();
    document.getElementById("focusCardModal").classList.add("open");
  }

  function updateFocusModalContent() {
    const card = DATA.operationalCards[state.focusCardIndex];
    if (!card) return;
    document.getElementById("focusModalNum").textContent = `#${card.num}`;
    document.getElementById("focusModalPhase").textContent = card.phaseLabel;
    document.getElementById("focusModalTitle").textContent = card.title;
    document.getElementById("focusModalConsigna").textContent = card.consigna;
    document.getElementById("focusModalAction").textContent = card.action;
  }

  function initOperationalDeckEvents() {
    const searchInput = document.getElementById("opSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.opSearchQuery = e.target.value;
        renderOperationalCards();
      });
    }

    document.querySelectorAll("#opPhaseFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.activePhase = pill.dataset.phase;
        state.specificCardNums = null;
        state.specificStepLabel = "";
        syncPhaseFilterPills();
        renderOperationalCards();
      });
    });

    // Delegación de eventos para tarjetas ( tanto en Inicio como en Mazo 26 )
    document.addEventListener("click", (e) => {
      const starBtn = e.target.closest("[data-star-num]");
      if (starBtn) {
        togglePinCard(starBtn.dataset.starNum);
        return;
      }

      const copyBtn = e.target.closest("[data-copy-num]");
      if (copyBtn) {
        const card = DATA.operationalCards.find((c) => c.num === copyBtn.dataset.copyNum);
        if (card) {
          copyText(`${card.title} (#${card.num}):\n${card.consigna}`, `Consigna #${card.num} copiada`);
        }
        return;
      }

      const focusBtn = e.target.closest("[data-focus-num]");
      if (focusBtn) {
        openFocusModalByNum(focusBtn.dataset.focusNum);
      }
    });

    // Controles del modal de enfoque
    const modal = document.getElementById("focusCardModal");
    document.getElementById("btnCloseFocusModal").addEventListener("click", () => modal.classList.remove("open"));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.remove("open");
    });

    document.getElementById("btnPrevFocusCard").addEventListener("click", () => {
      state.focusCardIndex = (state.focusCardIndex - 1 + DATA.operationalCards.length) % DATA.operationalCards.length;
      updateFocusModalContent();
    });

    document.getElementById("btnNextFocusCard").addEventListener("click", () => {
      state.focusCardIndex = (state.focusCardIndex + 1) % DATA.operationalCards.length;
      updateFocusModalContent();
    });

    document.getElementById("btnCopyFocusConsigna").addEventListener("click", () => {
      const card = DATA.operationalCards[state.focusCardIndex];
      if (card) copyText(card.consigna, `Consigna #${card.num} copiada`);
    });

    // Modal SOS
    const sosModal = document.getElementById("sosCompassModal");
    document.getElementById("btnOpenSosModal").addEventListener("click", () => sosModal.classList.add("open"));
    document.getElementById("btnCloseSosModal").addEventListener("click", () => sosModal.classList.remove("open"));
    sosModal.addEventListener("click", (e) => {
      if (e.target === sosModal) sosModal.classList.remove("open");
    });

    // Atajos de teclado (Escape, Flechas en Modo Enfoque)
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        modal.classList.remove("open");
        sosModal.classList.remove("open");
      }
      if (modal.classList.contains("open")) {
        if (e.key === "ArrowRight") document.getElementById("btnNextFocusCard").click();
        if (e.key === "ArrowLeft") document.getElementById("btnPrevFocusCard").click();
      }
    });
  }

  /* ========================================================================
     6. MAPA INTERACTIVO PRT (7 PASOS)
     ======================================================================== */
  function renderPrtSteps() {
    const container = document.getElementById("prtStepsContainer");
    if (!container) return;

    container.innerHTML = DATA.prtSteps
      .map(
        (step) => `
      <div class="prt-step-card glass-card" data-group="${escapeHtml(step.group)}" data-prt-code="${escapeHtml(step.code)}" role="button" tabindex="0" aria-label="Paso ${escapeHtml(step.code)}: ${escapeHtml(step.title)}">
        <div>
          <div class="prt-step-top">
            <span class="prt-code-badge">${escapeHtml(step.code)}</span>
            <span class="prt-group-tag">${escapeHtml(step.group)}</span>
          </div>
          <h3 style="margin-top:0.65rem;">${escapeHtml(step.title)}</h3>
          <p>${escapeHtml(step.summary)}</p>
        </div>
        <div class="prt-card-links">
          ${step.relatedCards.map((n) => `<span class="mini-chip">#${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `
      )
      .join("");

    container.querySelectorAll(".prt-step-card").forEach((el) => {
      const trigger = () => {
        const stepObj = DATA.prtSteps.find((s) => s.code === el.dataset.prtCode);
        if (stepObj) {
          navigateTo("tarjetas", {
            specificCards: stepObj.relatedCards,
            stepLabel: `Paso ${stepObj.code} (${stepObj.title})`
          });
        }
      };
      el.addEventListener("click", trigger);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  /* ========================================================================
     7. GUÍAS RÁPIDAS, 3 NOTAS CLÍNICAS Y CONTROL 2.ª SESIÓN
     ======================================================================== */
  function renderQuickGuides() {
    const guidesContainer = document.getElementById("quickGuidesContainer");
    if (guidesContainer) {
      guidesContainer.innerHTML = DATA.quickGuides
        .map(
          (g, index) => `
        <div class="guide-panel glass-panel ${index === 0 ? "open" : ""}">
          <button type="button" class="guide-header-btn" aria-expanded="${index === 0 ? "true" : "false"}">
            <div class="guide-title-wrap">
              <span class="op-phase-badge">${escapeHtml(g.badge)}</span>
              <h3>${escapeHtml(g.title)}</h3>
              <p>${escapeHtml(g.summary)}</p>
            </div>
            <span class="guide-chevron" aria-hidden="true">▾</span>
          </button>
          <div class="guide-body">
            ${g.sections
              .map(
                (sec) => `
              <div class="guide-subblock">
                <h4>${escapeHtml(sec.subtitle)}</h4>
                <ul class="guide-list">
                  ${sec.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
                </ul>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
        )
        .join("");

      guidesContainer.querySelectorAll(".guide-header-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const panel = btn.closest(".guide-panel");
          const isOpen = panel.classList.toggle("open");
          btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
      });
    }

    // 3 Notas Clínicas
    const notesContainer = document.getElementById("clinicalNotesContainer");
    if (notesContainer) {
      notesContainer.innerHTML = DATA.clinicalNotes
        .map(
          (note) => `
        <article class="clinical-note-card glass-panel">
          <div class="note-top-meta">
            <span class="note-badge">${escapeHtml(note.badge)}</span>
            <span class="op-phase-badge">${escapeHtml(note.tag)}</span>
          </div>
          <h3>${escapeHtml(note.title)}</h3>
          <div class="note-points">
            ${note.points
              .map(
                (pt) => `
              <div class="note-point-item">
                <h4>${escapeHtml(pt.heading)}</h4>
                <p>${escapeHtml(pt.body)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </article>
      `
        )
        .join("");
    }

    // Control Apertura 2ª Sesión
    const evalContainer = document.getElementById("homeworkEvalContainer");
    if (evalContainer) {
      const hw = DATA.homeworkEvaluation;
      evalContainer.innerHTML = `
        <div class="note-top-meta">
          <span class="note-badge">TARJETA DE CONTROL DEL TERAPEUTA</span>
          <span class="op-phase-badge">2.ª Sesión y Siguientes</span>
        </div>
        <h3>Evaluación Clínica de la Tarjeta Entre Sesiones</h3>
        <div class="consigna-box" style="margin-bottom:1rem;">
          <span class="consigna-label">Pregunta de Apertura Obligatoria (Sin recordar tú el texto)</span>
          <p class="consigna-text">${escapeHtml(hw.openingPrompt)}</p>
        </div>
        <div class="outcomes-grid">
          ${hw.outcomes
            .map(
              (o) => `
            <div class="outcome-card">
              <span class="outcome-code">Resultado ${escapeHtml(o.code)} • ${escapeHtml(o.status)}</span>
              <h4>${escapeHtml(o.title)}</h4>
              <p>${escapeHtml(o.response)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }

    // Sub-pestañas de Guías
    document.querySelectorAll("#guidesSubtabs [data-guide-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.guideTab;
        document.querySelectorAll("#guidesSubtabs .filter-pill").forEach((b) => b.classList.toggle("active", b === btn));
        document.querySelectorAll(".guide-tab-pane").forEach((pane) => {
          pane.style.display = pane.id === `guideTab-${tab}` ? "block" : "none";
        });
      });
    });
  }

  /* ========================================================================
     8. FICHAS DE EXPLORACIÓN GUIADA (CON INYECTOR DINÁMICO DE SÍNTOMA)
     ======================================================================== */
  function renderGuidedSheets() {
    const container = document.getElementById("guidedSheetsContainer");
    if (!container) return;

    container.innerHTML = DATA.guidedSheets
      .map((sheet) => {
        if (sheet.interactiveSymptom) {
          return `
            <article class="clinical-note-card glass-panel">
              <div class="note-top-meta">
                <span class="note-badge">${escapeHtml(sheet.badge)}</span>
                <span class="op-phase-badge">${escapeHtml(sheet.subtitle)}</span>
              </div>
              <h3>${escapeHtml(sheet.title)}</h3>
              <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:0.5rem;">${escapeHtml(sheet.instruction)}</p>
              <div class="symptom-injector-bar">
                <label for="liveSymptomInput">Escribe aquí el síntoma concreto del consultante para actualizar las 6 raíces en vivo:</label>
                <input type="text" id="liveSymptomInput" class="glass-input" style="padding-left:1rem;" placeholder="Ej. postergar mi tesis / quedarme callado ante mi pareja / esta presión en el pecho" />
              </div>
              <div class="stems-list" id="dynamicStemsList"></div>
            </article>
          `;
        }

        if (sheet.formula) {
          return `
            <article class="clinical-note-card glass-panel">
              <div class="note-top-meta">
                <span class="note-badge">${escapeHtml(sheet.badge)}</span>
                <span class="op-phase-badge">${escapeHtml(sheet.subtitle)}</span>
              </div>
              <h3>${escapeHtml(sheet.title)}</h3>
              <div class="consigna-box" style="margin-bottom:0.9rem;">
                <span class="consigna-label">Fórmula Estructural de Cristalización</span>
                <p class="consigna-text">${escapeHtml(sheet.formula)}</p>
              </div>
              <div class="note-points">
                ${sheet.models
                  .map(
                    (m) => `
                  <div class="note-point-item">
                    <h4>Modelo Clínico: ${escapeHtml(m.domain)}</h4>
                    <p>${escapeHtml(m.quote)}</p>
                  </div>
                `
                  )
                  .join("")}
              </div>
            </article>
          `;
        }

        return `
          <article class="clinical-note-card glass-panel">
            <div class="note-top-meta">
              <span class="note-badge">${escapeHtml(sheet.badge)}</span>
              <span class="op-phase-badge">${escapeHtml(sheet.subtitle)}</span>
            </div>
            <h3>${escapeHtml(sheet.title)}</h3>
            <div class="note-points">
              ${sheet.steps
                .map(
                  (st) => `
                <div class="note-point-item">
                  <h4>${escapeHtml(st.label)}</h4>
                  <p>${escapeHtml(st.text)}</p>
                </div>
              `
                )
                .join("")}
            </div>
          </article>
        `;
      })
      .join("");

    updateDynamicStems();
    const symInput = document.getElementById("liveSymptomInput");
    if (symInput) {
      symInput.addEventListener("input", (e) => {
        state.liveSymptomText = e.target.value;
        updateDynamicStems();
      });
    }
  }

  function updateDynamicStems() {
    const listEl = document.getElementById("dynamicStemsList");
    if (!listEl) return;
    const ficha2 = DATA.guidedSheets.find((s) => s.interactiveSymptom);
    if (!ficha2) return;

    const cleanSym = state.liveSymptomText.trim() || "[mi síntoma concreto]";
    listEl.innerHTML = ficha2.stems
      .map((tpl, idx) => {
        const phrase = tpl.replace("{SINTOMA}", cleanSym);
        return `
          <div class="stem-item">
            <span>${idx + 1}. ${escapeHtml(phrase)}</span>
            <button type="button" class="card-btn" data-copy-stem="${escapeHtml(phrase)}">Copiar</button>
          </div>
        `;
      })
      .join("");

    listEl.querySelectorAll("[data-copy-stem]").forEach((btn) => {
      btn.addEventListener("click", () => copyText(btn.dataset.copyStem, "Raíz clínica copiada"));
    });
  }

  /* ========================================================================
     9. MAZO DIDÁCTICO (14 TARJETAS D1-D14) Y GLOSARIO
     ======================================================================== */
  function renderDidacticAndGlossary() {
    const dGrid = document.getElementById("didacticCardsContainer");
    if (dGrid) {
      dGrid.innerHTML = DATA.didacticCards
        .map(
          (d) => `
        <article class="didactic-card glass-card">
          <div class="op-card-header">
            <span class="op-num">${escapeHtml(d.id)}</span>
            <span class="op-phase-badge">${escapeHtml(d.category)}</span>
          </div>
          <h3 class="op-title">${escapeHtml(d.title)}</h3>
          <p style="font-size:0.88rem; color:var(--text-secondary);">${escapeHtml(d.definition)}</p>
          <div class="didactic-rule-box">
            <strong>Pauta clave:</strong> ${escapeHtml(d.clinicalRule)}
          </div>
        </article>
      `
        )
        .join("");
    }

    renderGlossaryItems();

    const gSearch = document.getElementById("glossarySearchInput");
    if (gSearch) {
      gSearch.addEventListener("input", (e) => {
        state.glossaryQuery = e.target.value;
        renderGlossaryItems();
      });
    }

    document.querySelectorAll("[data-didactic-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tab = btn.dataset.didacticTab;
        document.querySelectorAll("[data-didactic-tab]").forEach((b) => b.classList.toggle("active", b === btn));
        document.getElementById("didacticTab-mazo14").style.display = tab === "mazo14" ? "block" : "none";
        document.getElementById("didacticTab-glosario").style.display = tab === "glosario" ? "block" : "none";
      });
    });
  }

  function renderGlossaryItems() {
    const gContainer = document.getElementById("glossaryContainer");
    if (!gContainer) return;
    const q = state.glossaryQuery.trim().toLowerCase();
    const filtered = DATA.glossary.filter(
      (item) => !q || item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q)
    );

    gContainer.innerHTML = filtered
      .map(
        (item) => `
      <div class="glossary-item glass-card">
        <h4>${escapeHtml(item.term)}</h4>
        <p>${escapeHtml(item.definition)}</p>
      </div>
    `
      )
      .join("");
  }

  /* ========================================================================
     10. ESTUDIO DE TARJETA LÍMBICA ENTRE SESIONES
     ======================================================================== */
  function initLimbicStudio() {
    const selectModel = document.getElementById("selectCardModel");
    const inputType = document.getElementById("inputCardType");
    const inputAlias = document.getElementById("inputPatientAlias");
    const inputText = document.getElementById("inputLimbicText");

    // Añadir los 6 modelos reales al selector desplegable
    DATA.patientCardModels.forEach((m) => {
      const opt = document.createElement("option");
      opt.value = m.id;
      opt.textContent = `Caso Documentado: ${m.caseName}`;
      selectModel.appendChild(opt);
    });

    function syncPreview() {
      document.getElementById("previewTypeBadge").textContent = inputType.value;
      document.getElementById("previewAliasLabel").textContent = inputAlias.value.trim() || "Ficha Personal de Integración";
      const raw = inputText.value.trim();
      document.getElementById("previewLimbicQuote").textContent = raw
        ? `«${raw.replace(/^«|»$/g, "")}»`
        : "«Escribe o selecciona una plantilla a la izquierda para previsualizar aquí la tarjeta límbica del consultante.»";
    }

    selectModel.addEventListener("change", () => {
      const val = selectModel.value;
      if (val === "tpl-proanti") {
        inputType.value = "Síntesis Pro / Anti-Síntoma";
        inputText.value = "Odio cuánto me cuesta y me hace sufrir [mi síntoma], pero necesito mantenerlo activo porque es mi única forma segura de evitar [sufrimiento aún peor que ocurriría sin él].";
      } else if (val === "tpl-senal") {
        inputType.value = "Señal en Tiempo Real";
        inputText.value = "Mantener [mi síntoma] me protege de [peligro emocional urgente].\n\nSEÑAL EN VIVO: ¿Qué acaba de ocurrir justo en este momento que necesité activar esta protección?";
      } else if (val === "tpl-yuxta") {
        inputType.value = "Yuxtaposición Contextual (Paso 3)";
        inputText.value = "Toda mi vida se sintió totalmente cierto que [antigua regla pro-síntoma B]. Y al mismo tiempo hoy veo y siento con total certeza que [verdad viva incompatible C].";
      } else {
        const found = DATA.patientCardModels.find((m) => m.id === val);
        if (found) {
          inputType.value = found.type;
          inputAlias.value = found.caseName;
          inputText.value = found.text;
        }
      }
      syncPreview();
    });

    [inputType, inputAlias, inputText].forEach((el) => el.addEventListener("input", syncPreview));

    document.getElementById("btnAddSalvoconducto").addEventListener("click", () => {
      const prefix = "Odio admitirlo, pero una parte de mí siente que ";
      if (!inputText.value.startsWith("Odio admitirlo")) {
        inputText.value = prefix + inputText.value;
        syncPreview();
      }
    });

    document.getElementById("btnClearStudio").addEventListener("click", () => {
      selectModel.value = "";
      inputAlias.value = "";
      inputText.value = "";
      syncPreview();
    });

    document.getElementById("btnCopyLimbicCard").addEventListener("click", () => {
      const txt = inputText.value.trim();
      if (!txt) {
        showToast("Escribe primero el texto de la tarjeta");
        return;
      }
      const formatted = `📌 TARJETA PERSONAL (${inputType.value})\n\n«${txt.replace(/^«|»$/g, "")}»\n\n• Indicación: Léela mañana y noche durante 1–2 minutos solo para permanecer en contacto a nivel de sentimiento con esta verdad emocional, sin intentar forzar cambios.`;
      copyText(formatted, "Tarjeta límbica copiada para enviar");
    });

    document.getElementById("btnPrintLimbicCard").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("btnSaveLimbicCard").addEventListener("click", () => {
      const txt = inputText.value.trim();
      if (!txt) {
        showToast("Escribe primero el contenido de la ficha");
        return;
      }
      const newEntry = {
        id: Date.now().toString(),
        alias: inputAlias.value.trim() || "Ficha sin alias",
        type: inputType.value,
        text: txt,
        date: new Date().toLocaleDateString("es-ES")
      };
      state.savedLimbicCards.unshift(newEntry);
      localStorage.setItem(STORAGE_KEYS.SAVED_LIMBIC_CARDS, JSON.stringify(state.savedLimbicCards));
      renderSavedLimbicCards();
      showToast("Ficha guardada localmente en este dispositivo");
    });

    // Galería de 6 modelos documentados
    const modelsGrid = document.getElementById("documentedModelsGrid");
    if (modelsGrid) {
      modelsGrid.innerHTML = DATA.patientCardModels
        .map(
          (m) => `
        <article class="op-card glass-card">
          <div>
            <span class="op-phase-badge">${escapeHtml(m.type)}</span>
            <h4 class="op-title" style="margin-top:0.45rem;">${escapeHtml(m.caseName)}</h4>
          </div>
          <div class="consigna-box">
            <p class="consigna-text" style="white-space:pre-line;">«${escapeHtml(m.text)}»</p>
          </div>
          <p class="op-action-note">${escapeHtml(m.usage)}</p>
          <div class="op-card-footer">
            <button type="button" class="card-btn" data-copy-model="${escapeHtml(m.id)}">Copiar texto</button>
            <button type="button" class="card-btn focus-btn" data-load-model="${escapeHtml(m.id)}">Cargar en Estudio ↑</button>
          </div>
        </article>
      `
        )
        .join("");

      modelsGrid.addEventListener("click", (e) => {
        const loadBtn = e.target.closest("[data-load-model]");
        if (loadBtn) {
          selectModel.value = loadBtn.dataset.loadModel;
          selectModel.dispatchEvent(new Event("change"));
          window.scrollTo({ top: 0, behavior: "smooth" });
          showToast("Modelo cargado en el Estudio Límbico");
        }
        const copyModelBtn = e.target.closest("[data-copy-model]");
        if (copyModelBtn) {
          const m = DATA.patientCardModels.find((x) => x.id === copyModelBtn.dataset.copyModel);
          if (m) copyText(`«${m.text}»`, "Modelo copiado al portapapeles");
        }
      });
    }

    renderSavedLimbicCards();
  }

  function renderSavedLimbicCards() {
    const listEl = document.getElementById("savedCardsList");
    const countEl = document.getElementById("savedCardsCount");
    if (!listEl || !countEl) return;

    countEl.textContent = String(state.savedLimbicCards.length);
    if (state.savedLimbicCards.length === 0) {
      listEl.innerHTML = `<p style="font-size:0.8rem; color:var(--text-muted);">Las fichas que guardes quedarán almacenadas de forma 100% privada en el navegador de tu dispositivo.</p>`;
      return;
    }

    listEl.innerHTML = state.savedLimbicCards
      .map(
        (item) => `
      <div class="note-point-item" style="display:flex; flex-direction:column; gap:0.4rem;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
          <strong style="font-size:0.84rem; color:#a5f3fc;">${escapeHtml(item.alias)} • <small style="color:var(--text-muted);">${escapeHtml(item.date)}</small></strong>
          <div style="display:flex; gap:0.35rem;">
            <button type="button" class="card-btn" data-restore-saved="${escapeHtml(item.id)}" style="padding:0.2rem 0.55rem; font-size:0.72rem;">Abrir</button>
            <button type="button" class="card-btn" data-delete-saved="${escapeHtml(item.id)}" style="padding:0.2rem 0.55rem; font-size:0.72rem;">✕</button>
          </div>
        </div>
        <p style="font-size:0.8rem;">«${escapeHtml(item.text)}»</p>
      </div>
    `
      )
      .join("");

    listEl.querySelectorAll("[data-restore-saved]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = state.savedLimbicCards.find((x) => x.id === btn.dataset.restoreSaved);
        if (found) {
          document.getElementById("inputPatientAlias").value = found.alias;
          document.getElementById("inputLimbicText").value = found.text;
          document.getElementById("inputLimbicText").dispatchEvent(new Event("input"));
          showToast("Ficha cargada en el editor");
        }
      });
    });

    listEl.querySelectorAll("[data-delete-saved]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedLimbicCards = state.savedLimbicCards.filter((x) => x.id !== btn.dataset.deleteSaved);
        localStorage.setItem(STORAGE_KEYS.SAVED_LIMBIC_CARDS, JSON.stringify(state.savedLimbicCards));
        renderSavedLimbicCards();
        showToast("Ficha eliminada");
      });
    });
  }

  /* ========================================================================
     11. REGISTRO PWA (SERVICE WORKER + INSTALACIÓN NATIVA)
     ======================================================================== */
  function initPwaFeatures() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker
          .register("./sw.js")
          .then((reg) => {
            reg.update();
          })
          .catch(() => {});
      });
    }

    const installBtn = document.getElementById("btnInstallPwa");
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

    if (isStandalone && installBtn) {
      installBtn.style.display = "none";
    }

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      if (installBtn) installBtn.style.display = "inline-flex";
    });

    window.addEventListener("appinstalled", () => {
      state.deferredInstallPrompt = null;
      if (installBtn) installBtn.style.display = "none";
      showToast("¡Coherencia Pro instalada con éxito en tu dispositivo!");
    });

    if (installBtn) {
      installBtn.addEventListener("click", async () => {
        if (state.deferredInstallPrompt) {
          state.deferredInstallPrompt.prompt();
          await state.deferredInstallPrompt.userChoice;
          state.deferredInstallPrompt = null;
        } else {
          showToast("Para instalar: usa «Añadir a pantalla de inicio» o el icono de instalar en la barra de tu navegador.");
        }
      });
    }
  }

  /* ========================================================================
     ARRANQUE INICIAL DE LA APLICACIÓN
     ======================================================================== */
  document.addEventListener("DOMContentLoaded", () => {
    initFontSizer();
    initThemeSwitcher();
    initSessionTimer();
    renderPrtSteps();
    renderOperationalCards();
    renderPinnedCards();
    initOperationalDeckEvents();
    renderQuickGuides();
    renderGuidedSheets();
    renderDidacticAndGlossary();
    initLimbicStudio();
    initNavigation();
    initPwaFeatures();
  });
})();
