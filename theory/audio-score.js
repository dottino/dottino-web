/* Dottino Interactive Audio-Score Component (Zero-Copyright Original Examples)
   Shared by /theory/ 7 Concept Primers and all 5 ABRSM Grade 5 Theory SEO Guides.
   - Click-to-hear Salamander Grand Piano (lazy-loaded on click; zero initial load impact)
   - Live SVG note/chord highlight + smooth progress bar + 0.75x / 1.0x tempo switch
   - Optional A/B comparison tabs + lightweight "Play all examples" playlist bar
   - Respects localStorage('dottino:notrack') for GoatCounter analytics */
(function () {
  let activeHandle = null;
  let playlistCancel = null;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function track(path, title) {
    try {
      if (localStorage.getItem('dottino:notrack') === '1') return;
      if (window.goatcounter && typeof window.goatcounter.count === 'function') {
        window.goatcounter.count({ path: path, title: title || path, event: true });
      }
    } catch (e) {}
  }

  function stopAny() {
    if (playlistCancel) {
      const c = playlistCancel;
      playlistCancel = null;
      c();
    }
    if (activeHandle) {
      const h = activeHandle;
      activeHandle = null;
      h._resetVisual();
    }
    if (window.TheoryPiano) window.TheoryPiano.stop();
  }

  /**
   * Mount an interactive Audio-Score card.
   * config: {
   *   id: string,
   *   eyebrow?: string,
   *   title?: string,
   *   subtitle?: string,
   *   compact?: boolean,          // used inside /theory/ Concept Primers
   *   trackEvent?: string,        // e.g. 'event/guide/hear-example' or 'event/theory/primer-play'
   *   trackLabel?: string,
   *   variants: Array<{
   *     key: string,
   *     label: string,            // e.g. 'Hear 3/4 (2+2+2)'
   *     score?: Object,           // VexFlow spec for TheoryStaff.renderScore
   *     events: Array<{ midis: number[], dur: number, gap?: number, vel?: number, noteIdx?: number|number[], label?: string, hold?: number }>
   *   }>,
   *   defaultVariant?: number,
   *   onVariantChange?: fn(variantKey, idx),
   *   onPlay?: fn(variantKey, rate)
   * }
   */
  function mountCard(container, config) {
    if (!container || !config || !config.variants || !config.variants.length) return null;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;

    const st = {
      vIdx: config.defaultVariant || 0,
      rate: 1,
      playing: false,
    };

    const multi = config.variants.length > 1;
    const compact = !!config.compact;

    container.innerHTML = `
      <div class="as-card${compact ? ' as-compact' : ''}" data-as-id="${esc(config.id || '')}">
        <div class="as-head">
          <div class="as-meta">
            ${config.eyebrow ? `<div class="eyebrow as-eyebrow">${esc(config.eyebrow)}</div>` : ''}
            ${config.title ? `<div class="as-title">${esc(config.title)}</div>` : ''}
            ${config.subtitle ? `<div class="as-sub">${esc(config.subtitle)}</div>` : ''}
          </div>
          <div class="as-speed" role="group" aria-label="Playback speed">
            <button type="button" class="as-spd-btn" data-rate="0.75" aria-pressed="false">0.75×</button>
            <button type="button" class="as-spd-btn active" data-rate="1" aria-pressed="true">1.0×</button>
          </div>
        </div>
        ${multi ? `
          <div class="as-variants" role="tablist" aria-label="Audio comparison">
            ${config.variants.map((v, i) => `
              <button type="button" role="tab" class="as-var-btn${i === st.vIdx ? ' active' : ''}" data-vidx="${i}" aria-selected="${i === st.vIdx}">${esc(v.label)}</button>
            `).join('')}
          </div>` : ''}
        <div class="as-staff score-box"></div>
        <div class="as-prog" aria-hidden="true"><div class="as-prog-fill"></div></div>
        <div class="as-foot">
          <button type="button" class="btn spruce sm as-play-btn">▶ Hear it</button>
          <span class="as-status" aria-live="polite">Click Hear it for real piano audio</span>
        </div>
      </div>`;

    const cardEl = container.querySelector('.as-card');
    const staffEl = container.querySelector('.as-staff');
    const progFill = container.querySelector('.as-prog-fill');
    const playBtn = container.querySelector('.as-play-btn');
    const statusEl = container.querySelector('.as-status');
    const speedBtns = Array.from(container.querySelectorAll('.as-spd-btn'));
    const varBtns = Array.from(container.querySelectorAll('.as-var-btn'));

    function curVariant() {
      return config.variants[st.vIdx] || config.variants[0];
    }

    function renderStaff() {
      const v = curVariant();
      const spec = v.score || config.variants[0].score;
      if (STAFF && spec) {
        STAFF.renderScore(staffEl, spec);
      } else {
        staffEl.innerHTML = '';
      }
    }

    function clearHighlights() {
      staffEl.querySelectorAll('.vf-stavenote.as-active').forEach((n) => n.classList.remove('as-active'));
    }

    function highlightNote(noteIdx) {
      clearHighlights();
      if (noteIdx == null || noteIdx < 0) return;
      const notes = staffEl.querySelectorAll('.vf-stavenote');
      const idxs = Array.isArray(noteIdx) ? noteIdx : [noteIdx];
      idxs.forEach((i) => {
        if (notes[i]) notes[i].classList.add('as-active');
      });
    }

    function resetVisual() {
      st.playing = false;
      cardEl.classList.remove('is-playing');
      clearHighlights();
      progFill.style.width = '0%';
      playBtn.textContent = '▶ Hear it';
      playBtn.classList.remove('coral');
      playBtn.classList.add('spruce');
      statusEl.textContent = `${st.rate === 0.75 ? '0.75× slow' : '1.0× normal'} · Real grand piano`;
    }

    function setRate(r) {
      st.rate = r;
      speedBtns.forEach((b) => {
        const active = Number(b.getAttribute('data-rate')) === r;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      if (!st.playing) {
        statusEl.textContent = `${st.rate === 0.75 ? '0.75× slow' : '1.0× normal'} · Real grand piano`;
      }
    }

    function playVariant(vIdx, opts) {
      const fromPlaylist = !!(opts && opts.fromPlaylist);
      if (vIdx != null && vIdx !== st.vIdx) {
        st.vIdx = vIdx;
        varBtns.forEach((b, i) => {
          b.classList.toggle('active', i === st.vIdx);
          b.setAttribute('aria-selected', i === st.vIdx ? 'true' : 'false');
        });
        renderStaff();
        if (config.onVariantChange) config.onVariantChange(curVariant().key, st.vIdx);
      }

      if (!fromPlaylist && playlistCancel) {
        const c = playlistCancel;
        playlistCancel = null;
        c();
      }
      if (activeHandle && activeHandle !== handle) {
        activeHandle._resetVisual();
      }
      activeHandle = handle;

      const v = curVariant();
      st.playing = true;
      cardEl.classList.add('is-playing');
      playBtn.textContent = '■ Stop';
      playBtn.classList.remove('spruce');
      playBtn.classList.add('coral');
      statusEl.textContent = `Playing ${v.label} (${st.rate === 0.75 ? '0.75×' : '1.0×'})…`;

      if (config.trackEvent && !fromPlaylist) {
        const suffix = config.trackLabel || config.id || v.key;
        track(config.trackEvent, `${suffix}:${v.key}:${st.rate}x`);
      }
      if (config.onPlay) config.onPlay(v.key, st.rate);

      if (!PIANO || typeof PIANO.playSequence !== 'function') {
        resetVisual();
        return Promise.resolve(false);
      }

      return PIANO.playSequence(v.events, {
        rate: st.rate,
        onStep: (idx, ev) => {
          if (!st.playing) return;
          highlightNote(ev.noteIdx != null ? ev.noteIdx : idx);
          if (ev.label) statusEl.textContent = `♪ ${ev.label}`;
        },
        onProgress: (pct) => {
          if (!st.playing) return;
          progFill.style.width = pct.toFixed(1) + '%';
        },
        onEnd: (completed) => {
          if (activeHandle === handle) activeHandle = null;
          resetVisual();
          if (completed) {
            statusEl.textContent = `Finished · ${v.label} (${st.rate === 0.75 ? '0.75×' : '1.0×'})`;
          }
        },
      });
    }

    playBtn.onclick = () => {
      if (st.playing) {
        stopAny();
      } else {
        playVariant(st.vIdx);
      }
    };

    speedBtns.forEach((b) => {
      b.onclick = () => {
        const r = Number(b.getAttribute('data-rate')) || 1;
        const wasPlaying = st.playing;
        setRate(r);
        if (wasPlaying) playVariant(st.vIdx);
      };
    });

    varBtns.forEach((b, i) => {
      b.onclick = () => {
        playVariant(i);
      };
    });

    renderStaff();
    resetVisual();

    const handle = {
      id: config.id,
      el: cardEl,
      play: (opts) => playVariant(st.vIdx, opts),
      playVariant,
      setRate,
      stop: stopAny,
      _resetVisual: resetVisual,
    };
    return handle;
  }

  /**
   * Mount a lightweight "Play all examples" playlist bar for SEO guides with multiple cards.
   */
  function mountPlaylist(barEl, handles, opts) {
    if (!barEl || !handles || handles.length < 2) return;
    const count = handles.length;
    let running = false;
    let rate = 1;
    let runId = 0;

    barEl.innerHTML = `
      <div class="as-playlist">
        <div class="as-pl-left">
          <button type="button" class="btn spruce sm as-pl-btn">▶ Play all ${count} examples</button>
          <span class="as-pl-status">Real Salamander piano · Click any score below or listen straight through</span>
        </div>
        <div class="as-speed" role="group" aria-label="Playlist playback speed">
          <button type="button" class="as-spd-btn" data-rate="0.75" aria-pressed="false">0.75×</button>
          <button type="button" class="as-spd-btn active" data-rate="1" aria-pressed="true">1.0×</button>
        </div>
      </div>`;

    const btn = barEl.querySelector('.as-pl-btn');
    const stat = barEl.querySelector('.as-pl-status');
    const spds = Array.from(barEl.querySelectorAll('.as-spd-btn'));

    function resetBar() {
      running = false;
      btn.textContent = `▶ Play all ${count} examples`;
      btn.classList.remove('coral');
      btn.classList.add('spruce');
      stat.textContent = 'Real Salamander piano · Click any score below or listen straight through';
    }

    spds.forEach((b) => {
      b.onclick = () => {
        rate = Number(b.getAttribute('data-rate')) || 1;
        spds.forEach((x) => {
          const on = Number(x.getAttribute('data-rate')) === rate;
          x.classList.toggle('active', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        handles.forEach((h) => h && h.setRate(rate));
      };
    });

    btn.onclick = async () => {
      if (running) {
        stopAny();
        return;
      }
      stopAny();
      running = true;
      const myRun = ++runId;
      playlistCancel = () => {
        runId++;
        resetBar();
      };
      btn.textContent = '■ Stop playlist';
      btn.classList.remove('spruce');
      btn.classList.add('coral');
      track((opts && opts.trackEvent) || 'event/guide/hear-example', `play-all:${(opts && opts.page) || 'guide'}:${rate}x`);

      for (let i = 0; i < handles.length; i++) {
        if (myRun !== runId) break;
        const h = handles[i];
        if (!h) continue;
        h.setRate(rate);
        stat.textContent = `Playing example ${i + 1} of ${count} (${rate === 0.75 ? '0.75×' : '1.0×'})…`;
        try { h.el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) {}
        const ok = await h.play({ fromPlaylist: true });
        if (!ok || myRun !== runId) break;
        if (i < handles.length - 1) {
          await new Promise((r) => setTimeout(r, 380));
        }
      }
      if (myRun === runId) {
        playlistCancel = null;
        resetBar();
        stat.textContent = `Finished all ${count} examples ✓`;
      }
    };
  }

  window.TheoryAudioScore = { mountCard, mountPlaylist, stop: stopAny };
})();
