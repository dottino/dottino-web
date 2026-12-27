/* Dottino · ABRSM Grade 5 Theory · Interactive Staff & Piano Lab Engine
   Powers:
   1. Redesigned Hero Signature Challenge (C–F# -> C–Gb hands-on Alto-clef rewrite + Mini-Piano + Unseen Check)
   2. All 7 Syllabus Sections' True Hands-On Musical Operations (zero pre-labeled "Fix ✓" answer buttons!)
   3. Unseen Transfer Check widget to verify independent mastery separately from viewed demos. */
(function () {
  'use strict';

  const LETTERS = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  const NAT_SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
  const ACC_OFF = { bb: -2, b: -1, '': 0, n: 0, '#': 1, '##': 2 };
  const ACC_DISP = { bb: '𝄫', b: '♭', '': '', n: '♮', '#': '♯', '##': '𝄪' };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function noteToMidi(letter, oct, acc) {
    const base = (oct + 1) * 12 + NAT_SEMI[letter.toLowerCase()];
    return base + (ACC_OFF[acc || ''] || 0);
  }

  function stepNote(letter, oct, delta) {
    const idx = oct * 7 + LETTERS.indexOf(letter.toLowerCase()) + delta;
    const newOct = Math.floor(idx / 7);
    const newLetter = LETTERS[((idx % 7) + 7) % 7];
    return { letter: newLetter, oct: newOct };
  }

  function fmtNote(letter, oct, acc) {
    return letter.toUpperCase() + (ACC_DISP[acc || ''] || '') + oct;
  }

  function vfKey(letter, oct, acc) {
    return letter.toLowerCase() + (acc || '') + '/' + oct;
  }

  function letterSpan(l1, o1, l2, o2) {
    const i1 = o1 * 7 + LETTERS.indexOf(l1.toLowerCase());
    const i2 = o2 * 7 + LETTERS.indexOf(l2.toLowerCase());
    return Math.abs(i2 - i1) + 1;
  }

  // Synchronized Mini-Piano SVG (compact, crisp, works on dark spruce & warm paper)
  function renderMiniPiano(container, opts) {
    if (!container) return;
    const lowMidi = opts.lowMidi || 48; // C3
    const highMidi = opts.highMidi || 72; // C5
    const activeSet = new Set(opts.activeMidis || []);
    const targetSet = new Set(opts.targetMidis || []);
    const warnSet = new Set(opts.warnMidis || []);
    const dark = !!opts.dark;

    const isBlack = (m) => [1, 3, 6, 8, 10].includes(m % 12);
    const whites = [];
    for (let m = lowMidi; m <= highMidi; m++) {
      if (!isBlack(m)) whites.push(m);
    }
    const wW = 24, wH = 66, bW = 15, bH = 40;
    const totalW = whites.length * wW;
    const whiteX = {};
    whites.forEach((m, i) => { whiteX[m] = i * wW; });

    let svg = `<svg viewBox="0 0 ${totalW} ${wH + 2}" class="mini-piano-svg" role="img" aria-label="Piano keyboard pitch indicator">`;
    // White keys
    whites.forEach((m, i) => {
      const x = i * wW;
      let fill = dark ? '#F7F3EA' : '#FFFDF9';
      if (warnSet.has(m)) fill = '#E0664D';
      else if (activeSet.has(m) && targetSet.has(m)) fill = '#2A9D74';
      else if (activeSet.has(m)) fill = '#E6BE6A';
      else if (targetSet.has(m)) fill = 'rgba(230,190,106,0.42)';
      const stroke = dark ? '#0A2B24' : '#B9AFA0';
      svg += `<rect x="${x + 0.5}" y="1" width="${wW - 1}" height="${wH}" rx="3" fill="${fill}" stroke="${stroke}" stroke-width="1"/>`;
      if (m % 12 === 0) {
        const oct = Math.floor(m / 12) - 1;
        svg += `<text x="${x + wW / 2}" y="${wH - 5}" text-anchor="middle" font-size="9" font-weight="700" fill="#5C6461">C${oct}</text>`;
      }
    });
    // Black keys
    for (let m = lowMidi; m <= highMidi; m++) {
      if (!isBlack(m)) continue;
      const prevWhite = whiteX[m - 1];
      if (prevWhite === undefined) continue;
      const x = prevWhite + wW - bW / 2;
      let fill = '#1E2422';
      if (warnSet.has(m)) fill = '#D94E34';
      else if (activeSet.has(m) && targetSet.has(m)) fill = '#1E7F5C';
      else if (activeSet.has(m)) fill = '#E6BE6A';
      else if (targetSet.has(m)) fill = '#9E7429';
      svg += `<rect x="${x}" y="1" width="${bW}" height="${bH}" rx="2.5" fill="${fill}" stroke="#121615" stroke-width="1"/>`;
    }
    svg += '</svg>';
    container.innerHTML = svg;
  }

  // Reusable Unseen Transfer Check widget (zero note-name hints!)
  function mountUnseenCheck(container, checkItem, opts) {
    if (!container || !checkItem) return;
    const STAFF = window.TheoryStaff;
    const zh = !!(opts && opts.zh);
    const dark = !!(opts && opts.dark);
    const onPass = opts && opts.onPass;

    // Deterministic shuffled order so option 1 is not always right
    const shuffled = [...checkItem.opts].sort((a, b) => {
      const ha = (a.charCodeAt(0) * 31 + checkItem.id.charCodeAt(3)) % 17;
      const hb = (b.charCodeAt(0) * 31 + checkItem.id.charCodeAt(3)) % 17;
      return ha - hb;
    });

    let picked = '';
    function draw() {
      const ok = picked === checkItem.ans;
      container.innerHTML = `
        <div class="unseen-box ${dark ? 'dark' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="spec-badge" style="${dark ? '' : 'color:var(--spruce)'}">Step 4 · Unseen Transfer Check (No Hints)</span>
            ${ok ? `<span style="font-size:12px;font-weight:700;color:${dark ? '#8BE5B8' : 'var(--good)'}">✓ Independent Mastery Verified</span>` : ''}
          </div>
          <div style="font-size:14px;font-weight:700;margin-top:4px">${esc(checkItem.prompt)}</div>
          ${checkItem.score ? `<div class="spec-stage" style="${dark ? 'min-height:112px;margin-top:8px' : 'background:#FFFDF9;border:1px solid var(--line);min-height:112px;margin-top:8px'}" id="unseen-staff-${checkItem.id}"></div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:10px">
            ${shuffled.map((o) => {
              let cls = dark ? 'spec-tab' : 'ex-opt';
              if (picked === o) cls += o === checkItem.ans ? ' picked-ok' : ' picked-no';
              return `<button type="button" class="${cls}" style="${dark ? 'flex:1 1 115px' : ''}" data-uopt="${esc(o)}">${esc(o)}</button>`;
            }).join('')}
          </div>
          ${picked ? `
            <div style="margin-top:8px;font-size:13px;font-weight:700;color:${ok ? (dark ? '#8BE5B8' : 'var(--good)') : (dark ? '#FF967C' : 'var(--coral)')}">
              ${ok ? '✓ Spot on! ' + esc(checkItem.rule) : 'Not quite — count letter names first on the staff, then semitones. Try again.'}
            </div>` : ''}
        </div>`;
      if (checkItem.score && STAFF) {
        STAFF.renderScore(document.getElementById('unseen-staff-' + checkItem.id), Object.assign({ dark, scale: 1.18, width: 255, height: 108, staveY: 12 }, checkItem.score));
      }
      container.querySelectorAll('[data-uopt]').forEach((b) => {
        b.onclick = () => {
          picked = b.getAttribute('data-uopt');
          if (picked === checkItem.ans && onPass) onPass(checkItem.id);
          draw();
        };
      });
    }
    draw();
  }

  // ===================== 1. HERO SIGNATURE HANDS-ON CHALLENGE =====================
  // Directly matches Review Report Page 4: Alto clef C4–F#4 -> student moves F -> G & adds flat -> C4–Gb4!
  function mountHeroChallenge(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const state = opts.heroState; // { letter:'f', oct:4, acc:'#', solved:false, showUnseen:false }

    const LOW_L = 'c', LOW_O = 4, LOW_MIDI = 60, TARGET_MIDI = 66;

    function draw() {
      const curMidi = noteToMidi(state.letter, state.oct, state.acc);
      const span = letterSpan(LOW_L, LOW_O, state.letter, state.oct);
      const sameSound = curMidi === TARGET_MIDI;
      const isDim5 = sameSound && state.letter === 'g' && state.acc === 'b' && state.oct === 4;
      if (isDim5 && !state.solved) {
        state.solved = true;
        if (opts.onSolved) opts.onSolved();
        if (PIANO) PIANO.playInterval(LOW_MIDI, TARGET_MIDI);
      }

      let feedback = '';
      if (isDim5) {
        feedback = zh
          ? '✓ 改对了！C–D–E–F–G 占 5 个字母（减五度），但钢琴上仍是完全相同的 6 个半音。'
          : '✓ Solved! C–D–E–F–G spans 5 letter names (Diminished 5th) on the exact same two piano keys.';
      } else if (state.letter === 'f' && state.acc === '#') {
        feedback = zh
          ? '当前为增四度（C–D–E–F，4 个字母）。点下方按钮把上方音向上移到 G，再加降号让音高回到原琴键。'
          : 'Currently an Augmented 4th (4 letters: C–D–E–F). Move the upper note up to G, then flatten it back onto the original key.';
      } else if (!sameSound) {
        const diff = curMidi - TARGET_MIDI;
        feedback = diff > 0
          ? `Sound moved ${diff} semitone${diff > 1 ? 's' : ''} too high (${fmtNote(state.letter, state.oct, state.acc)}). Add ♭ or step down to match the original key.`
          : `Sound moved ${Math.abs(diff)} semitone${Math.abs(diff) > 1 ? 's' : ''} too low (${fmtNote(state.letter, state.oct, state.acc)}). Add ♯ or step up to match the original key.`;
      } else {
        feedback = `Same 2 piano keys (${fmtNote(state.letter, state.oct, state.acc)}), spanning ${span} letters. Aim for 5 letters (a 5th above C).`;
      }

      container.innerHTML = `
        <div class="spec-top">
          <span class="spec-badge">Signature Challenge · Alto Clef</span>
          <span class="spec-badge tnum" style="opacity:0.88">${span} letters · ${curMidi - LOW_MIDI} semitones</span>
        </div>
        <div class="spec-prompt">Can you turn this Augmented 4th into a Diminished 5th without changing the two piano keys?</div>
        ${zh ? `<div style="font-size:12.5px;color:rgba(255,253,249,0.78)">中音谱号第三线为中央 C：保持钢琴琴键不变，亲手把增四度改写成减五度。</div>` : ''}
        <div class="spec-stage" id="hero-lab-staff"></div>
        <div id="hero-lab-piano" class="mini-piano-wrap"></div>

        <div class="lab-ctrl-row">
          <div class="lab-grp">
            <span class="lab-lbl">Move upper note</span>
            <button type="button" class="spec-hear" id="hl-dn" aria-label="Move note down">↓ Step</button>
            <strong class="tnum" style="min-width:44px;text-align:center;color:var(--gold-bright)">${fmtNote(state.letter, state.oct, state.acc)}</strong>
            <button type="button" class="spec-hear" id="hl-up" aria-label="Move note up">↑ Step</button>
          </div>
          <div class="lab-grp">
            <span class="lab-lbl">Accidental</span>
            <button type="button" class="spec-tab ${state.acc === 'b' ? 'active' : ''}" data-hacc="b" style="flex:0 0 auto;padding:7px 12px">♭</button>
            <button type="button" class="spec-tab ${state.acc === '' ? 'active' : ''}" data-hacc="" style="flex:0 0 auto;padding:7px 12px">♮</button>
            <button type="button" class="spec-tab ${state.acc === '#' ? 'active' : ''}" data-hacc="#" style="flex:0 0 auto;padding:7px 12px">♯</button>
          </div>
          <button type="button" class="spec-hear" id="hl-hear">♪ Hear</button>
        </div>

        <div class="spec-caption" style="color:${isDim5 ? '#8BE5B8' : (sameSound ? 'rgba(255,253,249,0.92)' : '#FFB09B')}">
          ${esc(feedback)}
        </div>

        ${state.solved ? `
          <div class="hero-solved-card">
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13px">
              <div style="background:rgba(255,253,249,0.08);padding:8px 10px;border-radius:10px">
                <strong style="color:var(--gold-bright)">C4 – F♯4</strong><br>C–D–E–F (4 letters) · Aug 4th
              </div>
              <div style="background:rgba(42,157,116,0.22);padding:8px 10px;border-radius:10px;border:1px solid rgba(139,229,184,0.45)">
                <strong style="color:#8BE5B8">C4 – G♭4 ✓</strong><br>C–D–E–F–G (5 letters) · Dim 5th
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:10px;margin-top:8px;padding:8px 10px;border-radius:10px;background:#F6F2E9;color:#181C1B">
              <img src="/img/wave.png" alt="Basso" style="width:36px;height:36px;object-fit:contain">
              <div style="font-size:13.5px"><em style="font-family:var(--f-serif);font-size:15px">“Same sound. Different paperwork.”</em>${zh ? '<span style="display:block;font-size:12px;color:#5C6461">声音一样，写法另算。</span>' : ''}</div>
            </div>
            <div style="margin-top:10px" id="hero-unseen-slot"></div>
          </div>` : ''}
      `;

      // Render Alto clef VexFlow staff
      if (STAFF) {
        STAFF.renderScore(document.getElementById('hero-lab-staff'), {
          clef: 'alto',
          dark: true,
          scale: 1.32,
          width: 280,
          height: 118,
          staveY: 14,
          notes: [
            { keys: ['c/4'], dur: 'w', color: '#FFFDF9', label: 'C4' },
            {
              keys: [vfKey(state.letter, state.oct, state.acc)],
              dur: 'w',
              color: isDim5 ? '#8BE5B8' : (sameSound ? '#E6BE6A' : '#FF967C'),
              label: fmtNote(state.letter, state.oct, state.acc),
            },
          ],
        });
      }

      // Render synchronized Mini-Piano (C4–C5)
      renderMiniPiano(document.getElementById('hero-lab-piano'), {
        lowMidi: 60,
        highMidi: 72,
        dark: true,
        activeMidis: [LOW_MIDI, curMidi],
        targetMidis: [LOW_MIDI, TARGET_MIDI],
        warnMidis: sameSound ? [] : [curMidi],
      });

      // Bind controls
      document.getElementById('hl-up').onclick = () => {
        const next = stepNote(state.letter, state.oct, 1);
        if (noteToMidi(next.letter, next.oct, '') <= 71) {
          state.letter = next.letter; state.oct = next.oct;
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        }
      };
      document.getElementById('hl-dn').onclick = () => {
        const next = stepNote(state.letter, state.oct, -1);
        if (noteToMidi(next.letter, next.oct, '') >= 62) {
          state.letter = next.letter; state.oct = next.oct;
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        }
      };
      container.querySelectorAll('[data-hacc]').forEach((b) => {
        b.onclick = () => {
          state.acc = b.getAttribute('data-hacc');
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        };
      });
      document.getElementById('hl-hear').onclick = () => {
        if (PIANO) PIANO.playInterval(LOW_MIDI, curMidi);
      };

      // Mount Step 4 Unseen Transfer Check once solved!
      if (state.solved && window.TheoryDrills) {
        const uCheck = window.TheoryDrills.UNSEEN_CHECKS.find((u) => u.id === 'un_i1');
        if (uCheck) {
          mountUnseenCheck(document.getElementById('hero-unseen-slot'), uCheck, {
            zh, dark: true,
            onPass: (uid) => { if (opts.onUnseenPass) opts.onUnseenPass(uid); },
          });
        }
      }
    }

    draw();
  }

  // ===================== 2. ALL 7 SECTIONS HANDS-ON MAKE IT RIGHT LABS =====================
  function mountLab(box, it, opts) {
    if (!box || !it || !it.mir) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const m = it.mir;
    const zh = !!(opts && opts.zh);
    const mirStore = opts.mirState;
    const onHandFix = opts.onHandFix || function () {};
    const onViewed = opts.onViewed || function () {};
    const onUnseenPass = opts.onUnseenPass || function () {};

    function appendUnseen(secId, slotId) {
      if (!window.TheoryDrills) return;
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const check = window.TheoryDrills.UNSEEN_CHECKS.find((u) => u.sec === secId);
      if (check) mountUnseenCheck(slot, check, { zh, dark: false, onPass: onUnseenPass });
    }

    // ---------- SEC 01: RHYTHM 7/8 REST FIX ----------
    if (m.type === 'rhythm_fix_78') {
      const st = mirStore[it.id] || (mirStore[it.id] = { restVal: 2, fixed: false });
      const totalQ = 6 + st.restVal;
      const isOk = totalQ === 7;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Rhythm Lab · Fix the Overlong 7/8 Bar</span>
          <span class="tnum" style="font-size:12.5px;font-weight:700;color:${isOk ? 'var(--good)' : 'var(--coral)'}">Bar total: ${totalQ} / 7 quavers</span>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <span style="font-size:13px;font-weight:700;color:var(--muted)">Change final rest:</span>
          <button type="button" class="btn ${st.restVal === 2 ? 'coral' : 'outline'} sm" id="rf-q-${it.id}">Crotchet rest (2 quavers)</button>
          <button type="button" class="btn ${st.restVal === 1 ? 'spruce' : 'outline'} sm" id="rf-e-${it.id}">Quaver rest (1 quaver)</button>
          <button type="button" class="btn outline sm" id="rf-play-${it.id}">♪ Hear Current Bar</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : 'warn'}">
          ${isOk
            ? '✓ Fixed by hand! Total = 7 quavers AND beat grouping = 2 + 2 + 3. Listen to the 7/8 pulse.'
            : 'Too long (8 quavers = 2 + 2 + 2 + 2). Shorten the final rest to complete the 3-quaver group.'}
        </div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', timeSig: '7/8', scale: 1.15, barWidth: 320, height: 112,
        notes: [
          { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          { keys: ['b/4'], dur: 'q' },
          { keys: ['b/4'], dur: st.restVal === 1 ? '8r' : 'qr', color: isOk ? '#1E7F5C' : '#D94E34', label: isOk ? '✓' : '+1 extra' },
        ],
        beams: [[0, 1], [2, 3]],
      });
      const playCur = () => {
        if (st.restVal === 1) PIANO.playRhythmPattern([1, 1, 1, 1, 2, 1], [1, 0, 1, 0, 1, 0], 124);
        else PIANO.playRhythmPattern([1, 1, 1, 1, 2, 2], [1, 0, 1, 0, 1, 1], 124);
      };
      document.getElementById('rf-q-' + it.id).onclick = () => { st.restVal = 2; mountLab(box, it, opts); playCur(); };
      document.getElementById('rf-e-' + it.id).onclick = () => { st.restVal = 1; mountLab(box, it, opts); playCur(); };
      document.getElementById('rf-play-' + it.id).onclick = playCur;
      if (st.fixed) appendUnseen(1, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 01: RHYTHM 6/8 BEAMING FIX ----------
    if (m.type === 'rhythm_fix_68') {
      const st = mirStore[it.id] || (mirStore[it.id] = { grp: '222', fixed: false });
      const isOk = st.grp === '33';
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Rhythm Lab · Re-beam for 6/8</span></div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <button type="button" class="btn ${st.grp === '222' ? 'coral' : 'outline'} sm" id="r68-222-${it.id}">Beam 2 + 2 + 2 (3/4 feel)</button>
          <button type="button" class="btn ${st.grp === '33' ? 'spruce' : 'outline'} sm" id="r68-33-${it.id}">Beam 3 + 3 (6/8 feel)</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : 'warn'}">
          ${isOk ? '✓ Grouped 3 + 3 — accents land on quavers 1 and 4 (two dotted-crotchet beats).' : 'Grouped 2 + 2 + 2 — accents land on 1, 3, 5 (that feels like 3/4, not 6/8).'}
        </div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', timeSig: '6/8', scale: 1.15, barWidth: 290, height: 112,
        notes: Array.from({ length: 6 }, () => ({ keys: ['a/4'], dur: '8' })),
        beams: isOk ? [[0, 2], [3, 5]] : [[0, 1], [2, 3], [4, 5]],
      });
      document.getElementById('r68-222-' + it.id).onclick = () => { st.grp = '222'; mountLab(box, it, opts); PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 0], 120); };
      document.getElementById('r68-33-' + it.id).onclick = () => { st.grp = '33'; mountLab(box, it, opts); PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0], 120); };
      return;
    }

    // ---------- SEC 02: TRANSPOSITION BUILDER (NO ANSWER GIVEN ON BUTTON!) ----------
    if (m.type === 'transpose_builder') {
      const st = mirStore[it.id] || (mirStore[it.id] = { letter: m.writtenKey[0], oct: Number(m.writtenKey.split('/')[1]), acc: '', fixed: false });
      const curMidi = noteToMidi(st.letter, st.oct, st.acc);
      const curKey = vfKey(st.letter, st.oct, st.acc);
      const isExact = curKey === m.targetKey;
      const samePitchWrongSpell = !isExact && curMidi === m.targetMidi;
      if (isExact && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      let msg = `Move the second note to build the exact sounding pitch for ${m.instrument}.`;
      let msgCls = '';
      if (isExact) { msg = `✓ Built by hand! ${m.writtenName} → ${m.targetName} (exact pitch and exact letter spelling).`; msgCls = 'ok'; }
      else if (samePitchWrongSpell) { msg = `Right piano key (${fmtNote(st.letter, st.oct, st.acc)}), wrong letter name! Respell onto the right letter.`; msgCls = 'warn'; }
      else if (curMidi > m.writtenMidi) { msg = `Wrong direction — you moved UP (${fmtNote(st.letter, st.oct, st.acc)}). Written → Sounding moves DOWN.`; msgCls = 'warn'; }

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Pitch Lab · Build the Sounding Note</span>
          <button type="button" class="btn outline sm" id="tb-hear-${it.id}">♪ Hear Written → Yours</button>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div id="mir-piano-${it.id}" class="mini-piano-wrap"></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="tb-dn-${it.id}">↓ Step</button>
          <strong class="tnum" style="min-width:46px;text-align:center">${fmtNote(st.letter, st.oct, st.acc)}</strong>
          <button type="button" class="btn outline sm" id="tb-up-${it.id}">↑ Step</button>
          <button type="button" class="btn ${st.acc === 'b' ? 'spruce' : 'outline'} sm" data-tacc="b">♭</button>
          <button type="button" class="btn ${st.acc === '' ? 'spruce' : 'outline'} sm" data-tacc="">♮</button>
          <button type="button" class="btn ${st.acc === '#' ? 'spruce' : 'outline'} sm" data-tacc="#">♯</button>
        </div>
        <div class="mir-status ${msgCls}">${esc(msg)}</div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', scale: 1.2, barWidth: 260, height: 114,
        notes: [
          { keys: [m.writtenKey], dur: 'h', label: 'Written ' + m.writtenName },
          { keys: [curKey], dur: 'h', color: isExact ? '#1E7F5C' : (samePitchWrongSpell ? '#C88A2B' : '#D94E34'), label: fmtNote(st.letter, st.oct, st.acc) },
        ],
      });
      renderMiniPiano(document.getElementById('mir-piano-' + it.id), {
        lowMidi: Math.min(m.writtenMidi, m.targetMidi) - 5,
        highMidi: Math.max(m.writtenMidi, m.targetMidi) + 6,
        activeMidis: [curMidi],
        targetMidis: [m.targetMidi],
        warnMidis: curMidi === m.targetMidi ? [] : [curMidi],
      });
      document.getElementById('tb-dn-' + it.id).onclick = () => {
        const n = stepNote(st.letter, st.oct, -1); st.letter = n.letter; st.oct = n.oct;
        mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc));
      };
      document.getElementById('tb-up-' + it.id).onclick = () => {
        const n = stepNote(st.letter, st.oct, 1); st.letter = n.letter; st.oct = n.oct;
        mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc));
      };
      box.querySelectorAll('[data-tacc]').forEach((b) => {
        b.onclick = () => {
          st.acc = b.getAttribute('data-tacc');
          mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc));
        };
      });
      document.getElementById('tb-hear-' + it.id).onclick = () => PIANO.playInterval(m.writtenMidi, curMidi);
      if (st.fixed) appendUnseen(2, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 02: CROSS-CLEF PITCH PLACEMENT LAB ----------
    if (m.type === 'clef_pitch_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { clef: m.toClef, letter: 'c', oct: 4, acc: '', fixed: false });
      const curMidi = noteToMidi(st.letter, st.oct, st.acc);
      const isOk = curMidi === m.targetMidi;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Clef Lab · Match Exact Pitch (${esc(m.targetName)})</span></div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div id="mir-piano-${it.id}" class="mini-piano-wrap"></div>
        <div class="mir-controls">
          ${['treble', 'alto', 'tenor', 'bass'].map((cl) => `<button type="button" class="btn ${st.clef === cl ? 'spruce' : 'outline'} sm" data-cl="${cl}">${cl[0].toUpperCase() + cl.slice(1)}</button>`).join('')}
          <button type="button" class="btn outline sm" id="cp-dn-${it.id}">↓</button>
          <strong class="tnum">${fmtNote(st.letter, st.oct, st.acc)}</strong>
          <button type="button" class="btn outline sm" id="cp-up-${it.id}">↑</button>
          <button type="button" class="btn ${st.acc === '#' ? 'spruce' : 'outline'} sm" id="cp-sh-${it.id}">♯</button>
          <button type="button" class="btn ${st.acc === '' ? 'spruce' : 'outline'} sm" id="cp-na-${it.id}">♮</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : ''}">${isOk ? `✓ Exact match! ${fmtNote(st.letter, st.oct, st.acc)} in ${st.clef} clef sounds identical on the piano.` : `Place ${m.targetName} on the ${st.clef} staff so the piano key aligns.`}</div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: st.clef, scale: 1.2, barWidth: 240, height: 114,
        notes: [{ keys: [vfKey(st.letter, st.oct, st.acc)], dur: 'w', color: isOk ? '#1E7F5C' : '#181C1B' }],
      });
      renderMiniPiano(document.getElementById('mir-piano-' + it.id), {
        lowMidi: 48, highMidi: 72, activeMidis: [curMidi], targetMidis: [m.targetMidi], warnMidis: isOk ? [] : [curMidi],
      });
      box.querySelectorAll('[data-cl]').forEach((b) => { b.onclick = () => { st.clef = b.getAttribute('data-cl'); mountLab(box, it, opts); }; });
      document.getElementById('cp-dn-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, -1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playNotes([noteToMidi(st.letter, st.oct, st.acc)]); };
      document.getElementById('cp-up-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, 1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playNotes([noteToMidi(st.letter, st.oct, st.acc)]); };
      document.getElementById('cp-sh-' + it.id).onclick = () => { st.acc = '#'; mountLab(box, it, opts); PIANO.playNotes([noteToMidi(st.letter, st.oct, st.acc)]); };
      document.getElementById('cp-na-' + it.id).onclick = () => { st.acc = ''; mountLab(box, it, opts); PIANO.playNotes([noteToMidi(st.letter, st.oct, st.acc)]); };
      return;
    }

    // ---------- SEC 03: INTERACTIVE SCALE ACCIDENTAL EDITOR ----------
    if (m.type === 'scale_editor') {
      const st = mirStore[it.id] || (mirStore[it.id] = { acc6: '', acc7: 'n', fixed: false });
      const isOk = st.acc7 === m.targetAcc && st.acc6 === '';
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      const curMidis = [...m.midis];
      if (st.acc6 === '#') curMidis[5] += 1;
      else if (st.acc6 === 'b') curMidis[5] -= 1;
      if (st.acc7 === '#') curMidis[6] += 1;
      else if (st.acc7 === 'b') curMidis[6] -= 1;

      const deg6Base = m.notes[5];
      const deg7Base = m.notes[6];
      const modKey = (k, acc) => {
        const [ln, oc] = k.split('/');
        return ln[0] + (acc || '') + '/' + oc;
      };
      const staffNotes = m.notes.map((k, idx) => {
        if (idx === 5 && st.acc6) return { keys: [modKey(deg6Base, st.acc6)], dur: 'q', color: '#C88A2B', label: '6th' };
        if (idx === 6) return { keys: [modKey(deg7Base, st.acc7)], dur: 'q', color: isOk ? '#1E7F5C' : '#D94E34', label: '7th' };
        return { keys: [k], dur: 'q' };
      });

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Scale Editor · Edit Degrees 6 &amp; 7 (${esc(m.scaleName)})</span>
          <button type="button" class="btn outline sm" id="se-play-${it.id}">♪ Hear Your Scale</button>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <span style="font-size:13px;font-weight:700;color:var(--muted)">6th degree:</span>
          <button type="button" class="btn ${st.acc6 === '' ? 'spruce' : 'outline'} sm" data-s6="">Key sig</button>
          <button type="button" class="btn ${st.acc6 === '#' ? 'spruce' : 'outline'} sm" data-s6="#">Raise (♯)</button>
          <span style="font-size:13px;font-weight:700;color:var(--muted);margin-left:6px">7th degree:</span>
          <button type="button" class="btn ${st.acc7 === 'b' ? 'outline' : 'outline'} sm" data-s7="b">♭</button>
          <button type="button" class="btn ${st.acc7 === 'n' ? 'coral' : 'outline'} sm" data-s7="n">♮</button>
          <button type="button" class="btn ${st.acc7 === '#' ? 'spruce' : 'outline'} sm" data-s7="#">♯</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : 'warn'}">
          ${isOk
            ? '✓ Fixed by hand! Only the 7th degree is raised — hear that 3-semitone harmonic minor pull into the tonic.'
            : (st.acc6 === '#' && st.acc7 === '#' ? 'Both 6th and 7th raised gives MELODIC minor ascending — keep degree 6 untouched for HARMONIC minor.' : 'Adjust the 7th degree accidental directly above to create the leading note.')}
        </div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', scale: 1.08, barWidth: 340, height: 112, notes: staffNotes,
      });
      box.querySelectorAll('[data-s6]').forEach((b) => { b.onclick = () => { st.acc6 = b.getAttribute('data-s6'); mountLab(box, it, opts); }; });
      box.querySelectorAll('[data-s7]').forEach((b) => {
        b.onclick = () => {
          st.acc7 = b.getAttribute('data-s7');
          mountLab(box, it, opts);
          const nextMidis = [...m.midis];
          if (st.acc6 === '#') nextMidis[5] += 1;
          if (st.acc7 === '#') nextMidis[6] += 1; else if (st.acc7 === 'b') nextMidis[6] -= 1;
          PIANO.playNotes(nextMidis, 0.26);
        };
      });
      document.getElementById('se-play-' + it.id).onclick = () => PIANO.playNotes(curMidis, 0.26);
      if (st.fixed) appendUnseen(3, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 04: INTERACTIVE ENHARMONIC INTERVAL EDITOR ----------
    if (m.type === 'enharmonic_editor') {
      const st = mirStore[it.id] || (mirStore[it.id] = { letter: m.startLetter, oct: m.startOct, acc: m.startAcc, fixed: false });
      const curMidi = noteToMidi(st.letter, st.oct, st.acc);
      const isOk = st.letter === m.targetLetter && st.oct === m.targetOct && st.acc === m.targetAcc;
      const samePitch = curMidi === m.targetMidi;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Interval Rewrite · Change Spelling Without Changing Sound</span>
          <button type="button" class="btn outline sm" id="ee-hear-${it.id}">♪ Hear Interval</button>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div id="mir-piano-${it.id}" class="mini-piano-wrap"></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="ee-dn-${it.id}">↓ Step</button>
          <strong class="tnum" style="min-width:44px;text-align:center">${fmtNote(st.letter, st.oct, st.acc)}</strong>
          <button type="button" class="btn outline sm" id="ee-up-${it.id}">↑ Step</button>
          <button type="button" class="btn ${st.acc === 'b' ? 'spruce' : 'outline'} sm" data-eacc="b">♭</button>
          <button type="button" class="btn ${st.acc === '' ? 'spruce' : 'outline'} sm" data-eacc="">♮</button>
          <button type="button" class="btn ${st.acc === '#' ? 'spruce' : 'outline'} sm" data-eacc="#">♯</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : (samePitch ? '' : 'warn')}">
          ${isOk
            ? `✓ Fixed by hand! ${esc(m.targetLabel)} — exact same 6 semitones on the right letter count.`
            : (samePitch ? `Currently ${esc(m.startLabel)}. Move the upper note by 1 letter step and adjust its accidental to keep the exact same piano keys.` : `Piano pitch shifted! Adjust step or accidental until the keyboard matches the original sound.`)}
        </div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: m.clef || 'bass', scale: 1.24, barWidth: 250, height: 114,
        notes: [
          { keys: [m.lowKey], dur: 'w', label: m.lowName },
          { keys: [vfKey(st.letter, st.oct, st.acc)], dur: 'w', color: isOk ? '#1E7F5C' : (samePitch ? '#C88A2B' : '#D94E34'), label: fmtNote(st.letter, st.oct, st.acc) },
        ],
      });
      renderMiniPiano(document.getElementById('mir-piano-' + it.id), {
        lowMidi: m.lowMidi, highMidi: m.lowMidi + 12,
        activeMidis: [m.lowMidi, curMidi], targetMidis: [m.lowMidi, m.targetMidi],
        warnMidis: samePitch ? [] : [curMidi],
      });
      document.getElementById('ee-dn-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, -1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playInterval(m.lowMidi, noteToMidi(st.letter, st.oct, st.acc)); };
      document.getElementById('ee-up-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, 1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playInterval(m.lowMidi, noteToMidi(st.letter, st.oct, st.acc)); };
      box.querySelectorAll('[data-eacc]').forEach((b) => { b.onclick = () => { st.acc = b.getAttribute('data-eacc'); mountLab(box, it, opts); PIANO.playInterval(m.lowMidi, noteToMidi(st.letter, st.oct, st.acc)); }; });
      document.getElementById('ee-hear-' + it.id).onclick = () => PIANO.playInterval(m.lowMidi, curMidi);
      if (st.fixed) appendUnseen(4, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 05: BLIND CADENCE CONTEXT LAB (JUDGE BY EAR FIRST!) ----------
    if (m.type === 'blind_cadence_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { guess: '', fixed: false });
      const revealed = !!st.guess;
      const isOk = st.guess === 'A';
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Harmony Lab · Same Final Chords (F → C), Two Keys</span></div>
        <div style="font-size:14px;font-weight:700">Step 1: Listen to both phrases blind — which phrase sounds FINISHED?</div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="bc-pa-${it.id}">♪ Play Phrase A</button>
          <button type="button" class="btn outline sm" id="bc-pb-${it.id}">♪ Play Phrase B</button>
          <button type="button" class="btn ${st.guess === 'A' ? 'spruce' : 'outline'} sm" id="bc-ga-${it.id}">Phrase A sounds finished</button>
          <button type="button" class="btn ${st.guess === 'B' ? 'coral' : 'outline'} sm" id="bc-gb-${it.id}">Phrase B sounds finished</button>
        </div>
        ${revealed ? `
          <div class="mir-status ${isOk ? 'ok' : 'warn'}">
            ${isOk
              ? '✓ Your ear caught it! Phrase A established C major (F → C = IV → I Plagal, home). Phrase B established F major (F → C = I → V Imperfect, suspended).'
              : 'Listen again to Phrase A: C major arrives home on the final C chord (IV → I Plagal), whereas Phrase B stops on the dominant C of F major (I → V Imperfect).'}
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;font-size:13.5px">
            <div style="padding:10px;border-radius:10px;background:var(--good-soft);border:1px solid var(--good)">
              <strong>Phrase A · C Major</strong><br>IV → I (F → C) · <strong>Plagal</strong> (Settled)
            </div>
            <div style="padding:10px;border-radius:10px;background:var(--paper);border:1px solid var(--line-strong)">
              <strong>Phrase B · F Major</strong><br>I → V (F → C) · <strong>Imperfect</strong> (Question)
            </div>
          </div>` : ''}
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      document.getElementById('bc-pa-' + it.id).onclick = () => PIANO.playProgression([[48, 55, 60, 64], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92);
      document.getElementById('bc-pb-' + it.id).onclick = () => PIANO.playProgression([[58, 62, 65, 70], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92);
      document.getElementById('bc-ga-' + it.id).onclick = () => { st.guess = 'A'; mountLab(box, it, opts); };
      document.getElementById('bc-gb-' + it.id).onclick = () => { st.guess = 'B'; mountLab(box, it, opts); };
      if (st.fixed) appendUnseen(5, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 06: TERMS SINGLE-PARAMETER AUDIO COMPARISON LAB ----------
    if (m.type === 'term_toggle_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { mode: 'plain', tried: {} });
      const labels = {
        plain: 'Plain: steady tempo, even dynamics, legato.',
        morendo: 'Morendo: dying away — both tempo slows and volume fades.',
        stringendo: 'Stringendo: pressing on — tempo accelerates with urgency.',
        staccato: 'Staccato: short and detached — only articulation changes.',
      };
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Interactive Terms Lab · Toggle One Parameter at a Time</span></div>
        <div class="mir-controls">
          ${['plain', 'morendo', 'stringendo', 'staccato'].map((k) =>
            `<button type="button" class="btn ${st.mode === k ? 'spruce' : 'outline'} sm" data-tm="${k}">♪ ${k[0].toUpperCase() + k.slice(1)}</button>`
          ).join('')}
        </div>
        <div class="mir-status">${esc(labels[st.mode])}</div>`;
      box.querySelectorAll('[data-tm]').forEach((b) => {
        b.onclick = () => {
          st.mode = b.getAttribute('data-tm');
          st.tried[st.mode] = true;
          onViewed(it.id);
          mountLab(box, it, opts);
          PIANO.playTermDemo(st.mode);
        };
      });
      return;
    }

    // ---------- SEC 07: MUSIC IN CONTEXT SCORE EVIDENCE LOCATOR ----------
    if (m.type === 'score_evidence_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { pickBar: null, fixed: false });
      const isOk = st.pickBar === m.keyEvidenceBar;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }
      const bars = m.highestBar === 6 ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3, 4];
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Score Evidence Lab · Locate the Leading-Note Cadence Bar</span></div>
        <div style="font-size:13.5px;font-weight:700">Click the bar that provides the decisive leading-note evidence confirming the key before the final tonic:</div>
        <div class="mir-controls">
          ${bars.map((bn) => `<button type="button" class="btn ${st.pickBar === bn ? (bn === m.keyEvidenceBar ? 'spruce' : 'coral') : 'outline'} sm" data-eb="${bn}">Bar ${bn}</button>`).join('')}
        </div>
        ${st.pickBar ? `
          <div class="mir-status ${isOk ? 'ok' : 'warn'}">
            ${isOk ? `✓ Bar ${m.keyEvidenceBar} located! ` + esc((m.barsDesc || []).join(' · ')) : `Check the penultimate bar right before the final tonic — look for the 7th-degree leading note resolving home.`}
          </div>` : ''}
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;
      box.querySelectorAll('[data-eb]').forEach((b) => {
        b.onclick = () => { st.pickBar = Number(b.getAttribute('data-eb')); mountLab(box, it, opts); };
      });
      if (st.fixed) appendUnseen(7, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- AUDIO DEMONSTRATIONS (explicitly tagged as Demo Viewed, NOT fake "Fixed") ----------
    if (m.type === 'rhythm_audio') {
      box.innerHTML = `<div class="mir-head"><span class="mir-tag">Audio Demo</span></div><div class="mir-controls"><button type="button" class="btn spruce sm" id="mir-ra-${it.id}">♪ ${esc(m.label)}</button></div>`;
      document.getElementById('mir-ra-' + it.id).onclick = () => { onViewed(it.id); PIANO.playRhythmPattern(m.durs, m.accents, 120); };
    } else if (m.type === 'compound_octave') {
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Audio Comparison · Simple vs Compound (+7)</span></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="mir-cs-${it.id}">♪ Simple Interval</button>
          <button type="button" class="btn spruce sm" id="mir-cc2-${it.id}">♪ Compound (+1 Octave)</button>
        </div>`;
      document.getElementById('mir-cs-' + it.id).onclick = () => { onViewed(it.id); PIANO.playInterval(m.base, m.simple); };
      document.getElementById('mir-cc2-' + it.id).onclick = () => { onViewed(it.id); PIANO.playInterval(m.base, m.compound); };
    } else if (m.type === 'play_interval') {
      box.innerHTML = `<div class="mir-controls"><button type="button" class="btn spruce sm" id="mir-pi-${it.id}">♪ ${esc(m.label || 'Hear Interval')}</button></div>`;
      document.getElementById('mir-pi-' + it.id).onclick = () => { onViewed(it.id); PIANO.playInterval(m.m1, m.m2); };
    } else if (m.type === 'play_notes') {
      box.innerHTML = `<div class="mir-controls"><button type="button" class="btn spruce sm" id="mir-pn-${it.id}">♪ ${esc(m.label || 'Hear on Piano')}</button></div>`;
      document.getElementById('mir-pn-' + it.id).onclick = () => { onViewed(it.id); PIANO.playNotes(m.midis, m.spacing || 0.36); };
    } else if (m.type === 'play_prog') {
      box.innerHTML = `<div class="mir-controls"><button type="button" class="btn spruce sm" id="mir-pp-${it.id}">♪ ${esc(m.label || 'Hear Chords')}</button></div>`;
      document.getElementById('mir-pp-' + it.id).onclick = () => { onViewed(it.id); PIANO.playProgression(m.chords, 0.9); };
    }
  }

  window.TheoryLab = {
    renderMiniPiano,
    mountHeroChallenge,
    mountLab,
    mountUnseenCheck,
  };
})();
