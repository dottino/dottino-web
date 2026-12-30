/* Dottino P0 Discovery Micro-Labs ("Learn by Changing One Variable")
   Built strictly on VexFlow (TheoryStaff) + Salamander Grand Piano (TheoryPiano) — zero external deps.
   Includes:
   1. mountSixNotesLab       (PDF P0-1: "Six notes, how many beats?" 5-step discovery + accent OFF twist + unseen bar)
   2. mountIntervalExplorable(PDF P0-2: Clickable prose sentence synced live with VexFlow + piano)
   3. mountTransposeExplorable(PDF P0-2: Clickable transposition prose synced live with VexFlow + piano)
   4. mountWhatIfMinorLab    (PDF P0-3: Single-variable G♮ <-> G♯ switch in 2-chord cadence & full A-minor phrase)
   5. mountMorphingMorendoLab(PDF P0-4: Continuous Dynamics + Tempo sliders with A/B compare for Morendo/Stringendo) */
(function () {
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

  function stopAll() {
    if (window.TheoryAudioScore) window.TheoryAudioScore.stop();
    else if (window.TheoryPiano) window.TheoryPiano.stop();
  }

  function highlightStaff(staffEl, noteIdx) {
    if (!staffEl) return;
    staffEl.querySelectorAll('.vf-stavenote.as-active').forEach((n) => n.classList.remove('as-active'));
    if (noteIdx == null || noteIdx < 0) return;
    const notes = staffEl.querySelectorAll('.vf-stavenote');
    const idxs = Array.isArray(noteIdx) ? noteIdx : [noteIdx];
    idxs.forEach((i) => { if (notes[i]) notes[i].classList.add('as-active'); });
  }

  // ============================================================================
  // P0-1: "Six Notes, How Many Beats?" (5-step discovery: Guess -> Regroup -> Accents ON -> Accents OFF -> Unseen Bar)
  // ============================================================================
  function mountSixNotesLab(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const evPath = (opts && opts.trackEvent) || 'event/theory/primer-play';

    const st = {
      guess: '',        // '3/4' | '6/8' | 'unsure'
      metre: 'none',    // 'none' | '3/4' | '6/8'
      accents: false,   // starts OFF for blind guess; flips ON when regrouped; user can switch OFF for the twist!
      rate: 1,
      playing: false,
      showUnseen: false,
      unseenFirst: '',
      unseenPick: '',
    };

    function render() {
      const unlocked = st.guess !== '' || st.metre !== 'none';
      const beatMarks = st.metre === '3/4'
        ? ['1', '·', '2', '·', '3', '·']
        : (st.metre === '6/8' ? ['1', '·', '·', '2', '·', '·'] : ['?', '?', '?', '?', '?', '?']);

      container.innerHTML = `
        <div class="dl-card">
          <div class="as-head">
            <div class="as-meta">
              <div class="eyebrow as-eyebrow">${zh ? '发现式微课 · 六个音，几拍？' : 'Discovery Lab · Six Notes, How Many Beats?'}</div>
              <div class="as-title">${zh ? '同样的六个八分音符，为什么一次数三拍，一次数两拍？' : 'Same 6 quavers — why 3 beats in 3/4, yet 2 beats in 6/8?'}</div>
            </div>
            <div class="as-speed" role="group" aria-label="Playback speed">
              <button type="button" class="as-spd-btn${st.rate === 0.75 ? ' active' : ''}" data-dl-rate="0.75">0.75×</button>
              <button type="button" class="as-spd-btn${st.rate === 1 ? ' active' : ''}" data-dl-rate="1">1.0×</button>
            </div>
          </div>

          <div class="as-staff score-box" id="dl6-staff"></div>
          <div class="dl-beats" aria-hidden="true">
            ${beatMarks.map((b) => `<span class="dl-beat${b !== '·' && b !== '?' ? ' strong' : ''}">${b}</span>`).join('')}
          </div>
          <div class="as-prog" aria-hidden="true"><div class="as-prog-fill" id="dl6-prog"></div></div>

          <!-- Step 1: Blind Guess -->
          <div class="dl-step">
            <div class="dl-step-lbl"><strong>01 ${zh ? '先猜' : 'Guess first'}</strong> · ${zh ? '听这六个等长、等力度的音，能确定拍号吗？' : 'Listen to 6 flat equal notes — can you tell the time signature?'}</div>
            <div class="dl-row">
              <button type="button" class="btn ${st.playing ? 'coral' : 'spruce'} sm" id="dl6-play">${st.playing ? '■ Stop' : '▶ Hear 6 notes'}</button>
              <button type="button" class="dl-chip${st.guess === '3/4' ? ' picked' : ''}" data-dl6-guess="3/4">3/4</button>
              <button type="button" class="dl-chip${st.guess === '6/8' ? ' picked' : ''}" data-dl6-guess="6/8">6/8</button>
              <button type="button" class="dl-chip${st.guess === 'unsure' ? ' ok' : ''}" data-dl6-guess="unsure">${zh ? '证据不足' : 'Not enough evidence'}</button>
            </div>
            ${st.guess ? `
              <div class="dl-fb ${st.guess === 'unsure' ? 'ok' : 'warn'}">
                ${st.guess === 'unsure'
                  ? (zh ? '✓ 判断准确！六个音高、时值、力度完全一致，本身不含拍号信息。试试在下方改分组并开关重音。' : '✓ Spot on! Six identical notes carry zero metre by themselves. Now change the beaming and toggle accents below.')
                  : (zh ? '再想一步：刚才六个音的时值、音高和力度完全相同，其实“证据不足”！现在试试改分组并体验开/关重音。' : 'Hold on — every note had identical pitch, length, and volume, so there was genuinely not enough evidence! Regroup them below to see why.')}
              </div>` : ''}
          </div>

          <!-- Steps 2-4: Regroup + Accent ON/OFF Twist -->
          <div class="dl-step${unlocked ? '' : ' is-soft'}">
            <div class="dl-step-lbl"><strong>02–04 ${zh ? '改分组 & 开关重音' : 'Regroup & Toggle Accents'}</strong> · ${zh ? '先开重音听差异，再把重音关掉切 3/4 和 6/8！' : 'Hear accents ON first, then switch accents OFF and flip 3/4 ↔ 6/8!'}</div>
            <div class="dl-row">
              <button type="button" class="as-var-btn${st.metre === '3/4' ? ' active' : ''}" data-dl6-metre="3/4">3/4 (2 + 2 + 2)</button>
              <button type="button" class="as-var-btn${st.metre === '6/8' ? ' active' : ''}" data-dl6-metre="6/8">6/8 (3 + 3)</button>
              <button type="button" class="dl-toggle${st.accents ? ' on' : ''}" id="dl6-acc" aria-pressed="${st.accents}">
                ${st.accents ? (zh ? '教学重音：开' : 'Teaching accents: ON') : (zh ? '教学重音：关（纯等力）' : 'Teaching accents: OFF (equal)')}
              </button>
            </div>
            <div class="as-status" id="dl6-status" style="margin-top:4px">
              ${st.metre === 'none'
                ? (zh ? '点击 3/4 或 6/8 重新连符杠并试听' : 'Pick 3/4 or 6/8 to re-beam the exact same 6 notes')
                : (!st.accents
                  ? (zh ? '✦ 关键发现：关掉重音后，3/4 与 6/8 声音完全一致——区别在于拍子组织（记谱分组）！' : '✦ Key discovery: with accents OFF, 3/4 and 6/8 sound 100% identical — metre is how beats are managed! — Basso: “Same notes. Different management.”')
                  : (st.metre === '3/4'
                    ? (zh ? '3/4：3 拍 × 每拍 2 音（重音示范 1, 3, 5）——试着关掉重音再切一次' : '3/4: 3 beats of 2 quavers (demo accents on 1, 3, 5) — now try switching accents OFF!')
                    : (zh ? '6/8：2 大拍 × 每拍 3 音（重音示范 1, 4）——试着关掉重音再切一次' : '6/8: 2 broad beats of 3 quavers (demo accents on 1, 4) — now try switching accents OFF!')))}
            </div>
          </div>

          <!-- Step 5: Unseen Transfer Bar (Silent, No Hints) -->
          <div class="dl-step">
            <div class="dl-row" style="justify-content:space-between">
              <div class="dl-step-lbl" style="margin:0"><strong>05 ${zh ? '换谱独立做（关声无提示）' : 'Unseen Transfer Check (silent)'}</strong></div>
              <button type="button" class="btn outline sm" id="dl6-unseen-toggle">${st.showUnseen ? (zh ? '收起' : 'Hide') : (zh ? '挑战陌生小节 →' : 'Try unseen bar →')}</button>
            </div>
            ${st.showUnseen ? `
              <div style="margin-top:8px">
                <div class="as-staff score-box" id="dl6-unseen-staff"></div>
                <div style="font-size:13.5px;font-weight:700;margin:6px 0">${zh ? '不听声音：这一小节是 3/4 还是 6/8？第二拍从哪开始？' : 'Silent check: Is this bar 3/4 or 6/8, and where does Beat 2 begin?'}</div>
                <div class="dl-row">
                  <button type="button" class="dl-chip${st.unseenPick === '3/4' ? ' picked' : ''}" data-dl6-u="3/4">3/4 (Beat 2 at the rest)</button>
                  <button type="button" class="dl-chip${st.unseenPick === '6/8' ? ' ok' : ''}" data-dl6-u="6/8">6/8 (Beat 2 at the 2nd beamed group)</button>
                </div>
                ${st.unseenPick ? `
                  <div class="dl-fb ${st.unseenPick === '6/8' ? 'ok' : 'warn'}">
                    ${st.unseenPick === '6/8'
                      ? (st.unseenFirst === '6/8'
                        ? (zh ? '✓ 首次独立答对！前半小节「四分+八分 = 3 个八分音符（第1大拍）」，后半小节「八分休止+两个八分 = 3 个八分音符（第2大拍）」，标准 6/8。' : '✓ Independent First-Try! Beat 1 = crotchet + quaver (3 quavers); Beat 2 starts right at the quaver rest + two quavers (3 quavers) → 6/8.')
                        : (zh ? '✓ 订正完成（练习记录，不计首次独立）：前 3 个八分单位为第 1 大拍，第 4 个八分单位起为第 2 大拍。' : '✓ Corrected (Practice · not first-try): First 3 quaver units = Beat 1; Beat 2 starts at the quaver rest (unit 4) → 6/8.'))
                      : (zh ? '再数拍组边界：前半段「四分+八分」共 3 个八分音符，已经跨过 3/4 的第 1 拍（2 个八分）——请改选正确分组。' : 'Check the beaming boundary: crotchet + quaver = 3 quavers (one compound beat), which would break 3/4’s 2-quaver beat! Try again.')}
                  </div>` : ''}
              </div>` : ''}
          </div>
        </div>`;

      // Render main 6-note VexFlow staff
      const staffEl = container.querySelector('#dl6-staff');
      const sixNotes = Array.from({ length: 6 }, () => ({ keys: ['a/4'], dur: '8' }));
      const spec = {
        clef: 'treble',
        timeSig: st.metre === 'none' ? undefined : st.metre,
        scale: 1.16,
        barWidth: 260,
        height: 112,
        notes: sixNotes,
        beams: st.metre === '3/4' ? [[0, 1], [2, 3], [4, 5]] : (st.metre === '6/8' ? [[0, 2], [3, 5]] : []),
      };
      if (STAFF) STAFF.renderScore(staffEl, spec);

      if (st.showUnseen && STAFF) {
        const uEl = container.querySelector('#dl6-unseen-staff');
        STAFF.renderScore(uEl, {
          clef: 'treble', scale: 1.12, barWidth: 280, height: 112,
          notes: [
            { keys: ['g/4'], dur: 'q' }, { keys: ['a/4'], dur: '8' },
            { keys: ['b/4'], dur: '8r' }, { keys: ['b/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
          ],
          beams: [[3, 4]],
        });
      }

      // Bind controls
      container.querySelectorAll('[data-dl-rate]').forEach((b) => {
        b.onclick = () => { st.rate = Number(b.getAttribute('data-dl-rate')) || 1; render(); };
      });
      container.querySelectorAll('[data-dl6-guess]').forEach((b) => {
        b.onclick = () => {
          st.guess = b.getAttribute('data-dl6-guess');
          track(evPath, 'six-notes:guess:' + st.guess);
          render();
        };
      });
      container.querySelectorAll('[data-dl6-metre]').forEach((b) => {
        b.onclick = () => {
          const prev = st.metre;
          st.metre = b.getAttribute('data-dl6-metre');
          if (prev === 'none') st.accents = true;
          stopAll();
          st.playing = false;
          render();
          playSix();
        };
      });
      const accBtn = container.querySelector('#dl6-acc');
      if (accBtn) {
        accBtn.onclick = () => {
          st.accents = !st.accents;
          stopAll();
          st.playing = false;
          render();
          if (st.metre !== 'none') playSix();
        };
      }
      const playBtn = container.querySelector('#dl6-play');
      if (playBtn) {
        playBtn.onclick = () => {
          if (st.playing) { stopAll(); st.playing = false; render(); }
          else playSix();
        };
      }
      const uTog = container.querySelector('#dl6-unseen-toggle');
      if (uTog) {
        uTog.onclick = () => { stopAll(); st.playing = false; st.showUnseen = !st.showUnseen; render(); };
      }
      container.querySelectorAll('[data-dl6-u]').forEach((b) => {
        b.onclick = () => {
          const val = b.getAttribute('data-dl6-u');
          if (!st.unseenFirst) st.unseenFirst = val;
          st.unseenPick = val;
          track(evPath, 'six-notes:unseen:' + (val === '6/8' ? (st.unseenFirst === '6/8' ? 'first-try' : 'practice') : 'wrong'));
          render();
        };
      });
    }

    function playSix() {
      if (!PIANO || !PIANO.playSequence) return;
      stopAll();
      st.playing = true;
      render();
      const staffEl = container.querySelector('#dl6-staff');
      const progEl = container.querySelector('#dl6-prog');
      const statusEl = container.querySelector('#dl6-status');
      track(evPath, `six-notes:play:${st.metre}:acc-${st.accents ? 'on' : 'off'}:${st.rate}x`);

      const strongIdxs = !st.accents ? [] : (st.metre === '3/4' ? [0, 2, 4] : (st.metre === '6/8' ? [0, 3] : []));
      const events = Array.from({ length: 6 }, (_, i) => {
        const isStrong = strongIdxs.includes(i);
        return {
          midis: [69], // identical pitch A4!
          dur: 0.28,
          vel: isStrong ? 0.90 : 0.56,
          noteIdx: i,
          label: !st.accents
            ? `Note ${i + 1} (identical volume & length)`
            : (isStrong ? `Beat accent · Note ${i + 1}` : `Subdivision · Note ${i + 1}`),
        };
      });

      PIANO.playSequence(events, {
        rate: st.rate,
        onStep: (idx, ev) => {
          if (!st.playing) return;
          highlightStaff(staffEl, idx);
          if (statusEl && ev.label) statusEl.textContent = '♪ ' + ev.label;
        },
        onProgress: (pct) => { if (st.playing && progEl) progEl.style.width = pct.toFixed(1) + '%'; },
        onEnd: () => {
          st.playing = false;
          render();
        },
      });
    }

    render();
  }

  // ============================================================================
  // P0-2A: Explorable Explanation — Intervals (Clickable Prose + Live Score + Piano)
  // ============================================================================
  function mountIntervalExplorable(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const evPath = (opts && opts.trackEvent) || 'event/theory/primer-play';

    const ROOTS = [
      { key: 'c/4', name: 'C', midi: 60, letterIdx: 0 },
      { key: 'd/4', name: 'D', midi: 62, letterIdx: 1 },
      { key: 'f/4', name: 'F', midi: 65, letterIdx: 3 },
      { key: 'g/4', name: 'G', midi: 67, letterIdx: 4 },
    ];
    const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
    const BASE_SEMI = [0, 2, 4, 5, 7, 9, 11];
    const SIZES = [
      { key: '3rd', label: 'third', letters: 3, majSemi: 4, minSemi: 3, octAdd: 0 },
      { key: '6th', label: 'sixth', letters: 6, majSemi: 9, minSemi: 8, octAdd: 0 },
      { key: '10th', label: 'compound 10th', letters: 10, majSemi: 16, minSemi: 15, octAdd: 1 },
    ];

    const st = { qual: 'major', sizeIdx: 0, rootIdx: 0, rate: 1, playing: false };

    function compute() {
      const r = ROOTS[st.rootIdx];
      const sz = SIZES[st.sizeIdx];
      const semi = st.qual === 'major' ? sz.majSemi : sz.minSemi;
      const targetMidi = r.midi + semi;
      const stepSteps = (sz.letters - 1);
      const totalIdx = r.letterIdx + stepSteps;
      const lIdx = totalIdx % 7;
      const oct = 4 + Math.floor(totalIdx / 7);
      const natMidi = (oct + 1) * 12 + BASE_SEMI[lIdx];
      const diff = targetMidi - natMidi;
      const acc = diff === 1 ? '#' : (diff === -1 ? 'b' : '');
      const dispAcc = diff === 1 ? '♯' : (diff === -1 ? '♭' : '');
      const targetKey = `${LETTERS[lIdx]}${acc}/${oct}`;
      const targetName = `${LETTERS[lIdx].toUpperCase()}${dispAcc}${sz.octAdd ? oct : ''}`;
      return { root: r, sz, semi, targetMidi, targetKey, targetName, oct };
    }

    function render() {
      const d = compute();
      const lowerKey = d.sz.octAdd ? d.root.key.replace('/4', '/3') : d.root.key;
      const upperKey = d.sz.octAdd ? d.targetKey.replace(/\/\d$/, (m) => '/' + (Number(m.slice(1)) - 1)) : d.targetKey;
      const lowerMidi = d.sz.octAdd ? d.root.midi - 12 : d.root.midi;
      const upperMidi = d.sz.octAdd ? d.targetMidi - 12 : d.targetMidi;

      container.innerHTML = `
        <div class="dl-card">
          <div class="as-head">
            <div class="as-meta">
              <div class="eyebrow as-eyebrow">${zh ? '可操作正文 · 点击带下划线词语即时改谱' : 'Explorable Explanation · Click Any Underlined Word'}</div>
            </div>
            <div class="as-speed">
              <button type="button" class="as-spd-btn${st.rate === 0.75 ? ' active' : ''}" data-ie-rate="0.75">0.75×</button>
              <button type="button" class="as-spd-btn${st.rate === 1 ? ' active' : ''}" data-ie-rate="1">1.0×</button>
            </div>
          </div>

          <p class="dl-prose">
            A <button type="button" class="dl-token" id="ie-qual" title="Click to toggle major / minor">${st.qual}</button>
            <button type="button" class="dl-token" id="ie-size" title="Click to cycle 3rd / 6th / compound 10th">${d.sz.label}</button>
            above <button type="button" class="dl-token" id="ie-root" title="Click to cycle starting note">${d.root.name}</button>
            is <strong class="dl-out">${esc(d.targetName)}</strong>, spanning
            <strong class="dl-out tnum">${d.semi} semitones</strong>
            <span class="dl-muted">(${d.sz.letters} letters${d.sz.octAdd ? ' · 3 + 7 = 10th' : ''})</span>.
          </p>
          ${zh ? `<div style="font-size:13px;color:var(--muted)">点击上方绿色虚线词切换「大小性质 / 度数 / 起始音」，谱面、音名、半音数与钢琴声同步更新。</div>` : ''}

          <div class="as-staff score-box" id="ie-staff"></div>
          <div class="as-prog"><div class="as-prog-fill" id="ie-prog"></div></div>
          <div class="as-foot">
            <button type="button" class="btn ${st.playing ? 'coral' : 'spruce'} sm" id="ie-play">${st.playing ? '■ Stop' : '▶ Hear interval'}</button>
            <span class="as-status" id="ie-status">Notice: changing Major ↔ Minor shifts 1 semitone while keeping the letter count!</span>
          </div>
        </div>`;

      const staffEl = container.querySelector('#ie-staff');
      if (STAFF) {
        STAFF.renderScore(staffEl, {
          clef: d.sz.octAdd ? 'bass' : 'treble',
          scale: 1.18,
          barWidth: 250,
          height: 122,
          notes: [
            { keys: [lowerKey], dur: 'q', label: d.root.name },
            { keys: [upperKey], dur: 'q', color: '#1E7F5C', label: d.targetName },
            { keys: [lowerKey, upperKey], dur: 'h', color: '#103F35', label: `${st.qual === 'major' ? 'Maj' : 'Min'} ${d.sz.key}` },
          ],
        });
      }

      const playNow = () => {
        if (!PIANO || !PIANO.playSequence) return;
        stopAll();
        st.playing = true;
        render();
        const sEl = container.querySelector('#ie-staff');
        const pEl = container.querySelector('#ie-prog');
        const stEl = container.querySelector('#ie-status');
        track(evPath, `explorable-interval:${st.qual}-${d.sz.key}-${d.root.name}`);
        PIANO.playSequence([
          { midis: [lowerMidi], dur: 0.45, noteIdx: 0, label: `Lower note · ${d.root.name}` },
          { midis: [upperMidi], dur: 0.50, noteIdx: 1, label: `Upper note · ${d.targetName} (${d.semi} semitones)` },
          { midis: [lowerMidi, upperMidi], dur: 1.05, noteIdx: 2, label: `${st.qual} ${d.sz.label} together` },
        ], {
          rate: st.rate,
          onStep: (idx, ev) => { if (st.playing) { highlightStaff(sEl, idx); if (stEl) stEl.textContent = '♪ ' + ev.label; } },
          onProgress: (pct) => { if (st.playing && pEl) pEl.style.width = pct.toFixed(1) + '%'; },
          onEnd: () => { st.playing = false; render(); },
        });
      };

      container.querySelector('#ie-qual').onclick = () => { st.qual = st.qual === 'major' ? 'minor' : 'major'; playNow(); };
      container.querySelector('#ie-size').onclick = () => { st.sizeIdx = (st.sizeIdx + 1) % SIZES.length; playNow(); };
      container.querySelector('#ie-root').onclick = () => { st.rootIdx = (st.rootIdx + 1) % ROOTS.length; playNow(); };
      container.querySelectorAll('[data-ie-rate]').forEach((b) => {
        b.onclick = () => { st.rate = Number(b.getAttribute('data-ie-rate')) || 1; render(); };
      });
      container.querySelector('#ie-play').onclick = () => {
        if (st.playing) { stopAll(); st.playing = false; render(); } else playNow();
      };
    }

    render();
  }

  // ============================================================================
  // P0-2B: Explorable Explanation — Transposition (for /guides/abrsm-grade-5-transposition/)
  // ============================================================================
  function mountTransposeExplorable(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const evPath = (opts && opts.trackEvent) || 'event/guide/hear-example';

    const INSTS = [
      { name: 'Clarinet in B♭', rule: 'down a Major 2nd (2 semitones)', shift: -2, letters: -1 },
      { name: 'Clarinet in A', rule: 'down a Minor 3rd (3 semitones)', shift: -3, letters: -2 },
      { name: 'Horn in F', rule: 'down a Perfect 5th (7 semitones)', shift: -7, letters: -4 },
    ];
    const WRITTEN = [
      { name: 'C4', key: 'c/4', midi: 60, lIdx: 0, oct: 4 },
      { name: 'G4', key: 'g/4', midi: 67, lIdx: 4, oct: 4 },
      { name: 'D5', key: 'd/5', midi: 74, lIdx: 1, oct: 5 },
    ];
    const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
    const BASE_SEMI = [0, 2, 4, 5, 7, 9, 11];
    const st = { instIdx: 0, wrIdx: 0, rate: 1, playing: false };

    function compute() {
      const inst = INSTS[st.instIdx];
      const wr = WRITTEN[st.wrIdx];
      const sMidi = wr.midi + inst.shift;
      const totalL = (wr.oct * 7 + wr.lIdx) + inst.letters;
      const sOct = Math.floor(totalL / 7);
      const sLIdx = ((totalL % 7) + 7) % 7;
      const natMidi = (sOct + 1) * 12 + BASE_SEMI[sLIdx];
      const diff = sMidi - natMidi;
      const acc = diff === 1 ? '#' : (diff === -1 ? 'b' : '');
      const dispAcc = diff === 1 ? '♯' : (diff === -1 ? '♭' : '');
      return {
        inst, wr, sMidi,
        sKey: `${LETTERS[sLIdx]}${acc}/${sOct}`,
        sName: `${LETTERS[sLIdx].toUpperCase()}${dispAcc}${sOct}`,
      };
    }

    function render() {
      const d = compute();
      container.innerHTML = `
        <div class="dl-card">
          <div class="as-head">
            <div class="as-meta">
              <div class="eyebrow as-eyebrow">Explorable Sentence · Click Instrument or Written Note</div>
            </div>
            <div class="as-speed">
              <button type="button" class="as-spd-btn${st.rate === 0.75 ? ' active' : ''}" data-te-rate="0.75">0.75×</button>
              <button type="button" class="as-spd-btn${st.rate === 1 ? ' active' : ''}" data-te-rate="1">1.0×</button>
            </div>
          </div>
          <p class="dl-prose">
            A <button type="button" class="dl-token" id="te-inst">${d.inst.name}</button>
            reading <button type="button" class="dl-token" id="te-wr">Written ${d.wr.name}</button>
            actually sounds <strong class="dl-out">${esc(d.sName)}</strong> — moving
            <strong class="dl-out">${d.inst.rule}</strong>.
          </p>
          <div class="as-staff score-box" id="te-staff"></div>
          <div class="as-prog"><div class="as-prog-fill" id="te-prog"></div></div>
          <div class="as-foot">
            <button type="button" class="btn ${st.playing ? 'coral' : 'spruce'} sm" id="te-play">${st.playing ? '■ Stop' : '▶ Hear Written → Sounding'}</button>
            <span class="as-status" id="te-status">Every click updates spelling, staff &amp; piano pitch together.</span>
          </div>
        </div>`;

      const staffEl = container.querySelector('#te-staff');
      if (STAFF) {
        STAFF.renderScore(staffEl, {
          clef: 'treble', scale: 1.18, barWidth: 280, height: 144,
          notes: [
            { keys: [d.wr.key], dur: 'h', label: `Written ${d.wr.name}` },
            { keys: [d.sKey], dur: 'h', color: '#1E7F5C', label: `Sounds ${d.sName}` },
          ],
        });
      }

      const playNow = () => {
        if (!PIANO || !PIANO.playSequence) return;
        stopAll();
        st.playing = true;
        render();
        const sEl = container.querySelector('#te-staff');
        const pEl = container.querySelector('#te-prog');
        const stEl = container.querySelector('#te-status');
        track(evPath, `explorable-transpose:${d.inst.name}:${d.wr.name}`);
        PIANO.playSequence([
          { midis: [d.wr.midi], dur: 0.65, noteIdx: 0, label: `Written ${d.wr.name}` },
          { midis: [d.sMidi], dur: 1.00, noteIdx: 1, label: `Sounds ${d.sName} (${d.inst.rule})` },
        ], {
          rate: st.rate,
          onStep: (idx, ev) => { if (st.playing) { highlightStaff(sEl, idx); if (stEl) stEl.textContent = '♪ ' + ev.label; } },
          onProgress: (pct) => { if (st.playing && pEl) pEl.style.width = pct.toFixed(1) + '%'; },
          onEnd: () => { st.playing = false; render(); },
        });
      };

      container.querySelector('#te-inst').onclick = () => { st.instIdx = (st.instIdx + 1) % INSTS.length; playNow(); };
      container.querySelector('#te-wr').onclick = () => { st.wrIdx = (st.wrIdx + 1) % WRITTEN.length; playNow(); };
      container.querySelectorAll('[data-te-rate]').forEach((b) => {
        b.onclick = () => { st.rate = Number(b.getAttribute('data-te-rate')) || 1; render(); };
      });
      container.querySelector('#te-play').onclick = () => {
        if (st.playing) { stopAll(); st.playing = false; render(); } else playNow();
      };
    }

    render();
  }

  // ============================================================================
  // P0-3: "What If I Change Just One Note?" (G♮ <-> G♯ in A Minor Cadence vs Full Phrase)
  // ============================================================================
  function mountWhatIfMinorLab(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const evPath = (opts && opts.trackEvent) || 'event/theory/primer-play';

    const st = { raised: true, scope: 'cadence', rate: 1, playing: false, pick: '' };

    function render() {
      const gLabel = st.raised ? 'G♯' : 'G♮';
      container.innerHTML = `
        <div class="dl-card">
          <div class="as-head">
            <div class="as-meta">
              <div class="eyebrow as-eyebrow">${zh ? '单变量对照 · 如果只改这一个音呢？' : 'What If? · Change Only the 7th Degree'}</div>
              <div class="as-title">${zh ? '固定低音、节奏与主和弦，只开关 G 的升号' : 'Keep bass, rhythm & tonic fixed — toggle only G♮ ↔ G♯'}</div>
            </div>
            <div class="as-speed">
              <button type="button" class="as-spd-btn${st.rate === 0.75 ? ' active' : ''}" data-wi-rate="0.75">0.75×</button>
              <button type="button" class="as-spd-btn${st.rate === 1 ? ' active' : ''}" data-wi-rate="1">1.0×</button>
            </div>
          </div>

          <div class="dl-row">
            <button type="button" class="as-var-btn${!st.raised ? ' active' : ''}" data-wi-g="nat">A · Natural G♮ (E–G–B → A–C–E)</button>
            <button type="button" class="as-var-btn${st.raised ? ' active' : ''}" data-wi-g="sharp">B · Raised G♯ (E–G♯–B → A–C–E)</button>
          </div>
          <div class="dl-row" style="margin-top:-2px">
            <button type="button" class="dl-chip${st.scope === 'cadence' ? ' ok' : ''}" data-wi-scope="cadence">${zh ? '只听最后两和弦' : 'Cadence only (2 chords)'}</button>
            <button type="button" class="dl-chip${st.scope === 'phrase' ? ' ok' : ''}" data-wi-scope="phrase">${zh ? '放回完整 A 小调乐句' : 'In full A minor phrase'}</button>
          </div>

          <div class="as-staff score-box" id="wi-staff"></div>
          <div class="as-prog"><div class="as-prog-fill" id="wi-prog"></div></div>
          <div class="as-foot">
            <button type="button" class="btn ${st.playing ? 'coral' : 'spruce'} sm" id="wi-play">${st.playing ? '■ Stop' : '▶ Hear ' + (st.raised ? 'G♯ (Raised 7th)' : 'G♮ (Natural 7th)')}</button>
            <span class="as-status" id="wi-status">
              ${st.raised
                ? (zh ? 'G♯ → A 相距半音：属和弦变大三和弦，形成强烈导音趋向！' : 'G♯ → A is a semitone: turns v into a Major V chord pulling strongly home!')
                : (zh ? 'G♮ → A 相距全音：属和弦为小三和弦，收束感更柔和、缺少导音牵引。' : 'G♮ → A is a whole tone: softer modal close without the leading-note pull.')}
            </span>
          </div>
        </div>`;

      const staffEl = container.querySelector('#wi-staff');
      if (STAFF) {
        const gNoteKey = st.raised ? 'g#/4' : 'gn/4';
        const gColor = st.raised ? '#1E7F5C' : '#8A5A2B';
        const chord1 = { keys: ['e/4', gNoteKey, 'b/4'], dur: 'h', keyColors: [null, gColor, null], label: st.raised ? 'V (E maj)' : 'v (E min)' };
        const chord2 = { keys: ['e/4', 'a/4', 'c/5'], dur: 'h', label: 'i (A min)' };
        const notes = st.scope === 'phrase'
          ? [
            { keys: ['e/4', 'a/4', 'c/5'], dur: 'q', label: 'i' },
            { keys: ['f/4', 'a/4', 'd/5'], dur: 'q', label: 'iv' },
            Object.assign({}, chord1, { dur: 'q' }),
            Object.assign({}, chord2, { dur: 'q' }),
          ]
          : [chord1, chord2];
        STAFF.renderScore(staffEl, { clef: 'treble', scale: 1.16, barWidth: 265, height: 120, notes });
      }

      const playNow = () => {
        if (!PIANO || !PIANO.playSequence) return;
        stopAll();
        st.playing = true;
        render();
        const sEl = container.querySelector('#wi-staff');
        const pEl = container.querySelector('#wi-prog');
        const stEl = container.querySelector('#wi-status');
        track(evPath, `what-if-minor:${st.raised ? 'g-sharp' : 'g-nat'}:${st.scope}`);
        const domChord = st.raised ? [52, 64, 68, 71] : [52, 64, 67, 71];
        const tonChord = [45, 64, 69, 72];
        const events = st.scope === 'phrase'
          ? [
            { midis: [45, 64, 69, 72], dur: 0.65, noteIdx: 0, label: 'Tonic · A minor (i)' },
            { midis: [50, 65, 69, 74], dur: 0.65, noteIdx: 1, label: 'Subdominant · D minor (iv)' },
            { midis: domChord, dur: 0.80, noteIdx: 2, label: st.raised ? 'Dominant V (G♯ raised 7th!)' : 'Minor dominant v (G♮ natural)' },
            { midis: tonChord, dur: 1.25, noteIdx: 3, label: st.raised ? 'Resolved to A minor (strong pull!)' : 'Resolved to A minor (softer modal close)' },
          ]
          : [
            { midis: domChord, dur: 0.88, noteIdx: 0, label: st.raised ? 'E Major · E–G♯–B (semitone to A)' : 'E Minor · E–G♮–B (whole tone to A)' },
            { midis: tonChord, dur: 1.30, noteIdx: 1, label: 'A Minor · A–C–E (Tonic)' },
          ];
        PIANO.playSequence(events, {
          rate: st.rate,
          onStep: (idx, ev) => { if (st.playing) { highlightStaff(sEl, idx); if (stEl) stEl.textContent = '♪ ' + ev.label; } },
          onProgress: (pct) => { if (st.playing && pEl) pEl.style.width = pct.toFixed(1) + '%'; },
          onEnd: () => { st.playing = false; render(); },
        });
      };

      container.querySelectorAll('[data-wi-g]').forEach((b) => {
        b.onclick = () => { st.raised = b.getAttribute('data-wi-g') === 'sharp'; playNow(); };
      });
      container.querySelectorAll('[data-wi-scope]').forEach((b) => {
        b.onclick = () => { st.scope = b.getAttribute('data-wi-scope'); playNow(); };
      });
      container.querySelectorAll('[data-wi-rate]').forEach((b) => {
        b.onclick = () => { st.rate = Number(b.getAttribute('data-wi-rate')) || 1; render(); };
      });
      container.querySelector('#wi-play').onclick = () => {
        if (st.playing) { stopAll(); st.playing = false; render(); } else playNow();
      };
    }

    render();
  }

  // ============================================================================
  // P0-4: Morphing Music — Continuous Dynamics + Tempo Sliders (Morendo / Stringendo)
  // ============================================================================
  function mountMorphingMorendoLab(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const evPath = (opts && opts.trackEvent) || 'event/theory/primer-play';

    // dynFade: -100 (dying away) .. 0 (steady) .. +60 (crescendo)
    // tempoDrift: -100 (slowing / rall.) .. 0 (steady) .. +80 (accelerating / stringendo)
    const st = { dyn: -80, tempo: -75, playing: false, savedA: null };
    const LINE = [69, 67, 65, 64, 62, 60];

    function classify(dyn, tempo) {
      if (dyn <= -45 && tempo <= -40) return zh ? '✦ 已接近 Morendo（渐弱且渐慢，逐渐消逝）' : '✦ Close to Morendo (dying away — softer AND slower!)';
      if (dyn <= -45 && Math.abs(tempo) < 40) return zh ? '更像 Diminuendo（仅渐弱，速度没慢下来）' : 'Sounds like Diminuendo (softer only — try slowing Tempo too!)';
      if (tempo <= -40 && Math.abs(dyn) < 45) return zh ? '更像 Rallentando（仅渐慢，力度未消退）' : 'Sounds like Rallentando (slower only — try fading Dynamics too!)';
      if (tempo >= 40) return zh ? '✦ 接近 Stringendo（加速紧迫推进）' : '✦ Close to Stringendo (pressing faster with urgency!)';
      return zh ? '平稳演奏（Plain · 匀速恒力）' : 'Plain steady playback (neutral tempo & dynamics)';
    }

    function buildEvents(dyn, tempo) {
      return LINE.map((m, i) => {
        const tFrac = i / (LINE.length - 1);
        const vel = Math.max(0.16, Math.min(0.92, 0.72 + (dyn / 100) * 0.56 * tFrac));
        const dur = Math.max(0.16, Math.min(0.92, 0.34 * (1 - (tempo / 100) * 0.58 * tFrac)));
        return {
          midis: [m],
          dur: i === LINE.length - 1 ? dur * 1.6 : dur,
          gap: dur,
          vel,
          noteIdx: i,
          label: `Note ${i + 1} · vel ${Math.round(vel * 100)}% · step ${Math.round(dur * 1000)}ms`,
        };
      });
    }

    function render() {
      container.innerHTML = `
        <div class="dl-card">
          <div class="as-head">
            <div class="as-meta">
              <div class="eyebrow as-eyebrow">${zh ? '连续演奏参数 · 亲手“捏”出 Morendo' : 'Morphing Music · Shape Morendo Yourself'}</div>
              <div class="as-title">${zh ? '先只拖力度，再叠加渐慢，听听哪一种才是“逐渐消逝”' : 'Drag Dynamics alone, then add Tempo slowing — hear the difference'}</div>
            </div>
          </div>

          <div class="as-staff score-box" id="mm-staff"></div>
          <div class="as-prog"><div class="as-prog-fill" id="mm-prog"></div></div>

          <div class="dl-sliders">
            <label class="dl-slider-row">
              <span><strong>${zh ? '力度变化' : 'Dynamics'}</strong> <small class="tnum">${st.dyn > 0 ? '+' : ''}${st.dyn}%</small></span>
              <input type="range" id="mm-dyn" min="-100" max="60" step="5" value="${st.dyn}">
              <div class="dl-scale-lbl"><span>${zh ? '渐弱消逝' : 'Fade out'}</span><span>${zh ? '平稳' : 'Steady'}</span><span>${zh ? '渐强' : 'Cresc.'}</span></div>
            </label>
            <label class="dl-slider-row">
              <span><strong>${zh ? '速度变化' : 'Tempo'}</strong> <small class="tnum">${st.tempo > 0 ? '+' : ''}${st.tempo}%</small></span>
              <input type="range" id="mm-tempo" min="-100" max="80" step="5" value="${st.tempo}">
              <div class="dl-scale-lbl"><span>${zh ? '渐慢' : 'Slow down'}</span><span>${zh ? '原速' : 'Steady'}</span><span>${zh ? '渐快' : 'Faster'}</span></div>
            </label>
          </div>

          <div class="dl-row">
            <button type="button" class="btn ${st.playing ? 'coral' : 'spruce'} sm" id="mm-play">${st.playing ? '■ Stop' : '▶ Hear my version'}</button>
            <button type="button" class="dl-chip" data-mm-pre="plain">Plain</button>
            <button type="button" class="dl-chip" data-mm-pre="dim">Diminuendo</button>
            <button type="button" class="dl-chip" data-mm-pre="morendo">Morendo</button>
            <button type="button" class="dl-chip" data-mm-pre="stringendo">Stringendo</button>
            <button type="button" class="btn outline sm" id="mm-save">${st.savedA ? (zh ? '重听已存 A' : 'Replay Saved A') : (zh ? '存为对比 A' : 'Save as A')}</button>
          </div>
          <div class="as-status" id="mm-status">${classify(st.dyn, st.tempo)}</div>
        </div>`;

      const staffEl = container.querySelector('#mm-staff');
      if (STAFF) {
        STAFF.renderScore(staffEl, {
          clef: 'treble', scale: 1.08, barWidth: 265, height: 112,
          notes: [
            { keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' },
            { keys: ['e/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['c/4'], dur: 'q' },
          ],
        });
      }

      const playCfg = (dyn, tempo, tag) => {
        if (!PIANO || !PIANO.playSequence) return;
        stopAll();
        st.playing = true;
        render();
        const sEl = container.querySelector('#mm-staff');
        const pEl = container.querySelector('#mm-prog');
        const stEl = container.querySelector('#mm-status');
        track(evPath, `morphing:${tag}:d${dyn}:t${tempo}`);
        PIANO.playSequence(buildEvents(dyn, tempo), {
          rate: 1,
          onStep: (idx, ev) => { if (st.playing) { highlightStaff(sEl, idx); if (stEl) stEl.textContent = '♪ ' + ev.label; } },
          onProgress: (pct) => { if (st.playing && pEl) pEl.style.width = pct.toFixed(1) + '%'; },
          onEnd: () => { st.playing = false; render(); },
        });
      };

      const dynIn = container.querySelector('#mm-dyn');
      const tmpIn = container.querySelector('#mm-tempo');
      dynIn.oninput = () => {
        st.dyn = Number(dynIn.value);
        container.querySelector('#mm-status').textContent = classify(st.dyn, st.tempo);
        dynIn.previousElementSibling.querySelector('small').textContent = `${st.dyn > 0 ? '+' : ''}${st.dyn}%`;
      };
      tmpIn.oninput = () => {
        st.tempo = Number(tmpIn.value);
        container.querySelector('#mm-status').textContent = classify(st.dyn, st.tempo);
        tmpIn.previousElementSibling.querySelector('small').textContent = `${st.tempo > 0 ? '+' : ''}${st.tempo}%`;
      };
      container.querySelector('#mm-play').onclick = () => {
        if (st.playing) { stopAll(); st.playing = false; render(); } else playCfg(st.dyn, st.tempo, 'custom');
      };
      container.querySelectorAll('[data-mm-pre]').forEach((b) => {
        b.onclick = () => {
          const p = b.getAttribute('data-mm-pre');
          if (p === 'plain') { st.dyn = 0; st.tempo = 0; }
          else if (p === 'dim') { st.dyn = -80; st.tempo = 0; }
          else if (p === 'morendo') { st.dyn = -85; st.tempo = -80; }
          else if (p === 'stringendo') { st.dyn = 35; st.tempo = 70; }
          playCfg(st.dyn, st.tempo, p);
        };
      });
      container.querySelector('#mm-save').onclick = () => {
        if (!st.savedA) {
          st.savedA = { dyn: st.dyn, tempo: st.tempo };
          render();
          const stEl = container.querySelector('#mm-status');
          if (stEl) stEl.textContent = zh ? `✓ 已保存版本 A（力度 ${st.dyn}% / 速度 ${st.tempo}%），现在拖动滑块调出版本 B 对比！` : `✓ Saved Version A (Dyn ${st.dyn}%, Tempo ${st.tempo}%). Now move sliders and compare!`;
        } else {
          playCfg(st.savedA.dyn, st.savedA.tempo, 'saved-a');
        }
      };
    }

    render();
  }

  window.TheoryDiscovery = {
    mountSixNotesLab,
    mountIntervalExplorable,
    mountTransposeExplorable,
    mountWhatIfMinorLab,
    mountMorphingMorendoLab,
  };
})();
