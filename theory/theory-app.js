/* Dottino · ABRSM Grade 5 Music Theory Interactive App (Flagship V2)
   P0: Deterministic option shuffling (preserved on resume), zero stem/title spoilers,
       exact section-ratio Quick Diagnostic formula, non-75-mark Drill accuracy scale.
   P1: All 7 sections hands-on Interactive Staff Labs, 3 separated banks (Mock / Drill / Unseen Mastery),
       per-wrong-choice diagnostic routing + restrained Basso, personal error-grouped study plan.
   P2: Redesigned Hero Alto-clef hands-on rewrite + Mini-Piano + Unseen Check,
       VexFlow Save the Pass (47->48->49->50), blind cadence primer, safe session resume. */
(function () {
  'use strict';

  const DATA = window.TheoryPaper1;
  const STAFF = window.TheoryStaff;
  const PIANO = window.TheoryPiano;
  const LAB = window.TheoryLab;
  const QUICK_DIAG = window.TheoryQuickDiag || null;
  const DRILLS = window.TheoryDrills || { DRILL_GROUPS: [], UNSEEN_CHECKS: [], ERROR_LABELS: {} };
  if (!DATA) return;

  const SESSION_KEY = 'dottino:theory5:session:v3';
  const HISTORY_KEY = 'dottino:theory5:history:v3';
  const MASTERY_KEY = 'dottino:theory5:mastery:v2';
  const ZH_KEY = 'dottino:theory5:zh';

  // Unified 5-Paper Mock Registry (375 exact marks — NEVER leaked into Section Drills!)
  const PAID_MAP = window.TheoryPapers || {};
  const ALL_PAPERS = [
    {
      id: 'paper1',
      num: 1,
      title: 'Paper #1 · Core Diagnostic & Mock',
      subtitle: 'Allegretto 3/4 Context · B♭ Clarinet · 5♯ / 6♭ · Enharmonic Intervals',
      paid: false,
      contextLabel: 'Bars 1–4 · Allegretto',
      contextScore: DATA.CONTEXT_SCORE,
      contextScore2: DATA.CONTEXT_SCORE_2,
      GROUPS: DATA.GROUPS,
    },
    PAID_MAP.paper2,
    PAID_MAP.paper3,
    PAID_MAP.paper4,
    PAID_MAP.paper5,
  ].filter(Boolean);

  // Map every group (both Mock papers & separate Drill bank) by ID
  const GROUP_INDEX = {};
  ALL_PAPERS.forEach((p) => {
    (p.GROUPS || []).forEach((g) => {
      g._paperId = p.id;
      g._bank = 'mock';
      GROUP_INDEX[g.id] = g;
    });
  });
  (DRILLS.DRILL_GROUPS || []).forEach((g) => {
    g._paperId = 'drill';
    g._bank = 'drill';
    GROUP_INDEX[g.id] = g;
  });
  if (QUICK_DIAG && Array.isArray(QUICK_DIAG.GROUPS)) {
    QUICK_DIAG.GROUPS.forEach((g) => {
      g._paperId = 'quick';
      g._bank = 'quick';
      GROUP_INDEX[g.id] = g;
    });
  }

  // Unlock preview hook for local QA (?unlocktest=1 / ?unlocktest=0)
  try {
    const sp0 = new URLSearchParams(location.search);
    if (sp0.get('unlocktest') === '1') sessionStorage.setItem('dottino:theory5:unlocktest', '1');
    else if (sp0.get('unlocktest') === '0') sessionStorage.removeItem('dottino:theory5:unlocktest');
  } catch (e) {}

  // Bot-proof GoatCounter helper
  const TRACK = (function () {
    let ref = 'direct';
    try {
      const sp = new URLSearchParams(location.search);
      const r = sp.get('ref') || sp.get('utm_source') || '';
      if (r) ref = r.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 28) || 'direct';
    } catch (e) {}
    let humanFired = false;
    function blocked() {
      try {
        if (localStorage.getItem('dottino:notrack') === '1') return true;
        if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') return true;
      } catch (e) {}
      return false;
    }
    function send(path, title) {
      if (blocked()) return;
      try {
        if (window.goatcounter && typeof window.goatcounter.count === 'function') {
          window.goatcounter.count({ path: 'event/theory/' + path, title: title || path, event: true });
        }
      } catch (e) {}
    }
    function markHuman() {
      if (humanFired) return;
      humanFired = true;
      send('human/' + ref, 'theory human ' + ref);
    }
    ['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, markHuman, { once: true, passive: true }));
    return { send, ref: () => ref };
  })();

  // Deterministic PRNG for session option shuffling (preserves exact order on resume!)
  function hashStr(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function isCanonicalBinary(opts) {
    if (!opts || opts.length !== 2) return false;
    const a = String(opts[0]).toLowerCase();
    const b = String(opts[1]).toLowerCase();
    return (a.startsWith('true') && b.startsWith('false')) ||
      (a.startsWith('false') && b.startsWith('true')) ||
      (a.startsWith('yes') && b.startsWith('no')) ||
      (a.startsWith('no') && b.startsWith('yes'));
  }

  function getShuffledOpts(item, seed) {
    const arr = [...item.opts];
    if (isCanonicalBinary(arr)) {
      // Always place True/Yes first and False/No second (never keep answer pinned to index 0!)
      const a = String(arr[0]).toLowerCase();
      if (a.startsWith('false') || a.startsWith('no')) return [arr[1], arr[0]];
      return arr;
    }
    let s = hashStr(String(seed || 1) + ':' + item.id);
    for (let i = arr.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = (s >>> 16) % (i + 1);
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  // Separate Mastery Store (viewedDemo vs fixedByHand vs firstTryUnseen vs practiceUnseen vs seenUnseen)
  function readMastery() {
    try {
      const m = JSON.parse(localStorage.getItem(MASTERY_KEY) || 'null');
      if (m && typeof m === 'object') {
        return {
          fixedByHand: Array.isArray(m.fixedByHand) ? m.fixedByHand : [],
          viewedDemo: Array.isArray(m.viewedDemo) ? m.viewedDemo : [],
          firstTryUnseen: Array.isArray(m.firstTryUnseen) ? m.firstTryUnseen : [],
          practiceUnseen: Array.isArray(m.practiceUnseen) ? m.practiceUnseen : [],
          seenUnseen: Array.isArray(m.seenUnseen) ? m.seenUnseen : [],
        };
      }
    } catch (e) {}
    return { fixedByHand: [], viewedDemo: [], firstTryUnseen: [], practiceUnseen: [], seenUnseen: [] };
  }

  function recordMastery(kind, id) {
    const m = readMastery();
    if (!m[kind]) return;
    if (!m[kind].includes(id)) {
      m[kind].push(id);
      try { localStorage.setItem(MASTERY_KEY, JSON.stringify(m)); } catch (e) {}
    }
  }

  // Global app state
  const state = {
    view: 'landing', // 'landing' | 'exam' | 'result' | 'recovery' | 'review'
    zh: false,
    priceLabel: '£39',
    heroLab: { letter: 'f', oct: 4, acc: '#', solved: false, movedOnce: false, showStepHint: false },
    primerIdx: 0,
    primerBlindGuess: '',
    primerShowRuleOverride: false,
    examinerPicks: {},
    confirmDiscard: false,
    exam: null,
    result: null,
    recoveryIdx: 0,
    reviewFilter: 'missed',
    mirState: {},
    sessionFixedIds: {},
    sessionFirstTryIds: {},
    sessionPracticeIds: {},
  };

  try {
    const savedZh = localStorage.getItem(ZH_KEY);
    const sp0 = new URLSearchParams(location.search);
    const urlLang = (sp0.get('lang') || '').toLowerCase();
    const urlRef = (sp0.get('ref') || '').toLowerCase();
    if (urlLang === 'zh') {
      state.zh = true;
    } else if (urlLang === 'en') {
      state.zh = false;
    } else if (savedZh === '1' || savedZh === '0') {
      state.zh = savedZh === '1';
    } else {
      const navLang = String((navigator.languages && navigator.languages[0]) || navigator.language || '').toLowerCase();
      state.zh = navLang.startsWith('zh') || urlRef.includes('xhs');
    }
  } catch (e) {}

  function priceHtml() {
    return `<span data-price-label>${esc(state.priceLabel)}</span>`;
  }

  function refreshPriceLabels() {
    document.querySelectorAll('[data-price-label]').forEach((el) => {
      el.textContent = state.priceLabel;
    });
  }

  // Non-blocking Paddle local currency preview (shows HK$ / S$ / RM / $ / £ by visitor IP)
  if (window.DottinoPay && typeof window.DottinoPay.previewPrice === 'function') {
    window.DottinoPay.previewPrice('theory5', '£39').then((lbl) => {
      if (lbl && lbl !== state.priceLabel) {
        state.priceLabel = lbl;
        refreshPriceLabels();
      }
    }).catch(() => {});
  }

  let timerHandle = null;
  const $app = document.getElementById('app');
  const $zhBtn = document.getElementById('zh-toggle');
  const $modalRoot = document.getElementById('modal-root');

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    return h > 0 ? `${h}:${pad(m)}:${pad(r)}` : `${pad(m)}:${pad(r)}`;
  }

  function getPaper(paperId) {
    return ALL_PAPERS.find((p) => p.id === paperId) || ALL_PAPERS[0];
  }

  function getGroup(id) {
    return GROUP_INDEX[id] || DATA.GROUPS.find((g) => g.id === id);
  }

  function getSection(secId) {
    return DATA.SECTIONS.find((s) => s.id === secId);
  }

  function inferErrTag(group, item) {
    if (item && item.errTag) return item.errTag;
    if (group && group.errTag) return group.errTag;
    const sec = group ? group.sec : 1;
    const txt = ((group && group.stem) || '') + ' ' + ((item && item.prompt) || '');
    if (sec === 1) return 'rhythm_grouping';
    if (sec === 2) return /transpos|clarinet|horn|trumpet|sounding|written/i.test(txt) ? 'transposition' : 'clefs_keys';
    if (sec === 3) return /harmonic|melodic|chromatic|scale/i.test(txt) ? 'minor_scales' : 'clefs_keys';
    if (sec === 4) return 'enharmonic';
    if (sec === 5) return 'cadence_harmony';
    if (sec === 6) return 'terms_instruments';
    return 'score_context';
  }

  function saveSession() {
    if (!state.exam) return;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        mode: state.exam.mode,
        paperId: state.exam.paperId || 'paper1',
        drillSecId: state.exam.drillSecId || null,
        title: state.exam.title || '',
        seed: state.exam.seed,
        groupIds: state.exam.groupIds,
        idx: state.exam.idx,
        answers: state.exam.answers,
        flags: state.exam.flags,
        remainingSec: state.exam.remainingSec,
        startedAt: state.exam.startedAt,
      }));
    } catch (e) {}
  }

  function loadSavedSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      const obj = JSON.parse(raw);
      if (!obj || !Array.isArray(obj.groupIds) || !obj.groupIds.length) return null;
      return obj;
    } catch (e) { return null; }
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function readHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); }
    catch (e) { return []; }
  }

  function paperStats(paperId) {
    const list = readHistory().filter((h) => (h.paperId || 'paper1') === paperId && h.mode === 'full');
    if (!list.length) return null;
    // list is newest-first; oldest is first attempt!
    const first = list[list.length - 1];
    const best = Math.max(...list.map((h) => h.score75 || 0));
    return { first: first.score75, best, attempts: list.length };
  }

  function saveHistory(res) {
    try {
      const prev = readHistory();
      prev.unshift({
        date: new Date().toISOString(),
        mode: res.mode,
        paperId: res.paperId || 'paper1',
        score75: res.score75,
        rawEarned: res.rawEarned,
        rawTotal: res.rawTotal,
        pct: res.accuracyPct,
        band: res.band.key,
      });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(prev.slice(0, 30)));
    } catch (e) {}
  }

  function hasTheoryPaid() {
    try {
      if (sessionStorage.getItem('dottino:theory5:unlocktest') === '1') return true;
    } catch (e) {}
    return !!(window.DottinoPay && typeof window.DottinoPay.hasAccess === 'function' && window.DottinoPay.hasAccess('theory5'));
  }

  function syncZhButton() {
    if (!$zhBtn) return;
    const locked = state.view === 'exam';
    $zhBtn.disabled = locked;
    $zhBtn.setAttribute('aria-pressed', (!locked && state.zh) ? 'true' : 'false');
    $zhBtn.textContent = locked
      ? '考试模式 · 英文原卷'
      : (state.zh ? '中文考点释义：开' : '中文考点释义：关');
  }

  if ($zhBtn) {
    $zhBtn.addEventListener('click', () => {
      if (state.view === 'exam') return;
      state.zh = !state.zh;
      try { localStorage.setItem(ZH_KEY, state.zh ? '1' : '0'); } catch (e) {}
      syncZhButton();
      render();
    });
  }

  document.getElementById('brand-home').addEventListener('click', (e) => {
    if (state.view === 'exam') {
      e.preventDefault();
      saveSession();
      stopTimer();
      PIANO && PIANO.stop();
      state.view = 'landing';
      render();
    } else if (state.view !== 'landing') {
      e.preventDefault();
      PIANO && PIANO.stop();
      state.view = 'landing';
      render();
    }
  });

  function stopTimer() {
    if (timerHandle) { clearInterval(timerHandle); timerHandle = null; }
  }

  function startTimer() {
    stopTimer();
    timerHandle = setInterval(() => {
      if (!state.exam || state.view !== 'exam') { stopTimer(); return; }
      if (state.exam.remainingSec > 0) {
        state.exam.remainingSec -= 1;
        const el = document.getElementById('exam-timer-val');
        if (el) {
          el.textContent = fmtTime(state.exam.remainingSec);
          if (state.exam.remainingSec <= 300) el.classList.add('warn');
        }
        if (state.exam.remainingSec % 5 === 0) saveSession();
        if (state.exam.remainingSec === 0) {
          state.exam.timeNotice = true;
          saveSession();
          render();
        }
      }
    }, 1000);
  }

  // Start or Resume Exam / Independent Section Drill
  function startExam(mode, resumeData, paperId, drillSecId) {
    PIANO && PIANO.stop();
    state.confirmDiscard = false;
    if (resumeData) {
      state.exam = Object.assign({ mapOpen: false, timeNotice: false, paperId: 'paper1', seed: 104729 }, resumeData);
    } else if (mode === 'drill') {
      const sec = getSection(drillSecId || 1);
      const paid = hasTheoryPaid();
      if (!paid && sec.id !== 1) {
        openMasteryCheckout();
        return;
      }
      // Strictly draw from SEPARATED Training/Drill Bank (NEVER leaks Papers #2-#5!)
      const groups = (DRILLS.DRILL_GROUPS || []).filter((g) => g.sec === sec.id);
      const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
      state.exam = {
        mode: 'drill',
        paperId: 'drill',
        drillSecId: sec.id,
        title: `Section 0${sec.id} Training Drill · ${sec.name}`,
        seed,
        groupIds: groups.map((g) => g.id),
        idx: 0,
        answers: {},
        flags: {},
        remainingSec: 12 * 60,
        startedAt: Date.now(),
        mapOpen: false,
        timeNotice: false,
      };
      saveSession();
      TRACK.send('start/drill-s' + sec.id, 'theory drill sec ' + sec.id);
    } else {
      const paper = getPaper(paperId || 'paper1');
      if (paper.paid && !hasTheoryPaid()) {
        openMasteryCheckout();
        return;
      }
      const groups = mode === 'quick'
        ? ((QUICK_DIAG && QUICK_DIAG.GROUPS) || DATA.GROUPS.filter((g) => g.quick))
        : paper.GROUPS;
      const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
      state.exam = {
        mode,
        paperId: mode === 'quick' ? 'quick' : paper.id,
        title: mode === 'quick' ? '15-Min Quick Diagnostic' : `Full 75-Mark Mock · Paper #${paper.num}`,
        seed,
        groupIds: groups.map((g) => g.id),
        idx: 0,
        answers: {},
        flags: {},
        remainingSec: mode === 'quick' ? 15 * 60 : 120 * 60,
        startedAt: Date.now(),
        mapOpen: false,
        timeNotice: false,
      };
      saveSession();
      TRACK.send('start/' + mode + '-' + paper.id, 'theory start ' + mode + ' ' + paper.id);
    }
    state.view = 'exam';
    startTimer();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Exact Scoring (Item-Level Section Accuracy for Quick Diagnostic -> 100% consistent with section bars!)
  function scoreExam(exam) {
    const groups = exam.groupIds.map(getGroup).filter(Boolean);
    const bySec = {};
    DATA.SECTIONS.forEach((s) => {
      bySec[s.id] = { sec: s, earned: 0, possible: 0, missed: [] };
    });

    let rawEarned = 0;
    let rawTotal = 0;
    const allItems = [];
    const errorBuckets = {};

    groups.forEach((g) => {
      g.items.forEach((it) => {
        const userAns = exam.answers[it.id] || '';
        const ok = userAns === it.ans;
        const pts = it.marks || 1;
        rawTotal += pts;
        bySec[g.sec].possible += pts;
        if (ok) {
          rawEarned += pts;
          bySec[g.sec].earned += pts;
        }
        const errTag = inferErrTag(g, it);
        const entry = { group: g, item: it, userAns, ok, errTag, flagged: !!exam.flags[g.id] };
        allItems.push(entry);
        if (!ok) {
          bySec[g.sec].missed.push(entry);
          if (!errorBuckets[errTag]) errorBuckets[errTag] = { tag: errTag, lostMarks: 0, items: [] };
          errorBuckets[errTag].lostMarks += pts;
          errorBuckets[errTag].items.push(entry);
        }
      });
    });

    let weightedSum = 0;
    const sectionBreakdown = DATA.SECTIONS.map((s) => {
      const b = bySec[s.id];
      const ratio = b.possible > 0 ? b.earned / b.possible : 0;
      const estSec = exam.mode === 'quick' ? ratio * s.max : b.earned;
      weightedSum += estSec;
      return {
        sec: s,
        earned: b.earned,
        possible: b.possible,
        estSec: Math.round(estSec * 10) / 10,
        pct: b.possible > 0 ? Math.round(ratio * 100) : 0,
        missed: b.missed,
      };
    });

    const accuracyPct = rawTotal > 0 ? Math.round((rawEarned / rawTotal) * 100) : 0;
    let score75 = exam.mode === 'quick' ? Math.round(weightedSum) : (exam.mode === 'full' ? rawEarned : null);
    if (score75 !== null) score75 = Math.max(0, Math.min(75, score75));

    let band;
    if (exam.mode === 'drill') {
      if (accuracyPct >= 85) band = { key: 'secure', label: 'Secure', zh: '掌握稳固 (≥85%)', cls: 'pass' };
      else if (accuracyPct >= 67) band = { key: 'dev', label: 'Developing', zh: '达标巩固中 (67–84%)', cls: 'merit' };
      else band = { key: 'below', label: 'Needs Practice', zh: '需重点强化 (<67%)', cls: 'below' };
    } else {
      if (score75 >= 65) band = { key: 'dist', label: 'Distinction', zh: '优秀 (Distinction)', cls: 'dist' };
      else if (score75 >= 60) band = { key: 'merit', label: 'Merit', zh: '良好 (Merit)', cls: 'merit' };
      else if (score75 >= 50) band = { key: 'pass', label: 'Pass', zh: '及格 (Pass)', cls: 'pass' };
      else band = { key: 'below', label: 'Below Pass', zh: '暂未达及格线', cls: 'below' };
    }

    const errorPlan = Object.values(errorBuckets).sort((a, b) => b.lostMarks - a.lostMarks);
    const weakSecs = [...sectionBreakdown].filter((s) => s.possible > 0).sort((a, b) => a.pct - b.pct);
    const topRecover = [];
    for (const ws of weakSecs) {
      for (const m of ws.missed) {
        if (topRecover.length < 3) topRecover.push(m);
      }
      if (topRecover.length >= 3) break;
    }

    const totalSec = exam.mode === 'full' ? 120 * 60 : (exam.mode === 'drill' ? 12 * 60 : 15 * 60);
    const elapsedSec = Math.max(1, totalSec - (exam.remainingSec || 0));

    return {
      mode: exam.mode,
      paperId: exam.paperId || 'paper1',
      drillSecId: exam.drillSecId || null,
      title: exam.title || 'ABRSM Grade 5 Theory',
      score75,
      weightedExact: Math.round(weightedSum * 10) / 10,
      accuracyPct,
      rawEarned,
      rawTotal,
      band,
      sectionBreakdown: exam.mode === 'drill' ? sectionBreakdown.filter((s) => s.possible > 0) : sectionBreakdown,
      errorPlan,
      topRecover,
      allItems,
      elapsedSec,
      dateStr: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    };
  }

  function submitExam() {
    if (!state.exam) return;
    stopTimer();
    closeModal();
    const res = scoreExam(state.exam);
    state.result = res;
    state.sessionFixedIds = {};
    state.sessionFirstTryIds = {};
    state.sessionPracticeIds = {};
    state.recoveryIdx = 0;
    state.reviewFilter = res.rawEarned < res.rawTotal ? 'missed' : 'all';
    clearSession();
    saveHistory(res);
    TRACK.send('finish/' + res.mode, 'theory finish ' + res.mode + ' ' + (res.score75 !== null ? res.score75 : res.accuracyPct));
    state.view = 'result';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ===================== CHECKOUT / MONETIZATION =====================
  function openMasteryCheckout() {
    TRACK.send('buy-click', 'theory mastery pack click');
    if (hasTheoryPaid()) {
      showInfoModal(
        'Grade 5 Mastery Pack Active',
        'All 5 full 75-mark papers (375 marks), the separate 7-section training drill bank, and unseen mastery checks are unlocked on this browser.',
        'Open Paper Library'
      );
      return;
    }
    const pay = window.DottinoPay;
    const hasPrice = pay && pay.CFG && pay.CFG.prices && pay.CFG.prices.theory5;
    if (pay && hasPrice && pay.active()) {
      pay.buy('theory5', {
        lang: state.zh ? 'zh' : 'en',
        ref: TRACK.ref(),
        onDone: (ok) => {
          if (ok) {
            render();
            showInfoModal('Unlocked · Grade 5 Mastery Pack', 'Thank you! All 5 full 75-mark mock papers and all 7 independent section drill banks are now unlocked.', 'Continue');
          }
        },
      }).catch(() => showCheckoutFallbackModal());
    } else {
      showCheckoutFallbackModal();
    }
  }

  function showCheckoutFallbackModal() {
    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="m-title">
          <div class="eyebrow">Grade 5 Complete Exam Mastery Pack · ${priceHtml()}</div>
          <h3 id="m-title" style="font-family:var(--f-serif);font-size:24px">Could not open Paddle overlay</h3>
          <p style="color:var(--muted);font-size:14.5px">
            If your browser or network blocked Paddle checkout, try disabling ad-blockers or email tim@dottino.app for direct help.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:4px">
            <a class="btn spruce" href="mailto:tim@dottino.app?subject=ABRSM%20Grade%205%20Theory%20Mastery%20Pack">Contact Tim</a>
            <button type="button" class="btn outline" id="m-close">Close</button>
          </div>
        </div>
      </div>`;
    document.getElementById('m-close').onclick = closeModal;
    document.getElementById('modal-bg').onclick = (e) => { if (e.target.id === 'modal-bg') closeModal(); };
  }

  function showRestoreModal() {
    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="r-title">
          <h3 id="r-title" style="font-family:var(--f-serif);font-size:23px">Restore your Dottino purchase</h3>
          <p style="color:var(--muted);font-size:14.5px">Enter the email address used at Paddle checkout to unlock your Grade 5 Theory Mastery Pack on this device.</p>
          <input type="email" id="restore-email" class="exam-input" style="max-width:100%" placeholder="name@example.com">
          <div id="restore-msg" style="font-size:13.5px;min-height:1.2em;color:var(--muted)"></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn spruce" id="r-go">Restore Access</button>
            <button type="button" class="btn outline" id="r-close">Cancel</button>
          </div>
        </div>
      </div>`;
    document.getElementById('r-close').onclick = closeModal;
    document.getElementById('modal-bg').onclick = (e) => { if (e.target.id === 'modal-bg') closeModal(); };
    document.getElementById('r-go').onclick = async () => {
      const email = (document.getElementById('restore-email').value || '').trim();
      const msg = document.getElementById('restore-msg');
      if (!email) { msg.textContent = 'Please enter your checkout email.'; return; }
      msg.textContent = 'Checking Paddle receipts…';
      try {
        const ok = window.DottinoPay && await window.DottinoPay.restore(email);
        if (ok) {
          msg.style.color = 'var(--good)';
          msg.textContent = 'Purchase restored! Refreshing…';
          setTimeout(() => { closeModal(); render(); }, 600);
        } else {
          msg.style.color = 'var(--coral)';
          msg.textContent = 'No active license found for that email. Need help? Email tim@dottino.app.';
        }
      } catch (e) {
        msg.style.color = 'var(--coral)';
        msg.textContent = 'Unable to verify right now. Please try again or email tim@dottino.app.';
      }
    };
  }

  function showInfoModal(title, body, btnText) {
    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true">
          <h3 style="font-family:var(--f-serif);font-size:23px">${esc(title)}</h3>
          <p style="color:var(--muted);font-size:14.5px">${esc(body)}</p>
          <div><button type="button" class="btn spruce" id="i-ok">${esc(btnText || 'OK')}</button></div>
        </div>
      </div>`;
    document.getElementById('i-ok').onclick = closeModal;
    document.getElementById('modal-bg').onclick = (e) => { if (e.target.id === 'modal-bg') closeModal(); };
  }

  function closeModal() { $modalRoot.innerHTML = ''; }

  // ===================== LANDING VIEW =====================
  function renderLanding() {
    const saved = loadSavedSession();
    let resumeHtml = '';
    if (saved) {
      const ansCount = Object.keys(saved.answers || {}).length;
      const totalMarks = saved.groupIds.reduce((sum, gid) => sum + (getGroup(gid)?.items.length || 0), 0);
      const label = saved.title || (saved.mode === 'quick' ? '15-Min Quick Diagnostic' : 'Full 75-Mark Mock');
      resumeHtml = `
        <div class="resume-bar">
          <div>
            <b>Continue where you left off: ${esc(label)}</b>
            <span class="tnum">${ansCount} / ${totalMarks} marks answered · ${fmtTime(saved.remainingSec)} remaining</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <button type="button" class="btn spruce sm" id="btn-resume">Resume Session →</button>
            ${state.confirmDiscard
              ? `<button type="button" class="btn coral sm" id="btn-discard-yes">Confirm Discard</button>
                 <button type="button" class="btn outline sm" id="btn-discard-no">Keep</button>`
              : `<button type="button" class="btn outline sm" id="btn-discard-ask" style="font-size:12.5px;color:var(--muted)">Reset</button>`}
          </div>
        </div>`;
    }

    const primer = DATA.PRIMERS[state.primerIdx] || DATA.PRIMERS[0];
    const fixedCount = DATA.SAVE_THE_PASS.filter((sp) => state.examinerPicks[sp.id] === sp.ans).length;
    const exScore = 47 + fixedCount;
    const exPassed = exScore >= 50;
    const paid = hasTheoryPaid();
    const mastery = readMastery();

    $app.innerHTML = `
      <!-- OXFORD SPRUCE HERO COVER + HANDS-ON SIGNATURE CHALLENGE (MOBILE-FIRST ORDER!) -->
      <section class="hero-cover">
        <div class="hero-copy-col">
          <div class="hero-lead-top">
            <div class="hero-kicker">ABRSM Grade 5 Music Theory · Online Exam Syllabus</div>
            <h1 class="hero-title">See it. Hear it. Fix it.</h1>
            <div class="hero-italic">75 marks. 7 sections. Real notation &amp; hands-on score repair.</div>
          </div>
          <div class="hero-lead-bottom">
            <p class="hero-sub">
              Try the 30-second Alto-clef rewrite first — or jump straight into an independent 15-minute diagnostic that maps your Grade 5 mark traps without spoiling any of the 5 mock papers.
            </p>
            ${state.zh ? `<div class="zh-note" style="background:rgba(230,190,106,0.14);color:#FFFDF9;border-color:var(--gold-bright)">全真对齐英皇五级乐理线上机考（7 板块 75 分 · 50 及格 / 60 良好 / 65 优秀）。先亲手改一道中音谱号等音题，再用独立 15 分钟诊断锁定你的失分规律。</div>` : ''}
            <div class="hero-ctas">
              <button type="button" class="btn gold" id="cta-quick">Start 15-Min Diagnostic →</button>
              <button type="button" class="btn outline-light" id="cta-full">Full 75-Mark Mock (2 hrs)</button>
            </div>
            <div class="hero-meta tnum">
              <span>Pass 50 · Merit 60 · Distinction 65</span>
              <span>No sign-up needed</span>
              <span>Paper #1 free</span>
            </div>
          </div>
        </div>

        <!-- REDESIGNED P4 HANDS-ON SIGNATURE CHALLENGE -->
        <div class="specimen-box" id="hero-challenge-mount"></div>
      </section>

      ${resumeHtml}

      <!-- 7 THREE-MINUTE RULE PRIMERS -->
      <section class="section" id="primers">
        <div class="sec-head">
          <div>
            <div class="eyebrow">3-Minute Rule Primers · Learn Before You Drill</div>
            <h2 class="sec-title">Every Grade 5 rule, heard on a real piano</h2>
            <p class="sec-sub">Review any of the 7 syllabus sections in under three minutes — including our blind cadence ear test in Section 5.</p>
          </div>
        </div>
        <div class="primer-tabs" role="tablist" aria-label="Syllabus sections">
          ${DATA.PRIMERS.map((p, idx) => `
            <button type="button" role="tab" aria-selected="${idx === state.primerIdx}" class="primer-tab ${idx === state.primerIdx ? 'active' : ''}" data-pidx="${idx}">
              ${idx + 1}. ${esc(DATA.SECTIONS[idx].name)}
            </button>`).join('')}
        </div>
        <div class="primer-body">
          <div>
            <div class="eyebrow tnum">Section 0${primer.secId} · ${DATA.SECTIONS[primer.secId - 1].max} Marks on Exam</div>
            <h3 style="font-family:var(--f-serif);font-size:23px;margin-top:4px">${esc(primer.title)}</h3>
            ${state.zh ? `<div style="font-size:14px;font-weight:700;color:var(--spruce);margin-top:4px">${esc(primer.zhTitle)}</div>` : ''}
            ${(primer.demoType === 'cadence_context' && !state.primerBlindGuess && !state.primerShowRuleOverride) ? `
              <div class="rule-box" style="margin-top:12px">
                <strong>Listen blind first!</strong> Play Phrase A and Phrase B in the panel beside/below and decide which phrase sounds finished — the harmony rule unlocks right after your ear votes.
                <div style="margin-top:8px"><button type="button" class="btn outline sm" id="pd-skip-rule">Skip blind ear test &amp; show rule</button></div>
              </div>` : `
              <ul class="primer-points">
                ${primer.points.map((pt) => `<li>${pt}</li>`).join('')}
              </ul>
              ${state.zh ? `<div class="zh-note">${esc(primer.zhNote)}</div>` : ''}`}
          </div>
          <div class="primer-demo">
            <div class="eyebrow">Interactive Audio &amp; Notation Demo</div>
            <div style="font-size:14px;font-weight:700">${esc(primer.demoLabel)}</div>
            <div id="primer-audio-mount"></div>
            <div id="primer-controls" class="mir-controls"></div>
            <div id="primer-extra"></div>
          </div>
        </div>
      </section>

      <!-- SAVE THE PASS (47 -> 48 -> 49 -> 50) WITH VEXFLOW RED-MARKED SNIPPETS -->
      <section class="section" id="examiner">
        <div class="sec-head">
          <div>
            <div class="eyebrow">Basso’s Last Three Marks · 60-Second Examiner Challenge</div>
            <h2 class="sec-title">Save the Pass: 47 → 50 / 75</h2>
            <p class="sec-sub">Repair the three red-marked errors on Basso’s mock script below (kept separate from your own exam scores).</p>
          </div>
        </div>
        <div class="examiner-card">
          <div class="pass-steps tnum">
            <div class="pass-step reached"><strong>47</strong><span>3 red marks found</span></div>
            <div class="pass-step ${exScore >= 48 ? 'reached' : ''}"><strong>48</strong><span>Fix leading note</span></div>
            <div class="pass-step ${exScore >= 49 ? 'reached' : ''}"><strong>49</strong><span>Fix transposition</span></div>
            <div class="pass-step goal ${exPassed ? 'reached' : ''}"><strong>50</strong><span>${exPassed ? 'PASS ✓' : 'Target Pass'}</span></div>
          </div>
          <div class="ex-slots">
            ${DATA.SAVE_THE_PASS.map((sp) => {
              const pick = state.examinerPicks[sp.id];
              const isRight = pick === sp.ans;
              const wrongHint = (pick && !isRight && sp.wrongHints && sp.wrongHints[pick]) || 'Check the Grade 5 rule and try another fix.';
              return `
                <div class="ex-item ${isRight ? 'fixed' : ''}">
                  <div style="font-size:12px;font-weight:700;color:var(--spruce);text-transform:uppercase;letter-spacing:0.08em">${esc(sp.title)}</div>
                  <div style="font-size:13px;color:var(--muted)">${esc(sp.given)}</div>
                  <div class="score-box" style="padding:4px 6px"><div id="sp-staff-${sp.id}"></div></div>
                  <div style="font-size:14px;font-weight:700">${esc(sp.prompt)}</div>
                  <div class="ex-chip-row">
                    ${sp.opts.map((opt) => {
                      let cls = '';
                      if (pick === opt) cls = (opt === sp.ans ? 'picked-ok' : 'picked-no');
                      return `<button type="button" class="ex-opt ${cls}" data-spid="${sp.id}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${pick ? `<div style="font-size:13px;color:${isRight ? 'var(--good)' : 'var(--coral)'};font-weight:700">${isRight ? '✓ ' + esc(sp.explain) : esc(wrongHint)}</div>` : ''}
                </div>`;
            }).join('')}
          </div>
          ${exPassed ? `
            <div class="basso-note">
              <img src="/img/wave.png" alt="Basso">
              <div>
                <p>“${esc(DATA.BASSO_QUIPS.examinerPass.en)}”</p>
                ${state.zh ? `<small>${esc(DATA.BASSO_QUIPS.examinerPass.zh)}</small>` : ''}
                <div style="margin-top:8px">
                  <button type="button" class="btn spruce sm" id="ex-go-diag">Now diagnose your own score (15 min) →</button>
                </div>
              </div>
            </div>` : ''}
        </div>
      </section>

      <!-- 3-BANK ARCHITECTURE: 5 MOCK PAPERS + SEPARATE 7-SECTION TRAINING DRILL BANK -->
      <section class="section" id="library">
        <div class="sec-head">
          <div>
            <div class="eyebrow">Separated Mock Bank (375 Marks) &amp; Training Drill Bank (42 Fresh Items)</div>
            <h2 class="sec-title">5 Full Mock Papers &amp; Independent Section Drills</h2>
            <p class="sec-sub">Timed mock papers stay clean and unspoiled — training drills draw from a separate 42-question bank, and unseen transfer checks verify genuine mastery.</p>
          </div>
          ${paid ? `<span class="pill-unlocked">✓ Mastery Pack Unlocked · All 5 Papers &amp; Drills Open</span>` : `<button type="button" class="btn gold sm" id="lib-unlock-top">Unlock Mastery Pack · ${priceHtml()}</button>`}
        </div>
        ${(mastery.fixedByHand.length || mastery.firstTryUnseen.length) ? `
          <div class="mastery-pills" style="margin-bottom:14px">
            <span class="good">All-time hands-on fixes: ${mastery.fixedByHand.length}</span>
            <span class="good">First-try unseen checks: ${mastery.firstTryUnseen.length}</span>
            <span>Demos viewed: ${mastery.viewedDemo.length}</span>
          </div>` : ''}
        <div class="paper-grid">
          ${ALL_PAPERS.map((p) => {
            const locked = p.paid && !paid;
            const st = paperStats(p.id);
            return `
              <div class="paper-card ${!p.paid ? 'free-card' : (locked ? 'locked' : 'free-card')}">
                <div class="paper-head">
                  <span class="${!p.paid ? 'pill-free' : (locked ? 'pill-paid' : 'pill-unlocked')}">
                    ${!p.paid ? 'Free · Open Now' : (locked ? '🔒 Mastery Pack' : '✓ Unlocked')}
                  </span>
                  <span class="tnum" style="font-size:12px;font-weight:700;color:var(--muted)">
                    ${st ? `1st: ${st.first}/75 · Best: ${st.best}/75` : 'Unseen · 75 marks'}
                  </span>
                </div>
                <h3 style="font-family:var(--f-serif);font-size:20px">${esc(p.title)}</h3>
                <p style="font-size:13.5px;color:var(--muted)">${esc(p.subtitle)}</p>
                <div style="margin-top:auto;padding-top:6px;display:flex;gap:8px;flex-wrap:wrap">
                  ${locked
                    ? `<button type="button" class="btn outline sm" data-open-paper="${p.id}">Unlock Paper #${p.num} · ${priceHtml()}</button>`
                    : `<button type="button" class="btn spruce sm" data-open-paper="${p.id}">${st ? 'Retake' : 'Start'} Paper #${p.num} →</button>`}
                  ${!p.paid ? `<button type="button" class="btn outline sm" id="lib-p1-quick">15-Min Diagnostic</button>` : ''}
                </div>
              </div>`;
          }).join('')}
        </div>

        <div class="card" style="margin-top:18px">
          <div class="eyebrow">Independent Training Drill Bank · Never Leaks Mock Papers</div>
          <h3 style="font-family:var(--f-serif);font-size:22px;margin-top:4px">Drill any single section (separate 42-item bank)</h3>
          <p style="font-size:14px;color:var(--muted);margin-top:4px">
            ${paid ? 'All 7 independent section training banks are unlocked (graded by accuracy %, never conflated with 75-mark mocks).' : `Section 01 (Rhythm) is free to try. Unlock the ${priceHtml()} Mastery Pack for all 7 independent section drill banks + unseen transfer checks.`}
          </p>
          <div class="drill-grid">
            ${DATA.SECTIONS.map((s) => {
              const locked = !paid && s.id !== 1;
              return `
                <button type="button" class="drill-btn" data-drill-sec="${s.id}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <b>0${s.id}. ${esc(s.name)}</b>
                    <span style="font-size:11.5px;font-weight:700;white-space:nowrap;flex:none;color:${locked ? '#8A5A12' : 'var(--good)'}">${locked ? '🔒 Pack' : 'Start →'}</span>
                  </div>
                  <span>${state.zh ? esc(s.zh) : (s.id === 1 || paid ? '6 fresh items · Separate bank' : `Included in ${priceHtml()} Mastery Pack`)}</span>
                </button>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- COMMERCIAL OFFER: CLEAR FREE VS £39 MASTERY VALUE -->
      <section class="section" id="pricing">
        <div class="sec-head">
          <div>
            <div class="eyebrow">Transparent Pricing · Built for Exam Certainty</div>
            <h2 class="sec-title">Diagnose free on Paper #1. Fix recurring mistakes with the full Mastery Pack.</h2>
            <p class="sec-sub">One-time payment, zero subscriptions. Built around three separated question banks (Mocks, Section Drills, Unseen Transfer Checks) so progress is genuine, not memorized.</p>
          </div>
        </div>
        <div class="offer-grid">
          <div class="offer-free">
            <span class="offer-tag">Free · Instant Access</span>
            <h3 style="font-family:var(--f-serif);font-size:26px">Diagnostic &amp; Paper #1</h3>
            <div class="price-line">
              <span class="price-big tnum">£0</span>
              <span class="price-note">No account or card required</span>
            </div>
            <ul class="check-list">
              <li>15-Minute Weighted Diagnostic + Full 75-Mark Paper #1</li>
              <li>All 7 Three-Minute Rule Primers with grand piano audio</li>
              <li>Hands-on Hero Rewrite &amp; Section 01 Rhythm Training Drill</li>
              <li>Error-grouped diagnostic summary &amp; downloadable PNG card</li>
            </ul>
            <div style="margin-top:auto;padding-top:8px;display:flex;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn spruce" id="offer-start-quick">Start 15-Min Diagnostic</button>
              <button type="button" class="btn outline" id="offer-start-full">Full 75-Mark Mock</button>
            </div>
          </div>

          <div class="offer-paid">
            <span class="offer-tag">Complete Exam Preparation</span>
            <h3 style="font-family:var(--f-serif);font-size:26px">Grade 5 Complete Exam Mastery Pack</h3>
            <div class="price-line">
              <span class="price-big tnum" data-price-label>${esc(state.priceLabel)}</span>
              <span class="price-note">one-time · 6 months access · no subscription</span>
            </div>
            <ul class="check-list">
              <li><strong>5 Unspoiled 75-Mark Mock Papers</strong> (375 marks, First Sitting vs Retake tracked)</li>
              <li><strong>Separate 7-Section Training Drill Bank</strong> (42 fresh non-overlapping items)</li>
              <li><strong>All 7 Hands-On Interactive Staff Labs</strong> + 14 Unseen Mastery Transfer Checks</li>
              <li><strong>Personal Error-Pattern Recovery Plan</strong> across recurring mistakes</li>
              <li>Toggleable EN + 中文 study notes (locked automatically during timed mocks)</li>
            </ul>
            <div style="margin-top:auto;padding-top:8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn gold" id="btn-buy-mastery">
                ${paid ? '✓ Mastery Pack Unlocked' : `Unlock Grade 5 Mastery Pack · ${priceHtml()}`}
              </button>
              <button type="button" class="btn outline-light sm" id="btn-restore">Restore purchase</button>
            </div>
            <div class="trust-strip">
              <span>✓ 14-day full refund</span>
              <span>✓ Secure Paddle checkout</span>
              <span>✓ Desktop, iPad &amp; mobile</span>
            </div>
          </div>
        </div>
      </section>
    `;

    // Mount redesigned Hero Hands-On Signature Challenge
    if (LAB) {
      LAB.mountHeroChallenge(document.getElementById('hero-challenge-mount'), {
        zh: state.zh,
        heroState: state.heroLab,
        onSolved: () => {
          recordMastery('fixedByHand', 'hero_tritone');
          TRACK.send('hero-solved', 'theory hero hands-on solved');
        },
        onUnseenSeen: (uid) => recordMastery('seenUnseen', uid),
        onUnseenFirstTry: (uid) => {
          recordMastery('firstTryUnseen', uid);
          TRACK.send('unseen-first/' + uid, 'theory unseen first ' + uid);
        },
        onUnseenPractice: (uid) => recordMastery('practiceUnseen', uid),
      });
    }
    const skipRule = document.getElementById('pd-skip-rule');
    if (skipRule) skipRule.onclick = () => { state.primerShowRuleOverride = true; renderLanding(); };

    // Render Save the Pass VexFlow snippets
    DATA.SAVE_THE_PASS.forEach((sp) => {
      const ok = state.examinerPicks[sp.id] === sp.ans;
      STAFF.renderScore(document.getElementById('sp-staff-' + sp.id), ok ? sp.fixedScore : sp.score);
    });

    // Bind CTAs
    document.getElementById('cta-quick').onclick = () => startExam('quick');
    document.getElementById('cta-full').onclick = () => startExam('full', null, 'paper1');
    document.getElementById('offer-start-quick').onclick = () => startExam('quick');
    document.getElementById('offer-start-full').onclick = () => startExam('full', null, 'paper1');
    document.getElementById('btn-buy-mastery').onclick = openMasteryCheckout;
    document.getElementById('btn-restore').onclick = showRestoreModal;

    if (saved) {
      document.getElementById('btn-resume').onclick = () => startExam(saved.mode, saved);
      const ask = document.getElementById('btn-discard-ask');
      if (ask) ask.onclick = () => { state.confirmDiscard = true; renderLanding(); };
      const yes = document.getElementById('btn-discard-yes');
      if (yes) yes.onclick = () => { clearSession(); state.confirmDiscard = false; renderLanding(); };
      const no = document.getElementById('btn-discard-no');
      if (no) no.onclick = () => { state.confirmDiscard = false; renderLanding(); };
    }

    // Bind Primers
    $app.querySelectorAll('[data-pidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (window.TheoryAudioScore) window.TheoryAudioScore.stop();
        else if (PIANO) PIANO.stop();
        state.primerIdx = Number(btn.getAttribute('data-pidx')) || 0;
        renderLanding();
      });
    });
    mountPrimerDemo(primer);

    // Bind Save the Pass
    $app.querySelectorAll('[data-spid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spid = btn.getAttribute('data-spid');
        state.examinerPicks[spid] = btn.getAttribute('data-opt');
        TRACK.send('save-the-pass', 'theory save the pass');
        renderLanding();
      });
    });
    const exGo = document.getElementById('ex-go-diag');
    if (exGo) exGo.onclick = () => startExam('quick');

    // Bind Library & Drills
    const libUnlock = document.getElementById('lib-unlock-top');
    if (libUnlock) libUnlock.onclick = openMasteryCheckout;
    const libP1Quick = document.getElementById('lib-p1-quick');
    if (libP1Quick) libP1Quick.onclick = () => startExam('quick');
    $app.querySelectorAll('[data-open-paper]').forEach((btn) => {
      btn.addEventListener('click', () => startExam('full', null, btn.getAttribute('data-open-paper')));
    });
    $app.querySelectorAll('[data-drill-sec]').forEach((btn) => {
      btn.addEventListener('click', () => startExam('drill', null, null, Number(btn.getAttribute('data-drill-sec'))));
    });
  }

  function mountPrimerDemo(primer) {
    const mountEl = document.getElementById('primer-audio-mount');
    const ctrlEl = document.getElementById('primer-controls');
    const extraEl = document.getElementById('primer-extra');
    if (!mountEl || !ctrlEl) return;
    ctrlEl.innerHTML = '';
    if (extraEl) extraEl.innerHTML = '';
    const AS = window.TheoryAudioScore;
    const DL = window.TheoryDiscovery;
    if (!AS) return;

    const baseOpts = {
      id: 'primer-' + primer.secId,
      compact: true,
      trackEvent: 'event/theory/primer-play',
      trackLabel: 's' + primer.secId + '-' + primer.demoType,
    };

    if (primer.demoType === 'rhythm_contrast' && DL) {
      DL.mountSixNotesLab(mountEl, { zh: state.zh, trackEvent: 'event/theory/primer-play' });
      return;
    }
    if (primer.demoType === 'scale_fix' && DL) {
      DL.mountWhatIfMinorLab(mountEl, { zh: state.zh, trackEvent: 'event/theory/primer-play' });
      return;
    }
    if (primer.demoType === 'interval_cmp' && DL) {
      DL.mountIntervalExplorable(mountEl, { zh: state.zh, trackEvent: 'event/theory/primer-play' });
      return;
    }
    if (primer.demoType === 'morendo' && DL) {
      DL.mountMorphingMorendoLab(mountEl, { zh: state.zh, trackEvent: 'event/theory/primer-play' });
      return;
    }

    if (primer.demoType === 'rhythm_contrast') {
      const sixNotes = Array.from({ length: 6 }, () => ({ keys: ['a/4'], dur: '8' }));
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 1,
        variants: [
          {
            key: '3-4',
            label: '3/4 (2 + 2 + 2)',
            score: { clef: 'treble', timeSig: '3/4', scale: 1.15, barWidth: 230, height: 112, notes: sixNotes, beams: [[0, 1], [2, 3], [4, 5]] },
            events: [
              { midis: [72], dur: 0.25, vel: 0.86, noteIdx: 0, label: 'Beat 1 (strong)' },
              { midis: [64], dur: 0.25, vel: 0.52, noteIdx: 1, label: '1-and' },
              { midis: [72], dur: 0.25, vel: 0.80, noteIdx: 2, label: 'Beat 2 (strong)' },
              { midis: [64], dur: 0.25, vel: 0.52, noteIdx: 3, label: '2-and' },
              { midis: [72], dur: 0.25, vel: 0.80, noteIdx: 4, label: 'Beat 3 (strong)' },
              { midis: [64], dur: 0.25, vel: 0.52, noteIdx: 5, label: '3-and' },
            ],
          },
          {
            key: '6-8',
            label: '6/8 (3 + 3)',
            score: { clef: 'treble', timeSig: '6/8', scale: 1.15, barWidth: 230, height: 112, notes: sixNotes, beams: [[0, 2], [3, 5]] },
            events: [
              { midis: [72], dur: 0.25, vel: 0.88, noteIdx: 0, label: 'ONE (group of 3)' },
              { midis: [64], dur: 0.25, vel: 0.50, noteIdx: 1, label: '2' },
              { midis: [64], dur: 0.25, vel: 0.50, noteIdx: 2, label: '3' },
              { midis: [72], dur: 0.25, vel: 0.84, noteIdx: 3, label: 'TWO (group of 3)' },
              { midis: [64], dur: 0.25, vel: 0.50, noteIdx: 4, label: '5' },
              { midis: [64], dur: 0.25, vel: 0.50, noteIdx: 5, label: '6' },
            ],
          },
        ],
      }));
    } else if (primer.demoType === 'transposition') {
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 0,
        variants: [
          {
            key: 'written',
            label: 'Written (C–F)',
            score: { clef: 'treble', scale: 1.15, barWidth: 240, height: 120, notes: [{ keys: ['c/4'], dur: 'q', label: 'C4' }, { keys: ['d/4'], dur: 'q', label: 'D4' }, { keys: ['e/4'], dur: 'q', label: 'E4' }, { keys: ['f/4'], dur: 'q', label: 'F4' }] },
            events: [
              { midis: [60], dur: 0.42, noteIdx: 0, label: 'Written C4' },
              { midis: [62], dur: 0.42, noteIdx: 1, label: 'Written D4' },
              { midis: [64], dur: 0.42, noteIdx: 2, label: 'Written E4' },
              { midis: [65], dur: 0.65, noteIdx: 3, label: 'Written F4' },
            ],
          },
          {
            key: 'sounding',
            label: 'Sounding B♭ (B♭–E♭)',
            score: { clef: 'treble', scale: 1.15, barWidth: 240, height: 128, notes: [{ keys: ['bb/3'], dur: 'q', color: '#1E7F5C', label: 'B♭3' }, { keys: ['c/4'], dur: 'q', color: '#1E7F5C', label: 'C4' }, { keys: ['d/4'], dur: 'q', color: '#1E7F5C', label: 'D4' }, { keys: ['eb/4'], dur: 'q', color: '#1E7F5C', label: 'E♭4' }] },
            events: [
              { midis: [58], dur: 0.42, noteIdx: 0, label: 'Sounding B♭3 (down M2)' },
              { midis: [60], dur: 0.42, noteIdx: 1, label: 'Sounding C4' },
              { midis: [62], dur: 0.42, noteIdx: 2, label: 'Sounding D4' },
              { midis: [63], dur: 0.65, noteIdx: 3, label: 'Sounding E♭4' },
            ],
          },
        ],
      }));
    } else if (primer.demoType === 'scale_fix') {
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 1,
        variants: [
          {
            key: 'natural',
            label: 'Natural (G♮–A)',
            score: { clef: 'treble', scale: 1.12, barWidth: 255, height: 118, notes: [{ keys: ['e/5'], dur: 'q', label: 'E' }, { keys: ['f/5'], dur: 'q', label: 'F' }, { keys: ['gn/5'], dur: 'q', color: '#8A5A2B', label: 'G♮' }, { keys: ['a/5'], dur: 'h', label: 'A' }] },
            events: [
              { midis: [76], dur: 0.36, noteIdx: 0, label: '5th · E5' },
              { midis: [77], dur: 0.36, noteIdx: 1, label: '6th · F5' },
              { midis: [79], dur: 0.44, noteIdx: 2, label: 'Natural 7th · G♮5 (no semitone pull)' },
              { midis: [81], dur: 0.78, noteIdx: 3, label: 'Tonic · A5' },
            ],
          },
          {
            key: 'harmonic',
            label: 'Harmonic (G♯–A ✓)',
            score: { clef: 'treble', scale: 1.12, barWidth: 255, height: 118, notes: [{ keys: ['e/5'], dur: 'q', label: 'E' }, { keys: ['f/5'], dur: 'q', label: 'F' }, { keys: ['g#/5'], dur: 'q', color: '#1E7F5C', label: 'G♯' }, { keys: ['a/5'], dur: 'h', label: 'A' }] },
            events: [
              { midis: [76], dur: 0.36, noteIdx: 0, label: '5th · E5' },
              { midis: [77], dur: 0.36, noteIdx: 1, label: '6th · F5' },
              { midis: [80], dur: 0.48, noteIdx: 2, label: 'Raised 7th · G♯5 (leading note pull!)' },
              { midis: [81], dur: 0.80, noteIdx: 3, label: 'Tonic · A5' },
            ],
          },
        ],
      }));
    } else if (primer.demoType === 'interval_cmp') {
      const scoreSpec = {
        clef: 'bass', scale: 1.18, barWidth: 235, height: 122,
        notes: [{ keys: ['c/3', 'e/3'], dur: 'h', label: 'Maj 3rd' }, { keys: ['c/3', 'e/4'], dur: 'h', label: 'Maj 10th' }],
      };
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 0,
        variants: [
          {
            key: 'maj3',
            label: 'Major 3rd (C3–E3)',
            score: scoreSpec,
            events: [
              { midis: [48], dur: 0.55, noteIdx: 0, label: 'Lower note C3' },
              { midis: [52], dur: 0.60, noteIdx: 0, label: 'Upper note E3 (3rd)' },
              { midis: [48, 52], dur: 1.10, noteIdx: 0, label: 'Major 3rd together' },
            ],
          },
          {
            key: 'maj10',
            label: 'Major 10th (C3–E4)',
            score: scoreSpec,
            events: [
              { midis: [48], dur: 0.55, noteIdx: 1, label: 'Lower note C3' },
              { midis: [64], dur: 0.60, noteIdx: 1, label: 'Upper note E4 (3 + 7 = 10th!)' },
              { midis: [48, 64], dur: 1.10, noteIdx: 1, label: 'Compound Major 10th together' },
            ],
          },
        ],
      }));
    } else if (primer.demoType === 'cadence_context') {
      const scoreSpec = {
        clef: 'treble', scale: 1.18, barWidth: 235, height: 118,
        notes: [{ keys: ['f/4', 'a/4', 'c/5'], dur: 'h', label: 'F maj' }, { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', label: 'C maj' }],
      };
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 0,
        variants: [
          {
            key: 'phrase-a',
            label: 'Phrase A (Blind)',
            score: scoreSpec,
            events: [
              { midis: [48, 55, 60, 64], dur: 0.85, noteIdx: -1, label: 'Context chord…' },
              { midis: [53, 57, 60, 65], dur: 0.88, noteIdx: 0, label: 'F major chord' },
              { midis: [48, 55, 60, 64], dur: 1.35, noteIdx: 1, label: 'C major chord' },
            ],
          },
          {
            key: 'phrase-b',
            label: 'Phrase B (Blind)',
            score: scoreSpec,
            events: [
              { midis: [58, 62, 65, 70], dur: 0.85, noteIdx: -1, label: 'Context chord…' },
              { midis: [53, 57, 60, 65], dur: 0.88, noteIdx: 0, label: 'F major chord' },
              { midis: [48, 55, 60, 64], dur: 1.35, noteIdx: 1, label: 'C major chord' },
            ],
          },
        ],
      }));
      const g = state.primerBlindGuess;
      ctrlEl.innerHTML = `
        <button type="button" class="btn ${g === 'A' ? 'spruce' : 'outline'} sm" id="pd-ga">Phrase A sounds finished</button>
        <button type="button" class="btn ${g === 'B' ? 'coral' : 'outline'} sm" id="pd-gb">Phrase B sounds finished</button>`;
      if (extraEl && g) {
        extraEl.innerHTML = `
          <div class="mir-status ${g === 'A' ? 'ok' : 'warn'}" style="margin-top:4px;font-size:13px">
            ${g === 'A'
              ? '✓ Phrase A = C Major (IV → I Plagal, home). Phrase B = F Major (I → V Imperfect, suspended) — identical last two chords!'
              : 'Listen again: Phrase A resolves home in C Major (IV → I Plagal), while Phrase B hangs on the dominant in F Major (I → V Imperfect).'}
          </div>`;
      }
      document.getElementById('pd-ga').onclick = () => { state.primerBlindGuess = 'A'; renderLanding(); };
      document.getElementById('pd-gb').onclick = () => { state.primerBlindGuess = 'B'; renderLanding(); };
    } else if (primer.demoType === 'morendo') {
      const scoreSpec = {
        clef: 'treble', scale: 1.08, barWidth: 265, height: 112,
        notes: [
          { keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' },
          { keys: ['e/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['c/4'], dur: 'q' },
        ],
      };
      const line = [69, 67, 65, 64, 62, 60];
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        defaultVariant: 1,
        variants: [
          {
            key: 'plain',
            label: 'Plain',
            score: scoreSpec,
            events: line.map((m, i) => ({ midis: [m], dur: 0.34, vel: 0.72, noteIdx: i, label: 'Steady tempo & tone' })),
          },
          {
            key: 'morendo',
            label: 'Morendo',
            score: scoreSpec,
            events: line.map((m, i) => ({ midis: [m], dur: 0.34 + i * 0.09, vel: Math.max(0.18, 0.80 - i * 0.11), noteIdx: i, label: i > 2 ? 'Morendo · slower & softer…' : 'Morendo (dying away)' })),
          },
          {
            key: 'stringendo',
            label: 'Stringendo',
            score: scoreSpec,
            events: line.map((m, i) => ({ midis: [m], dur: Math.max(0.17, 0.42 - i * 0.045), vel: Math.min(0.90, 0.62 + i * 0.05), noteIdx: i, label: 'Stringendo · pressing faster!' })),
          },
          {
            key: 'staccato',
            label: 'Staccato',
            score: scoreSpec,
            events: line.map((m, i) => ({ midis: [m], dur: 0.11, gap: 0.34, vel: 0.76, noteIdx: i, label: 'Staccato · detached & crisp' })),
          },
        ],
      }));
    } else {
      const twoBars = DATA.CONTEXT_SCORE.bars.slice(0, 2);
      const ctxMidis = [74, 71, 72, 74, 76, 74, 72, 69];
      AS.mountCard(mountEl, Object.assign({}, baseOpts, {
        variants: [
          {
            key: 'bars1-2',
            label: 'Bars 1–2 (G Major · Allegretto)',
            score: { clef: 'treble', keySig: 'G', timeSig: '3/4', scale: 1.05, barWidth: 145, height: 112, bars: twoBars },
            events: [
              { midis: [74], dur: 0.36, noteIdx: 0, label: 'Bar 1 · D5' },
              { midis: [71], dur: 0.36, noteIdx: 1, label: 'Bar 1 · B4' },
              { midis: [72], dur: 0.22, noteIdx: 2, label: 'Bar 1 · C5' },
              { midis: [74], dur: 0.22, noteIdx: 3, label: 'Bar 1 · D5' },
              { midis: [76], dur: 0.36, noteIdx: 4, label: 'Bar 2 · E5' },
              { midis: [74], dur: 0.36, noteIdx: 5, label: 'Bar 2 · D5' },
              { midis: [72], dur: 0.22, noteIdx: 6, label: 'Bar 2 · C5' },
              { midis: [69], dur: 0.55, noteIdx: 7, label: 'Bar 2 · A4' },
            ],
          },
        ],
      }));
    }
  }

  // ===================== QUIET EXAM WORKBENCH (SHUFFLED OPTIONS, ZERO SPOILERS) =====================
  function renderExam() {
    const ex = state.exam;
    if (!ex) { state.view = 'landing'; renderLanding(); return; }

    const gId = ex.groupIds[ex.idx];
    const group = getGroup(gId);
    const sec = getSection(group.sec);
    const totalGroups = ex.groupIds.length;
    const totalMarks = ex.groupIds.reduce((s, id) => s + (getGroup(id)?.items.length || 0), 0);
    const answeredMarks = Object.keys(ex.answers).length;
    const isFlagged = !!ex.flags[group.id];
    const modeTitle = ex.title || (ex.mode === 'quick' ? '15-Min Quick Diagnostic' : 'Full 75-Mark Mock');
    const ctxPaper = getPaper(group._paperId || ex.paperId || 'paper1');

    $app.innerHTML = `
      <div class="exam-shell">
        <div class="exam-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
            <span class="exam-sec-pill">Section 0${sec.id} · ${esc(sec.name)}</span>
            <span style="font-size:14px;font-weight:700;color:var(--muted)" class="tnum">
              Group ${ex.idx + 1} / ${totalGroups} · ${answeredMarks}/${totalMarks} marks answered
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="exam-timer tnum ${ex.remainingSec <= 300 ? 'warn' : ''}" id="exam-timer-val" title="${esc(modeTitle)}">
              ${fmtTime(ex.remainingSec)}
            </span>
            <button type="button" class="btn outline sm" id="btn-map-toggle">
              ${ex.mapOpen ? 'Hide Map' : 'Question Map'}
            </button>
            <button type="button" class="btn outline sm" id="btn-save-exit">Save &amp; Exit</button>
          </div>
        </div>

        ${ex.timeNotice ? `<div class="exam-notice">Time is up for this sitting. Finish checking or submit your paper now.</div>` : ''}

        <div class="exam-layout ${ex.mapOpen ? 'map-open' : ''}">
          <article class="q-card">
            <div class="q-head">
              <span class="q-num tnum">${esc(modeTitle)} · Question Group ${ex.idx + 1} of ${totalGroups}</span>
              <span class="q-marks tnum">${group.items.length} ${group.items.length === 1 ? 'mark' : 'marks'}</span>
            </div>

            <h2 class="q-stem">${esc(group.stem)}</h2>

            ${group.contextScore ? `
              <div class="score-box">
                <div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px">${esc(ctxPaper.contextLabel || 'Bars 1–4')}</div>
                <div id="ctx-score-1"></div>
                <div style="font-size:12px;font-weight:700;color:var(--muted);margin:10px 0 4px">Bars 5–8</div>
                <div id="ctx-score-2"></div>
              </div>` : ''}

            <div class="sub-list">
              ${group.items.map((it, iIdx) => {
                const picked = ex.answers[it.id] || '';
                const dispOpts = getShuffledOpts(it, ex.seed);
                const colsCls = dispOpts.length === 3 ? 'cols-3' : '';
                return `
                  <div class="sub-item" data-item-id="${it.id}">
                    <div class="sub-label">
                      <span>${group.items.length > 1 ? `(${String.fromCharCode(97 + iIdx)}) ` : ''}${esc(it.prompt)}</span>
                      <span class="sub-pts tnum">1 mark</span>
                    </div>
                    ${it.score ? `<div class="score-box"><div id="item-score-${it.id}"></div></div>` : ''}
                    <div class="opt-grid ${colsCls}" role="radiogroup" aria-label="${esc(it.prompt)}">
                      ${dispOpts.map((opt, oIdx) => {
                        const sel = picked === opt;
                        return `
                          <button type="button" role="radio" aria-checked="${sel}" class="opt-btn ${sel ? 'selected' : ''}" data-pick-item="${it.id}" data-pick-val="${esc(opt)}">
                            <span class="okey">${oIdx + 1}</span>
                            <span>${esc(opt)}</span>
                          </button>`;
                      }).join('')}
                    </div>
                  </div>`;
              }).join('')}
            </div>

            <div class="exam-foot">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                <button type="button" class="flag-btn ${isFlagged ? 'flagged' : ''}" id="btn-flag">
                  ${isFlagged ? '⚑ Flagged for Review' : '⚐ Flag for Review'}
                </button>
              </div>
              <div style="display:flex;gap:10px;flex-wrap:wrap">
                <button type="button" class="btn outline" id="btn-prev" ${ex.idx === 0 ? 'disabled' : ''}>← Previous</button>
                ${ex.idx < totalGroups - 1
                  ? `<button type="button" class="btn spruce" id="btn-next">Next →</button>`
                  : `<button type="button" class="btn gold" id="btn-submit-open">Review &amp; Submit Paper</button>`}
              </div>
            </div>
          </article>

          ${ex.mapOpen ? renderQuestionMap(ex) : ''}
        </div>

        <div style="margin-top:12px;font-size:12.5px;color:var(--muted);text-align:center">
          Keyboard shortcuts: <strong>1–4</strong> pick answer · <strong>← / →</strong> move · <strong>F</strong> flag · Study notes &amp; audio unlock after submission.
        </div>
      </div>
    `;

    if (group.contextScore) {
      STAFF.renderScore(document.getElementById('ctx-score-1'), ctxPaper.contextScore || DATA.CONTEXT_SCORE);
      STAFF.renderScore(document.getElementById('ctx-score-2'), ctxPaper.contextScore2 || DATA.CONTEXT_SCORE_2);
    }
    group.items.forEach((it) => {
      if (it.score) STAFF.renderScore(document.getElementById('item-score-' + it.id), it.score);
    });

    $app.querySelectorAll('[data-pick-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ex.answers[btn.getAttribute('data-pick-item')] = btn.getAttribute('data-pick-val');
        saveSession();
        renderExam();
      });
    });

    document.getElementById('btn-flag').onclick = () => {
      if (ex.flags[group.id]) delete ex.flags[group.id]; else ex.flags[group.id] = true;
      saveSession(); renderExam();
    };
    document.getElementById('btn-prev').onclick = () => {
      if (ex.idx > 0) { ex.idx -= 1; saveSession(); renderExam(); window.scrollTo({ top: 0 }); }
    };
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.onclick = () => {
      if (ex.idx < totalGroups - 1) { ex.idx += 1; saveSession(); renderExam(); window.scrollTo({ top: 0 }); }
    };
    const subBtn = document.getElementById('btn-submit-open');
    if (subBtn) subBtn.onclick = openSubmitModal;
    document.getElementById('btn-map-toggle').onclick = () => { ex.mapOpen = !ex.mapOpen; renderExam(); };
    document.getElementById('btn-save-exit').onclick = () => { saveSession(); stopTimer(); state.view = 'landing'; render(); };

    if (ex.mapOpen) {
      $app.querySelectorAll('[data-jump-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ex.idx = Number(btn.getAttribute('data-jump-idx')) || 0;
          saveSession(); renderExam(); window.scrollTo({ top: 0 });
        });
      });
      const mapSub = document.getElementById('btn-map-submit');
      if (mapSub) mapSub.onclick = openSubmitModal;
    }
  }

  function renderQuestionMap(ex) {
    return `
      <aside class="qmap" aria-label="Question navigator">
        <h4>Question Map</h4>
        <div class="qmap-grid">
          ${ex.groupIds.map((gid, idx) => {
            const g = getGroup(gid);
            const answered = g.items.filter((it) => !!ex.answers[it.id]).length;
            const cls = [
              'qmap-cell tnum',
              idx === ex.idx ? 'cur' : '',
              answered === g.items.length ? 'done' : (answered > 0 ? 'part' : ''),
              ex.flags[gid] ? 'flag' : '',
            ].filter(Boolean).join(' ');
            return `<button type="button" class="${cls}" data-jump-idx="${idx}" title="Group ${idx + 1} (${answered}/${g.items.length})">${idx + 1}</button>`;
          }).join('')}
        </div>
        <div class="qmap-legend"><span>■ Answered</span><span>● Flagged</span></div>
        <div style="margin-top:14px">
          <button type="button" class="btn gold sm" style="width:100%" id="btn-map-submit">Submit Paper</button>
        </div>
      </aside>`;
  }

  function openSubmitModal() {
    const ex = state.exam;
    if (!ex) return;
    const totalMarks = ex.groupIds.reduce((s, id) => s + (getGroup(id)?.items.length || 0), 0);
    const answeredMarks = Object.keys(ex.answers).length;
    const unanswered = totalMarks - answeredMarks;
    const flaggedIds = ex.groupIds.filter((id) => ex.flags[id]);

    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="sub-title">
          <div class="eyebrow">Submit for Marking</div>
          <h3 id="sub-title" style="font-family:var(--f-serif);font-size:25px">Ready to mark your answers?</h3>
          <div style="display:grid;gap:6px;font-size:15px" class="tnum">
            <div>Answered: <strong>${answeredMarks} / ${totalMarks} marks</strong></div>
            ${unanswered > 0 ? `<div style="color:var(--coral);font-weight:700">Unanswered: ${unanswered} ${unanswered === 1 ? 'mark' : 'marks'} remaining</div>` : `<div style="color:var(--good);font-weight:700">All questions answered ✓</div>`}
            ${flaggedIds.length > 0 ? `<div style="color:#8A5A12;font-weight:700">Flagged for review: ${flaggedIds.length}</div>` : ''}
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:6px">
            <button type="button" class="btn spruce" id="sub-confirm">Submit &amp; Mark Now</button>
            <button type="button" class="btn outline" id="sub-cancel">Keep Checking</button>
          </div>
        </div>
      </div>`;
    document.getElementById('sub-confirm').onclick = submitExam;
    document.getElementById('sub-cancel').onclick = closeModal;
    document.getElementById('modal-bg').onclick = (e) => { if (e.target.id === 'modal-bg') closeModal(); };
  }

  // Keyboard shortcuts during exam (matches shuffled displayed order!)
  window.addEventListener('keydown', (e) => {
    if (state.view !== 'exam' || !state.exam || $modalRoot.innerHTML) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const ex = state.exam;
    const group = getGroup(ex.groupIds[ex.idx]);
    if (!group) return;

    if (e.key === 'ArrowRight' && ex.idx < ex.groupIds.length - 1) {
      e.preventDefault(); ex.idx += 1; saveSession(); renderExam(); window.scrollTo({ top: 0 });
    } else if (e.key === 'ArrowLeft' && ex.idx > 0) {
      e.preventDefault(); ex.idx -= 1; saveSession(); renderExam(); window.scrollTo({ top: 0 });
    } else if (e.key.toLowerCase() === 'f') {
      e.preventDefault();
      if (ex.flags[group.id]) delete ex.flags[group.id]; else ex.flags[group.id] = true;
      saveSession(); renderExam();
    } else if (/^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const targetItem = group.items.find((it) => !ex.answers[it.id]) || group.items[0];
      if (targetItem) {
        const disp = getShuffledOpts(targetItem, ex.seed);
        if (disp[idx]) {
          e.preventDefault();
          ex.answers[targetItem.id] = disp[idx];
          saveSession(); renderExam();
        }
      }
    }
  });

  // ===================== RESULT & PERSONAL RECOVERY PLAN =====================
  function renderResult() {
    const res = state.result;
    if (!res) { state.view = 'landing'; renderLanding(); return; }

    const isQuick = res.mode === 'quick';
    const isDrill = res.mode === 'drill';
    const missedCount = res.rawTotal - res.rawEarned;
    const paid = hasTheoryPaid();
    const mastery = readMastery();
    const curPaper = getPaper(res.paperId || 'paper1');
    const nextPaper = ALL_PAPERS.find((p) => p.num === (curPaper.num + 1));

    let milestoneHtml = '';
    if (isDrill) {
      milestoneHtml = `
        <div class="rule-box" style="border-left:4px solid ${res.accuracyPct >= 67 ? 'var(--good)' : 'var(--coral)'}">
          <strong class="tnum">${res.accuracyPct}% drill accuracy (${res.rawEarned}/${res.rawTotal} marks).</strong>
          Training drills are scored by accuracy independently from 75-mark mocks and do not alter your timed mock scores.
          ${state.zh ? `<div style="margin-top:4px;color:var(--muted)">专项练习按正确率独立计分（不混用 75 分模考及格刻度，也不会覆盖模考成绩）。</div>` : ''}
        </div>`;
    } else if (res.score75 >= 50) {
      const q = DATA.BASSO_QUIPS[res.band.key];
      const imgSrc = res.score75 >= 65 ? '/img/party.png' : '/img/wave.png';
      milestoneHtml = `
        <div class="basso-note">
          <img src="${imgSrc}" alt="Basso">
          <div>
            <p>“${esc(q.en)}”</p>
            ${state.zh ? `<small>${esc(q.zh)}</small>` : ''}
          </div>
        </div>`;
    } else {
      const gap = 50 - res.score75;
      milestoneHtml = `
        <div class="rule-box" style="border-left:4px solid var(--coral)">
          <strong class="tnum">${gap} ${gap === 1 ? 'mark' : 'marks'} from Pass (50 / 75).</strong>
          Your original sitting stays recorded at ${res.score75}/75. Work through the grouped mistakes below first, then verify with an unseen check before retaking a mock.
          ${state.zh ? `<div style="margin-top:4px;color:var(--muted)">本次独立模考原始成绩为 ${res.score75}/75（距 50 分及格差 ${gap} 分）。先按下方错因计划亲手改谱，再做陌生题检验，下一次独立模考过线才记作正式过线。</div>` : ''}
        </div>`;
    }

    const nextStepTitle = missedCount === 0
      ? (isQuick ? 'Clean sweep — test your stamina on a full 75-mark paper' : 'Clean sweep on this sitting!')
      : (isQuick ? `Work on your next ${Math.min(4, missedCount)} marks` : (paid && nextPaper ? `Continue to ${nextPaper.title}` : 'Turn your mistakes into a targeted study plan'));

    const nextStepBody = missedCount === 0
      ? (isQuick
        ? 'You answered every single diagnostic question right with zero missed marks. Sit the full 2-hour 75-mark Paper #1 to verify endurance and full-syllabus depth.'
        : 'Zero missed marks on this sitting. Keep sharp across the remaining unspoiled 75-mark mock papers.')
      : (isQuick
        ? `You missed ${missedCount} mark${missedCount > 1 ? 's' : ''} across ${res.errorPlan.length} recurring pattern${res.errorPlan.length > 1 ? 's' : ''}. Fix them by hand in Review first, then sit the full 75-mark Paper #1 or unlock the ${state.priceLabel} Mastery Pack.`
        : (paid
          ? 'Your Mastery Pack is unlocked — fix missed patterns in Review, then sit the next unspoiled 75-mark paper.'
          : `You lost ${missedCount} mark${missedCount > 1 ? 's' : ''} across ${res.errorPlan.length} mistake pattern${res.errorPlan.length > 1 ? 's' : ''}. Unlock the ${state.priceLabel} Mastery Pack for all 5 unspoiled papers and independent section drills.`));

    $app.innerHTML = `
      <section class="res-hero">
        <div class="res-top">
          <div>
            <div class="eyebrow">${isQuick ? '15-Minute Quick Diagnostic · Weighted Estimate' : esc(res.title)}</div>
            <div class="res-score tnum">
              ${isDrill
                ? `${res.accuracyPct}% <span style="font-size:0.44em;color:var(--muted);font-weight:400">(${res.rawEarned}/${res.rawTotal} marks)</span>`
                : `${res.score75} <span style="font-size:0.46em;color:var(--muted);font-weight:400">/ 75</span>`}
            </div>
            <div style="margin-top:6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <span class="res-band ${res.band.cls}">${esc(res.band.label)}${state.zh ? ' · ' + esc(res.band.zh) : ''}</span>
              <span style="font-size:14px;color:var(--muted)" class="tnum">
                ${isQuick ? `Raw ${res.rawEarned}/${res.rawTotal} marks (weighted ${res.weightedExact}/75) · ` : ''}Time ${fmtTime(res.elapsedSec)}
              </span>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn spruce" id="btn-go-review">
              ${missedCount > 0 ? `Work on My ${missedCount} Missed Marks →` : 'Inspect Full Review & Demos →'}
            </button>
          </div>
        </div>

        <div class="mastery-pills tnum">
          <span>${isDrill ? `This drill: ${res.rawEarned}/${res.rawTotal}` : `This sitting: ${res.score75}/75`}</span>
          <span class="good">Fixed on this sitting: ${Object.keys(state.sessionFixedIds).length}</span>
          <span class="good">First-try unseen checks (this sitting): ${Object.keys(state.sessionFirstTryIds).length}</span>
          ${(mastery.fixedByHand.length > Object.keys(state.sessionFixedIds).length || mastery.firstTryUnseen.length > Object.keys(state.sessionFirstTryIds).length)
            ? `<span style="opacity:0.78">All-time cumulative: ${mastery.fixedByHand.length} fixes · ${mastery.firstTryUnseen.length} first-try checks</span>` : ''}
        </div>

        ${isQuick ? `<div style="font-size:13.5px;color:var(--muted)">Estimate formula: each section’s raw accuracy × official weight, summed and rounded once (${res.weightedExact} → ${res.score75}/75). Note: Section 07 (Music in Context) samples 2 items (~5 weighted marks each) — sit a full 75-mark paper for full precision.</div>` : ''}

        ${!isDrill ? `
          <div class="ruler" aria-label="Score threshold ruler">
            <span class="ruler-mark tnum" style="left:66.67%">50 Pass</span>
            <span class="ruler-mark tnum" style="left:80%">60 Merit</span>
            <span class="ruler-mark tnum" style="left:86.67%">65 Dist.</span>
            <div class="ruler-track">
              <div class="ruler-fill ${res.band.cls}" style="width:${Math.round((res.score75 / 75) * 100)}%"></div>
            </div>
          </div>` : ''}

        ${milestoneHtml}
      </section>

      <!-- 7-SECTION BREAKDOWN -->
      <section class="section">
        <div class="card">
          <div class="eyebrow">Section-by-Section Diagnostic</div>
          <h2 style="font-family:var(--f-serif);font-size:25px;margin:4px 0 16px">Where your marks came from</h2>
          <div class="sec-bars">
            ${res.sectionBreakdown.map((sb) => {
              const barCls = sb.pct >= 80 ? '' : (sb.pct >= 60 ? 'mid' : 'weak');
              return `
                <div class="sec-bar-row">
                  <div>
                    <strong>${sb.sec.id}. ${esc(sb.sec.name)}</strong>
                    ${state.zh ? `<span style="display:block;font-size:12px;color:var(--muted)">${esc(sb.sec.zh)}</span>` : ''}
                  </div>
                  <div class="sec-bar-track"><div class="sec-bar-fill ${barCls}" style="width:${sb.pct}%"></div></div>
                  <div class="tnum" style="text-align:right;font-weight:700">${sb.earned}/${sb.possible}${isQuick ? ` <span style="font-size:11.5px;color:var(--muted)">(${sb.estSec}/${sb.sec.max})</span>` : ''}</div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- PERSONAL ERROR-GROUPED RECOVERY PLAN (REPORT PAGE 7) -->
      ${res.errorPlan.length ? `
        <section class="section">
          <div class="card">
            <div class="eyebrow">Personal Recovery Plan · Grouped by Mistake Type</div>
            <h2 style="font-family:var(--f-serif);font-size:25px;margin:4px 0 14px">You lost ${missedCount} ${missedCount === 1 ? 'mark' : 'marks'} across ${res.errorPlan.length} ${res.errorPlan.length === 1 ? 'pattern' : 'patterns'}</h2>
            <div style="overflow-x:auto">
              <table class="plan-table">
                <thead>
                  <tr><th>Error Pattern</th><th>Marks Lost</th><th>Est. Time</th><th>Next Action</th></tr>
                </thead>
                <tbody>
                  ${res.errorPlan.map((eb) => {
                    const meta = DRILLS.ERROR_LABELS[eb.tag] || { en: eb.tag, zh: eb.tag, mins: 3, next: 'Review rule and retry unseen check' };
                    return `
                      <tr>
                        <td><strong>${esc(meta.en)}</strong>${state.zh ? `<div style="font-size:12.5px;color:var(--muted)">${esc(meta.zh)}</div>` : ''}</td>
                        <td class="tnum" style="color:var(--coral);font-weight:700">-${eb.lostMarks}</td>
                        <td class="tnum">~${meta.mins} min</td>
                        <td style="color:var(--muted)">${esc(meta.next)}</td>
                      </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
              <button type="button" class="btn spruce" id="btn-fix-now">Work on My Next ${Math.min(4, missedCount)} Marks (Guided Queue) →</button>
              <button type="button" class="btn outline" id="btn-all-missed">View All ${missedCount} Missed</button>
            </div>
          </div>
        </section>` : ''}

      <!-- PARENT / TEACHER REPORT CARD & NEXT STEP -->
      <section class="section">
        <div class="grid-2">
          <div class="card">
            <div class="eyebrow">For Parents &amp; Teachers</div>
            <h3 style="font-family:var(--f-serif);font-size:23px;margin:4px 0 8px">Save or share this study report</h3>
            <p style="font-size:14.5px;color:var(--muted)">Exports your original score, hands-on fixes, unseen check count, and 7-section breakdown as a 1080×1280 PNG card.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
              <button type="button" class="btn spruce sm" id="btn-png">Download Report Card (PNG)</button>
              <button type="button" class="btn outline sm" id="btn-wa">Share via WhatsApp</button>
              <button type="button" class="btn outline sm" id="btn-copy">Copy Summary</button>
              ${paid ? '' : `<button type="button" class="btn gold sm" id="btn-ask-parent">${state.zh ? '发给家长解锁完整版' : 'Send to Parent to Unlock'}</button>`}
            </div>
            <div id="share-feedback" style="font-size:13px;color:var(--good);min-height:1.2em;margin-top:8px"></div>
          </div>

          <div class="card spruce-border">
            <div class="eyebrow">Next Step</div>
            <h3 style="font-family:var(--f-serif);font-size:23px;margin:4px 0 8px">${esc(nextStepTitle)}</h3>
            <p style="font-size:14.5px;color:var(--muted)">${esc(nextStepBody)}</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
              ${isQuick
                ? `<button type="button" class="btn spruce sm" id="btn-res-full">Sit Full 75-Mark Paper #1</button>`
                : (paid && nextPaper && !isDrill
                  ? `<button type="button" class="btn spruce sm" id="btn-res-nextp">Start Paper #${nextPaper.num} →</button>`
                  : `<button type="button" class="btn outline sm" id="btn-res-retake">${isDrill ? 'Retry Drill' : 'Retake Paper #' + curPaper.num}</button>`)}
              ${paid ? `<button type="button" class="btn outline sm" id="btn-res-lib">5-Paper Library</button>` : `<button type="button" class="btn gold sm" id="btn-res-buy">Unlock Mastery Pack · ${priceHtml()}</button>`}
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('btn-go-review').onclick = () => {
      if (missedCount > 0) { state.recoveryIdx = 0; state.view = 'recovery'; }
      else { state.reviewFilter = 'all'; state.view = 'review'; }
      render(); window.scrollTo({ top: 0 });
    };
    const fixBtn = document.getElementById('btn-fix-now');
    if (fixBtn) fixBtn.onclick = () => { state.recoveryIdx = 0; state.view = 'recovery'; render(); window.scrollTo({ top: 0 }); };
    const allMissBtn = document.getElementById('btn-all-missed');
    if (allMissBtn) allMissBtn.onclick = () => { state.reviewFilter = 'missed'; state.view = 'review'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('btn-png').onclick = () => downloadReportPng(res);
    document.getElementById('btn-wa').onclick = () => shareWhatsApp(res);
    document.getElementById('btn-copy').onclick = () => copySummary(res);
    const askParentBtn = document.getElementById('btn-ask-parent');
    if (askParentBtn) askParentBtn.onclick = () => shareAskParent(res);
    const buyBtn = document.getElementById('btn-res-buy');
    if (buyBtn) buyBtn.onclick = openMasteryCheckout;
    const fullBtn = document.getElementById('btn-res-full');
    if (fullBtn) fullBtn.onclick = () => startExam('full', null, 'paper1');
    const nextPBtn = document.getElementById('btn-res-nextp');
    if (nextPBtn && nextPaper) nextPBtn.onclick = () => startExam('full', null, nextPaper.id);
    const retBtn = document.getElementById('btn-res-retake');
    if (retBtn) retBtn.onclick = () => isDrill ? startExam('drill', null, null, res.drillSecId) : startExam('full', null, curPaper.id);
    const libBtn = document.getElementById('btn-res-lib');
    if (libBtn) libBtn.onclick = () => { state.view = 'landing'; render(); window.scrollTo({ top: 0 }); };
  }

  function buildShareText(res) {
    const mastery = readMastery();
    const scoreLine = res.mode === 'drill'
      ? `${res.title}: ${res.accuracyPct}% (${res.rawEarned}/${res.rawTotal} marks)`
      : `${res.title}: ${res.score75}/75 (${res.band.label})`;
    const sitFix = Object.keys(state.sessionFixedIds).length;
    const sitFirst = Object.keys(state.sessionFirstTryIds).length;
    const lines = [
      'Dottino · ABRSM Grade 5 Music Theory',
      scoreLine,
      `This sitting: ${sitFix} fixed by hand · ${sitFirst} first-try unseen checks`,
      '',
      ...res.sectionBreakdown.map((sb) => `${sb.sec.id}. ${sb.sec.name}: ${sb.earned}/${sb.possible}`),
      '',
      'Try free at https://dottino.app/theory/',
    ];
    return lines.join('\n');
  }

  function shareWhatsApp(res) {
    TRACK.send('report/whatsapp', 'theory share whatsapp');
    window.open('https://wa.me/?text=' + encodeURIComponent(buildShareText(res)), '_blank', 'noopener');
  }

  function buildAskParentText(res) {
    const scorePart = res.mode === 'drill'
      ? `${res.accuracyPct}% on ${res.title}`
      : `${res.score75}/75 (${res.band.label})`;
    const gapNote = res.mode === 'drill'
      ? ''
      : (res.score75 < 50
        ? ` — ${50 - res.score75} marks away from Pass (50)`
        : (res.score75 < 65 ? ` — ${65 - res.score75} marks away from Distinction (65)` : ' (Distinction band)'));
    const p = state.priceLabel || '£39';
    if (state.zh) {
      return [
        `我刚在 Dottino 上做了一套英皇 5 级乐理在线模拟测验，成绩是 ${scorePart}${gapNote}。`,
        `它不像纯纸质题只给答案，错题可以在五线谱上亲手改对并听真实钢琴音效。`,
        `完整版包含 5 套全新 75 分模拟卷 + 7 板块专项改错训练，一次性买断 ${p}（6 个月有效、无自动续费、14 天退款保障），可以帮我解锁吗？`,
        'https://dottino.app/theory/?ref=parent-ask',
      ].join('\n');
    }
    return [
      `Hi! I just tried the free ABRSM Grade 5 Music Theory mock on Dottino and got ${scorePart}${gapNote}.`,
      `When I miss a question, it lets me fix the actual notation on the staff with real piano playback instead of just reading an answer key.`,
      `The full Grade 5 Mastery Pack (5 unspoiled 75-mark mocks + all 7 section drill banks) is ${p} one-time (6 months access, no subscription, 14-day refund):`,
      'https://dottino.app/theory/?ref=parent-ask',
    ].join('\n');
  }

  function shareAskParent(res) {
    TRACK.send('report/ask-parent', 'theory ask parent unlock');
    const txt = buildAskParentText(res);
    const fb = document.getElementById('share-feedback');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (fb) fb.innerHTML = `${state.zh ? '已复制发给家长的消息 ✓' : 'Parent message copied ✓'} · <a href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener" style="color:var(--spruce);font-weight:700;text-decoration:underline">${state.zh ? '用 WhatsApp 发送 →' : 'Open in WhatsApp →'}</a>`;
      }).catch(() => {
        window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
      });
    } else {
      window.open('https://wa.me/?text=' + encodeURIComponent(txt), '_blank', 'noopener');
    }
  }

  function copySummary(res) {
    TRACK.send('report/copy', 'theory copy summary');
    const txt = buildShareText(res);
    const fb = document.getElementById('share-feedback');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => { if (fb) fb.textContent = 'Summary copied to clipboard ✓'; });
    }
  }

  function downloadReportPng(res) {
    TRACK.send('report/save', 'theory save png report');
    const mastery = readMastery();
    const W = 1080, H = 1280;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');

    ctx.fillStyle = '#F6F2E9';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#103F35';
    ctx.fillRect(0, 0, W, 290);

    ctx.fillStyle = '#E6BE6A';
    ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('DOTTINO · ABRSM GRADE 5 MUSIC THEORY', 68, 80);

    ctx.fillStyle = '#FFFDF9';
    ctx.font = '600 50px "Newsreader", Georgia, serif';
    ctx.fillText(res.title.slice(0, 34), 68, 154);

    const sitFix = Object.keys(state.sessionFixedIds).length;
    const sitFirst = Object.keys(state.sessionFirstTryIds).length;
    ctx.fillStyle = 'rgba(255,253,249,0.78)';
    ctx.font = '400 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(`${res.dateStr} · Time ${fmtTime(res.elapsedSec)} · This sitting: ${sitFix} fixed · ${sitFirst} first-try unseen`, 68, 206);
    if (res.mode === 'quick') {
      ctx.fillText('Weighted 0–75 estimate across all 7 syllabus sections (not a certified Pass)', 68, 244);
    }

    ctx.fillStyle = '#FFFDF9';
    roundRect(ctx, 68, 326, W - 136, 178, 22);
    ctx.fill();
    ctx.strokeStyle = '#DCD4C5'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = '#181C1B';
    ctx.font = 'bold 82px "Newsreader", Georgia, serif';
    const bigTxt = res.mode === 'drill' ? `${res.accuracyPct}%` : `${res.score75} / 75`;
    ctx.fillText(bigTxt, 108, 434);

    const bandColor = res.band.key === 'dist' ? '#C88A2B' : (res.band.key === 'merit' || res.band.key === 'dev' ? '#103F35' : (res.band.key === 'pass' || res.band.key === 'secure' ? '#1E7F5C' : '#D94E34'));
    ctx.fillStyle = bandColor;
    roundRect(ctx, 430, 376, 290, 56, 28);
    ctx.fill();
    ctx.fillStyle = '#FFFDF9';
    ctx.font = 'bold 26px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(res.band.label.toUpperCase(), 462, 413);

    ctx.fillStyle = '#5C6461';
    ctx.font = '400 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(res.mode === 'drill' ? `Raw: ${res.rawEarned}/${res.rawTotal} marks · Independent Drill` : 'Pass 50  ·  Merit 60  ·  Distinction 65', 430, 468);

    ctx.fillStyle = '#103F35';
    ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('SECTION BREAKDOWN', 68, 564);

    let y = 610;
    res.sectionBreakdown.forEach((sb) => {
      ctx.fillStyle = '#181C1B';
      ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText(`${sb.sec.id}. ${sb.sec.name}`, 68, y);
      ctx.fillStyle = '#ECE6DA';
      roundRect(ctx, 410, y - 20, 480, 22, 11); ctx.fill();
      ctx.fillStyle = sb.pct >= 80 ? '#1E7F5C' : (sb.pct >= 60 ? '#C88A2B' : '#D94E34');
      roundRect(ctx, 410, y - 20, Math.max(14, Math.round(480 * (sb.pct / 100))), 22, 11); ctx.fill();
      ctx.fillStyle = '#181C1B';
      ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText(`${sb.earned}/${sb.possible}`, 920, y);
      y += 52;
    });

    ctx.fillStyle = '#103F35';
    ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('RECURRING MISTAKE PATTERNS', 68, 1006);

    let ry = 1044;
    if (!res.errorPlan.length) {
      ctx.fillStyle = '#1E7F5C';
      ctx.font = 'bold 26px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText('Clean sweep — zero missed marks on this sitting.', 68, ry + 10);
    } else {
      res.errorPlan.slice(0, 3).forEach((eb, i) => {
        const meta = DRILLS.ERROR_LABELS[eb.tag] || { en: eb.tag, next: '' };
        ctx.fillStyle = '#181C1B';
        ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
        ctx.fillText(`${i + 1}. ${meta.en} (-${eb.lostMarks} ${eb.lostMarks === 1 ? 'mark' : 'marks'})`, 68, ry);
        ctx.fillStyle = '#5C6461';
        ctx.font = '400 20px "Atkinson Hyperlegible", sans-serif';
        ctx.fillText(meta.next, 96, ry + 28);
        ry += 62;
      });
    }

    ctx.strokeStyle = '#DCD4C5';
    ctx.beginPath(); ctx.moveTo(68, 1216); ctx.lineTo(W - 68, 1216); ctx.stroke();
    ctx.fillStyle = '#5C6461';
    ctx.font = '400 20px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('dottino.app/theory  ·  Independent practice paper (not affiliated with ABRSM)', 68, 1252);

    const a = document.createElement('a');
    a.download = res.mode === 'drill' ? `dottino-grade5-drill-${res.accuracyPct}pct.png` : `dottino-grade5-theory-${res.score75}of75.png`;
    a.href = c.toDataURL('image/png');
    a.click();
    const fb = document.getElementById('share-feedback');
    if (fb) fb.textContent = '1080×1280 PNG Report Card downloaded ✓';
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // ===================== FOCUSED 4-MARK RECOVERY QUEUE (REPORT P7) =====================
  function getRecoveryQueue(res) {
    const missed = res.allItems.filter((e) => !e.ok);
    // Prioritize items with interactive hands-on labs first, then remaining missed items (max 4)
    const withLab = missed.filter((e) => !!(e.item && e.item.mir));
    const withoutLab = missed.filter((e) => !(e.item && e.item.mir));
    return [...withLab, ...withoutLab].slice(0, 4);
  }

  function renderRecoveryQueue() {
    const res = state.result;
    if (!res) { state.view = 'landing'; renderLanding(); return; }
    const queue = getRecoveryQueue(res);
    if (!queue.length) { state.view = 'review'; renderReview(); return; }

    const idx = Math.max(0, Math.min(state.recoveryIdx, queue.length - 1));
    const entry = queue[idx];
    const missedTotal = res.allItems.filter((e) => !e.ok).length;
    const doneCount = queue.filter((e) => !!state.sessionFixedIds[e.item.id]).length;
    const paid = hasTheoryPaid();
    const mastery = readMastery();

    $app.innerHTML = `
      <div class="rec-head">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
          <div>
            <div style="font-size:11.5px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;color:var(--gold-bright)">Today’s Recovery · ~${Math.max(2, queue.length * 2)} min</div>
            <h1 style="font-family:var(--f-serif);font-size:28px;margin-top:2px">Your next ${queue.length} ${queue.length === 1 ? 'mark' : 'marks'}</h1>
          </div>
          <div class="tnum" style="font-family:var(--f-serif);font-size:26px;font-weight:700">${idx + 1} / ${queue.length}</div>
        </div>
        <div class="rec-segs" style="grid-template-columns:repeat(${queue.length}, 1fr)">
          ${queue.map((q, i) => `<div class="rec-seg ${state.sessionFixedIds[q.item.id] ? 'done' : (i === idx ? 'cur' : '')}"></div>`).join('')}
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;color:rgba(255,253,249,0.82)">
          <span>${doneCount} of ${queue.length} repaired by hand · Original sitting stays ${res.mode === 'drill' ? `${res.rawEarned}/${res.rawTotal}` : `${res.score75}/75`}</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn outline-light sm" id="rec-all">View all ${missedTotal} missed</button>
            <button type="button" class="btn outline-light sm" id="rec-back">← Score Report</button>
          </div>
        </div>
      </div>

      ${(!paid && Object.keys(state.sessionFixedIds).length > 0) ? `
        <div class="contextual-upgrade">
          <div class="eyebrow" style="color:var(--gold-bright)">You just repaired ${Object.keys(state.sessionFixedIds).length} ${Object.keys(state.sessionFixedIds).length === 1 ? 'mistake' : 'mistakes'} by hand</div>
          <h3 style="font-family:var(--f-serif);font-size:24px">You lost ${missedTotal} marks across ${res.errorPlan.length} recurring patterns.</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
            <button type="button" class="btn gold sm" id="rec-buy">Unlock Full Practice Plan · ${priceHtml()} (6 months)</button>
            <span style="font-size:12.5px;opacity:0.78">5 unspoiled mocks + 7 independent drills</span>
          </div>
        </div>` : ''}

      ${renderReviewCard(entry)}

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px">
        <button type="button" class="btn outline" id="rec-prev" ${idx === 0 ? 'disabled' : ''}>← Previous Task</button>
        ${idx < queue.length - 1
          ? `<button type="button" class="btn spruce" id="rec-next">Next Task (${idx + 2}/${queue.length}) →</button>`
          : `<button type="button" class="btn gold" id="rec-finish">Finish Queue &amp; View Summary →</button>`}
      </div>
    `;

    const it = entry.item;
    if (it.score) STAFF.renderScore(document.getElementById('rev-score-' + it.id), it.score);
    if (it.mir && LAB) {
      LAB.mountLab(document.getElementById('mir-' + it.id), it, {
        zh: state.zh,
        mirState: state.mirState,
        seenUnseenIds: mastery.seenUnseen,
        onHandFix: (id) => {
          recordMastery('fixedByHand', id);
          const first = Object.keys(state.sessionFixedIds).length === 0;
          state.sessionFixedIds[id] = true;
          TRACK.send('mir/handfix/' + id, 'theory hand fix ' + id);
          if (first && !paid) setTimeout(() => renderRecoveryQueue(), 60);
        },
        onViewed: (id) => recordMastery('viewedDemo', id),
        onUnseenSeen: (uid) => recordMastery('seenUnseen', uid),
        onUnseenFirstTry: (uid) => {
          recordMastery('firstTryUnseen', uid);
          state.sessionFirstTryIds[uid] = true;
          TRACK.send('unseen-first/' + uid, 'theory unseen first ' + uid);
        },
        onUnseenPractice: (uid) => {
          recordMastery('practiceUnseen', uid);
          state.sessionPracticeIds[uid] = true;
        },
      });
    }

    document.getElementById('rec-back').onclick = () => { PIANO && PIANO.stop(); state.view = 'result'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('rec-all').onclick = () => { PIANO && PIANO.stop(); state.reviewFilter = 'missed'; state.view = 'review'; render(); window.scrollTo({ top: 0 }); };
    const recBuy = document.getElementById('rec-buy');
    if (recBuy) recBuy.onclick = openMasteryCheckout;
    document.getElementById('rec-prev').onclick = () => { if (state.recoveryIdx > 0) { PIANO && PIANO.stop(); state.recoveryIdx -= 1; renderRecoveryQueue(); window.scrollTo({ top: 0 }); } };
    const recNext = document.getElementById('rec-next');
    if (recNext) recNext.onclick = () => { PIANO && PIANO.stop(); state.recoveryIdx += 1; renderRecoveryQueue(); window.scrollTo({ top: 0 }); };
    const recFin = document.getElementById('rec-finish');
    if (recFin) recFin.onclick = () => { PIANO && PIANO.stop(); state.view = 'result'; render(); window.scrollTo({ top: 0 }); };
  }

  // ===================== POST-EXAM REVIEW & HANDS-ON FIXES =====================
  function renderReview() {
    const res = state.result;
    if (!res) { state.view = 'landing'; renderLanding(); return; }

    const missed = res.allItems.filter((e) => !e.ok);
    const flagged = res.allItems.filter((e) => e.flagged);
    const list = state.reviewFilter === 'missed' ? missed
      : (state.reviewFilter === 'flagged' ? flagged : res.allItems);
    const paid = hasTheoryPaid();
    const fixedNow = Object.keys(state.sessionFixedIds).length;

    // Contextual £39 Conversion Card right after student completes >= 1 hands-on fix (Report P8)
    const contextualCta = (!paid && fixedNow > 0 && missed.length > 0) ? `
      <div class="contextual-upgrade">
        <div class="eyebrow" style="color:var(--gold-bright)">You just fixed ${fixedNow} ${fixedNow === 1 ? 'mistake' : 'mistakes'} by hand</div>
        <h3 style="font-family:var(--f-serif);font-size:25px">You lost ${missed.length} ${missed.length === 1 ? 'mark' : 'marks'} across ${res.errorPlan.length} recurring ${res.errorPlan.length === 1 ? 'pattern' : 'patterns'}.</h3>
        <p style="font-size:14.5px;color:rgba(255,253,249,0.84)">
          Unlock your complete 5-paper mock library, all 7 independent section training banks, and unseen transfer checks to eliminate every remaining weak spot before exam day.
        </p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center">
          <button type="button" class="btn gold sm" id="rev-buy-ctx">Unlock My Practice Plan · ${priceHtml()} (6 months)</button>
          <span style="font-size:12.5px;opacity:0.78">One-time payment · 14-day refund</span>
        </div>
      </div>` : '';

    $app.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <div class="eyebrow">Post-Exam Review &amp; Hands-On Staff Repair</div>
          <h1 style="font-family:var(--f-serif);font-size:30px">
            ${res.mode === 'drill' ? `Accuracy: <span class="tnum">${res.accuracyPct}%</span> (${res.rawEarned}/${res.rawTotal})` : `Score: <span class="tnum">${res.score75} / 75</span> (${esc(res.band.label)})`}
          </h1>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn outline sm" id="rev-back-res">← Score &amp; Study Plan</button>
          <button type="button" class="btn spruce sm" id="rev-home">Theory Home</button>
        </div>
      </div>

      <div class="rev-filters" role="tablist">
        <button type="button" class="primer-tab ${state.reviewFilter === 'missed' ? 'active' : ''}" data-rf="missed">Missed (${missed.length})</button>
        <button type="button" class="primer-tab ${state.reviewFilter === 'flagged' ? 'active' : ''}" data-rf="flagged">Flagged (${flagged.length})</button>
        <button type="button" class="primer-tab ${state.reviewFilter === 'all' ? 'active' : ''}" data-rf="all">All Questions (${res.allItems.length})</button>
      </div>

      ${contextualCta}

      ${list.length === 0 ? `
        <div class="card" style="text-align:center;padding:34px">
          <h3 style="font-family:var(--f-serif);font-size:24px">Nothing to fix in this filter</h3>
          <p style="color:var(--muted);margin-top:6px">Switch to “All Questions” to explore any interactive staff lab or piano demo.</p>
        </div>` : list.map((entry) => renderReviewCard(entry)).join('')}
    `;

    document.getElementById('rev-back-res').onclick = () => { PIANO && PIANO.stop(); state.view = 'result'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('rev-home').onclick = () => { PIANO && PIANO.stop(); state.view = 'landing'; render(); window.scrollTo({ top: 0 }); };
    const ctxBuy = document.getElementById('rev-buy-ctx');
    if (ctxBuy) ctxBuy.onclick = openMasteryCheckout;
    $app.querySelectorAll('[data-rf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PIANO && PIANO.stop();
        state.reviewFilter = btn.getAttribute('data-rf');
        renderReview();
      });
    });

    const mastery = readMastery();
    list.forEach((entry) => {
      const it = entry.item;
      if (it.score) STAFF.renderScore(document.getElementById('rev-score-' + it.id), it.score);
      if (it.mir && LAB) {
        LAB.mountLab(document.getElementById('mir-' + it.id), it, {
          zh: state.zh,
          mirState: state.mirState,
          seenUnseenIds: mastery.seenUnseen,
          onHandFix: (id) => {
            recordMastery('fixedByHand', id);
            const firstInSession = Object.keys(state.sessionFixedIds).length === 0;
            state.sessionFixedIds[id] = true;
            TRACK.send('mir/handfix/' + id, 'theory hand fix ' + id);
            if (firstInSession && !paid) setTimeout(() => renderReview(), 50);
          },
          onViewed: (id) => recordMastery('viewedDemo', id),
          onUnseenSeen: (uid) => recordMastery('seenUnseen', uid),
          onUnseenFirstTry: (uid) => {
            recordMastery('firstTryUnseen', uid);
            state.sessionFirstTryIds[uid] = true;
            TRACK.send('unseen-first/' + uid, 'theory unseen first ' + uid);
          },
          onUnseenPractice: (uid) => {
            recordMastery('practiceUnseen', uid);
            state.sessionPracticeIds[uid] = true;
          },
        });
      }
    });
  }

  function renderReviewCard(entry) {
    const it = entry.item;
    const sec = getSection(entry.group.sec);

    // Per-wrong-choice exact diagnostic routing (ONLY fires Basso when trap matches exact choice!)
    const diag = (!entry.ok && it.diagByChoice && entry.userAns && it.diagByChoice[entry.userAns]) || null;
    const bassoText = diag && diag.basso
      ? { en: diag.basso, zh: '' }
      : (!entry.ok && !it.diagByChoice && it.bassoTrap && DATA.BASSO_QUIPS.traps[it.bassoTrap] ? DATA.BASSO_QUIPS.traps[it.bassoTrap] : null);

    return `
      <article class="rev-card ${entry.ok ? 'correct' : 'missed'}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="exam-sec-pill">Section 0${sec.id} · ${esc(sec.name)}</span>
          <span style="font-size:13px;font-weight:700;color:${entry.ok ? 'var(--good)' : 'var(--coral)'}">
            ${entry.ok ? '✓ Correct (+1 mark)' : '✕ Missed (0 marks)'}${entry.flagged ? ' · ⚑ Flagged' : ''}
          </span>
        </div>

        <div style="font-weight:700;font-size:16.5px">${esc(it.prompt)}</div>
        ${it.score ? `<div class="score-box"><div id="rev-score-${it.id}"></div></div>` : ''}

        <div class="ans-compare">
          <div class="ans-pill ${entry.ok ? 'ok' : 'bad'}">
            <div style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted)">Your Answer</div>
            <strong>${esc(entry.userAns || 'Unanswered')}</strong>
          </div>
          <div class="ans-pill ok">
            <div style="font-size:11.5px;text-transform:uppercase;letter-spacing:0.08em;color:var(--muted)">Correct Answer</div>
            <strong>${esc(it.ans)}</strong>
          </div>
        </div>

        ${diag ? `
          <div class="diag-callout">
            <strong>Why your choice missed:</strong> ${esc(diag.msg)}
            ${state.zh && diag.zh ? `<div style="margin-top:4px;color:var(--muted)">${esc(diag.zh)}</div>` : ''}
          </div>` : ''}

        <div class="rule-box">
          <strong>Exam Rule:</strong> ${esc(it.rule)}
          ${state.zh && it.zhRule ? `<div class="zh-note">${esc(it.zhRule)}</div>` : ''}
        </div>

        ${bassoText ? `
          <div class="basso-note" style="padding:10px 14px">
            <img src="/img/think.png" alt="Basso" style="width:40px;height:40px">
            <div>
              <p style="font-size:15.5px">“${esc(bassoText.en)}”</p>
              ${state.zh && bassoText.zh ? `<small>${esc(bassoText.zh)}</small>` : ''}
            </div>
          </div>` : ''}

        ${it.mir ? `<div class="mir-box" id="mir-${it.id}"></div>` : ''}
      </article>`;
  }

  function render() {
    syncZhButton();
    if (state.view === 'landing') renderLanding();
    else if (state.view === 'exam') renderExam();
    else if (state.view === 'result') renderResult();
    else if (state.view === 'recovery') renderRecoveryQueue();
    else if (state.view === 'review') renderReview();
  }

  try {
    const sp = new URLSearchParams(location.search);
    const m = sp.get('mode');
    if (m === 'quick' || m === 'full') {
      startExam(m, null, sp.get('paper') || 'paper1');
      return;
    }
  } catch (e) {}

  render();
})();
