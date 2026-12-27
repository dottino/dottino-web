/* Dottino · ABRSM Grade 5 Theory · Interactive Staff & Piano Lab Engine (V3)
   - Strict First-Try vs Retried mastery verification (retried answers NEVER award Independent Mastery!)
   - Dynamic non-cropping VexFlow widths & low-ledger heights (7/8 & Bb3 fully visible on desktop & 390px mobile)
   - Dedicated 4/4 rest-splitting lab + accurate Bb->B natural D-minor scale editor + Hero progressive hint */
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
    return (oct + 1) * 12 + NAT_SEMI[letter.toLowerCase()] + (ACC_OFF[acc || ''] || 0);
  }

  function stepNote(letter, oct, delta) {
    const idx = oct * 7 + LETTERS.indexOf(letter.toLowerCase()) + delta;
    return { letter: LETTERS[((idx % 7) + 7) % 7], oct: Math.floor(idx / 7) };
  }

  function fmtNote(letter, oct, acc) {
    return letter.toUpperCase() + (ACC_DISP[acc || ''] || '') + oct;
  }

  function vfKey(letter, oct, acc) {
    return letter.toLowerCase() + (acc || '') + '/' + oct;
  }

  function letterSpan(l1, o1, l2, o2) {
    return Math.abs((o2 * 7 + LETTERS.indexOf(l2.toLowerCase())) - (o1 * 7 + LETTERS.indexOf(l1.toLowerCase()))) + 1;
  }

  function renderMiniPiano(container, opts) {
    if (!container) return;
    const lowMidi = opts.lowMidi || 48;
    const highMidi = opts.highMidi || 72;
    const activeSet = new Set(opts.activeMidis || []);
    const targetSet = new Set(opts.targetMidis || []);
    const warnSet = new Set(opts.warnMidis || []);
    const dark = !!opts.dark;

    const isBlack = (m) => [1, 3, 6, 8, 10].includes(m % 12);
    const whites = [];
    for (let m = lowMidi; m <= highMidi; m++) if (!isBlack(m)) whites.push(m);

    const wW = 24, wH = 66, bW = 15, bH = 40;
    const totalW = whites.length * wW;
    const whiteX = {};
    whites.forEach((m, i) => { whiteX[m] = i * wW; });

    let svg = `<svg viewBox="0 0 ${totalW} ${wH + 2}" class="mini-piano-svg" role="img" aria-label="Piano keyboard pitch indicator">`;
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
        svg += `<text x="${x + wW / 2}" y="${wH - 5}" text-anchor="middle" font-size="9" font-weight="700" fill="#5C6461">C${Math.floor(m / 12) - 1}</text>`;
      }
    });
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

  // Strict First-Try vs Retried Transfer Check (NEVER awards Independent Mastery on retry!)
  function mountUnseenCheck(container, checkItem, opts) {
    if (!container || !checkItem) return;
    const STAFF = window.TheoryStaff;
    const dark = !!(opts && opts.dark);
    const isReplay = !!(opts && opts.isReplay);
    const onSeen = opts && opts.onSeen;
    const onFirstTryPass = opts && opts.onFirstTryPass;
    const onPracticeCorrect = opts && opts.onPracticeCorrect;

    const shuffled = [...checkItem.opts].sort((a, b) => {
      const ha = (a.charCodeAt(0) * 31 + checkItem.id.charCodeAt(3)) % 17;
      const hb = (b.charCodeAt(0) * 31 + checkItem.id.charCodeAt(3)) % 17;
      return ha - hb;
    });

    let picked = '';
    let attempts = 0;
    let firstWasRight = null;

    function draw() {
      const ok = picked === checkItem.ans;
      const badgeLabel = isReplay ? 'Practice Replay (Previously Seen)' : 'Unseen Transfer Check (No Hints)';
      let statusBadge = '';
      if (ok) {
        if (firstWasRight && !isReplay) {
          statusBadge = `<span style="font-size:12px;font-weight:700;color:${dark ? '#8BE5B8' : 'var(--good)'}">✓ Independent First-Try</span>`;
        } else {
          statusBadge = `<span style="font-size:12px;font-weight:700;color:${dark ? '#E6BE6A' : '#8A5A12'}">Corrected (Practice · not first-try)</span>`;
        }
      }

      const wrongMsg = checkItem.wrongHint || 'Re-check the staff notation carefully and try again.';

      container.innerHTML = `
        <div class="unseen-box ${dark ? 'dark' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="spec-badge" style="${dark ? '' : 'color:var(--spruce)'}">${badgeLabel}</span>
            ${statusBadge}
          </div>
          <div style="font-size:14px;font-weight:700;margin-top:4px">${esc(checkItem.prompt)}</div>
          ${checkItem.score ? `<div class="spec-stage" style="${dark ? 'min-height:124px;margin-top:8px;overflow-x:auto' : 'background:#FFFDF9;border:1px solid var(--line);min-height:124px;margin-top:8px;overflow-x:auto'}" id="unseen-staff-${checkItem.id}"></div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:10px">
            ${shuffled.map((o) => {
              let cls = dark ? 'spec-tab' : 'ex-opt';
              if (picked === o) cls += o === checkItem.ans ? ' picked-ok' : ' picked-no';
              return `<button type="button" class="${cls}" style="${dark ? 'flex:1 1 115px' : ''}" data-uopt="${esc(o)}">${esc(o)}</button>`;
            }).join('')}
          </div>
          ${picked ? `
            <div style="margin-top:8px;font-size:13px;font-weight:700;color:${ok ? (dark ? '#8BE5B8' : 'var(--good)') : (dark ? '#FF967C' : 'var(--coral)')}">
              ${ok
                ? (firstWasRight && !isReplay
                  ? '✓ Solved independently on first try! ' + esc(checkItem.rule)
                  : 'Corrected after hint (recorded as practice, not first-try mastery). ' + esc(checkItem.rule))
                : esc(wrongMsg)}
            </div>` : ''}
        </div>`;

      if (checkItem.score && STAFF) {
        const nCnt = (checkItem.score.notes || []).length;
        const autoW = Math.max(300, nCnt * 44 + 92);
        STAFF.renderScore(
          document.getElementById('unseen-staff-' + checkItem.id),
          Object.assign({ dark, scale: nCnt >= 6 ? 1.05 : 1.18, width: autoW, height: 132, staveY: 16 }, checkItem.score)
        );
      }
      container.querySelectorAll('[data-uopt]').forEach((b) => {
        b.onclick = () => {
          if (picked === checkItem.ans) return; // already finished
          if (onSeen) onSeen(checkItem.id);
          picked = b.getAttribute('data-uopt');
          attempts += 1;
          if (attempts === 1) firstWasRight = (picked === checkItem.ans);
          if (picked === checkItem.ans) {
            if (firstWasRight && !isReplay && onFirstTryPass) onFirstTryPass(checkItem.id);
            else if (onPracticeCorrect) onPracticeCorrect(checkItem.id);
          }
          draw();
        };
      });
    }
    draw();
  }

  // ===================== 1. HERO SIGNATURE HANDS-ON CHALLENGE (PROGRESSIVE HINT!) =====================
  function mountHeroChallenge(container, opts) {
    if (!container) return;
    const STAFF = window.TheoryStaff;
    const PIANO = window.TheoryPiano;
    const zh = !!(opts && opts.zh);
    const state = opts.heroState;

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

      // Progressive hint (Report P6): goal only on first screen, conceptual hint after 1st move, steps only on request!
      let feedback = '';
      if (isDim5) {
        feedback = zh
          ? '✓ 改对了！C–D–E–F–G 占 5 个字母（减五度），钢琴上仍是完全相同的 6 个半音。'
          : '✓ Solved! C–D–E–F–G spans 5 letter names (Diminished 5th) on the exact same two piano keys.';
      } else if (state.showStepHint) {
        feedback = zh
          ? '分步提示：点「↑ Step」把 F 移到 G（跨 5 个字母），再点「♭」让音高回到原来的 6 个半音琴键。'
          : 'Step hint: tap “↑ Step” to move F up to G (5 letters from C), then tap “♭” to return to the original piano key.';
      } else if (!state.movedOnce) {
        feedback = zh
          ? '目标：保持这两个琴键不变，把增四度改写成减五度（先亲手试一次）。'
          : 'Goal: keep these exact two piano keys, and turn this Augmented 4th into a Diminished 5th.';
      } else if (!sameSound) {
        const diff = curMidi - TARGET_MIDI;
        feedback = diff > 0
          ? `Sound moved ${diff} semitone${diff > 1 ? 's' : ''} higher (${fmtNote(state.letter, state.oct, state.acc)}). You need 5 letter names while returning to the original 6-semitone key.`
          : `Sound moved ${Math.abs(diff)} semitone${Math.abs(diff) > 1 ? 's' : ''} lower (${fmtNote(state.letter, state.oct, state.acc)}). Keep 5 letter names and bring the pitch back to the original key.`;
      } else {
        feedback = `Exact same 2 keys (${fmtNote(state.letter, state.oct, state.acc)}), currently ${span} letters. Aim for 5 letter names above C.`;
      }

      container.innerHTML = `
        <div class="spec-top">
          <span class="spec-badge">Try It First · Alto Clef</span>
          <span class="spec-badge tnum" style="opacity:0.88">${span} letters · ${curMidi - LOW_MIDI} semitones</span>
        </div>
        <div class="spec-prompt">Can you change the interval without changing the sound?</div>
        <div class="spec-stage" id="hero-lab-staff"></div>
        <div id="hero-lab-piano" class="mini-piano-wrap"></div>

        <div class="lab-ctrl-row">
          <div class="lab-grp">
            <span class="lab-lbl">Upper note</span>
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

        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
          <div class="spec-caption" style="color:${isDim5 ? '#8BE5B8' : (sameSound ? 'rgba(255,253,249,0.92)' : '#FFB09B')};min-height:0">
            ${esc(feedback)}
          </div>
          ${!isDim5 && !state.showStepHint ? `<button type="button" id="hl-hint-btn" style="flex:none;background:none;border:0;color:var(--gold-bright);font-size:12.5px;font-weight:700;text-decoration:underline">Hint?</button>` : ''}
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

      if (STAFF) {
        STAFF.renderScore(document.getElementById('hero-lab-staff'), {
          clef: 'alto', dark: true, scale: 1.32, width: 290, height: 136, staveY: 16,
          notes: [
            { keys: ['c/4'], dur: 'w', color: '#FFFDF9', label: 'C4' },
            { keys: [vfKey(state.letter, state.oct, state.acc)], dur: 'w', color: isDim5 ? '#8BE5B8' : (sameSound ? '#E6BE6A' : '#FF967C'), label: fmtNote(state.letter, state.oct, state.acc) },
          ],
        });
      }

      renderMiniPiano(document.getElementById('hero-lab-piano'), {
        lowMidi: 60, highMidi: 72, dark: true,
        activeMidis: [LOW_MIDI, curMidi], targetMidis: [LOW_MIDI, TARGET_MIDI],
        warnMidis: sameSound ? [] : [curMidi],
      });

      document.getElementById('hl-up').onclick = () => {
        const next = stepNote(state.letter, state.oct, 1);
        if (noteToMidi(next.letter, next.oct, '') <= 71) {
          state.letter = next.letter; state.oct = next.oct; state.movedOnce = true;
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        }
      };
      document.getElementById('hl-dn').onclick = () => {
        const next = stepNote(state.letter, state.oct, -1);
        if (noteToMidi(next.letter, next.oct, '') >= 62) {
          state.letter = next.letter; state.oct = next.oct; state.movedOnce = true;
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        }
      };
      container.querySelectorAll('[data-hacc]').forEach((b) => {
        b.onclick = () => {
          state.acc = b.getAttribute('data-hacc'); state.movedOnce = true;
          if (PIANO) PIANO.playInterval(LOW_MIDI, noteToMidi(state.letter, state.oct, state.acc));
          draw();
        };
      });
      document.getElementById('hl-hear').onclick = () => { if (PIANO) PIANO.playInterval(LOW_MIDI, curMidi); };
      const hb = document.getElementById('hl-hint-btn');
      if (hb) hb.onclick = () => { state.showStepHint = true; draw(); };

      if (state.solved && window.TheoryDrills) {
        const uCheck = window.TheoryDrills.UNSEEN_CHECKS.find((u) => u.id === 'un_i1');
        if (uCheck) {
          mountUnseenCheck(document.getElementById('hero-unseen-slot'), uCheck, {
            zh, dark: true,
            isReplay: false,
            onSeen: opts.onUnseenSeen,
            onFirstTryPass: opts.onUnseenFirstTry,
            onPracticeCorrect: opts.onUnseenPractice,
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
    const seenSet = new Set(opts.seenUnseenIds || []);

    function appendUnseen(secId, slotId, preferId) {
      if (!window.TheoryDrills) return;
      const slot = document.getElementById(slotId);
      if (!slot) return;
      const pool = window.TheoryDrills.UNSEEN_CHECKS.filter((u) => u.sec === secId);
      if (!pool.length) return;
      const st = mirStore[it.id] || {};
      let chosen = st._unseenId ? pool.find((u) => u.id === st._unseenId) : null;
      let isReplay = !!st._unseenReplay;
      if (!chosen) {
        const pref = preferId && pool.find((u) => u.id === preferId && !seenSet.has(u.id));
        const fresh = pref || pool.find((u) => !seenSet.has(u.id));
        chosen = fresh || (preferId && pool.find((u) => u.id === preferId)) || pool[pool.length - 1];
        isReplay = !fresh;
        st._unseenId = chosen.id;
        st._unseenReplay = isReplay;
      }
      mountUnseenCheck(slot, chosen, {
        zh, dark: false,
        isReplay,
        onSeen: opts.onUnseenSeen,
        onFirstTryPass: opts.onUnseenFirstTry,
        onPracticeCorrect: opts.onUnseenPractice,
      });
    }

    // ---------- SEC 01A: DEDICATED 4/4 BEATS 2-3 REST SPLITTING LAB ----------
    if (m.type === 'rhythm_fix_44_rest') {
      const st = mirStore[it.id] || (mirStore[it.id] = { split: false, fixed: false });
      const isOk = st.split === true;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Rhythm Lab · Split the 4/4 Midpoint Rest</span>
          <span class="tnum" style="font-size:12.5px;font-weight:700;color:${isOk ? 'var(--good)' : 'var(--coral)'}">Total: 4/4 ✓ · Grouping: ${isOk ? 'Clear ✓' : 'Crosses midpoint ✗'}</span>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <button type="button" class="btn ${!st.split ? 'coral' : 'outline'} sm" id="r44-m-${it.id}">One minim rest (hides beat 3)</button>
          <button type="button" class="btn ${st.split ? 'spruce' : 'outline'} sm" id="r44-s-${it.id}">Split into 2 crotchet rests</button>
          <button type="button" class="btn outline sm" id="r44-p-${it.id}">♪ Hear 4/4 Pulse</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : 'warn'}">
          ${isOk
            ? '✓ Fixed by hand! Total duration stays 4 crotchets, and the midpoint between beats 2 & 3 is now clearly visible.'
            : 'Total duration is already 4 beats, so do NOT shorten the bar — split the middle minim rest so beats 2 and 3 stay separate.'}
        </div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', timeSig: '4/4', scale: 1.15, barWidth: 320, height: 138,
        notes: isOk
          ? [{ keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'qr', color: '#1E7F5C', label: 'Beat 2' }, { keys: ['b/4'], dur: 'qr', color: '#1E7F5C', label: 'Beat 3' }, { keys: ['g/4'], dur: 'q' }]
          : [{ keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'hr', color: '#D94E34', label: 'Crosses mid' }, { keys: ['g/4'], dur: 'q' }],
      });
      document.getElementById('r44-m-' + it.id).onclick = () => { st.split = false; mountLab(box, it, opts); };
      document.getElementById('r44-s-' + it.id).onclick = () => { st.split = true; mountLab(box, it, opts); PIANO.playRhythmPattern([2, 2, 2, 2], [1, 0, 1, 0], 112); };
      document.getElementById('r44-p-' + it.id).onclick = () => PIANO.playRhythmPattern([2, 2, 2, 2], [1, 0, 1, 0], 112);
      if (st.fixed) appendUnseen(1, 'mir-unseen-' + it.id, 'un_r2');
      return;
    }

    // ---------- SEC 01B: RHYTHM 7/8 REST FIX ----------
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
            ? '✓ Fixed by hand! Total = 7 quavers AND beat grouping = 2 + 2 + 3.'
            : 'Too long (8 quavers). Shorten the final rest to complete the 3-quaver group.'}
        </div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', timeSig: '7/8', scale: 1.12, barWidth: 340, height: 138,
        notes: [
          { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          { keys: ['b/4'], dur: 'q' },
          { keys: ['b/4'], dur: st.restVal === 1 ? '8r' : 'qr', color: isOk ? '#1E7F5C' : '#D94E34', label: isOk ? '✓' : '+1 extra' },
        ],
        beams: [[0, 1], [2, 3]],
      });
      const playCur = () => PIANO.playRhythmPattern(st.restVal === 1 ? [1, 1, 1, 1, 2, 1] : [1, 1, 1, 1, 2, 2], [1, 0, 1, 0, 1, 0], 124);
      document.getElementById('rf-q-' + it.id).onclick = () => { st.restVal = 2; mountLab(box, it, opts); playCur(); };
      document.getElementById('rf-e-' + it.id).onclick = () => { st.restVal = 1; mountLab(box, it, opts); playCur(); };
      document.getElementById('rf-play-' + it.id).onclick = playCur;
      if (st.fixed) appendUnseen(1, 'mir-unseen-' + it.id, 'un_r1');
      return;
    }

    // ---------- SEC 01C: RHYTHM 6/8 BEAMING FIX ----------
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
          ${isOk ? '✓ Grouped 3 + 3 — accents land on quavers 1 and 4 (two dotted-crotchet beats).' : 'Grouped 2 + 2 + 2 — accents land on 1, 3, 5 (3/4 feel, not 6/8).'}
        </div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', timeSig: '6/8', scale: 1.12, barWidth: 320, height: 132,
        notes: Array.from({ length: 6 }, () => ({ keys: ['a/4'], dur: '8' })),
        beams: isOk ? [[0, 2], [3, 5]] : [[0, 1], [2, 3], [4, 5]],
      });
      document.getElementById('r68-222-' + it.id).onclick = () => { st.grp = '222'; mountLab(box, it, opts); PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 0], 120); };
      document.getElementById('r68-33-' + it.id).onclick = () => { st.grp = '33'; mountLab(box, it, opts); PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0], 120); };
      return;
    }

    // ---------- SEC 02: TRANSPOSITION BUILDER (GENEROUS HEIGHT FOR Bb3 LEDGER + LABEL!) ----------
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
        clef: 'treble', scale: 1.18, barWidth: 280, height: 152, staveY: 16,
        notes: [
          { keys: [m.writtenKey], dur: 'h', label: 'Written ' + m.writtenName },
          { keys: [curKey], dur: 'h', color: isExact ? '#1E7F5C' : (samePitchWrongSpell ? '#C88A2B' : '#D94E34'), label: fmtNote(st.letter, st.oct, st.acc) },
        ],
      });
      renderMiniPiano(document.getElementById('mir-piano-' + it.id), {
        lowMidi: Math.min(m.writtenMidi, m.targetMidi) - 5,
        highMidi: Math.max(m.writtenMidi, m.targetMidi) + 6,
        activeMidis: [curMidi], targetMidis: [m.targetMidi],
        warnMidis: curMidi === m.targetMidi ? [] : [curMidi],
      });
      document.getElementById('tb-dn-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, -1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc)); };
      document.getElementById('tb-up-' + it.id).onclick = () => { const n = stepNote(st.letter, st.oct, 1); st.letter = n.letter; st.oct = n.oct; mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc)); };
      box.querySelectorAll('[data-tacc]').forEach((b) => { b.onclick = () => { st.acc = b.getAttribute('data-tacc'); mountLab(box, it, opts); PIANO.playInterval(m.writtenMidi, noteToMidi(st.letter, st.oct, st.acc)); }; });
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
        clef: st.clef, scale: 1.2, barWidth: 260, height: 138,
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

    // ---------- SEC 03: ACCURATE SCALE ACCIDENTAL EDITOR (SUPPORTS Bb->Bn IN D MINOR!) ----------
    if (m.type === 'scale_editor') {
      const deg6Default = m.deg6KeySig || '';
      const deg6Raised = m.deg6Raised || '#';
      const st = mirStore[it.id] || (mirStore[it.id] = { deg6RaisedOn: false, acc7: 'n', fixed: false });
      const isOk = st.acc7 === m.targetAcc && !st.deg6RaisedOn;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      const curMidis = [...m.midis];
      if (st.deg6RaisedOn) curMidis[5] += 1;
      if (st.acc7 === '#') curMidis[6] += 1;
      else if (st.acc7 === 'b') curMidis[6] -= 1;

      const modKey = (k, acc) => k.split('/')[0][0] + (acc || '') + '/' + k.split('/')[1];
      const staffNotes = m.notes.map((k, idx) => {
        if (idx === 5) {
          const acc = st.deg6RaisedOn ? deg6Raised : deg6Default;
          return { keys: [modKey(k, acc)], dur: 'q', color: st.deg6RaisedOn ? '#C88A2B' : undefined, label: '6th' };
        }
        if (idx === 6) return { keys: [modKey(k, st.acc7)], dur: 'q', color: isOk ? '#1E7F5C' : '#D94E34', label: '7th' };
        return { keys: [k], dur: 'q' };
      });

      let scaleMsg = 'Adjust the 7th degree accidental directly above to create the harmonic minor leading note.';
      if (isOk) scaleMsg = '✓ Fixed by hand! Only the 7th degree is raised — hear the 3-semitone harmonic minor pull into the tonic.';
      else if (st.deg6RaisedOn && st.acc7 === m.targetAcc) scaleMsg = 'Raising BOTH the 6th and 7th degrees creates melodic minor ascending — restore degree 6 to keep harmonic minor.';
      else if (st.deg6RaisedOn && st.acc7 !== m.targetAcc) scaleMsg = 'Raising degree 6 alone while degree 7 stays natural is neither harmonic nor melodic minor (melodic minor ascending raises BOTH degrees 6 and 7; harmonic minor raises ONLY degree 7).';

      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hands-On Scale Editor · Edit Degrees 6 &amp; 7 (${esc(m.scaleName)})</span>
          <button type="button" class="btn outline sm" id="se-play-${it.id}">♪ Hear Your Scale</button>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <span style="font-size:13px;font-weight:700;color:var(--muted)">6th degree:</span>
          <button type="button" class="btn ${!st.deg6RaisedOn ? 'spruce' : 'outline'} sm" id="s6-k-${it.id}">Key sig</button>
          <button type="button" class="btn ${st.deg6RaisedOn ? 'spruce' : 'outline'} sm" id="s6-r-${it.id}">${esc(m.deg6RaisedLabel || 'Raise 6th (♯)')}</button>
          <span style="font-size:13px;font-weight:700;color:var(--muted);margin-left:6px">7th degree:</span>
          <button type="button" class="btn ${st.acc7 === 'b' ? 'outline' : 'outline'} sm" data-s7="b">♭</button>
          <button type="button" class="btn ${st.acc7 === 'n' ? 'coral' : 'outline'} sm" data-s7="n">♮</button>
          <button type="button" class="btn ${st.acc7 === '#' ? 'spruce' : 'outline'} sm" data-s7="#">♯</button>
        </div>
        <div class="mir-status ${isOk ? 'ok' : 'warn'}">${esc(scaleMsg)}</div>
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', scale: 1.04, barWidth: 380, height: 138, notes: staffNotes,
      });
      document.getElementById('s6-k-' + it.id).onclick = () => { st.deg6RaisedOn = false; mountLab(box, it, opts); };
      document.getElementById('s6-r-' + it.id).onclick = () => { st.deg6RaisedOn = true; mountLab(box, it, opts); };
      box.querySelectorAll('[data-s7]').forEach((b) => {
        b.onclick = () => {
          st.acc7 = b.getAttribute('data-s7');
          mountLab(box, it, opts);
          const nextM = [...m.midis];
          if (st.deg6RaisedOn) nextM[5] += 1;
          if (st.acc7 === '#') nextM[6] += 1; else if (st.acc7 === 'b') nextM[6] -= 1;
          PIANO.playNotes(nextM, 0.26);
        };
      });
      document.getElementById('se-play-' + it.id).onclick = () => PIANO.playNotes(curMidis, 0.26);
      if (st.fixed) appendUnseen(3, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 04: ENHARMONIC INTERVAL EDITOR ----------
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
        clef: m.clef || 'bass', scale: 1.2, barWidth: 270, height: 142,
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

    // ---------- SEC 05: BLIND CADENCE LAB ----------
    if (m.type === 'blind_cadence_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { guess: '', played: {}, fixed: false });
      const revealed = !!st.guess;
      const isOk = st.guess === 'A';
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }

      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Harmony Lab · Blind Cadence Comparison</span></div>
        <div style="font-size:14px;font-weight:700">Step 1: Play Phrase A and Phrase B first — which phrase sounds FINISHED?</div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="bc-pa-${it.id}">♪ Play Phrase A${st.played.A ? ' ✓' : ''}</button>
          <button type="button" class="btn outline sm" id="bc-pb-${it.id}">♪ Play Phrase B${st.played.B ? ' ✓' : ''}</button>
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
              <strong>Phrase A · C Major</strong><br>IV → I (F → C) · <strong>Plagal</strong>
            </div>
            <div style="padding:10px;border-radius:10px;background:var(--paper);border:1px solid var(--line-strong)">
              <strong>Phrase B · F Major</strong><br>I → V (F → C) · <strong>Imperfect</strong>
            </div>
          </div>` : ''}
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;

      document.getElementById('bc-pa-' + it.id).onclick = () => { st.played.A = true; PIANO.playProgression([[48, 55, 60, 64], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92); mountLab(box, it, opts); };
      document.getElementById('bc-pb-' + it.id).onclick = () => { st.played.B = true; PIANO.playProgression([[58, 62, 65, 70], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92); mountLab(box, it, opts); };
      document.getElementById('bc-ga-' + it.id).onclick = () => { st.guess = 'A'; mountLab(box, it, opts); };
      document.getElementById('bc-gb-' + it.id).onclick = () => { st.guess = 'B'; mountLab(box, it, opts); };
      if (st.fixed) appendUnseen(5, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- SEC 06: TERMS SINGLE-PARAMETER AUDIO LAB ----------
    if (m.type === 'term_toggle_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { mode: 'plain' });
      const labels = {
        plain: 'Plain: steady tempo, even dynamics, legato.',
        morendo: 'Morendo: dying away — tempo slows and volume fades.',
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
        b.onclick = () => { st.mode = b.getAttribute('data-tm'); onViewed(it.id); mountLab(box, it, opts); PIANO.playTermDemo(st.mode); };
      });
      return;
    }

    // ---------- SEC 07: SCORE EVIDENCE LOCATOR ----------
    if (m.type === 'score_evidence_lab') {
      const st = mirStore[it.id] || (mirStore[it.id] = { pickBar: null, fixed: false });
      const isOk = st.pickBar === m.keyEvidenceBar;
      if (isOk && !st.fixed) { st.fixed = true; onHandFix(it.id); }
      const bars = m.highestBar === 6 ? [1, 2, 3, 4, 5, 6, 7, 8] : [1, 2, 3, 4];
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hands-On Score Evidence Lab · Locate the Leading-Note Bar</span></div>
        <div style="font-size:13.5px;font-weight:700">Click the bar that provides the decisive leading-note evidence before the final tonic:</div>
        <div class="mir-controls">
          ${bars.map((bn) => `<button type="button" class="btn ${st.pickBar === bn ? (bn === m.keyEvidenceBar ? 'spruce' : 'coral') : 'outline'} sm" data-eb="${bn}">Bar ${bn}</button>`).join('')}
        </div>
        ${st.pickBar ? `
          <div class="mir-status ${isOk ? 'ok' : 'warn'}">
            ${isOk ? `✓ Bar ${m.keyEvidenceBar} located! ` + esc((m.barsDesc || []).join(' · ')) : `Check the penultimate bar right before the final tonic — look for the 7th-degree leading note resolving home.`}
          </div>` : ''}
        ${st.fixed ? `<div id="mir-unseen-${it.id}"></div>` : ''}`;
      box.querySelectorAll('[data-eb]').forEach((b) => { b.onclick = () => { st.pickBar = Number(b.getAttribute('data-eb')); mountLab(box, it, opts); }; });
      if (st.fixed) appendUnseen(7, 'mir-unseen-' + it.id);
      return;
    }

    // ---------- AUDIO DEMONSTRATIONS (Strictly tagged as Demo Viewed, NEVER fake Fixed) ----------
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

  window.TheoryLab = { renderMiniPiano, mountHeroChallenge, mountLab, mountUnseenCheck };
})();
