/* ==========================================================================
   台湾語・台湾文化アトラス (Tâi-gí & Taiwan Atlas)
   Application Controller:
   Curriculum, Labs, Phrasebook & Flashcards, Culture & Drink/Po-e Tools,
   Major Cities Map Explorer, Quiz & Glossary, Global Search, Live Visitor Counter
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.TW_DATA;
  const LABS = window.TW_LABS;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Storage & Visitor Counter Config
  const VISITOR_API_BASE = "https://abacus.jasoncameron.dev";
  const VISITOR_NAMESPACE = "taiwanese-atlas-pg-darksan";
  const VISITOR_KEY = "visitors";
  const FALLBACK_COUNTAPI_KEY = "taiwanese_atlas_pg_darksan_visits";

  const VISITOR_DAY_STORAGE = "tw-atlas.visitor-day.v1";
  const VISITOR_LAST_COUNT_STORAGE = "tw-atlas.visitor-last.v1";
  const PERSONAL_VISIT_STORAGE = "tw-atlas.personal-visits.v1";
  const SESSION_VISIT_FLAG = "tw-atlas.session-counted.v1";
  const THEME_STORAGE = "tw-atlas.theme.v1";
  const MASTERED_STORAGE = "tw-atlas.mastered.v1";
  const SAVED_PHRASES_STORAGE = "tw-atlas.saved-phrases.v1";

  const redrawRegistry = [];
  function registerRedraw(fn) {
    redrawRegistry.push(fn);
  }
  function redrawAllCanvases() {
    for (const fn of redrawRegistry) {
      try {
        fn();
      } catch (_) {}
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatProse(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
      .replace(/\n/g, "<br />");
  }

  /* ------------------------------------------------------------------------
     Theme Switcher & Mobile Nav
     ------------------------------------------------------------------------ */
  function initThemeAndNav() {
    const themeBtn = $("#theme-toggle-btn");
    const iconMoon = $("#icon-moon");
    const iconSun = $("#icon-sun");
    const mobileBtn = $("#mobile-menu-btn");
    const mainNav = $("#main-nav");

    function applyTheme(theme) {
      document.documentElement.setAttribute("data-theme", theme);
      if (iconMoon && iconSun) {
        iconMoon.hidden = theme === "dark";
        iconSun.hidden = theme !== "dark";
      }
      try {
        window.localStorage.setItem(THEME_STORAGE, theme);
      } catch (_) {}
      window.requestAnimationFrame(redrawAllCanvases);
    }

    let initialTheme = "light";
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE);
      if (saved === "dark" || saved === "light") {
        initialTheme = saved;
      } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
        initialTheme = "dark";
      }
    } catch (_) {}
    applyTheme(initialTheme);

    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const cur = document.documentElement.getAttribute("data-theme");
        applyTheme(cur === "dark" ? "light" : "dark");
      });
    }

    if (mobileBtn && mainNav) {
      mobileBtn.addEventListener("click", () => {
        const open = mainNav.classList.toggle("is-open");
        mobileBtn.setAttribute("aria-expanded", String(open));
      });
      $$(".nav-link", mainNav).forEach((link) => {
        link.addEventListener("click", () => {
          mainNav.classList.remove("is-open");
          mobileBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    window.addEventListener("resize", () => {
      window.requestAnimationFrame(redrawAllCanvases);
    });
  }

  /* ------------------------------------------------------------------------
     Hero Greeting Interactive Card
     ------------------------------------------------------------------------ */
  function initHeroGreeting() {
    const hanziEl = $("#hero-greet-hanzi");
    const tailoEl = $("#hero-greet-tailo");
    const jpEl = $("#hero-greet-jp");
    const playBtn = $("#hero-greet-play");
    const nextBtn = $("#hero-greet-next");
    if (!hanziEl) return;

    const greetings = [
      { hanzi: "食飽未？", tailo: "Tsia̍h-pá--bē?", jp: "ごはん食べた？（台湾流の元気？）", tones: [3, 2, 3] },
      { hanzi: "多謝！", tailo: "To-siā!", jp: "ありがとう！", tones: [7, 7] },
      { hanzi: "真好食！", tailo: "Tsin hó-tsia̍h!", jp: "すごくおいしい！", tones: [7, 1, 8] },
      { hanzi: "歹勢", tailo: "Pháinn-sè", jp: "すみません・恐縮です", tones: [1, 3] },
      { hanzi: "真古錐！", tailo: "Tsin kóo-tsui!", jp: "すごくかわいい！", tones: [7, 1, 1] }
    ];
    let idx = 0;

    function render() {
      const g = greetings[idx];
      hanziEl.textContent = g.hanzi;
      tailoEl.textContent = g.tailo;
      jpEl.textContent = g.jp;
    }

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        LABS.playSequence(greetings[idx].tones);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        idx = (idx + 1) % greetings.length;
        render();
        LABS.playSequence(greetings[idx].tones);
      });
    }
    render();
  }

  /* ------------------------------------------------------------------------
     Section 1: 8-Chapter Taiwanese Curriculum
     ------------------------------------------------------------------------ */
  function initCurriculum() {
    const stageBar = $("#stage-filter-bar");
    const listEl = $("#chapter-list");
    const readerEl = $("#chapter-reader");
    const progressText = $("#progress-text");
    const progressFill = $("#progress-fill");
    if (!listEl || !readerEl) return { openChapter: () => {} };

    let activeStage = "all";
    let activeChapterId = DATA.CHAPTERS[0].id;
    let mastered = new Set();

    try {
      const saved = JSON.parse(window.localStorage.getItem(MASTERED_STORAGE) || "[]");
      if (Array.isArray(saved)) mastered = new Set(saved);
    } catch (_) {}

    function saveMastered() {
      try {
        window.localStorage.setItem(MASTERED_STORAGE, JSON.stringify(Array.from(mastered)));
      } catch (_) {}
    }

    function updateProgress() {
      const count = mastered.size;
      const total = DATA.CHAPTERS.length;
      if (progressText) progressText.textContent = `学習進捗 ${count} / ${total} 章`;
      if (progressFill) progressFill.style.width = `${Math.round((count / total) * 100)}%`;
    }

    function getFiltered() {
      if (activeStage === "all") return DATA.CHAPTERS;
      return DATA.CHAPTERS.filter((c) => c.stage === activeStage);
    }

    function renderStageBar() {
      if (!stageBar) return;
      stageBar.innerHTML = DATA.STAGES.map(
        (s) => `
          <button type="button" class="filter-pill ${s.id === activeStage ? "is-active" : ""}" data-stage-id="${s.id}">
            <span>${s.label}</span>
            <small>${s.range}</small>
          </button>
        `
      ).join("");

      $$("[data-stage-id]", stageBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeStage = btn.getAttribute("data-stage-id");
          const visible = getFiltered();
          if (visible.length && !visible.some((c) => c.id === activeChapterId)) {
            activeChapterId = visible[0].id;
          }
          renderStageBar();
          renderList();
          renderReader();
        });
      });
    }

    function renderList() {
      const visible = getFiltered();
      listEl.innerHTML = visible
        .map((ch) => {
          const isActive = ch.id === activeChapterId;
          const isMastered = mastered.has(ch.id);
          return `
            <button type="button" class="chapter-item ${isActive ? "is-active" : ""} ${isMastered ? "is-mastered" : ""}" data-chapter-id="${ch.id}">
              <span class="chapter-num">${isMastered ? "✓" : ch.num}</span>
              <span class="chapter-item-meta">
                <span class="chapter-item-stage">${ch.stageLabel}</span>
                <span class="chapter-item-title">${ch.title}</span>
              </span>
            </button>
          `;
        })
        .join("");

      $$("[data-chapter-id]", listEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeChapterId = btn.getAttribute("data-chapter-id");
          renderList();
          renderReader();
        });
      });
    }

    function renderReader() {
      const ch = DATA.CHAPTERS.find((c) => c.id === activeChapterId) || DATA.CHAPTERS[0];
      const idx = DATA.CHAPTERS.findIndex((c) => c.id === ch.id);
      const isMastered = mastered.has(ch.id);

      readerEl.innerHTML = `
        <div class="reader-top">
          <div>
            <div class="reader-stage-tag">${ch.stageLabel} · 第${ch.num}章</div>
            <h3 class="reader-title">${ch.title}</h3>
            <p class="reader-subtitle">${ch.subtitle}</p>
          </div>
          <button type="button" class="btn btn-sm ${isMastered ? "btn-secondary" : "btn-outline"}" id="toggle-mastered-btn">
            ${isMastered ? "✓ 習得済み" : "この章を習得済みにする"}
          </button>
        </div>

        <div class="reader-section">
          <h4>この章の要点</h4>
          <p style="margin:0 0 12px;color:var(--ink-2)">${formatProse(ch.summary)}</p>
          <ul class="reader-points">
            ${ch.points.map((pt) => `<li>${formatProse(pt)}</li>`).join("")}
          </ul>
        </div>

        <div class="reader-section">
          <h4>重要フレーズ・対照表</h4>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>${ch.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join("")}</tr>
              </thead>
              <tbody>
                ${ch.tableRows
                  .map(
                    (row) => `
                  <tr>
                    ${row
                      .map((cell, ci) => {
                        const cls = ci === 1 ? "tailo-cell" : ci === 0 ? "hanzi-cell" : "";
                        return `<td class="${cls}">${escapeHtml(cell)}</td>`;
                      })
                      .join("")}
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="reader-tip">
          <strong>学習メモ：</strong>${formatProse(ch.tip)}
        </div>

        <div class="mini-check" id="chapter-mini-check">
          <div class="mini-check-title">CHAPTER CHECK · 理解度チェック</div>
          <p class="mini-check-q">${escapeHtml(ch.check.question)}</p>
          <div class="mini-check-options">
            ${ch.check.options
              .map(
                (opt, oi) =>
                  `<button type="button" class="mini-opt-btn" data-opt-idx="${oi}">${escapeHtml(opt)}</button>`
              )
              .join("")}
          </div>
          <div class="mini-check-feedback" id="mini-check-feedback" hidden></div>
        </div>

        <div class="reader-footer">
          <button type="button" class="btn btn-outline btn-sm" id="prev-ch-btn" ${idx === 0 ? "disabled" : ""}>
            ← 前の章へ
          </button>
          <span class="mono" style="font-size:0.82rem;color:var(--muted)">Chapter ${idx + 1} / ${DATA.CHAPTERS.length}</span>
          <button type="button" class="btn btn-primary btn-sm" id="next-ch-btn" ${idx === DATA.CHAPTERS.length - 1 ? "disabled" : ""}>
            次の章へ →
          </button>
        </div>
      `;

      const toggleBtn = $("#toggle-mastered-btn", readerEl);
      if (toggleBtn) {
        toggleBtn.addEventListener("click", () => {
          if (mastered.has(ch.id)) mastered.delete(ch.id);
          else mastered.add(ch.id);
          saveMastered();
          updateProgress();
          renderList();
          renderReader();
        });
      }

      const prevBtn = $("#prev-ch-btn", readerEl);
      const nextBtn = $("#next-ch-btn", readerEl);
      if (prevBtn && idx > 0) {
        prevBtn.addEventListener("click", () => {
          activeStage = "all";
          activeChapterId = DATA.CHAPTERS[idx - 1].id;
          renderStageBar();
          renderList();
          renderReader();
        });
      }
      if (nextBtn && idx < DATA.CHAPTERS.length - 1) {
        nextBtn.addEventListener("click", () => {
          activeStage = "all";
          activeChapterId = DATA.CHAPTERS[idx + 1].id;
          renderStageBar();
          renderList();
          renderReader();
        });
      }

      const fbEl = $("#mini-check-feedback", readerEl);
      $$("[data-opt-idx]", readerEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const picked = Number(btn.getAttribute("data-opt-idx"));
          $$("[data-opt-idx]", readerEl).forEach((b) => {
            b.disabled = true;
            const i = Number(b.getAttribute("data-opt-idx"));
            if (i === ch.check.answerIndex) b.classList.add("is-correct");
            else if (i === picked) b.classList.add("is-wrong");
          });
          if (fbEl) {
            fbEl.hidden = false;
            const ok = picked === ch.check.answerIndex;
            fbEl.innerHTML = `<strong style="color:${ok ? "var(--success)" : "var(--danger)"}">${
              ok ? "正解！" : "惜しい！"
            }</strong> ${escapeHtml(ch.check.explanation)}`;
          }
        });
      });
    }

    renderStageBar();
    renderList();
    renderReader();
    updateProgress();

    return {
      openChapter(id) {
        activeStage = "all";
        activeChapterId = id;
        renderStageBar();
        renderList();
        renderReader();
        const el = $("#curriculum");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Section 2: Lab Tabs & Taigi vs Mandarin Comparison Board
     ------------------------------------------------------------------------ */
  function initLabSection() {
    const tabBtns = $$("[data-lab-tab]");
    const panels = $$("[data-lab-panel]");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-lab-tab");
        tabBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
        panels.forEach((p) => {
          p.hidden = p.getAttribute("data-lab-panel") !== target;
        });
        window.requestAnimationFrame(redrawAllCanvases);
      });
    });

    // Render Taigi vs Mandarin comparison grid
    const compareEl = $("#compare-grid");
    if (compareEl) {
      compareEl.innerHTML = DATA.COMPARE_PHRASES.map(
        (item, i) => `
          <div class="compare-card">
            <div class="compare-jp">
              <span>${escapeHtml(item.jp)}</span>
            </div>
            <div class="compare-row">
              <span class="compare-lang-tag tag-taigi">台湾語</span>
              <div class="compare-main">
                <div class="compare-hanzi">${escapeHtml(item.taigi)}</div>
                <div class="compare-reading"><span class="tailo" style="color:var(--vermilion)">${escapeHtml(item.tailo)}</span> · ${escapeHtml(item.taigiKana)}</div>
              </div>
              <button type="button" class="mini-icon-btn" data-cmp-taigi="${i}" title="台湾語の声調リズムを聴く" aria-label="台湾語の声調リズムを聴く">♪</button>
            </div>
            <div class="compare-row">
              <span class="compare-lang-tag tag-mandarin">台湾華語</span>
              <div class="compare-main">
                <div class="compare-hanzi">${escapeHtml(item.mandarin)}</div>
                <div class="compare-reading">${escapeHtml(item.pinyin)}</div>
              </div>
              <button type="button" class="mini-icon-btn" data-cmp-zh="${i}" title="台湾華語を読み上げる" aria-label="台湾華語を読み上げる">🔊</button>
            </div>
            <p class="compare-note">${escapeHtml(item.note)}</p>
          </div>
        `
      ).join("");

      $$("[data-cmp-taigi]", compareEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = DATA.COMPARE_PHRASES[Number(btn.getAttribute("data-cmp-taigi"))];
          if (item) LABS.playSequence(item.tones);
        });
      });

      $$("[data-cmp-zh]", compareEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = DATA.COMPARE_PHRASES[Number(btn.getAttribute("data-cmp-zh"))];
          if (item) LABS.speakMandarin(item.mandarin.split("/")[0].trim());
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     Section 3: Practical Phrasebook & Interactive Flashcards
     ------------------------------------------------------------------------ */
  function initPhrasebook() {
    const tabBar = $("#phrase-cat-bar");
    const contentEl = $("#phrase-content");
    const savedCountEl = $("#saved-phrases-count");
    if (!tabBar || !contentEl) return { openCategory: () => {} };

    let activeCat = "greeting";
    let savedIds = new Set();

    try {
      const raw = JSON.parse(window.localStorage.getItem(SAVED_PHRASES_STORAGE) || "[]");
      if (Array.isArray(raw)) savedIds = new Set(raw);
    } catch (_) {}

    function persistSaved() {
      try {
        window.localStorage.setItem(SAVED_PHRASES_STORAGE, JSON.stringify(Array.from(savedIds)));
      } catch (_) {}
      if (savedCountEl) {
        savedCountEl.textContent = `習得チェック ${savedIds.size} / ${DATA.PHRASES.length} 表現`;
      }
    }

    // Flashcard state
    let fcDeck = DATA.PHRASES.slice();
    let fcIndex = 0;
    let fcRevealed = false;

    function renderTabs() {
      tabBar.innerHTML = DATA.PHRASE_CATEGORIES.map(
        (cat) => `
          <button type="button" class="tab-btn ${cat.id === activeCat ? "is-active" : ""}" data-pcat="${cat.id}">
            ${escapeHtml(cat.label)}
          </button>
        `
      ).join("");

      $$("[data-pcat]", tabBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-pcat");
          fcRevealed = false;
          renderTabs();
          renderBody();
        });
      });
    }

    function renderFlashcards() {
      const card = fcDeck[fcIndex] || DATA.PHRASES[0];
      const isKnown = savedIds.has(card.id);
      contentEl.innerHTML = `
        <div class="flashcard-stage">
          <div class="flashcard-topbar">
            <span>カード <strong class="mono">${fcIndex + 1} / ${fcDeck.length}</strong></span>
            <span>習得済み <strong class="mono">${savedIds.size}</strong> 表現</span>
          </div>
          <div class="flashcard-box" id="flashcard-box" role="button" tabindex="0" aria-label="カードをめくる">
            <div class="fc-tag">台湾語でなんと言う？</div>
            <div class="fc-front-jp">${escapeHtml(card.jp)}</div>
            <div class="fc-hint">${fcRevealed ? "もう一度クリックで閉じる" : "クリックまたは Space で答えを表示"}</div>
            ${
              fcRevealed
                ? `
              <div class="fc-answer">
                <div class="fc-hanzi">${escapeHtml(card.hanzi)}</div>
                <div class="fc-tailo tailo">${escapeHtml(card.tailo)}</div>
                <div class="fc-kana">${escapeHtml(card.kana)} <span class="mono" style="color:var(--muted);font-size:0.78rem">(${escapeHtml(card.sandhi)})</span></div>
                <p style="font-size:0.84rem;color:var(--ink-2);margin:10px 0 0">${escapeHtml(card.tip)}</p>
              </div>`
                : ""
            }
          </div>
          <div class="flashcard-controls">
            <button type="button" class="btn btn-outline btn-sm" id="fc-prev">← 前へ</button>
            <button type="button" class="btn btn-outline btn-sm" id="fc-sound">♪ 声調リズムを聴く</button>
            <button type="button" class="btn btn-sm ${isKnown ? "btn-secondary" : "btn-outline"}" id="fc-mark">
              ${isKnown ? "✓ 覚えた！" : "覚えたにチェック"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="fc-shuffle">シャッフル</button>
            <button type="button" class="btn btn-primary btn-sm" id="fc-next">次へ →</button>
          </div>
        </div>
      `;

      const box = $("#flashcard-box", contentEl);
      const toggleFlip = () => {
        fcRevealed = !fcRevealed;
        renderFlashcards();
        if (fcRevealed) LABS.playSequence(card.tones);
      };
      if (box) {
        box.addEventListener("click", toggleFlip);
        box.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleFlip();
          }
        });
      }

      $("#fc-prev", contentEl).addEventListener("click", () => {
        fcIndex = (fcIndex - 1 + fcDeck.length) % fcDeck.length;
        fcRevealed = false;
        renderFlashcards();
      });
      $("#fc-next", contentEl).addEventListener("click", () => {
        fcIndex = (fcIndex + 1) % fcDeck.length;
        fcRevealed = false;
        renderFlashcards();
      });
      $("#fc-sound", contentEl).addEventListener("click", () => {
        LABS.playSequence(card.tones);
      });
      $("#fc-mark", contentEl).addEventListener("click", () => {
        if (savedIds.has(card.id)) savedIds.delete(card.id);
        else savedIds.add(card.id);
        persistSaved();
        renderFlashcards();
      });
      $("#fc-shuffle", contentEl).addEventListener("click", () => {
        fcDeck = DATA.PHRASES.slice().sort(() => Math.random() - 0.5);
        fcIndex = 0;
        fcRevealed = false;
        renderFlashcards();
      });
    }

    function renderBody() {
      if (activeCat === "flashcards") {
        renderFlashcards();
        return;
      }
      const list = DATA.PHRASES.filter((p) => p.cat === activeCat);
      contentEl.innerHTML = `
        <div class="phrase-grid">
          ${list
            .map((p) => {
              const saved = savedIds.has(p.id);
              return `
                <article class="phrase-card ${saved ? "is-saved" : ""}">
                  <div class="phrase-head">
                    <div>
                      <div class="phrase-hanzi">${escapeHtml(p.hanzi)}</div>
                      <div class="phrase-tailo tailo">${escapeHtml(p.tailo)}</div>
                    </div>
                    <div class="phrase-card-actions">
                      <button type="button" class="mini-icon-btn" data-play-phrase="${p.id}" title="声調リズムを聴く" aria-label="声調リズムを聴く">♪</button>
                      <button type="button" class="mini-icon-btn ${saved ? "is-active" : ""}" data-save-phrase="${p.id}" title="習得チェック" aria-label="習得チェック">${saved ? "✓" : "☆"}</button>
                    </div>
                  </div>
                  <div class="phrase-kana">${escapeHtml(p.kana)}</div>
                  <div class="phrase-jp">${escapeHtml(p.jp)}</div>
                  <div class="phrase-sandhi">声調変化：${escapeHtml(p.sandhi)}</div>
                  <p class="phrase-tip">${escapeHtml(p.tip)}</p>
                </article>
              `;
            })
            .join("")}
        </div>
      `;

      $$("[data-play-phrase]", contentEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = DATA.PHRASES.find((p) => p.id === btn.getAttribute("data-play-phrase"));
          if (item) LABS.playSequence(item.tones);
        });
      });

      $$("[data-save-phrase]", contentEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-save-phrase");
          if (savedIds.has(id)) savedIds.delete(id);
          else savedIds.add(id);
          persistSaved();
          renderBody();
        });
      });
    }

    persistSaved();
    renderTabs();
    renderBody();

    return {
      openCategory(catId) {
        activeCat = catId;
        renderTabs();
        renderBody();
        const el = $("#phrases");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Section 4: Taiwanese Culture Explorer + Drink Customizer + Po-e Simulator
     ------------------------------------------------------------------------ */
  function initCultureSection() {
    const navEl = $("#culture-nav");
    const detailEl = $("#culture-detail");
    if (!navEl || !detailEl) return { openPillar: () => {} };

    let activeId = DATA.CULTURE_PILLARS[0].id;

    function render() {
      navEl.innerHTML = DATA.CULTURE_PILLARS.map(
        (p) => `
          <button type="button" class="culture-nav-btn ${p.id === activeId ? "is-active" : ""}" data-pillar-id="${p.id}">
            <span class="culture-nav-sub">${escapeHtml(p.tag)}</span>
            <span class="culture-nav-title">${escapeHtml(p.title)}</span>
          </button>
        `
      ).join("");

      $$("[data-pillar-id]", navEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeId = btn.getAttribute("data-pillar-id");
          render();
        });
      });

      const pillar = DATA.CULTURE_PILLARS.find((p) => p.id === activeId) || DATA.CULTURE_PILLARS[0];
      detailEl.innerHTML = `
        <div class="reader-stage-tag">${escapeHtml(pillar.tag)}</div>
        <h3 class="reader-title">${escapeHtml(pillar.title)}</h3>
        <p style="color:var(--ink-2);margin:0 0 18px">${escapeHtml(pillar.lead)}</p>
        <div class="culture-highlights">
          ${pillar.highlights
            .map(
              (hl) => `
            <div class="culture-hl-item">
              <div class="culture-hl-title">${escapeHtml(hl.title)}</div>
              <div class="culture-hl-tailo tailo">${escapeHtml(hl.tailo)}</div>
              <p class="culture-hl-desc">${escapeHtml(hl.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
        <div class="reader-tip" style="margin-bottom:0">
          <strong>旅の豆知識：</strong>${escapeHtml(pillar.tip)}
        </div>
      `;
    }

    // Drink Stand Customizer
    const baseSel = $("#drink-base");
    const sweetSel = $("#drink-sweet");
    const iceSel = $("#drink-ice");
    const topSel = $("#drink-topping");
    const drinkZhEl = $("#drink-order-zh");
    const drinkTgEl = $("#drink-order-taigi");
    const drinkSpeakBtn = $("#drink-speak-btn");

    if (baseSel && sweetSel && iceSel && topSel) {
      const populate = (sel, arr) => {
        sel.innerHTML = arr.map((o) => `<option value="${o.id}">${escapeHtml(o.jp)}</option>`).join("");
      };
      populate(baseSel, DATA.DRINK_OPTIONS.bases);
      populate(sweetSel, DATA.DRINK_OPTIONS.sweetness);
      populate(iceSel, DATA.DRINK_OPTIONS.ice);
      populate(topSel, DATA.DRINK_OPTIONS.toppings);
      sweetSel.value = "30";
      iceSel.value = "less";

      const updateDrink = () => {
        const b = DATA.DRINK_OPTIONS.bases.find((x) => x.id === baseSel.value);
        const s = DATA.DRINK_OPTIONS.sweetness.find((x) => x.id === sweetSel.value);
        const i = DATA.DRINK_OPTIONS.ice.find((x) => x.id === iceSel.value);
        const t = DATA.DRINK_OPTIONS.toppings.find((x) => x.id === topSel.value);
        const zhLine = `一杯 ${b.zh}${t.zh ? " " + t.zh : ""}、${s.zh}、${i.zh}`;
        const tgLine = `Tsi̍t pue ${b.taigi}${t.taigi ? " " + t.taigi : ""}, ${s.taigi}, ${i.taigi}`;
        const kanaLine = `ツィップエ ${b.kana}${t.kana ? " " + t.kana : ""}、${s.kana}、${i.kana}`;
        if (drinkZhEl) drinkZhEl.textContent = zhLine;
        if (drinkTgEl) {
          drinkTgEl.innerHTML = `台湾語：<span class="tailo">${escapeHtml(tgLine)}</span><br><span style="color:var(--muted);font-weight:500">${escapeHtml(kanaLine)}</span>`;
        }
      };

      [baseSel, sweetSel, iceSel, topSel].forEach((sel) => sel.addEventListener("change", updateDrink));
      if (drinkSpeakBtn) {
        drinkSpeakBtn.addEventListener("click", () => {
          if (drinkZhEl) LABS.speakMandarin(drinkZhEl.textContent);
        });
      }
      updateDrink();
    }

    // Traditional Po-e (擲筊) Temple Fortune Simulator
    const poeBtn = $("#poe-throw-btn");
    const poeLeft = $("#poe-left");
    const poeRight = $("#poe-right");
    const poeTitle = $("#poe-result-title");
    const poeDesc = $("#poe-result-desc");

    if (poeBtn && poeLeft && poeRight) {
      poeBtn.addEventListener("click", () => {
        const aFlat = Math.random() < 0.5;
        const bFlat = Math.random() < 0.5;
        const rotA = Math.round((Math.random() - 0.5) * 44);
        const rotB = Math.round((Math.random() - 0.5) * 44);

        poeLeft.classList.toggle("is-flat", aFlat);
        poeRight.classList.toggle("is-flat", bFlat);
        poeLeft.textContent = aFlat ? "平（陽）" : "丸（陰）";
        poeRight.textContent = bFlat ? "平（陽）" : "丸（陰）";
        poeLeft.style.transform = `rotate(${rotA}deg)`;
        poeRight.style.transform = `rotate(${rotB}deg)`;

        if (aFlat !== bFlat) {
          poeTitle.textContent = "聖筊（Sìng-pue / シンプエ）— 神様から「Yes！」";
          poeDesc.textContent = "表と裏が1枚ずつ出ました！願い事への承諾や、おみくじを引いてよいという吉兆のサインです。";
          LABS.playSequence([2, 1]);
        } else if (aFlat && bFlat) {
          poeTitle.textContent = "笑筊（Tshiò-pue / チオープエ）— 神様が微笑んでいる";
          poeDesc.textContent = "2枚とも平らな面。「まだ時期尚早」「質問をもう少し具体的にしてね」という優しいサイン。もう一度尋ねてみましょう。";
          LABS.playSequence([2, 7]);
        } else {
          poeTitle.textContent = "陰筊（Im-pue / イムプエ）— 今は見送りの合図";
          poeDesc.textContent = "2枚とも丸い面。「今はNo・少し慎重に」という意味。別のアプローチを考えてみるのが吉とされます。";
          LABS.playSequence([7, 3]);
        }
      });
    }

    render();

    return {
      openPillar(id) {
        activeId = id;
        render();
        const el = $("#culture");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Section 5: Interactive Taiwan Major Cities Map & Explorer
     ------------------------------------------------------------------------ */
  function initCitiesSection() {
    const regionBar = $("#city-region-bar");
    const quickPills = $("#city-quick-pills");
    const detailEl = $("#city-detail-card");
    if (!detailEl) return { openCity: () => {} };

    let activeRegion = "all";
    let activeCityId = "taipei";

    const regions = [
      { id: "all", label: "全エリア（9都市）" },
      { id: "north", label: "北部（台北・新北・新竹）" },
      { id: "central", label: "中部（台中・嘉義）" },
      { id: "south", label: "南部（台南・高雄）" },
      { id: "east", label: "東部（宜蘭・花蓮）" }
    ];

    const mapApi = LABS.initCityMap((cityId) => {
      activeCityId = cityId;
      renderAll();
    });

    function renderRegionBar() {
      if (!regionBar) return;
      regionBar.innerHTML = regions
        .map(
          (r) => `
            <button type="button" class="filter-pill ${r.id === activeRegion ? "is-active" : ""}" data-region="${r.id}">
              ${escapeHtml(r.label)}
            </button>
          `
        )
        .join("");

      $$("[data-region]", regionBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeRegion = btn.getAttribute("data-region");
          const matching =
            activeRegion === "all"
              ? DATA.CITIES
              : DATA.CITIES.filter((c) => c.region === activeRegion);
          if (matching.length && !matching.some((c) => c.id === activeCityId)) {
            activeCityId = matching[0].id;
          }
          renderAll();
        });
      });
    }

    function renderQuickPills() {
      if (!quickPills) return;
      const list =
        activeRegion === "all"
          ? DATA.CITIES
          : DATA.CITIES.filter((c) => c.region === activeRegion);
      quickPills.innerHTML = list
        .map(
          (c) => `
            <button type="button" class="word-chip ${c.id === activeCityId ? "is-active" : ""}" data-quick-city="${c.id}">
              ${escapeHtml(c.nameJp)}
            </button>
          `
        )
        .join("");

      $$("[data-quick-city]", quickPills).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCityId = btn.getAttribute("data-quick-city");
          renderAll();
        });
      });
    }

    function renderDetail() {
      const city = DATA.CITIES.find((c) => c.id === activeCityId) || DATA.CITIES[0];
      detailEl.innerHTML = `
        <div class="city-header">
          <div>
            <span class="city-region-badge">${escapeHtml(city.regionLabel)}エリア</span>
            <h3 class="city-name-jp" style="margin-top:8px">${escapeHtml(city.nameJp)} <span style="font-size:0.74em;color:var(--muted);font-weight:500">（${escapeHtml(city.hanzi)}）</span></h3>
            <div class="city-reading-row">
              <span class="tailo" style="color:var(--vermilion)">台湾語：${escapeHtml(city.tailo)}</span>
              <span style="color:var(--jade);font-weight:600">${escapeHtml(city.kana)}</span>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="city-speak-zh">🔊 台湾華語で都市名を聴く</button>
        </div>

        <p style="font-weight:600;color:var(--ink);margin:0 0 8px">${escapeHtml(city.tagline)}</p>
        <p style="color:var(--ink-2);margin:0">${escapeHtml(city.summary)}</p>

        <div class="city-facts-grid">
          <div class="city-fact-box">
            <div class="city-fact-label">主なアクセス</div>
            <div class="city-fact-value">${escapeHtml(city.access)}</div>
          </div>
          <div class="city-fact-box">
            <div class="city-fact-label">台湾語・ことばの雰囲気</div>
            <div class="city-fact-value">${escapeHtml(city.languageNote)}</div>
          </div>
        </div>

        <div class="city-lists-grid">
          <div class="city-list-box">
            <h4>必見スポット・見どころ</h4>
            <ul>${city.spots.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
          </div>
          <div class="city-list-box">
            <h4>名物ご当地グルメ</h4>
            <ul>${city.gourmet.map((g) => `<li>${escapeHtml(g)}</li>`).join("")}</ul>
          </div>
        </div>

        <div class="reader-tip" style="margin:18px 0 0">
          <strong>旅のヒント：</strong>${escapeHtml(city.seasonTip)}
        </div>
      `;

      const speakBtn = $("#city-speak-zh", detailEl);
      if (speakBtn) {
        speakBtn.addEventListener("click", () => {
          LABS.speakMandarin(city.hanzi.split("・")[0]);
        });
      }
    }

    function renderAll() {
      renderRegionBar();
      renderQuickPills();
      mapApi.renderMarkers(activeCityId, activeRegion);
      renderDetail();
    }

    renderAll();

    return {
      openCity(id) {
        activeRegion = "all";
        activeCityId = id;
        renderAll();
        const el = $("#cities");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Section 6: Interactive Quiz (20 Questions) & Glossary (60 Terms)
     ------------------------------------------------------------------------ */
  function initQuizAndGlossary() {
    const qgTabs = $$("[data-qg-tab]");
    const quizPanel = $("#panel-quiz");
    const glossaryPanel = $("#panel-glossary");

    function switchTab(name) {
      qgTabs.forEach((b) => b.classList.toggle("is-active", b.getAttribute("data-qg-tab") === name));
      if (quizPanel) quizPanel.hidden = name !== "quiz";
      if (glossaryPanel) glossaryPanel.hidden = name !== "glossary";
    }

    qgTabs.forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.getAttribute("data-qg-tab")));
    });

    // Quiz Engine
    const quizCatBar = $("#quiz-cat-bar");
    const quizShell = $("#quiz-shell");
    const quizCats = ["すべて", "語学", "声調・発音", "日本語由来語", "台湾文化", "主要都市"];
    let activeQuizCat = "すべて";
    let qList = DATA.QUIZ_QUESTIONS.slice();
    let qIdx = 0;
    let score = 0;
    let answered = false;

    function resetQuiz(cat) {
      activeQuizCat = cat;
      qList =
        cat === "すべて"
          ? DATA.QUIZ_QUESTIONS.slice()
          : DATA.QUIZ_QUESTIONS.filter((q) => q.cat === cat);
      qIdx = 0;
      score = 0;
      answered = false;
      renderQuizCats();
      renderQuizQuestion();
    }

    function renderQuizCats() {
      if (!quizCatBar) return;
      quizCatBar.innerHTML = quizCats
        .map(
          (c) => `
            <button type="button" class="filter-pill ${c === activeQuizCat ? "is-active" : ""}" data-qcat="${c}">
              ${escapeHtml(c)}
            </button>
          `
        )
        .join("");

      $$("[data-qcat]", quizCatBar).forEach((btn) => {
        btn.addEventListener("click", () => resetQuiz(btn.getAttribute("data-qcat")));
      });
    }

    function renderQuizQuestion() {
      if (!quizShell) return;
      if (qIdx >= qList.length) {
        const pct = Math.round((score / qList.length) * 100);
        let rank = "台湾旅ビギナー";
        if (pct >= 90) rank = "台語達人・台湾通マスター";
        else if (pct >= 70) rank = "夜市＆カルチャー上級者";
        else if (pct >= 50) rank = "台湾散策レベル";

        quizShell.innerHTML = `
          <div style="text-align:center;padding:18px 8px">
            <div class="section-eyebrow">QUIZ RESULT</div>
            <h3 class="reader-title" style="margin-bottom:8px">結果発表：${score} / ${qList.length} 問正解（${pct}%）</h3>
            <p style="font-size:1.05rem;font-weight:700;color:var(--jade);margin:0 0 18px">称号：${rank}</p>
            <button type="button" class="btn btn-primary" id="quiz-restart-btn">もう一度チャレンジする</button>
          </div>
        `;
        $("#quiz-restart-btn", quizShell).addEventListener("click", () => resetQuiz(activeQuizCat));
        return;
      }

      const item = qList[qIdx];
      quizShell.innerHTML = `
        <div class="quiz-status-bar">
          <span>問題 <strong class="mono">${qIdx + 1} / ${qList.length}</strong>　<span class="city-region-badge">${escapeHtml(item.cat)}</span></span>
          <span>現在のスコア <strong class="mono" style="color:var(--vermilion)">${score}</strong> 点</span>
        </div>
        <h3 class="quiz-question-text">${escapeHtml(item.q)}</h3>
        <div class="quiz-choices">
          ${item.options
            .map(
              (opt, oi) =>
                `<button type="button" class="quiz-choice-btn" data-choice="${oi}">${escapeHtml(opt)}</button>`
            )
            .join("")}
        </div>
        <div class="quiz-explain" id="quiz-explain" hidden></div>
        <div style="display:flex;justify-content:flex-end">
          <button type="button" class="btn btn-primary btn-sm" id="quiz-next-btn" hidden>
            ${qIdx === qList.length - 1 ? "結果を見る →" : "次の問題へ →"}
          </button>
        </div>
      `;

      const explainEl = $("#quiz-explain", quizShell);
      const nextBtn = $("#quiz-next-btn", quizShell);

      $$("[data-choice]", quizShell).forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const picked = Number(btn.getAttribute("data-choice"));
          const isOk = picked === item.answer;
          if (isOk) score += 1;

          $$("[data-choice]", quizShell).forEach((b) => {
            b.disabled = true;
            const i = Number(b.getAttribute("data-choice"));
            if (i === item.answer) b.classList.add("is-correct");
            else if (i === picked) b.classList.add("is-wrong");
          });

          if (explainEl) {
            explainEl.hidden = false;
            explainEl.innerHTML = `<strong style="color:${isOk ? "var(--success)" : "var(--danger)"}">${
              isOk ? "正解！ " : "不正解… "
            }</strong>${escapeHtml(item.explain)}`;
          }
          if (nextBtn) nextBtn.hidden = false;
        });
      });

      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          qIdx += 1;
          answered = false;
          renderQuizQuestion();
        });
      }
    }

    resetQuiz("すべて");

    // Glossary Engine
    const glossSearch = $("#glossary-search");
    const glossCatBar = $("#glossary-cat-bar");
    const glossGrid = $("#glossary-grid");
    const glossCats = ["すべて", "言語", "文字", "発音", "文法", "挨拶", "表現", "日本語由来", "グルメ", "文化", "都市・交通"];
    let activeGlossCat = "すべて";

    function renderGlossary() {
      if (!glossGrid) return;
      const q = (glossSearch ? glossSearch.value : "").trim().toLowerCase();
      const filtered = DATA.GLOSSARY.filter((g) => {
        if (activeGlossCat !== "すべて" && g.cat !== activeGlossCat) return false;
        if (!q) return true;
        return (
          g.term.toLowerCase().includes(q) ||
          g.tailo.toLowerCase().includes(q) ||
          g.desc.toLowerCase().includes(q) ||
          g.cat.toLowerCase().includes(q)
        );
      });

      if (!filtered.length) {
        glossGrid.innerHTML = `<p style="color:var(--muted);grid-column:1/-1">該当する用語が見つかりませんでした。</p>`;
        return;
      }

      glossGrid.innerHTML = filtered
        .map(
          (g) => `
            <article class="glossary-card">
              <div class="glossary-top">
                <span class="glossary-term">${escapeHtml(g.term)}</span>
                <span class="glossary-cat">${escapeHtml(g.cat)}</span>
              </div>
              <div class="glossary-tailo tailo">${escapeHtml(g.tailo)}</div>
              <p class="glossary-desc">${escapeHtml(g.desc)}</p>
            </article>
          `
        )
        .join("");
    }

    function renderGlossaryCats() {
      if (!glossCatBar) return;
      glossCatBar.innerHTML = glossCats
        .map(
          (c) => `
            <button type="button" class="filter-pill ${c === activeGlossCat ? "is-active" : ""}" data-gcat="${c}">
              ${escapeHtml(c)}
            </button>
          `
        )
        .join("");
      $$("[data-gcat]", glossCatBar).forEach((btn) => {
        btn.addEventListener("click", () => {
          activeGlossCat = btn.getAttribute("data-gcat");
          renderGlossaryCats();
          renderGlossary();
        });
      });
    }

    if (glossSearch) {
      glossSearch.addEventListener("input", renderGlossary);
    }
    renderGlossaryCats();
    renderGlossary();

    return {
      openGlossaryWithQuery(query) {
        switchTab("glossary");
        activeGlossCat = "すべて";
        renderGlossaryCats();
        if (glossSearch) glossSearch.value = query || "";
        renderGlossary();
        const el = $("#quiz-glossary");
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }
    };
  }

  /* ------------------------------------------------------------------------
     Global Search Modal (`/` shortcut)
     ------------------------------------------------------------------------ */
  function initSearchModal(apis) {
    const backdrop = $("#search-modal");
    const openBtn = $("#open-search-btn");
    const closeBtn = $("#close-search-btn");
    const input = $("#global-search-input");
    const resultsEl = $("#global-search-results");
    if (!backdrop || !input || !resultsEl) return;

    const index = [
      ...DATA.CHAPTERS.map((c) => ({
        type: "カリキュラム",
        title: `第${c.num}章：${c.title}`,
        sub: c.subtitle,
        haystack: `${c.title} ${c.subtitle} ${c.summary}`.toLowerCase(),
        action: () => apis.curriculum.openChapter(c.id)
      })),
      ...DATA.CITIES.map((c) => ({
        type: "主要都市",
        title: `${c.nameJp}（${c.tailo}）`,
        sub: c.tagline,
        haystack: `${c.nameJp} ${c.hanzi} ${c.tailo} ${c.kana} ${c.tagline} ${c.spots.join(" ")} ${c.gourmet.join(" ")}`.toLowerCase(),
        action: () => apis.cities.openCity(c.id)
      })),
      ...DATA.CULTURE_PILLARS.map((p) => ({
        type: "台湾文化",
        title: p.title,
        sub: p.tag,
        haystack: `${p.title} ${p.tag} ${p.lead}`.toLowerCase(),
        action: () => apis.culture.openPillar(p.id)
      })),
      ...DATA.PHRASES.map((p) => ({
        type: "フレーズ",
        title: `${p.hanzi}（${p.tailo}）— ${p.jp}`,
        sub: `${p.kana} · ${p.tip}`,
        haystack: `${p.hanzi} ${p.tailo} ${p.kana} ${p.jp} ${p.tip}`.toLowerCase(),
        action: () => apis.phrases.openCategory(p.cat)
      })),
      ...DATA.GLOSSARY.map((g) => ({
        type: "用語辞典",
        title: `${g.term}（${g.tailo}）`,
        sub: g.desc,
        haystack: `${g.term} ${g.tailo} ${g.desc} ${g.cat}`.toLowerCase(),
        action: () => apis.qg.openGlossaryWithQuery(g.term)
      }))
    ];

    function open() {
      backdrop.hidden = false;
      input.value = "";
      renderResults("");
      window.setTimeout(() => input.focus(), 20);
    }

    function close() {
      backdrop.hidden = true;
    }

    function renderResults(query) {
      const q = query.trim().toLowerCase();
      const hits = q
        ? index.filter((item) => item.haystack.includes(q)).slice(0, 14)
        : index.slice(0, 8);

      if (!hits.length) {
        resultsEl.innerHTML = `<p style="padding:14px;color:var(--muted);margin:0">一致する項目がありません。</p>`;
        return;
      }

      resultsEl.innerHTML = hits
        .map(
          (item, i) => `
            <button type="button" class="search-result-item" data-hit-idx="${i}">
              <div>
                <div class="search-res-title">${escapeHtml(item.title)}</div>
                <div class="search-res-sub">${escapeHtml(item.sub)}</div>
              </div>
              <span class="search-res-type">${escapeHtml(item.type)}</span>
            </button>
          `
        )
        .join("");

      $$("[data-hit-idx]", resultsEl).forEach((btn) => {
        btn.addEventListener("click", () => {
          const target = hits[Number(btn.getAttribute("data-hit-idx"))];
          close();
          if (target && target.action) target.action();
        });
      });
    }

    if (openBtn) openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    input.addEventListener("input", () => renderResults(input.value));

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (e.key === "/" && backdrop.hidden && !/INPUT|TEXTAREA|SELECT/.test(tag)) {
        e.preventDefault();
        open();
      } else if (e.key === "Escape" && !backdrop.hidden) {
        close();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Live Visitor Counter (Header Chip + Footer Showcase + Fallback)
     ------------------------------------------------------------------------ */
  function initVisitorCounter() {
    const headerVal = $("#header-visitor-count");
    const footerVal = $("#footer-visitor-count");
    const personalVal = $("#personal-visit-count");
    const statusDot = $("#vc-status-dot");
    const statusNote = $("#vc-status-note");

    const fmt = (n) => Number(n).toLocaleString("ja-JP");

    // Track personal visit count once per browser session
    let personalVisits = 1;
    try {
      const prev = parseInt(window.localStorage.getItem(PERSONAL_VISIT_STORAGE) || "0", 10);
      const safePrev = Number.isFinite(prev) && prev >= 0 ? prev : 0;
      const countedThisSession = window.sessionStorage.getItem(SESSION_VISIT_FLAG) === "1";
      if (!countedThisSession) {
        personalVisits = safePrev + 1;
        window.localStorage.setItem(PERSONAL_VISIT_STORAGE, String(personalVisits));
        window.sessionStorage.setItem(SESSION_VISIT_FLAG, "1");
      } else {
        personalVisits = Math.max(1, safePrev);
      }
    } catch (_) {}

    if (personalVal) personalVal.textContent = fmt(personalVisits);

    function renderGlobalCount(num, isLive, noteText) {
      const formatted = fmt(num);
      if (headerVal) headerVal.textContent = formatted;
      if (footerVal) footerVal.textContent = formatted;
      if (statusDot) statusDot.classList.toggle("is-live", Boolean(isLive));
      if (statusNote) statusNote.textContent = noteText;
    }

    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
      now.getDate()
    ).padStart(2, "0")}`;

    let alreadyCountedToday = false;
    let lastKnownGlobal = 0;
    try {
      alreadyCountedToday = window.localStorage.getItem(VISITOR_DAY_STORAGE) === today;
      const saved = parseInt(window.localStorage.getItem(VISITOR_LAST_COUNT_STORAGE) || "0", 10);
      if (Number.isFinite(saved) && saved > 0) lastKnownGlobal = saved;
    } catch (_) {}

    const host = window.location.hostname || "";
    const isLocalHost =
      window.location.protocol === "file:" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0";

    function applyFallback() {
      const fallbackNum = Math.max(1, lastKnownGlobal || personalVisits);
      renderGlobalCount(
        fallbackNum,
        false,
        isLocalHost ? "ローカル表示モード" : "オフライン時ローカル集計"
      );
    }

    if (typeof window.fetch !== "function") {
      applyFallback();
      return;
    }

    function fetchWithTimeout(url, ms = 6500) {
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => controller.abort(), ms) : 0;
      return window
        .fetch(url, {
          cache: "no-store",
          credentials: "omit",
          signal: controller ? controller.signal : undefined
        })
        .finally(() => {
          if (timer) window.clearTimeout(timer);
        });
    }

    function handleSuccess(rawValue, didHit) {
      const n = Number(rawValue);
      if (!Number.isFinite(n) || n < 0) {
        applyFallback();
        return;
      }
      const displayNum = Math.max(1, Math.floor(n));
      renderGlobalCount(
        displayNum,
        true,
        isLocalHost ? "全体集計（ローカル閲覧は非加算）" : "全訪問者リアルタイム集計"
      );
      try {
        window.localStorage.setItem(VISITOR_LAST_COUNT_STORAGE, String(displayNum));
        if (didHit && !alreadyCountedToday) {
          window.localStorage.setItem(VISITOR_DAY_STORAGE, today);
        }
      } catch (_) {}
    }

    function callBackupCountApi(mode) {
      const endpoint = mode === "hit" ? "hit" : "get";
      const url = `https://countapi.mileshilliard.com/api/v1/${endpoint}/${FALLBACK_COUNTAPI_KEY}`;
      return fetchWithTimeout(url)
        .then((res) => {
          if (res.status === 404 && endpoint === "get" && !isLocalHost) {
            return callBackupCountApi("hit");
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          if (payload && payload.value !== undefined) {
            handleSuccess(payload.value, endpoint === "hit");
          } else {
            applyFallback();
          }
        })
        .catch(() => applyFallback());
    }

    function callAbacus(mode) {
      const url = `${VISITOR_API_BASE}/${mode}/${VISITOR_NAMESPACE}/${VISITOR_KEY}`;
      return fetchWithTimeout(url)
        .then((res) => {
          if (res.status === 404 && mode === "get" && !isLocalHost) {
            return callAbacus("hit");
          }
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .then((payload) => {
          if (!payload || typeof payload !== "object") {
            applyFallback();
            return;
          }
          handleSuccess(payload.value, mode === "hit");
        })
        .catch(() => callBackupCountApi(mode));
    }

    const initialMode = isLocalHost || alreadyCountedToday ? "get" : "hit";
    callAbacus(initialMode);
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function boot() {
    initThemeAndNav();
    initHeroGreeting();

    const curriculum = initCurriculum();
    initLabSection();
    LABS.initToneLab(registerRedraw);
    LABS.initSandhiLab(registerRedraw);

    const phrases = initPhrasebook();
    const culture = initCultureSection();
    const cities = initCitiesSection();
    const qg = initQuizAndGlossary();

    initSearchModal({ curriculum, phrases, culture, cities, qg });
    initVisitorCounter();

    window.addEventListener("load", () => {
      redrawAllCanvases();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
