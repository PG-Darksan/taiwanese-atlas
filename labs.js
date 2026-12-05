/* ==========================================================================
   台湾語・台湾文化アトラス (Tâi-gí & Taiwan Atlas)
   Interactive Labs:
   1. Web Audio Pitch-Contour Synthesizer (7 Tones + Tone Sandhi Playback)
   2. 7-Tone Interactive Pitch Canvas
   3. Interactive Tone Sandhi (変調) Wheel & Dual-Curve Analyzer
   4. Interactive Taiwan Major Cities SVG Map
   ========================================================================== */

window.TW_LABS = (function () {
  "use strict";

  const DATA = window.TW_DATA;
  const toneMap = new Map(DATA.TONES.map((t) => [t.num, t]));

  /* ------------------------------------------------------------------------
     Web Audio Pitch Synthesizer (Vowel-like warm tone contours)
     ------------------------------------------------------------------------ */
  let audioCtx = null;
  let activeAnimId = 0;

  function ensureAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function levelToFreq(level, register = "female") {
    // 5-level Chao scale mapped to musical semitones
    // Female: ~185 Hz (L1) to ~345 Hz (L5), Male: ~110 Hz (L1) to ~205 Hz (L5)
    const minF = register === "male" ? 110 : 185;
    const ratio = register === "male" ? 1.88 : 1.88;
    const norm = Math.max(0, Math.min(1, (level - 1) / 4));
    return minF * Math.pow(ratio, norm);
  }

  function scheduleToneOnCtx(ctx, toneObj, startTime, opts) {
    const register = (opts && opts.register) || "female";
    const speed = (opts && opts.speed) || 1;
    const dur = Math.max(0.14, toneObj.duration / speed);
    const curve = toneObj.curve;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc1.type = "triangle";
    osc2.type = "sine";
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(register === "male" ? 820 : 1220, startTime);
    filter.Q.setValueAtTime(1.4, startTime);

    const firstFreq = levelToFreq(curve[0][1], register);
    osc1.frequency.setValueAtTime(firstFreq, startTime);
    osc2.frequency.setValueAtTime(firstFreq * 2, startTime);

    for (let i = 1; i < curve.length; i++) {
      const tPoint = startTime + curve[i][0] * dur;
      const freq = levelToFreq(curve[i][1], register);
      osc1.frequency.linearRampToValueAtTime(freq, tPoint);
      osc2.frequency.linearRampToValueAtTime(freq * 2, tPoint);
    }

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.22, startTime);

    // Smooth envelope; checked tones end abruptly like glottal/oral stop
    const attack = 0.025;
    const release = toneObj.checked ? 0.022 : 0.07;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.24, startTime + attack);
    gain.gain.setValueAtTime(0.22, Math.max(startTime + attack, startTime + dur - release));
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    osc1.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + dur + 0.03);
    osc2.stop(startTime + dur + 0.03);

    return dur;
  }

  function playTone(toneNum, opts = {}) {
    const toneObj = toneMap.get(toneNum);
    if (!toneObj) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const now = ctx.currentTime + 0.02;
    const dur = scheduleToneOnCtx(ctx, toneObj, now, opts);

    if (typeof opts.onProgress === "function") {
      if (activeAnimId) window.cancelAnimationFrame(activeAnimId);
      const t0 = performance.now();
      const totalMs = dur * 1000;
      const tick = (ts) => {
        const p = Math.min(1, (ts - t0) / totalMs);
        opts.onProgress(p);
        if (p < 1) {
          activeAnimId = window.requestAnimationFrame(tick);
        } else {
          window.setTimeout(() => opts.onProgress(-1), 160);
        }
      };
      activeAnimId = window.requestAnimationFrame(tick);
    }
  }

  function playSequence(toneNums, opts = {}) {
    if (!Array.isArray(toneNums) || !toneNums.length) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const speed = opts.speed || 1;
    const gap = 0.085 / speed;
    let cursor = ctx.currentTime + 0.03;

    toneNums.forEach((n) => {
      const obj = toneMap.get(n) || toneMap.get(7);
      const dur = scheduleToneOnCtx(ctx, obj, cursor, opts);
      cursor += dur + gap;
    });
  }

  function speakMandarin(text) {
    if (!("speechSynthesis" in window)) return false;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "zh-TW";
      utter.rate = 0.9;
      const voices = window.speechSynthesis.getVoices() || [];
      const twVoice =
        voices.find((v) => /zh[-_]TW/i.test(v.lang)) ||
        voices.find((v) => /zh/i.test(v.lang));
      if (twVoice) utter.voice = twVoice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch (_) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Helper: Theme CSS Colors for Canvas Drawing
     ------------------------------------------------------------------------ */
  function getThemeColors() {
    const cs = window.getComputedStyle(document.documentElement);
    return {
      bg: cs.getPropertyValue("--bg").trim() || "#f9f5ee",
      surface: cs.getPropertyValue("--surface").trim() || "#fffdf9",
      ink: cs.getPropertyValue("--ink").trim() || "#1d252a",
      muted: cs.getPropertyValue("--muted").trim() || "#6c757a",
      border: cs.getPropertyValue("--border").trim() || "rgba(29,37,42,0.12)",
      vermilion: cs.getPropertyValue("--vermilion").trim() || "#b6372a",
      jade: cs.getPropertyValue("--jade").trim() || "#1f6a5e",
      gold: cs.getPropertyValue("--gold").trim() || "#b57b1c"
    };
  }

  function setupHiDpiCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(180, Math.round(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function sampleCurve(curve, t) {
    if (t <= curve[0][0]) return curve[0][1];
    if (t >= curve[curve.length - 1][0]) return curve[curve.length - 1][1];
    for (let i = 0; i < curve.length - 1; i++) {
      const [t0, v0] = curve[i];
      const [t1, v1] = curve[i + 1];
      if (t >= t0 && t <= t1) {
        const u = (t - t0) / (t1 - t0 || 1);
        return v0 + (v1 - v0) * u;
      }
    }
    return curve[0][1];
  }

  /* ------------------------------------------------------------------------
     Lab 1: 7-Tone Pitch Contour Lab
     ------------------------------------------------------------------------ */
  function initToneLab(registerRedraw) {
    const canvas = document.getElementById("tone-canvas");
    const gridEl = document.getElementById("tone-buttons-grid");
    const detailEl = document.getElementById("tone-detail-box");
    const playBtn = document.getElementById("tone-play-btn");
    const pairSeg = document.getElementById("tone-pair-seg");
    const voiceSeg = document.getElementById("tone-voice-seg");
    const speedSeg = document.getElementById("tone-speed-seg");

    if (!canvas || !gridEl || !detailEl) return;

    let selectedTone = 1;
    let pairMode = "pairA"; // pairA (tang/tong) or pairB (si)
    let register = "female";
    let speed = 1;
    let playProgress = -1;

    function draw() {
      const { ctx, w, h } = setupHiDpiCanvas(canvas);
      const c = getThemeColors();
      const padL = 52;
      const padR = 26;
      const padT = 28;
      const padB = 34;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;

      ctx.clearRect(0, 0, w, h);

      const levelY = (lvl) => padT + ((5 - lvl) / 4) * plotH;

      // Draw 5-level Chao scale guide lines
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textBaseline = "middle";
      const levelNames = { 5: "5 高", 4: "4", 3: "3 中", 2: "2", 1: "1 低" };
      for (let lvl = 1; lvl <= 5; lvl++) {
        const y = levelY(lvl);
        ctx.strokeStyle = c.border;
        ctx.lineWidth = lvl === 3 ? 1.4 : 1;
        ctx.setLineDash(lvl === 3 ? [4, 4] : []);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();

        ctx.fillStyle = c.muted;
        ctx.textAlign = "right";
        ctx.fillText(levelNames[lvl], padL - 10, y);
      }
      ctx.setLineDash([]);

      // Draw faint reference traces for non-selected tones
      DATA.TONES.forEach((tObj) => {
        if (tObj.num === selectedTone) return;
        const span = tObj.checked ? 0.42 : 0.86;
        const startX = padL + 16;
        ctx.beginPath();
        for (let s = 0; s <= 32; s++) {
          const u = s / 32;
          const x = startX + u * plotW * span;
          const y = levelY(sampleCurve(tObj.curve, u));
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      // Draw active selected tone curve
      const active = toneMap.get(selectedTone);
      if (!active) return;

      const span = active.checked ? 0.44 : 0.88;
      const startX = padL + 16;

      // Soft shaded area under active curve
      ctx.beginPath();
      for (let s = 0; s <= 48; s++) {
        const u = s / 48;
        const x = startX + u * plotW * span;
        const y = levelY(sampleCurve(active.curve, u));
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = active.checked ? c.jade : c.vermilion;
      ctx.lineWidth = 4.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      // Start and end points
      const endX = startX + plotW * span;
      const startY = levelY(active.curve[0][1]);
      const endY = levelY(active.curve[active.curve.length - 1][1]);

      ctx.fillStyle = active.checked ? c.jade : c.vermilion;
      ctx.beginPath();
      ctx.arc(startX, startY, 5.5, 0, Math.PI * 2);
      ctx.fill();

      if (active.checked) {
        // Glottal/oral stop vertical bar
        ctx.strokeStyle = c.jade;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(endX, endY - 12);
        ctx.lineTo(endX, endY + 12);
        ctx.stroke();
        ctx.font = '700 12px "Noto Sans JP", sans-serif';
        ctx.fillStyle = c.jade;
        ctx.textAlign = "left";
        ctx.fillText("短くピタッと止める (ʔ)", endX + 10, endY);
      } else {
        ctx.beginPath();
        ctx.arc(endX, endY, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Animated playhead
      if (playProgress >= 0 && playProgress <= 1) {
        const px = startX + playProgress * plotW * span;
        const py = levelY(sampleCurve(active.curve, playProgress));
        ctx.fillStyle = c.gold;
        ctx.beginPath();
        ctx.arc(px, py, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = c.surface;
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      // Top label
      const pair = active[pairMode];
      ctx.fillStyle = c.ink;
      ctx.textAlign = "left";
      ctx.font = '700 13px "Noto Sans JP", sans-serif';
      ctx.fillText(
        `${active.name}  [${active.chao}]  —  例：${pair.hanzi}（${pair.tailo}）`,
        padL,
        13
      );

      // Bottom time label
      ctx.fillStyle = c.muted;
      ctx.font = '500 11px "Noto Sans JP", sans-serif';
      ctx.textAlign = "right";
      ctx.fillText("時間の経過 →", w - padR, h - 10);
    }

    function renderCards() {
      gridEl.innerHTML = DATA.TONES.map((t) => {
        const ex = t[pairMode];
        const isActive = t.num === selectedTone;
        return `
          <button type="button" class="tone-card-btn ${isActive ? "is-active" : ""}" data-tone-num="${t.num}">
            <span class="tone-card-top">
              <span class="tone-badge-num">第${t.num}声</span>
              <span class="mono">${t.chao}</span>
            </span>
            <span class="tone-card-sample">${ex.hanzi}</span>
            <span class="tone-card-tailo tailo">${ex.tailo}</span>
            <span style="font-size:0.75rem;color:var(--muted)">${ex.meaning}</span>
          </button>
        `;
      }).join("");

      gridEl.querySelectorAll("[data-tone-num]").forEach((btn) => {
        btn.addEventListener("click", () => {
          selectedTone = Number(btn.getAttribute("data-tone-num"));
          renderCards();
          renderDetail();
          triggerPlay();
        });
      });
    }

    function renderDetail() {
      const t = toneMap.get(selectedTone);
      if (!t) return;
      const ex = t[pairMode];
      detailEl.innerHTML = `
        <h4>${t.name}　<span class="mono" style="color:var(--vermilion)">[${t.chao}]</span>　<span style="font-size:0.84rem;color:var(--jade)">${t.type}</span></h4>
        <p>${t.desc}</p>
        <div style="display:flex;flex-wrap:wrap;gap:10px 18px;font-size:0.84rem;color:var(--ink);">
          <span><strong>記号：</strong>${t.mark}</span>
          <span><strong>代表例：</strong>${ex.hanzi}（<span class="tailo">${ex.tailo}</span>・${ex.meaning}）</span>
          <span><strong>変調先：</strong><span style="color:var(--vermilion);font-weight:700">${t.sandhiLabel}</span></span>
        </div>
      `;
    }

    function triggerPlay() {
      playTone(selectedTone, {
        register,
        speed,
        onProgress: (p) => {
          playProgress = p;
          draw();
        }
      });
    }

    if (playBtn) {
      playBtn.addEventListener("click", triggerPlay);
    }

    function bindSeg(container, attr, onChange) {
      if (!container) return;
      container.querySelectorAll(`[${attr}]`).forEach((btn) => {
        btn.addEventListener("click", () => {
          container.querySelectorAll(`[${attr}]`).forEach((b) => b.classList.remove("is-active"));
          btn.classList.add("is-active");
          onChange(btn.getAttribute(attr));
        });
      });
    }

    bindSeg(pairSeg, "data-pair", (val) => {
      pairMode = val;
      renderCards();
      renderDetail();
      draw();
    });
    bindSeg(voiceSeg, "data-voice", (val) => {
      register = val;
      triggerPlay();
    });
    bindSeg(speedSeg, "data-speed", (val) => {
      speed = Number(val) || 1;
      triggerPlay();
    });

    renderCards();
    renderDetail();
    draw();
    registerRedraw(draw);
  }

  /* ------------------------------------------------------------------------
     Lab 2: Tone Sandhi (変調) Wheel & Word Analyzer
     ------------------------------------------------------------------------ */
  function initSandhiLab(registerRedraw) {
    const chipsEl = document.getElementById("sandhi-word-chips");
    const stripEl = document.getElementById("sandhi-syllable-strip");
    const noteEl = document.getElementById("sandhi-word-note");
    const canvas = document.getElementById("sandhi-canvas");
    const playBaseBtn = document.getElementById("sandhi-play-base");
    const playSurfaceBtn = document.getElementById("sandhi-play-surface");
    const wheelSvg = document.getElementById("sandhi-wheel-svg");

    if (!chipsEl || !stripEl || !canvas) return;

    let activeWordId = DATA.SANDHI_WORDS[0].id;

    function getActiveWord() {
      return DATA.SANDHI_WORDS.find((w) => w.id === activeWordId) || DATA.SANDHI_WORDS[0];
    }

    function highlightWheel(word) {
      if (!wheelSvg) return;
      const changedBases = new Set(
        word.syllables.filter((s) => s.base !== s.surface).map((s) => s.base)
      );
      const surfaces = new Set(word.syllables.map((s) => s.surface));
      wheelSvg.querySelectorAll("[data-wheel-tone]").forEach((g) => {
        const t = Number(g.getAttribute("data-wheel-tone"));
        const circle = g.querySelector("circle");
        if (!circle) return;
        if (changedBases.has(t)) {
          circle.setAttribute("stroke-width", "3.5");
          circle.setAttribute("stroke", "var(--vermilion)");
        } else if (surfaces.has(t)) {
          circle.setAttribute("stroke-width", "3");
          circle.setAttribute("stroke", "var(--jade)");
        } else {
          circle.setAttribute("stroke-width", "1.6");
          circle.setAttribute("stroke", "var(--border-strong)");
        }
      });
    }

    function drawWordContours() {
      const word = getActiveWord();
      const { ctx, w, h } = setupHiDpiCanvas(canvas);
      const c = getThemeColors();
      const padL = 42;
      const padR = 20;
      const padT = 26;
      const padB = 34;
      const plotW = w - padL - padR;
      const plotH = h - padT - padB;
      const levelY = (lvl) => padT + ((5 - lvl) / 4) * plotH;

      ctx.clearRect(0, 0, w, h);

      // Horizontal 5-level grid
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.textBaseline = "middle";
      for (let lvl = 1; lvl <= 5; lvl++) {
        const y = levelY(lvl);
        ctx.strokeStyle = c.border;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(w - padR, y);
        ctx.stroke();
        ctx.fillStyle = c.muted;
        ctx.textAlign = "right";
        ctx.fillText(String(lvl), padL - 8, y);
      }

      const n = word.syllables.length;
      const slotW = plotW / n;

      word.syllables.forEach((syl, idx) => {
        const x0 = padL + idx * slotW + 14;
        const innerW = slotW - 28;
        const baseTone = toneMap.get(syl.base) || toneMap.get(7);
        const surfTone = toneMap.get(syl.surface) || toneMap.get(7);

        // Separator
        if (idx > 0) {
          ctx.strokeStyle = c.border;
          ctx.setLineDash([3, 3]);
          ctx.beginPath();
          ctx.moveTo(padL + idx * slotW, padT);
          ctx.lineTo(padL + idx * slotW, h - padB);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Dashed citation (本調) curve
        const baseSpan = baseTone.checked ? 0.56 : 0.92;
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const u = s / 24;
          const x = x0 + u * innerW * baseSpan;
          const y = levelY(sampleCurve(baseTone.curve, u));
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = c.muted;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 4]);
        ctx.stroke();
        ctx.setLineDash([]);

        // Solid spoken (変調後) curve
        const surfSpan = surfTone.checked ? 0.56 : 0.92;
        ctx.beginPath();
        for (let s = 0; s <= 24; s++) {
          const u = s / 24;
          const x = x0 + u * innerW * surfSpan;
          const y = levelY(sampleCurve(surfTone.curve, u));
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = syl.base !== syl.surface ? c.vermilion : c.jade;
        ctx.lineWidth = 3.8;
        ctx.lineCap = "round";
        ctx.stroke();

        // Bottom syllable label
        ctx.fillStyle = c.ink;
        ctx.textAlign = "center";
        ctx.font = '700 12px "Noto Sans JP", sans-serif';
        ctx.fillText(`${syl.hanzi} (${syl.tailo})`, padL + (idx + 0.5) * slotW, h - 13);
      });

      // Legend at top
      ctx.font = '600 11px "Noto Sans JP", sans-serif';
      ctx.textAlign = "left";
      ctx.fillStyle = c.muted;
      ctx.fillText("--- 破線：本調（辞書形）", padL, 11);
      ctx.fillStyle = c.vermilion;
      ctx.fillText("━━ 実線：実際の発音（変調後）", padL + 150, 11);
    }

    function render() {
      const word = getActiveWord();
      chipsEl.innerHTML = DATA.SANDHI_WORDS.map(
        (w) => `
          <button type="button" class="word-chip ${w.id === activeWordId ? "is-active" : ""}" data-word-id="${w.id}">
            ${w.hanzi} <span style="opacity:0.8">(${w.jp})</span>
          </button>
        `
      ).join("");

      chipsEl.querySelectorAll("[data-word-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeWordId = btn.getAttribute("data-word-id");
          render();
          playSequence(getActiveWord().syllables.map((s) => s.surface));
        });
      });

      stripEl.innerHTML = word.syllables
        .map((s) => {
          const changed = s.base !== s.surface;
          return `
            <div class="syllable-box ${changed ? "is-changed" : "is-final"}">
              <div class="syl-hanzi">${s.hanzi}</div>
              <div class="syl-tailo tailo">${s.tailo}</div>
              <div class="syl-transition">
                ${changed ? `第${s.base}声 → 第${s.surface}声` : `第${s.base}声のまま`}
              </div>
              <div class="syl-role">${s.role}</div>
            </div>
          `;
        })
        .join("");

      if (noteEl) {
        noteEl.innerHTML = `<strong>${word.hanzi}</strong>（<span class="tailo">${word.tailo}</span> / ${word.kana} ＝ ${word.jp}）：${word.note}`;
      }

      highlightWheel(word);
      drawWordContours();
    }

    if (playBaseBtn) {
      playBaseBtn.addEventListener("click", () => {
        playSequence(getActiveWord().syllables.map((s) => s.base));
      });
    }
    if (playSurfaceBtn) {
      playSurfaceBtn.addEventListener("click", () => {
        playSequence(getActiveWord().syllables.map((s) => s.surface));
      });
    }

    // Allow clicking nodes on the SVG Sandhi Wheel to audition the tone shift
    if (wheelSvg) {
      wheelSvg.querySelectorAll("[data-wheel-tone]").forEach((node) => {
        node.addEventListener("click", () => {
          const t = Number(node.getAttribute("data-wheel-tone"));
          const info = toneMap.get(t);
          if (info) {
            playSequence([t, info.sandhiTo]);
          }
        });
      });
    }

    render();
    registerRedraw(drawWordContours);
  }

  /* ------------------------------------------------------------------------
     Lab 3: Interactive Taiwan SVG Map for Major Cities
     ------------------------------------------------------------------------ */
  function initCityMap(onSelectCity) {
    const svg = document.getElementById("taiwan-map-svg");
    if (!svg) return { setActiveCity: () => {} };

    function renderMarkers(activeId, activeRegion) {
      const markersLayer = svg.querySelector("#map-markers-layer");
      if (!markersLayer) return;

      markersLayer.innerHTML = DATA.CITIES.map((city) => {
        const isActive = city.id === activeId;
        const dimmed = activeRegion !== "all" && city.region !== activeRegion;
        const opacity = dimmed ? "0.32" : "1";
        const r = isActive ? 9 : 6.2;
        const fill = isActive ? "var(--vermilion)" : "var(--jade)";
        const labelX = city.x + city.labelDx;
        const labelY = city.y + city.labelDy;

        return `
          <g class="map-city-group" data-city-id="${city.id}" role="button" tabindex="0"
             aria-label="${city.nameJp}（${city.tailo}）を選択" style="opacity:${opacity}">
            ${
              isActive
                ? `<circle cx="${city.x}" cy="${city.y}" r="16" fill="var(--vermilion)" fill-opacity="0.18" />`
                : ""
            }
            <circle class="map-city-dot" cx="${city.x}" cy="${city.y}" r="${r}"
                    fill="${fill}" stroke="var(--surface)" stroke-width="2.4" />
            <text class="map-city-label" x="${labelX}" y="${labelY}"
                  text-anchor="${city.labelDx < 0 ? "end" : "start"}">${city.nameJp}</text>
          </g>
        `;
      }).join("");

      markersLayer.querySelectorAll("[data-city-id]").forEach((g) => {
        const id = g.getAttribute("data-city-id");
        g.addEventListener("click", () => onSelectCity(id));
        g.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelectCity(id);
          }
        });
      });
    }

    return { renderMarkers };
  }

  return {
    playTone,
    playSequence,
    speakMandarin,
    initToneLab,
    initSandhiLab,
    initCityMap
  };
})();
