/* Dottino · ABRSM Grade 5 Music Theory Interactive App
   Landing (Live P1 Specimen + 7 Rule Primers + Save the Pass 47->50 + Day-1 £39 Offer)
   Quiet Exam Workbench (15-Min Quick Diagnostic + 120-Min Full 75-Mark Mock)
   Score Diagnosis + 1080x1280 PNG Parent/Teacher Report Card + Make It Right Review */
(function () {
  'use strict';

  const DATA = window.TheoryPaper1;
  const STAFF = window.TheoryStaff;
  const PIANO = window.TheoryPiano;
  if (!DATA) return;

  const SESSION_KEY = 'dottino:theory5:session:v1';
  const HISTORY_KEY = 'dottino:theory5:history:v1';
  const ZH_KEY = 'dottino:theory5:zh';

  // Unified 5-Paper Registry (Paper #1 Free + Papers #2-#5 Mastery Pack = 375 exact marks)
  const PAID_MAP = window.TheoryPapers || {};
  const ALL_PAPERS = [
    {
      id: 'paper1',
      num: 1,
      title: 'Paper #1 · Core Diagnostic & Mock',
      subtitle: 'G Major 3/4 Context · B♭ Clarinet · 5♯ / 6♭ · Enharmonic Tritone',
      paid: false,
      contextLabel: 'Bars 1–4 · Allegretto (G Major)',
      contextScore: DATA.CONTEXT_SCORE,
      contextScore2: DATA.CONTEXT_SCORE_2,
      GROUPS: DATA.GROUPS,
    },
    PAID_MAP.paper2,
    PAID_MAP.paper3,
    PAID_MAP.paper4,
    PAID_MAP.paper5,
  ].filter(Boolean);

  const GROUP_INDEX = {};
  ALL_PAPERS.forEach((p) => {
    (p.GROUPS || []).forEach((g) => {
      g._paperId = p.id;
      GROUP_INDEX[g.id] = g;
    });
  });

  try {
    const sp0 = new URLSearchParams(location.search);
    if (sp0.get('unlocktest') === '1') sessionStorage.setItem('dottino:theory5:unlocktest', '1');
    else if (sp0.get('unlocktest') === '0') sessionStorage.removeItem('dottino:theory5:unlocktest');
  } catch (e) {}

  // Bot-proof GoatCounter helper (respects ?notrack=1 / ?preview=1 / localhost)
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
    ['pointerdown', 'keydown'].forEach((ev) => {
      window.addEventListener(ev, markHuman, { once: true, passive: true });
    });
    return { send, ref: () => ref };
  })();

  // Global app state
  const state = {
    view: 'landing', // 'landing' | 'exam' | 'result' | 'review'
    zh: false,
    heroMode: 'aug4', // 'aug4' | 'dim5'
    primerIdx: 0,
    primerCadenceMode: 'c', // 'c' | 'f'
    examinerPicks: {}, // { sp1: opt, sp2: opt, sp3: opt }
    exam: null, // { mode:'quick'|'full', groupIds:[], idx:0, answers:{}, flags:{}, remainingSec:900|7200, startedAt, mapOpen:false, timeNotice:false }
    result: null, // computed score object
    reviewFilter: 'missed', // 'missed' | 'flagged' | 'all'
    mirState: {}, // per-item interactive state for Make It Right widgets
  };

  try {
    state.zh = localStorage.getItem(ZH_KEY) === '1';
  } catch (e) {}

  let timerHandle = null;

  const $app = document.getElementById('app');
  const $zhBtn = document.getElementById('zh-toggle');
  const $modalRoot = document.getElementById('modal-root');

  // Utilities
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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

  function saveSession() {
    if (!state.exam) return;
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        mode: state.exam.mode,
        paperId: state.exam.paperId || 'paper1',
        drillSecId: state.exam.drillSecId || null,
        title: state.exam.title || '',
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
    } catch (e) {
      return null;
    }
  }

  function clearSession() {
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }

  function readHistory() {
    try { return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); }
    catch (e) { return []; }
  }

  function bestForPaper(paperId) {
    const list = readHistory().filter((h) => (h.paperId || 'paper1') === paperId && h.mode === 'full');
    if (!list.length) return null;
    return Math.max(...list.map((h) => h.score75 || 0));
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
        band: res.band.key,
      });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(prev.slice(0, 24)));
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

  // Timer management
  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function startTimer() {
    stopTimer();
    timerHandle = setInterval(() => {
      if (!state.exam || state.view !== 'exam') {
        stopTimer();
        return;
      }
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

  // Start or Resume Exam / Drill
  function startExam(mode, resumeData, paperId, drillSecId) {
    PIANO && PIANO.stop();
    if (resumeData) {
      state.exam = Object.assign({ mapOpen: false, timeNotice: false, paperId: 'paper1' }, resumeData);
    } else if (mode === 'drill') {
      const sec = getSection(drillSecId || 1);
      const paid = hasTheoryPaid();
      if (!paid && sec.id !== 1) {
        openMasteryCheckout();
        return;
      }
      const sourcePapers = paid ? ALL_PAPERS : [ALL_PAPERS[0]];
      let groups = [];
      sourcePapers.forEach((p) => {
        const matching = (p.GROUPS || []).filter((g) => g.sec === sec.id);
        groups = groups.concat(paid ? matching.slice(0, 2) : matching);
      });
      state.exam = {
        mode: 'drill',
        paperId: 'drill',
        drillSecId: sec.id,
        title: `Section 0${sec.id} Weak-Spot Drill · ${sec.name}`,
        groupIds: groups.map((g) => g.id),
        idx: 0,
        answers: {},
        flags: {},
        remainingSec: 15 * 60,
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
        ? DATA.GROUPS.filter((g) => g.quick)
        : paper.GROUPS;
      state.exam = {
        mode,
        paperId: paper.id,
        title: mode === 'quick' ? '15-Min Quick Diagnostic' : `Full 75-Mark Mock · Paper #${paper.num}`,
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

  // Exact Scoring & PDF P6 Quick-Diagnostic Weighted Formula
  function scoreExam(exam) {
    const groups = exam.groupIds.map(getGroup).filter(Boolean);
    const bySec = {};
    DATA.SECTIONS.forEach((s) => {
      bySec[s.id] = { sec: s, earned: 0, possible: 0, groupRatios: [], missed: [] };
    });

    let rawEarned = 0;
    let rawTotal = 0;
    const allItems = [];

    groups.forEach((g) => {
      let gEarned = 0;
      let gMax = 0;
      g.items.forEach((it) => {
        const userAns = exam.answers[it.id] || '';
        const ok = userAns === it.ans;
        const pts = it.marks || 1;
        gMax += pts;
        rawTotal += pts;
        if (ok) {
          gEarned += pts;
          rawEarned += pts;
        }
        const entry = { group: g, item: it, userAns, ok, flagged: !!exam.flags[g.id] };
        allItems.push(entry);
        if (!ok) bySec[g.sec].missed.push(entry);
      });
      bySec[g.sec].earned += gEarned;
      bySec[g.sec].possible += gMax;
      bySec[g.sec].groupRatios.push(gMax > 0 ? gEarned / gMax : 0);
    });

    let score75 = 0;
    const sectionBreakdown = DATA.SECTIONS.map((s) => {
      const b = bySec[s.id];
      let estSec = 0;
      if (exam.mode === 'quick') {
        // PDF P6: average of group ratios in section * section official max weight
        const avgRatio = b.groupRatios.length
          ? b.groupRatios.reduce((a, v) => a + v, 0) / b.groupRatios.length
          : 0;
        estSec = avgRatio * s.max;
      } else {
        estSec = b.earned;
      }
      score75 += estSec;
      const pct = b.possible > 0 ? Math.round((b.earned / b.possible) * 100) : 0;
      return {
        sec: s,
        earned: b.earned,
        possible: b.possible,
        estSec: Math.round(estSec * 10) / 10,
        pct,
        missed: b.missed,
      };
    });

    if (exam.mode === 'drill') {
      score75 = rawTotal > 0 ? Math.round((rawEarned / rawTotal) * 75) : 0;
    } else {
      score75 = exam.mode === 'quick' ? Math.round(score75) : rawEarned;
    }
    score75 = Math.max(0, Math.min(75, score75));

    let band;
    if (score75 >= 65) band = { key: 'dist', label: 'Distinction', zh: '优秀 (Distinction)', cls: 'dist' };
    else if (score75 >= 60) band = { key: 'merit', label: 'Merit', zh: '良好 (Merit)', cls: 'merit' };
    else if (score75 >= 50) band = { key: 'pass', label: 'Pass', zh: '及格 (Pass)', cls: 'pass' };
    else band = { key: 'below', label: 'Below Pass', zh: '暂未达及格线', cls: 'below' };

    // Top 3 Marks to Recover First: prioritize missed items from weakest sections
    const weakSecs = [...sectionBreakdown].filter((s) => s.possible > 0).sort((a, b) => a.pct - b.pct);
    const topRecover = [];
    for (const ws of weakSecs) {
      for (const m of ws.missed) {
        if (topRecover.length < 3) topRecover.push(m);
      }
      if (topRecover.length >= 3) break;
    }

    const totalSec = exam.mode === 'full' ? 120 * 60 : 15 * 60;
    const elapsedSec = Math.max(1, totalSec - (exam.remainingSec || 0));

    return {
      mode: exam.mode,
      paperId: exam.paperId || 'paper1',
      drillSecId: exam.drillSecId || null,
      title: exam.title || (exam.mode === 'quick' ? '15-Min Quick Diagnostic' : 'Full 75-Mark Mock · Paper #1'),
      score75,
      rawEarned,
      rawTotal,
      band,
      sectionBreakdown: exam.mode === 'drill' ? sectionBreakdown.filter((s) => s.possible > 0) : sectionBreakdown,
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
    state.reviewFilter = res.rawEarned < res.rawTotal ? 'missed' : 'all';
    clearSession();
    saveHistory(res);
    TRACK.send('finish/' + res.mode, 'theory finish ' + res.mode + ' ' + res.score75);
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
        'All 5 full 75-mark papers (375 syllabus marks) and all 7 cross-paper section drills are unlocked on this browser.',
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
            showInfoModal('Unlocked · Grade 5 Mastery Pack', 'Thank you! Your Grade 5 Music Theory Mastery Pack is now active on this browser.', 'Continue');
          }
        },
      }).catch(() => {
        showCheckoutSetupModal();
      });
    } else {
      showCheckoutSetupModal();
    }
  }

  function showCheckoutSetupModal() {
    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="m-title">
          <div class="eyebrow">Grade 5 Complete Exam Mastery Pack · £39</div>
          <h3 id="m-title" style="font-family:var(--f-serif);font-size:24px">All 5 Full Papers Ready · Checkout Connecting</h3>
          <p style="color:var(--muted);font-size:14.5px">
            All 5 full 75-mark mock papers (375 marks) and 7 cross-paper weak-spot drills are built and loaded. Paper #1 is 100% open right now with no sign-up; live Paddle checkout (£39 one-time, 6 months access) activates as soon as the live Paddle price ID is linked.
          </p>
          ${state.zh ? `<div class="zh-note">全部 5 套 75 分全真模拟卷（共 375 分）与 7 板块跨卷专项特训已全部内置就绪。第 1 套完整模拟卷与 15 分钟诊断现已全免费开放；£39 一次性买断收银台填入 Paddle Price ID 后即刻启用。</div>` : ''}
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:4px">
            <button type="button" class="btn spruce" id="m-start-quick">Try Free 15-Min Diagnostic</button>
            <a class="btn outline" href="mailto:tim@dottino.app?subject=ABRSM%20Grade%205%20Theory%20Mastery%20Pack">Contact Tim</a>
            <button type="button" class="btn outline" id="m-close">Close</button>
          </div>
        </div>
      </div>`;
    document.getElementById('m-close').onclick = closeModal;
    document.getElementById('m-start-quick').onclick = () => { closeModal(); startExam('quick'); };
    document.getElementById('modal-bg').onclick = (e) => { if (e.target.id === 'modal-bg') closeModal(); };
  }

  function showRestoreModal() {
    $modalRoot.innerHTML = `
      <div class="modal-backdrop" id="modal-bg">
        <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="r-title">
          <h3 id="r-title" style="font-family:var(--f-serif);font-size:23px">Restore your Dottino purchase</h3>
          <p style="color:var(--muted);font-size:14.5px">Enter the email address you used at Paddle checkout to unlock your pack on this device.</p>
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

  function closeModal() {
    $modalRoot.innerHTML = '';
  }

  // ===================== LANDING VIEW =====================
  function renderLanding() {
    const saved = loadSavedSession();
    let resumeHtml = '';
    if (saved) {
      const ansCount = Object.keys(saved.answers || {}).length;
      const totalMarks = saved.groupIds.reduce((sum, gid) => {
        const g = getGroup(gid);
        return sum + (g ? g.items.length : 0);
      }, 0);
      const label = saved.mode === 'quick' ? '15-Min Quick Diagnostic' : 'Full 75-Mark Mock Paper #1';
      resumeHtml = `
        <div class="resume-bar">
          <div>
            <b>Unfinished session saved: ${label}</b>
            <span class="tnum">${ansCount} / ${totalMarks} marks answered · ${fmtTime(saved.remainingSec)} remaining</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn spruce sm" id="btn-resume">Resume Session →</button>
            <button type="button" class="btn outline sm" id="btn-discard">Discard</button>
          </div>
        </div>`;
    }

    const primer = DATA.PRIMERS[state.primerIdx] || DATA.PRIMERS[0];
    const fixedCount = DATA.SAVE_THE_PASS.filter((sp) => state.examinerPicks[sp.id] === sp.ans).length;
    const exScore = 47 + fixedCount;
    const exPassed = exScore >= 50;
    const paid = hasTheoryPaid();

    $app.innerHTML = `
      <!-- OXFORD SPRUCE HERO COVER -->
      <section class="hero-cover">
        <div>
          <div class="hero-kicker">ABRSM Grade 5 Music Theory · Online Exam Syllabus</div>
          <h1 class="hero-title">ABRSM Grade 5 Music Theory.</h1>
          <div class="hero-italic">75 marks. 7 sections. Real notation &amp; piano audio.</div>
          <p class="hero-sub">
            Find your exact Grade 5 mark traps in 15 minutes — or sit a full 2-hour 75-mark online mock paper with publication-grade Bravura engraving and interactive score fixes.
          </p>
          ${state.zh ? `<div class="zh-note" style="background:rgba(230,190,106,0.14);color:#FFFDF9;border-color:var(--gold-bright)">全真对齐英皇五级乐理线上机考大纲（7 大板块共 75 分 · 50 及格 / 60 良好 / 65 优秀）。免注册，先用 15 分钟快速诊断找出最容易丢分的 3 个考点。</div>` : ''}
          <div class="hero-ctas">
            <button type="button" class="btn gold" id="cta-quick">Start 15-Min Diagnostic →</button>
            <button type="button" class="btn outline-light" id="cta-full">Full 75-Mark Mock (2 hrs)</button>
          </div>
          <div class="hero-meta tnum">
            <span>Pass 50 · Merit 60 · Distinction 65</span>
            <span>No sign-up needed</span>
            <span>Paper #1 completely free</span>
          </div>
        </div>

        <!-- LIVE P1 SPECIMEN: C-F# vs C-Gb -->
        <div class="specimen-box">
          <div class="spec-top">
            <span class="spec-badge">Live Specimen · Section 04</span>
            <span class="spec-badge tnum" style="opacity:0.85">1 Mark Trap</span>
          </div>
          <div class="spec-prompt">Same two piano keys. Two different exam marks.</div>
          <div class="spec-stage" id="hero-spec-stage"></div>
          <div class="spec-controls">
            <button type="button" class="spec-tab ${state.heroMode === 'aug4' ? 'active' : ''}" data-hmode="aug4">C – F♯ (Aug 4th)</button>
            <button type="button" class="spec-tab ${state.heroMode === 'dim5' ? 'active' : ''}" data-hmode="dim5">C – G♭ (Dim 5th)</button>
            <button type="button" class="spec-hear" id="hero-hear">♪ Hear Piano</button>
          </div>
          <div class="spec-caption" id="hero-spec-caption">
            ${state.heroMode === 'aug4'
              ? '<strong>C → F♯ = Augmented 4th.</strong> Count letters C–D–E–F (4 letters, 6 semitones). Write G♭ by mistake and ABRSM marks it 0.'
              : '<strong>C → G♭ = Diminished 5th.</strong> Exact same 6 semitones on the keyboard, but C–D–E–F–G spans 5 letter names — a completely different exam answer.'}
          </div>
          ${state.zh ? `<div style="font-size:12.5px;color:rgba(255,253,249,0.78)">${state.heroMode === 'aug4' ? '中文要点：C 到 F 占 4 个音名字母（四度），加升号为增四度；在琴键上与 C–G♭ 完全同音，但考场写错字母直接零分。' : '中文要点：C 到 G 占 5 个音名字母（五度），加降号为减五度。英皇乐理永远先数音名字母，再算半音。'}</div>` : ''}
        </div>
      </section>

      ${resumeHtml}

      <!-- 7 THREE-MINUTE RULE PRIMERS -->
      <section class="section" id="primers">
        <div class="sec-head">
          <div>
            <div class="eyebrow">3-Minute Rule Primers · Learn Before You Drill</div>
            <h2 class="sec-title">Every Grade 5 rule, heard on a real piano</h2>
            <p class="sec-sub">Built for self-study students and parents: review any of the 7 syllabus sections in under three minutes before taking a mock paper.</p>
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
            <ul class="primer-points">
              ${primer.points.map((pt) => `<li>${pt}</li>`).join('')}
            </ul>
            ${state.zh ? `<div class="zh-note">${esc(primer.zhNote)}</div>` : ''}
          </div>
          <div class="primer-demo">
            <div class="eyebrow">Interactive Audio &amp; Notation Demo</div>
            <div style="font-size:14px;font-weight:700">${esc(primer.demoLabel)}</div>
            <div id="primer-staff" class="score-box" style="padding:6px 8px"></div>
            <div id="primer-controls" class="mir-controls"></div>
          </div>
        </div>
      </section>

      <!-- SAVE THE PASS (47 -> 50) EXAMINER TEASER -->
      <section class="section" id="examiner">
        <div class="sec-head">
          <div>
            <div class="eyebrow">Play Examiner · 60-Second Warm-Up</div>
            <h2 class="sec-title">Save the Pass: 47 → 50 / 75</h2>
            <p class="sec-sub">Basso sat a mock paper and landed 3 marks short of a Pass. Spot the 3 classic Grade 5 mark traps below to lift the paper over 50.</p>
          </div>
        </div>
        <div class="examiner-card">
          <div class="ex-meter">
            <div>
              <div style="font-size:12.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.1em;color:var(--muted)">Paper Score</div>
              <div class="ex-score tnum ${exPassed ? 'passed' : ''}">${exScore} / 75 ${exPassed ? '· PASS' : '· Need ' + (50 - exScore) + ' more'}</div>
            </div>
            <div style="font-size:13.5px;color:var(--muted)">${fixedCount} of 3 examiner fixes found</div>
          </div>
          <div class="ex-slots">
            ${DATA.SAVE_THE_PASS.map((sp) => {
              const pick = state.examinerPicks[sp.id];
              const isRight = pick === sp.ans;
              return `
                <div class="ex-item ${isRight ? 'fixed' : ''}">
                  <div style="font-size:12px;font-weight:700;color:var(--spruce);text-transform:uppercase;letter-spacing:0.08em">${esc(sp.title)}</div>
                  <div style="font-size:13.5px;color:var(--muted)">${esc(sp.given)}</div>
                  <div style="font-size:14.5px;font-weight:700">${esc(sp.prompt)}</div>
                  <div class="ex-chip-row">
                    ${sp.opts.map((opt) => {
                      let cls = '';
                      if (pick === opt) cls = (opt === sp.ans ? 'picked-ok' : 'picked-no');
                      return `<button type="button" class="ex-opt ${cls}" data-spid="${sp.id}" data-opt="${esc(opt)}">${esc(opt)}</button>`;
                    }).join('')}
                  </div>
                  ${pick ? `<div style="font-size:13px;color:${isRight ? 'var(--good)' : 'var(--coral)'};font-weight:700">${isRight ? '✓ +1 mark · ' + esc(sp.explain) : 'Not quite — check the Grade 5 rule and try another option.'}</div>` : ''}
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
                  <button type="button" class="btn spruce sm" id="ex-go-diag">Now test your own score (15 min) →</button>
                </div>
              </div>
            </div>` : ''}
        </div>
      </section>

      <!-- 5-PAPER MOCK LIBRARY & 7-SECTION TARGETED DRILLS -->
      <section class="section" id="library">
        <div class="sec-head">
          <div>
            <div class="eyebrow">5 Full Mock Papers (375 Marks) &amp; Section Drills</div>
            <h2 class="sec-title">Practice Paper Library</h2>
            <p class="sec-sub">Every paper strictly matches the 75-mark ABRSM Grade 5 online exam format with its own original 8-bar Music in Context score.</p>
          </div>
          ${paid ? `<span class="pill-unlocked">✓ Mastery Pack Unlocked · All 5 Papers Open</span>` : `<button type="button" class="btn gold sm" id="lib-unlock-top">Unlock Papers #2–#5 · £39</button>`}
        </div>
        <div class="paper-grid">
          ${ALL_PAPERS.map((p) => {
            const locked = p.paid && !paid;
            const best = bestForPaper(p.id);
            return `
              <div class="paper-card ${!p.paid ? 'free-card' : (locked ? 'locked' : 'free-card')}">
                <div class="paper-head">
                  <span class="${!p.paid ? 'pill-free' : (locked ? 'pill-paid' : 'pill-unlocked')}">
                    ${!p.paid ? 'Free · Open Now' : (locked ? '🔒 Mastery Pack' : '✓ Unlocked')}
                  </span>
                  <span class="tnum" style="font-size:12.5px;font-weight:700;color:var(--muted)">
                    ${best !== null ? `Best: ${best}/75` : '75 marks · 2 hrs'}
                  </span>
                </div>
                <h3 style="font-family:var(--f-serif);font-size:20px">${esc(p.title)}</h3>
                <p style="font-size:13.5px;color:var(--muted)">${esc(p.subtitle)}</p>
                <div style="margin-top:auto;padding-top:6px;display:flex;gap:8px;flex-wrap:wrap">
                  ${locked
                    ? `<button type="button" class="btn outline sm" data-open-paper="${p.id}">Unlock Paper #${p.num} · £39</button>`
                    : `<button type="button" class="btn spruce sm" data-open-paper="${p.id}">Start Paper #${p.num} (75 marks) →</button>`}
                  ${!p.paid ? `<button type="button" class="btn outline sm" id="lib-p1-quick">15-Min Diagnostic</button>` : ''}
                </div>
              </div>`;
          }).join('')}
        </div>

        <div class="card" style="margin-top:18px">
          <div class="eyebrow">Targeted Weak-Spot Drills · 15 Minutes Each</div>
          <h3 style="font-family:var(--f-serif);font-size:22px;margin-top:4px">Drill a single section across all 5 papers</h3>
          <p style="font-size:14px;color:var(--muted);margin-top:4px">
            ${paid ? 'All 7 cross-paper section drills are unlocked. Pick any weak section below.' : 'Section 01 (Rhythm) is free to try. Unlock the £39 Mastery Pack for cross-paper drills across all 7 syllabus sections.'}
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
                  <span>${state.zh ? esc(s.zh) : `${paid ? 'Cross-paper 10-group drill' : (s.id === 1 ? 'Free Paper #1 Rhythm drill' : 'Included in £39 Mastery Pack')}`}</span>
                </button>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- DAY-1 COMMERCIAL OFFER (NO WAITLIST / NO EARLY-BIRD) -->
      <section class="section" id="pricing">
        <div class="sec-head">
          <div>
            <div class="eyebrow">Transparent Pricing · Built for Exam Certainty</div>
            <h2 class="sec-title">Start free on Paper #1. Unlock the full pack when ready.</h2>
            <p class="sec-sub">One-time payment, zero recurring subscriptions. Designed for students aiming for a clean Pass, Merit, or Distinction in 4–8 weeks.</p>
          </div>
        </div>
        <div class="offer-grid">
          <div class="offer-free">
            <span class="offer-tag">Free · Instant Access</span>
            <h3 style="font-family:var(--f-serif);font-size:26px">Paper #1 &amp; Quick Diagnostic</h3>
            <div class="price-line">
              <span class="price-big tnum">£0</span>
              <span class="price-note">No account or card required</span>
            </div>
            <ul class="check-list">
              <li>15-Minute Weighted Diagnostic across all 7 syllabus sections</li>
              <li>Complete 75-Mark Online Mock Exam (Paper #1, 2-hour timer)</li>
              <li>All 7 Three-Minute Rule Primers with grand piano demos</li>
              <li>Interactive <em>Make It Right</em> post-exam score fixes</li>
              <li>Downloadable Parent &amp; Teacher Diagnostic Report Card (PNG)</li>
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
              <span class="price-big tnum">£39</span>
              <span class="price-note">one-time · 6 months access · no subscription</span>
            </div>
            <ul class="check-list">
              <li>5 Full 75-Mark Original Mock Papers (375 syllabus-aligned marks)</li>
              <li>Section-by-section weak-spot drills (Alto/Tenor clefs, 6♯/6♭, cadences)</li>
              <li>Full <em>Make It Right</em> interactive rewrites &amp; real piano playback</li>
              <li>Parent &amp; teacher printable PNG scorecards across all attempts</li>
              <li>Toggleable English + 中文 study notes (auto-locked during timed mocks)</li>
            </ul>
            <div style="margin-top:auto;padding-top:8px;display:flex;gap:10px;flex-wrap:wrap;align-items:center">
              <button type="button" class="btn gold" id="btn-buy-mastery">
                ${paid ? '✓ Mastery Pack Unlocked' : 'Unlock Grade 5 Mastery Pack · £39'}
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

    // Bind Hero Specimen
    renderHeroSpecimen();
    $app.querySelectorAll('[data-hmode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroMode = btn.getAttribute('data-hmode');
        TRACK.send('hero-demo', 'theory hero specimen toggle');
        renderLanding();
      });
    });
    document.getElementById('hero-hear').addEventListener('click', () => {
      TRACK.send('hero-demo', 'theory hero specimen audio');
      PIANO && PIANO.playInterval(48, 54);
    });

    // Bind Start CTAs
    document.getElementById('cta-quick').onclick = () => startExam('quick');
    document.getElementById('cta-full').onclick = () => startExam('full');
    document.getElementById('offer-start-quick').onclick = () => startExam('quick');
    document.getElementById('offer-start-full').onclick = () => startExam('full');
    document.getElementById('btn-buy-mastery').onclick = openMasteryCheckout;
    document.getElementById('btn-restore').onclick = showRestoreModal;

    if (saved) {
      document.getElementById('btn-resume').onclick = () => startExam(saved.mode, saved);
      document.getElementById('btn-discard').onclick = () => { clearSession(); renderLanding(); };
    }

    // Bind Primer Tabs & Demo
    $app.querySelectorAll('[data-pidx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PIANO && PIANO.stop();
        state.primerIdx = Number(btn.getAttribute('data-pidx')) || 0;
        renderLanding();
      });
    });
    mountPrimerDemo(primer);

    // Bind Save the Pass
    $app.querySelectorAll('[data-spid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const spid = btn.getAttribute('data-spid');
        const opt = btn.getAttribute('data-opt');
        state.examinerPicks[spid] = opt;
        TRACK.send('save-the-pass', 'theory save the pass');
        renderLanding();
      });
    });
    const exGo = document.getElementById('ex-go-diag');
    if (exGo) exGo.onclick = () => startExam('quick');

    // Bind 5-Paper Library & 7-Section Drills
    const libUnlock = document.getElementById('lib-unlock-top');
    if (libUnlock) libUnlock.onclick = openMasteryCheckout;
    const libP1Quick = document.getElementById('lib-p1-quick');
    if (libP1Quick) libP1Quick.onclick = () => startExam('quick');
    $app.querySelectorAll('[data-open-paper]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startExam('full', null, btn.getAttribute('data-open-paper'));
      });
    });
    $app.querySelectorAll('[data-drill-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        startExam('drill', null, null, Number(btn.getAttribute('data-drill-sec')));
      });
    });
  }

  function renderHeroSpecimen() {
    const stage = document.getElementById('hero-spec-stage');
    if (!stage || !STAFF) return;
    const isAug = state.heroMode === 'aug4';
    STAFF.renderScore(stage, {
      clef: 'bass',
      dark: true,
      scale: 1.38,
      width: 280,
      height: 122,
      staveY: 14,
      notes: [
        { keys: ['c/3'], dur: 'w', color: '#FFFDF9', label: 'C3' },
        {
          keys: [isAug ? 'f#/3' : 'gb/3'],
          dur: 'w',
          color: isAug ? '#E6BE6A' : '#FF967C',
          label: isAug ? 'F♯3 (4th)' : 'G♭3 (5th)',
        },
      ],
    });
  }

  function mountPrimerDemo(primer) {
    const staffEl = document.getElementById('primer-staff');
    const ctrlEl = document.getElementById('primer-controls');
    if (!staffEl || !ctrlEl) return;

    if (primer.demoType === 'rhythm_contrast') {
      STAFF.renderScore(staffEl, {
        clef: 'treble', timeSig: '6/8', scale: 1.15, barWidth: 220, height: 112,
        notes: [
          { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
          { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
        ],
        beams: [[0, 2], [3, 5]],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn outline sm" id="pd-34">♪ Hear 3/4 (2+2+2)</button>
        <button type="button" class="btn spruce sm" id="pd-68">♪ Hear 6/8 (3+3)</button>`;
      document.getElementById('pd-34').onclick = () => PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 0], 116);
      document.getElementById('pd-68').onclick = () => PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0], 116);
    } else if (primer.demoType === 'transposition') {
      STAFF.renderScore(staffEl, {
        clef: 'treble', scale: 1.18, barWidth: 230, height: 112,
        notes: [
          { keys: ['c/4'], dur: 'q', label: 'C4' },
          { keys: ['d/4'], dur: 'q', label: 'D4' },
          { keys: ['e/4'], dur: 'q', label: 'E4' },
          { keys: ['f/4'], dur: 'q', label: 'F4' },
        ],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn outline sm" id="pd-wr">♪ Hear Written (C–F)</button>
        <button type="button" class="btn spruce sm" id="pd-sd">♪ Hear Sounding B♭ (B♭–E♭)</button>`;
      document.getElementById('pd-wr').onclick = () => PIANO.playNotes([60, 62, 64, 65], 0.42);
      document.getElementById('pd-sd').onclick = () => PIANO.playNotes([58, 60, 62, 63], 0.42);
    } else if (primer.demoType === 'scale_fix') {
      STAFF.renderScore(staffEl, {
        clef: 'treble', scale: 1.12, barWidth: 255, height: 112,
        notes: [
          { keys: ['e/5'], dur: 'q' }, { keys: ['f/5'], dur: 'q' },
          { keys: ['g#/5'], dur: 'q', color: '#1E7F5C', label: 'G♯' },
          { keys: ['a/5'], dur: 'h' },
        ],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn outline sm" id="pd-nat">♪ Natural (G♮–A)</button>
        <button type="button" class="btn spruce sm" id="pd-har">♪ Harmonic (G♯–A ✓)</button>`;
      document.getElementById('pd-nat').onclick = () => PIANO.playNotes([69, 71, 72, 74, 76, 77, 79, 81], 0.30);
      document.getElementById('pd-har').onclick = () => PIANO.playNotes([69, 71, 72, 74, 76, 77, 80, 81], 0.30);
    } else if (primer.demoType === 'interval_cmp') {
      STAFF.renderScore(staffEl, {
        clef: 'bass', scale: 1.18, barWidth: 230, height: 116,
        notes: [
          { keys: ['c/3', 'e/3'], dur: 'h', label: 'Maj 3rd' },
          { keys: ['c/3', 'e/4'], dur: 'h', label: 'Maj 10th' },
        ],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn outline sm" id="pd-m3">♪ Major 3rd (C3–E3)</button>
        <button type="button" class="btn spruce sm" id="pd-m10">♪ Major 10th (C3–E4)</button>`;
      document.getElementById('pd-m3').onclick = () => PIANO.playInterval(48, 52);
      document.getElementById('pd-m10').onclick = () => PIANO.playInterval(48, 64);
    } else if (primer.demoType === 'cadence_context') {
      STAFF.renderScore(staffEl, {
        clef: 'treble', scale: 1.18, barWidth: 230, height: 112,
        notes: [
          { keys: ['f/4', 'a/4', 'c/5'], dur: 'h', label: 'F maj' },
          { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', label: 'C maj' },
        ],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn spruce sm" id="pd-cad-c">♪ In C Major (IV → I Plagal)</button>
        <button type="button" class="btn outline sm" id="pd-cad-f">♪ In F Major (I → V Imperfect)</button>`;
      document.getElementById('pd-cad-c').onclick = () => PIANO.playProgression([[48, 55, 60, 64], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92);
      document.getElementById('pd-cad-f').onclick = () => PIANO.playProgression([[58, 62, 65, 70], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92);
    } else if (primer.demoType === 'morendo') {
      STAFF.renderScore(staffEl, {
        clef: 'treble', scale: 1.12, barWidth: 245, height: 112,
        notes: [
          { keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' },
          { keys: ['f/4'], dur: 'q' }, { keys: ['e/4'], dur: 'q' },
        ],
      });
      ctrlEl.innerHTML = `
        <button type="button" class="btn outline sm" id="pd-plain">♪ Plain (steady)</button>
        <button type="button" class="btn spruce sm" id="pd-mor">♪ Morendo (dying away)</button>`;
      document.getElementById('pd-plain').onclick = () => PIANO.playMorendo(false);
      document.getElementById('pd-mor').onclick = () => PIANO.playMorendo(true);
    } else {
      STAFF.renderScore(staffEl, {
        clef: 'treble', keySig: 'G', timeSig: '3/4', scale: 1.05, barWidth: 135, height: 112,
        bars: DATA.CONTEXT_SCORE.bars.slice(0, 2),
      });
      ctrlEl.innerHTML = `<button type="button" class="btn spruce sm" id="pd-ctx">♪ Hear Bars 1–4 (G Major Allegretto)</button>`;
      document.getElementById('pd-ctx').onclick = () => PIANO.playNotes([74, 71, 72, 74, 76, 74, 72, 69, 71, 72, 71], 0.34);
    }
  }

  // ===================== QUIET EXAM WORKBENCH =====================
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
    const modeTitle = ex.title || (ex.mode === 'quick' ? '15-Min Quick Diagnostic' : 'Full 75-Mark Mock · Paper #1');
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

        ${ex.timeNotice ? `
          <div class="exam-notice">
            Time is up for this timed sitting. You can finish checking your current answer or submit your paper now.
          </div>` : ''}

        <div class="exam-layout ${ex.mapOpen ? 'map-open' : ''}">
          <article class="q-card">
            <div class="q-head">
              <span class="q-num tnum">${esc(modeTitle)} · Question Group ${ex.idx + 1} of ${totalGroups}</span>
              <span class="q-marks tnum">${group.items.length} ${group.items.length === 1 ? 'mark' : 'marks'}</span>
            </div>

            <h2 class="q-stem">${esc(group.stem)}</h2>

            ${group.contextScore ? `
              <div class="score-box">
                <div style="font-size:12px;font-weight:700;color:var(--muted);margin-bottom:4px">${esc(ctxPaper.contextLabel || 'Bars 1–4 · Allegretto')}</div>
                <div id="ctx-score-1"></div>
                <div style="font-size:12px;font-weight:700;color:var(--muted);margin:10px 0 4px">Bars 5–8</div>
                <div id="ctx-score-2"></div>
              </div>` : ''}

            <div class="sub-list">
              ${group.items.map((it, iIdx) => {
                const picked = ex.answers[it.id] || '';
                const colsCls = it.opts.length === 3 ? 'cols-3' : (it.opts.length === 2 ? '' : '');
                return `
                  <div class="sub-item" data-item-id="${it.id}">
                    <div class="sub-label">
                      <span>${group.items.length > 1 ? `(${String.fromCharCode(97 + iIdx)}) ` : ''}${esc(it.prompt)}</span>
                      <span class="sub-pts tnum">1 mark</span>
                    </div>
                    ${it.score ? `<div class="score-box"><div id="item-score-${it.id}"></div></div>` : ''}
                    <div class="opt-grid ${colsCls}" role="radiogroup" aria-label="${esc(it.prompt)}">
                      ${it.opts.map((opt, oIdx) => {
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
          Keyboard shortcuts: <strong>1–4</strong> pick answer · <strong>← / →</strong> move · <strong>F</strong> flag · Chinese study notes unlock automatically in Post-Exam Review.
        </div>
      </div>
    `;

    // Render VexFlow staves
    if (group.contextScore) {
      STAFF.renderScore(document.getElementById('ctx-score-1'), ctxPaper.contextScore || DATA.CONTEXT_SCORE);
      STAFF.renderScore(document.getElementById('ctx-score-2'), ctxPaper.contextScore2 || DATA.CONTEXT_SCORE_2);
    }
    group.items.forEach((it) => {
      if (it.score) {
        STAFF.renderScore(document.getElementById('item-score-' + it.id), it.score);
      }
    });

    // Bind options (strict neutral charcoal selection)
    $app.querySelectorAll('[data-pick-item]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const iid = btn.getAttribute('data-pick-item');
        const val = btn.getAttribute('data-pick-val');
        ex.answers[iid] = val;
        saveSession();
        renderExam();
      });
    });

    document.getElementById('btn-flag').onclick = () => {
      if (ex.flags[group.id]) delete ex.flags[group.id];
      else ex.flags[group.id] = true;
      saveSession();
      renderExam();
    };
    document.getElementById('btn-prev').onclick = () => {
      if (ex.idx > 0) { ex.idx -= 1; saveSession(); renderExam(); window.scrollTo({ top: 0 }); }
    };
    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (ex.idx < totalGroups - 1) { ex.idx += 1; saveSession(); renderExam(); window.scrollTo({ top: 0 }); }
      };
    }
    const subBtn = document.getElementById('btn-submit-open');
    if (subBtn) subBtn.onclick = openSubmitModal;

    document.getElementById('btn-map-toggle').onclick = () => {
      ex.mapOpen = !ex.mapOpen;
      renderExam();
    };
    document.getElementById('btn-save-exit').onclick = () => {
      saveSession();
      stopTimer();
      state.view = 'landing';
      render();
    };

    if (ex.mapOpen) {
      $app.querySelectorAll('[data-jump-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          ex.idx = Number(btn.getAttribute('data-jump-idx')) || 0;
          saveSession();
          renderExam();
          window.scrollTo({ top: 0 });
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
        <div class="qmap-legend">
          <span>■ Answered</span>
          <span>● Flagged</span>
        </div>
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
          <div class="eyebrow">Submit Paper for Marking</div>
          <h3 id="sub-title" style="font-family:var(--f-serif);font-size:25px">Ready to mark your paper?</h3>
          <div style="display:grid;gap:6px;font-size:15px" class="tnum">
            <div>Answered: <strong>${answeredMarks} / ${totalMarks} marks</strong></div>
            ${unanswered > 0 ? `<div style="color:var(--coral);font-weight:700">Unanswered: ${unanswered} ${unanswered === 1 ? 'mark' : 'marks'} remaining</div>` : `<div style="color:var(--good);font-weight:700">All questions answered ✓</div>`}
            ${flaggedIds.length > 0 ? `<div style="color:#8A5A12;font-weight:700">Flagged for review: ${flaggedIds.length} ${flaggedIds.length === 1 ? 'group' : 'groups'}</div>` : ''}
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

  // Keyboard shortcuts during exam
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
      if (ex.flags[group.id]) delete ex.flags[group.id];
      else ex.flags[group.id] = true;
      saveSession(); renderExam();
    } else if (/^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      const targetItem = group.items.find((it) => !ex.answers[it.id]) || group.items[0];
      if (targetItem && targetItem.opts[idx]) {
        e.preventDefault();
        ex.answers[targetItem.id] = targetItem.opts[idx];
        saveSession(); renderExam();
      }
    }
  });

  // ===================== RESULT & DIAGNOSIS VIEW =====================
  function renderResult() {
    const res = state.result;
    if (!res) { state.view = 'landing'; renderLanding(); return; }

    const isQuick = res.mode === 'quick';
    const isDrill = res.mode === 'drill';
    const pctWidth = Math.round((res.score75 / 75) * 100);
    const missedCount = res.rawTotal - res.rawEarned;
    const paid = hasTheoryPaid();
    const curPaper = getPaper(res.paperId || 'paper1');
    const nextPaper = ALL_PAPERS.find((p) => p.num === (curPaper.num + 1));

    // Restrained Basso rule (PDF P18): ONLY >= 50 on warm paper; NEVER on < 50 / 49!
    let milestoneHtml = '';
    if (res.score75 >= 50) {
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
    } else if (isDrill) {
      const pctNow = res.rawTotal > 0 ? Math.round((res.rawEarned / res.rawTotal) * 100) : 0;
      milestoneHtml = `
        <div class="rule-box" style="border-left:4px solid var(--coral)">
          <strong class="tnum">${pctNow}% accuracy on this drill (exam Pass benchmark: 67%).</strong>
          Review the missed rules below, then re-run this section drill to lock in the pattern.
          ${state.zh ? `<div style="margin-top:4px;color:var(--muted)">本专项正确率 ${pctNow}%（英皇及格基准线为 67%）。先复盘下方错题规则，再刷一轮即可巩固。</div>` : ''}
        </div>`;
    } else {
      const gap = 50 - res.score75;
      milestoneHtml = `
        <div class="rule-box" style="border-left:4px solid var(--coral)">
          <strong class="tnum">${gap} ${gap === 1 ? 'mark' : 'marks'} from Pass (50 / 75).</strong>
          Focus on the top missed rules below first — recovering 1 or 2 systematic patterns (such as transposition direction or compound intervals) is the fastest path over 50.
          ${state.zh ? `<div style="margin-top:4px;color:var(--muted)">距离及格线（50/75）还差 ${gap} 分。先复盘下方最薄弱的 3 个失分点，修掉系统性规则漏洞提分最快。</div>` : ''}
        </div>`;
    }

    $app.innerHTML = `
      <section class="res-hero">
        <div class="res-top">
          <div>
            <div class="eyebrow">${isQuick ? '15-Minute Quick Diagnostic · Weighted Estimate' : esc(res.title)}</div>
            <div class="res-score tnum">
              ${isDrill ? `${res.rawEarned} <span style="font-size:0.46em;color:var(--muted);font-weight:400">/ ${res.rawTotal} marks</span>` : `${res.score75} <span style="font-size:0.46em;color:var(--muted);font-weight:400">/ 75</span>`}
            </div>
            <div style="margin-top:6px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <span class="res-band ${res.band.cls}">${esc(res.band.label)}${state.zh ? ' · ' + esc(res.band.zh) : ''}</span>
              <span style="font-size:14px;color:var(--muted)" class="tnum">
                ${isQuick ? `Raw ${res.rawEarned}/${res.rawTotal} marks · ` : ''}Time ${fmtTime(res.elapsedSec)}
              </span>
            </div>
          </div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn spruce" id="btn-go-review">
              ${missedCount > 0 ? `Review ${missedCount} Missed &amp; Make It Right →` : 'Inspect Full Paper Review →'}
            </button>
          </div>
        </div>

        ${isQuick ? `<div style="font-size:13.5px;color:var(--muted)">Note: Quick Diagnostic scores are weighted across all 7 syllabus sections (0–75 estimate only) and do not certify an exam Pass. Sit the full 75-mark mock to verify endurance and pacing.</div>` : ''}

        <!-- THRESHOLD RULER: 0 - 50 - 60 - 65 - 75 -->
        <div class="ruler" aria-label="Score threshold ruler">
          <span class="ruler-mark tnum" style="left:66.67%">50 Pass</span>
          <span class="ruler-mark tnum" style="left:80%">60 Merit</span>
          <span class="ruler-mark tnum" style="left:86.67%">65 Dist.</span>
          <div class="ruler-track">
            <div class="ruler-fill ${res.band.cls}" style="width:${pctWidth}%"></div>
          </div>
        </div>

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
                  <div class="sec-bar-track">
                    <div class="sec-bar-fill ${barCls}" style="width:${sb.pct}%"></div>
                  </div>
                  <div class="tnum" style="text-align:right;font-weight:700">${sb.earned}/${sb.possible}</div>
                </div>`;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- TOP 3 MARKS TO RECOVER FIRST -->
      ${res.topRecover.length ? `
        <section class="section">
          <div class="card">
            <div class="eyebrow">Priority Fix List</div>
            <h2 style="font-family:var(--f-serif);font-size:25px;margin:4px 0 14px">Top ${res.topRecover.length} marks to recover first</h2>
            <div style="display:grid;gap:12px">
              ${res.topRecover.map((entry, idx) => {
                const sec = getSection(entry.group.sec);
                return `
                  <div class="rule-box" style="border-left:4px solid var(--coral)">
                    <div style="font-size:12px;font-weight:700;color:var(--coral);text-transform:uppercase;letter-spacing:0.08em">
                      Priority #${idx + 1} · Section 0${sec.id} ${esc(sec.name)}
                    </div>
                    <div style="font-weight:700;margin-top:3px">${esc(entry.item.prompt)}</div>
                    <div style="font-size:14px;color:var(--muted);margin-top:4px">
                      Your answer: <strong style="color:var(--coral)">${esc(entry.userAns || 'Skipped')}</strong> ·
                      Correct: <strong style="color:var(--good)">${esc(entry.item.ans)}</strong>
                    </div>
                    <div style="margin-top:6px;font-size:14px">${esc(entry.item.rule)}</div>
                    ${state.zh && entry.item.zhRule ? `<div class="zh-note">${esc(entry.item.zhRule)}</div>` : ''}
                  </div>`;
              }).join('')}
            </div>
            <div style="margin-top:16px">
              <button type="button" class="btn spruce" id="btn-fix-now">Open Interactive Make It Right Review →</button>
            </div>
          </div>
        </section>` : ''}

      <!-- PARENT / TEACHER REPORT CARD & NEXT STEP -->
      <section class="section">
        <div class="grid-2">
          <div class="card">
            <div class="eyebrow">For Parents &amp; Teachers</div>
            <h3 style="font-family:var(--f-serif);font-size:23px;margin:4px 0 8px">Save or share this diagnostic report</h3>
            <p style="font-size:14.5px;color:var(--muted)">Export a clean 1080×1280 study scorecard showing all 7 ABRSM sections and priority revision targets — ready for WhatsApp, WeChat, or lesson prep.</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
              <button type="button" class="btn spruce sm" id="btn-png">Download Report Card (PNG)</button>
              <button type="button" class="btn outline sm" id="btn-wa">Share via WhatsApp</button>
              <button type="button" class="btn outline sm" id="btn-copy">Copy Summary</button>
            </div>
            <div id="share-feedback" style="font-size:13px;color:var(--good);min-height:1.2em;margin-top:8px"></div>
          </div>

          <div class="card spruce-border">
            <div class="eyebrow">Next Step</div>
            <h3 style="font-family:var(--f-serif);font-size:23px;margin:4px 0 8px">
              ${isQuick ? 'Ready for the full 75-mark exam?' : (paid && nextPaper ? `Continue to ${nextPaper.title}` : 'Keep sharpening across all 5 full papers')}
            </h3>
            <p style="font-size:14.5px;color:var(--muted)">
              ${isQuick
                ? 'Your 15-minute diagnostic flagged your weakest sections. Sit the full 2-hour 75-mark Paper #1 free, or unlock the £39 Mastery Pack (Papers #1–#5 + 7 Section Drills).'
                : (paid
                  ? 'Your Mastery Pack is active — sit the next 75-mark paper or jump straight into targeted section drills.'
                  : 'Paper #1 is marked. Unlock the Grade 5 Complete Exam Mastery Pack (£39 one-time, 6 months access) for Papers #2–#5 and all 7 cross-paper section drills.')}
            </p>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">
              ${isQuick
                ? `<button type="button" class="btn spruce sm" id="btn-res-full">Sit Full 75-Mark Paper #1</button>`
                : (paid && nextPaper
                  ? `<button type="button" class="btn spruce sm" id="btn-res-nextp">Start Paper #${nextPaper.num} →</button>`
                  : `<button type="button" class="btn outline sm" id="btn-res-retake">Retake Paper #${curPaper.num}</button>`)}
              ${paid ? `<button type="button" class="btn outline sm" id="btn-res-lib">Back to 5-Paper Library</button>` : `<button type="button" class="btn gold sm" id="btn-res-buy">Unlock Mastery Pack · £39</button>`}
            </div>
          </div>
        </div>
      </section>
    `;

    document.getElementById('btn-go-review').onclick = () => { state.view = 'review'; render(); window.scrollTo({ top: 0 }); };
    const fixBtn = document.getElementById('btn-fix-now');
    if (fixBtn) fixBtn.onclick = () => { state.reviewFilter = 'missed'; state.view = 'review'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('btn-png').onclick = () => downloadReportPng(res);
    document.getElementById('btn-wa').onclick = () => shareWhatsApp(res);
    document.getElementById('btn-copy').onclick = () => copySummary(res);
    const buyBtn = document.getElementById('btn-res-buy');
    if (buyBtn) buyBtn.onclick = openMasteryCheckout;
    const fullBtn = document.getElementById('btn-res-full');
    if (fullBtn) fullBtn.onclick = () => startExam('full', null, 'paper1');
    const nextPBtn = document.getElementById('btn-res-nextp');
    if (nextPBtn && nextPaper) nextPBtn.onclick = () => startExam('full', null, nextPaper.id);
    const retBtn = document.getElementById('btn-res-retake');
    if (retBtn) retBtn.onclick = () => startExam('full', null, curPaper.id);
    const libBtn = document.getElementById('btn-res-lib');
    if (libBtn) libBtn.onclick = () => { state.view = 'landing'; render(); window.scrollTo({ top: 0 }); };
  }

  function buildShareText(res) {
    const modeLbl = res.mode === 'quick' ? '15-Min Diagnostic (Est.)' : 'Full 75-Mark Mock (Paper #1)';
    const lines = [
      `Dottino · ABRSM Grade 5 Music Theory`,
      `${modeLbl}: ${res.score75}/75 (${res.band.label})`,
      '',
      ...res.sectionBreakdown.map((sb) => `${sb.sec.id}. ${sb.sec.name}: ${sb.earned}/${sb.possible}`),
    ];
    if (res.topRecover.length) {
      lines.push('', 'Priority fixes:');
      res.topRecover.forEach((m, i) => lines.push(`${i + 1}) ${m.item.ans} — ${m.item.rule}`));
    }
    lines.push('', 'Try free at https://dottino.app/theory/');
    return lines.join('\n');
  }

  function shareWhatsApp(res) {
    TRACK.send('report/whatsapp', 'theory share whatsapp');
    const url = 'https://wa.me/?text=' + encodeURIComponent(buildShareText(res));
    window.open(url, '_blank', 'noopener');
  }

  function copySummary(res) {
    TRACK.send('report/copy', 'theory copy summary');
    const txt = buildShareText(res);
    const fb = document.getElementById('share-feedback');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(() => {
        if (fb) fb.textContent = 'Summary copied to clipboard ✓';
      });
    } else {
      const ta = document.createElement('textarea');
      ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); if (fb) fb.textContent = 'Summary copied ✓'; } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  // 1080x1280 Publication-Grade Parent/Teacher PNG Report Card
  function downloadReportPng(res) {
    TRACK.send('report/save', 'theory save png report');
    const W = 1080, H = 1280;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const ctx = c.getContext('2d');

    // Warm paper background
    ctx.fillStyle = '#F6F2E9';
    ctx.fillRect(0, 0, W, H);

    // Oxford Spruce top header band
    ctx.fillStyle = '#103F35';
    ctx.fillRect(0, 0, W, 290);

    ctx.fillStyle = '#E6BE6A';
    ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('DOTTINO · ABRSM GRADE 5 MUSIC THEORY', 68, 80);

    ctx.fillStyle = '#FFFDF9';
    ctx.font = '600 56px "Newsreader", Georgia, serif';
    ctx.fillText(res.mode === 'quick' ? '15-Min Diagnostic Report' : '75-Mark Mock Report', 68, 154);

    ctx.fillStyle = 'rgba(255,253,249,0.78)';
    ctx.font = '400 24px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(`Paper #1 · ${res.dateStr} · Time ${fmtTime(res.elapsedSec)}`, 68, 206);
    if (res.mode === 'quick') {
      ctx.fillText('Weighted 0–75 estimate across all 7 syllabus sections (not a certified Pass)', 68, 244);
    }

    // Score card
    ctx.fillStyle = '#FFFDF9';
    roundRect(ctx, 68, 326, W - 136, 178, 22);
    ctx.fill();
    ctx.strokeStyle = '#DCD4C5';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#181C1B';
    ctx.font = 'bold 88px "Newsreader", Georgia, serif';
    ctx.fillText(`${res.score75} / 75`, 108, 434);

    const bandColor = res.band.key === 'dist' ? '#C88A2B'
      : (res.band.key === 'merit' ? '#103F35' : (res.band.key === 'pass' ? '#1E7F5C' : '#D94E34'));
    ctx.fillStyle = bandColor;
    roundRect(ctx, 430, 376, 260, 56, 28);
    ctx.fill();
    ctx.fillStyle = '#FFFDF9';
    ctx.font = 'bold 28px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText(res.band.label.toUpperCase(), 462, 414);

    ctx.fillStyle = '#5C6461';
    ctx.font = '400 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('Pass 50  ·  Merit 60  ·  Distinction 65', 430, 468);

    // 7 Section Breakdown
    ctx.fillStyle = '#103F35';
    ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('7-SECTION BREAKDOWN', 68, 564);

    let y = 610;
    res.sectionBreakdown.forEach((sb) => {
      ctx.fillStyle = '#181C1B';
      ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText(`${sb.sec.id}. ${sb.sec.name}`, 68, y);

      // Bar track
      ctx.fillStyle = '#ECE6DA';
      roundRect(ctx, 410, y - 20, 480, 22, 11);
      ctx.fill();

      // Bar fill
      ctx.fillStyle = sb.pct >= 80 ? '#1E7F5C' : (sb.pct >= 60 ? '#C88A2B' : '#D94E34');
      roundRect(ctx, 410, y - 20, Math.max(14, Math.round(480 * (sb.pct / 100))), 22, 11);
      ctx.fill();

      ctx.fillStyle = '#181C1B';
      ctx.font = 'bold 24px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText(`${sb.earned}/${sb.possible}`, 920, y);
      y += 52;
    });

    // Top 3 Marks to Recover
    ctx.fillStyle = '#103F35';
    ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('PRIORITY REVISION TARGETS', 68, 1006);

    let ry = 1044;
    if (res.topRecover.length === 0) {
      ctx.fillStyle = '#1E7F5C';
      ctx.font = 'bold 26px "Atkinson Hyperlegible", sans-serif';
      ctx.fillText('Clean sweep — zero missed marks on this sitting.', 68, ry + 10);
    } else {
      res.topRecover.forEach((m, i) => {
        ctx.fillStyle = '#181C1B';
        ctx.font = 'bold 22px "Atkinson Hyperlegible", sans-serif';
        const line1 = `${i + 1}. [Sec ${m.group.sec}] Correct: ${m.item.ans}`;
        ctx.fillText(line1.slice(0, 68), 68, ry);
        ctx.fillStyle = '#5C6461';
        ctx.font = '400 20px "Atkinson Hyperlegible", sans-serif';
        ctx.fillText(m.item.rule.slice(0, 82) + (m.item.rule.length > 82 ? '…' : ''), 96, ry + 28);
        ry += 62;
      });
    }

    // Footer
    ctx.strokeStyle = '#DCD4C5';
    ctx.beginPath(); ctx.moveTo(68, 1216); ctx.lineTo(W - 68, 1216); ctx.stroke();
    ctx.fillStyle = '#5C6461';
    ctx.font = '400 20px "Atkinson Hyperlegible", sans-serif';
    ctx.fillText('dottino.app/theory  ·  Independent practice paper (not affiliated with ABRSM)', 68, 1252);

    const a = document.createElement('a');
    a.download = `dottino-grade5-theory-${res.score75}of75.png`;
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

  // ===================== POST-EXAM REVIEW & MAKE IT RIGHT =====================
  function renderReview() {
    const res = state.result;
    if (!res) { state.view = 'landing'; renderLanding(); return; }

    const missed = res.allItems.filter((e) => !e.ok);
    const flagged = res.allItems.filter((e) => e.flagged);
    const list = state.reviewFilter === 'missed' ? missed
      : (state.reviewFilter === 'flagged' ? flagged : res.allItems);

    $app.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div>
          <div class="eyebrow">Post-Exam Review &amp; Interactive Fixes</div>
          <h1 style="font-family:var(--f-serif);font-size:30px">Score: <span class="tnum">${res.score75} / 75</span> (${esc(res.band.label)})</h1>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn outline sm" id="rev-back-res">← Back to Score Summary</button>
          <button type="button" class="btn spruce sm" id="rev-home">Theory Home</button>
        </div>
      </div>

      <div class="rev-filters" role="tablist">
        <button type="button" class="primer-tab ${state.reviewFilter === 'missed' ? 'active' : ''}" data-rf="missed">Missed (${missed.length})</button>
        <button type="button" class="primer-tab ${state.reviewFilter === 'flagged' ? 'active' : ''}" data-rf="flagged">Flagged (${flagged.length})</button>
        <button type="button" class="primer-tab ${state.reviewFilter === 'all' ? 'active' : ''}" data-rf="all">All Questions (${res.allItems.length})</button>
      </div>

      ${list.length === 0 ? `
        <div class="card" style="text-align:center;padding:34px">
          <h3 style="font-family:var(--f-serif);font-size:24px">Nothing to fix in this filter</h3>
          <p style="color:var(--muted);margin-top:6px">Switch to “All Questions” to replay any notation or piano demonstration.</p>
        </div>` : list.map((entry, idx) => renderReviewCard(entry, idx)).join('')}
    `;

    document.getElementById('rev-back-res').onclick = () => { PIANO && PIANO.stop(); state.view = 'result'; render(); window.scrollTo({ top: 0 }); };
    document.getElementById('rev-home').onclick = () => { PIANO && PIANO.stop(); state.view = 'landing'; render(); window.scrollTo({ top: 0 }); };
    $app.querySelectorAll('[data-rf]').forEach((btn) => {
      btn.addEventListener('click', () => {
        PIANO && PIANO.stop();
        state.reviewFilter = btn.getAttribute('data-rf');
        renderReview();
      });
    });

    // Mount VexFlow staves and interactive Make It Right widgets
    list.forEach((entry) => {
      const it = entry.item;
      if (it.score) {
        STAFF.renderScore(document.getElementById('rev-score-' + it.id), it.score);
      }
      if (it.mir) {
        mountMirWidget(it);
      }
    });
  }

  function renderReviewCard(entry) {
    const it = entry.item;
    const sec = getSection(entry.group.sec);
    const trapQuip = (!entry.ok && it.bassoTrap && DATA.BASSO_QUIPS.traps[it.bassoTrap])
      ? DATA.BASSO_QUIPS.traps[it.bassoTrap]
      : null;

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

        <div class="rule-box">
          <strong>Exam Rule:</strong> ${esc(it.rule)}
          ${state.zh && it.zhRule ? `<div class="zh-note">${esc(it.zhRule)}</div>` : ''}
        </div>

        ${trapQuip ? `
          <div class="basso-note" style="padding:10px 14px">
            <img src="/img/think.png" alt="Basso" style="width:40px;height:40px">
            <div>
              <p style="font-size:15.5px">“${esc(trapQuip.en)}”</p>
              ${state.zh ? `<small>${esc(trapQuip.zh)}</small>` : ''}
            </div>
          </div>` : ''}

        ${it.mir ? `<div class="mir-box" id="mir-${it.id}"></div>` : ''}
      </article>`;
  }

  function mountMirWidget(it) {
    const box = document.getElementById('mir-' + it.id);
    if (!box || !it.mir) return;
    const m = it.mir;

    if (m.type === 'enharmonic_tritone') {
      const mode = state.mirState[it.id] || 'dim5';
      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Make It Right · Interactive Notation Rewrite</span>
          <button type="button" class="btn outline sm" id="mir-hear-${it.id}">♪ Hear Same 6 Semitones</button>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <button type="button" class="btn ${mode === 'dim5' ? 'coral' : 'outline'} sm" id="mir-gb-${it.id}">Wrong: C3 – G♭3 (Dim 5th)</button>
          <button type="button" class="btn ${mode === 'aug4' ? 'spruce' : 'outline'} sm" id="mir-fs-${it.id}">Fix to: C3 – F♯3 (Aug 4th ✓)</button>
        </div>
        <div class="mir-status ${mode === 'aug4' ? 'ok' : 'warn'}">
          ${mode === 'aug4'
            ? '✓ Fixed! C–D–E–F = 4 letters + 6 semitones = Augmented 4th.'
            : 'Watch the letter count: C–D–E–F–G spans 5 letters, making it a Diminished 5th.'}
        </div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'bass', scale: 1.25, barWidth: 250, height: 112,
        notes: [
          { keys: ['c/3'], dur: 'w', label: 'C3' },
          {
            keys: [mode === 'aug4' ? 'f#/3' : 'gb/3'],
            dur: 'w',
            color: mode === 'aug4' ? '#1E7F5C' : '#D94E34',
            label: mode === 'aug4' ? 'F♯3 ✓' : 'G♭3',
          },
        ],
      });
      document.getElementById('mir-hear-' + it.id).onclick = () => { TRACK.send('mir/tritone'); PIANO.playInterval(m.m1, m.m2); };
      document.getElementById('mir-gb-' + it.id).onclick = () => { state.mirState[it.id] = 'dim5'; mountMirWidget(it); };
      document.getElementById('mir-fs-' + it.id).onclick = () => { TRACK.send('mir/tritone-fix'); state.mirState[it.id] = 'aug4'; mountMirWidget(it); PIANO.playInterval(m.m1, m.m2); };
    } else if (m.type === 'scale_fix') {
      const fixed = state.mirState[it.id] === 'fixed';
      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Make It Right · Raise the 7th Degree</span>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <button type="button" class="btn ${!fixed ? 'coral' : 'outline'} sm" id="mir-nat-${it.id}">Natural 7th (G♮)</button>
          <button type="button" class="btn ${fixed ? 'spruce' : 'outline'} sm" id="mir-har-${it.id}">Raise 7th → G♯ ✓</button>
          <button type="button" class="btn outline sm" id="mir-play-${it.id}">♪ Hear Selected Scale</button>
        </div>
        <div class="mir-status ${fixed ? 'ok' : 'warn'}">
          ${fixed ? '✓ Raised G♯ pulls straight into A — textbook A harmonic minor.' : 'With G♮, you hear natural minor rather than the harmonic leading note.'}
        </div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', scale: 1.15, barWidth: 270, height: 112,
        notes: [
          { keys: ['e/5'], dur: 'q' }, { keys: ['f/5'], dur: 'q' },
          { keys: [fixed ? 'g#/5' : 'gn/5'], dur: 'q', color: fixed ? '#1E7F5C' : '#D94E34', label: fixed ? 'G♯ ✓' : 'G♮' },
          { keys: ['a/5'], dur: 'h' },
        ],
      });
      document.getElementById('mir-nat-' + it.id).onclick = () => { state.mirState[it.id] = 'wrong'; mountMirWidget(it); PIANO.playNotes(m.wrongMidis, 0.28); };
      document.getElementById('mir-har-' + it.id).onclick = () => { TRACK.send('mir/scale-fix'); state.mirState[it.id] = 'fixed'; mountMirWidget(it); PIANO.playNotes(m.rightMidis, 0.28); };
      document.getElementById('mir-play-' + it.id).onclick = () => PIANO.playNotes(fixed ? m.rightMidis : m.wrongMidis, 0.28);
    } else if (m.type === 'transpose_flip') {
      const mode = state.mirState[it.id] || 'written';
      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Make It Right · Written vs Sounding (B♭ Clarinet)</span>
        </div>
        <div class="score-box"><div id="mir-staff-${it.id}"></div></div>
        <div class="mir-controls">
          <button type="button" class="btn ${mode === 'written' ? 'outline' : 'outline'} sm" id="mir-wr-${it.id}">Written (${esc(m.written)})</button>
          <button type="button" class="btn ${mode === 'sounding' ? 'spruce' : 'outline'} sm" id="mir-sd-${it.id}">Sounding ↓ Maj 2nd (${esc(m.sounding)})</button>
        </div>
        <div class="mir-status ${mode === 'sounding' ? 'ok' : ''}">
          ${mode === 'sounding' ? '✓ Sounding pitch moves DOWN a Major 2nd: B♭3 – C4 – D4 – E♭4.' : 'Click Sounding to drop the entire phrase down a Major 2nd and hear the real clarinet pitch.'}
        </div>`;
      STAFF.renderScore(document.getElementById('mir-staff-' + it.id), {
        clef: 'treble', scale: 1.18, barWidth: 260, height: 112,
        notes: mode === 'sounding'
          ? [{ keys: ['bb/3'], dur: 'q', color: '#1E7F5C', label: 'B♭3' }, { keys: ['c/4'], dur: 'q', color: '#1E7F5C', label: 'C4' }, { keys: ['d/4'], dur: 'q', color: '#1E7F5C', label: 'D4' }, { keys: ['eb/4'], dur: 'q', color: '#1E7F5C', label: 'E♭4' }]
          : [{ keys: ['c/4'], dur: 'q', label: 'C4' }, { keys: ['d/4'], dur: 'q', label: 'D4' }, { keys: ['e/4'], dur: 'q', label: 'E4' }, { keys: ['f/4'], dur: 'q', label: 'F4' }],
      });
      document.getElementById('mir-wr-' + it.id).onclick = () => { state.mirState[it.id] = 'written'; mountMirWidget(it); PIANO.playNotes(m.writtenMidis, 0.36); };
      document.getElementById('mir-sd-' + it.id).onclick = () => { TRACK.send('mir/transpose'); state.mirState[it.id] = 'sounding'; mountMirWidget(it); PIANO.playNotes(m.soundingMidis, 0.36); };
    } else if (m.type === 'cadence_context') {
      box.innerHTML = `
        <div class="mir-head">
          <span class="mir-tag">Hear Context Change Function · Same Final F → C Chords</span>
        </div>
        <div class="mir-controls">
          <button type="button" class="btn spruce sm" id="mir-cc-${it.id}">♪ Hear in C Major (IV → I Plagal)</button>
          <button type="button" class="btn outline sm" id="mir-cf-${it.id}">♪ Hear in F Major (I → V Imperfect)</button>
        </div>
        <div class="mir-status">Listen to the last two chords: identical F major → C major, yet C major feels settled (Plagal) while F major feels suspended (Imperfect).</div>`;
      document.getElementById('mir-cc-' + it.id).onclick = () => { TRACK.send('mir/cadence'); PIANO.playProgression([[48, 55, 60, 64], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92); };
      document.getElementById('mir-cf-' + it.id).onclick = () => { TRACK.send('mir/cadence'); PIANO.playProgression([[58, 62, 65, 70], [53, 57, 60, 65], [48, 55, 60, 64]], 0.92); };
    } else if (m.type === 'morendo_cmp') {
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hear the Term on Piano</span></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="mir-mp-${it.id}">♪ Plain (steady tempo &amp; volume)</button>
          <button type="button" class="btn spruce sm" id="mir-mm-${it.id}">♪ Morendo (dying away)</button>
        </div>`;
      document.getElementById('mir-mp-' + it.id).onclick = () => PIANO.playMorendo(false);
      document.getElementById('mir-mm-' + it.id).onclick = () => { TRACK.send('mir/morendo'); PIANO.playMorendo(true); };
    } else if (m.type === 'rhythm_contrast') {
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hear the Grouping Difference</span></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="mir-r34-${it.id}">♪ 3/4 (2 + 2 + 2)</button>
          <button type="button" class="btn spruce sm" id="mir-r68-${it.id}">♪ 6/8 (3 + 3)</button>
        </div>`;
      document.getElementById('mir-r34-' + it.id).onclick = () => PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 1, 0, 1, 0], 118);
      document.getElementById('mir-r68-' + it.id).onclick = () => PIANO.playRhythmPattern([1, 1, 1, 1, 1, 1], [1, 0, 0, 1, 0, 0], 118);
    } else if (m.type === 'rhythm_audio') {
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hear the Irregular / Compound Pulse</span></div>
        <div class="mir-controls">
          <button type="button" class="btn spruce sm" id="mir-ra-${it.id}">♪ ${esc(m.label)}</button>
        </div>`;
      document.getElementById('mir-ra-' + it.id).onclick = () => PIANO.playRhythmPattern(m.durs, m.accents, 120);
    } else if (m.type === 'compound_octave') {
      box.innerHTML = `
        <div class="mir-head"><span class="mir-tag">Hear Simple vs Compound (+7 Rule)</span></div>
        <div class="mir-controls">
          <button type="button" class="btn outline sm" id="mir-cs-${it.id}">♪ Simple Major 3rd (C3–E3)</button>
          <button type="button" class="btn spruce sm" id="mir-cc2-${it.id}">♪ Compound Major 10th (C3–E4)</button>
        </div>`;
      document.getElementById('mir-cs-' + it.id).onclick = () => PIANO.playInterval(m.base, m.simple);
      document.getElementById('mir-cc2-' + it.id).onclick = () => { TRACK.send('mir/compound'); PIANO.playInterval(m.base, m.compound); };
    } else if (m.type === 'play_interval') {
      box.innerHTML = `
        <div class="mir-controls">
          <button type="button" class="btn spruce sm" id="mir-pi-${it.id}">♪ ${esc(m.label || 'Hear Interval')}</button>
        </div>`;
      document.getElementById('mir-pi-' + it.id).onclick = () => PIANO.playInterval(m.m1, m.m2);
    } else if (m.type === 'play_notes') {
      box.innerHTML = `
        <div class="mir-controls">
          <button type="button" class="btn spruce sm" id="mir-pn-${it.id}">♪ ${esc(m.label || 'Hear on Piano')}</button>
        </div>`;
      document.getElementById('mir-pn-' + it.id).onclick = () => PIANO.playNotes(m.midis, m.spacing || 0.36);
    } else if (m.type === 'play_prog') {
      box.innerHTML = `
        <div class="mir-controls">
          <button type="button" class="btn spruce sm" id="mir-pp-${it.id}">♪ ${esc(m.label || 'Hear Chords')}</button>
        </div>`;
      document.getElementById('mir-pp-' + it.id).onclick = () => PIANO.playProgression(m.chords, 0.9);
    }
  }

  function render() {
    syncZhButton();
    if (state.view === 'landing') renderLanding();
    else if (state.view === 'exam') renderExam();
    else if (state.view === 'result') renderResult();
    else if (state.view === 'review') renderReview();
  }

  // URL shortcut support: ?mode=quick or ?mode=full
  try {
    const sp = new URLSearchParams(location.search);
    const m = sp.get('mode');
    if (m === 'quick' || m === 'full') {
      startExam(m);
      return;
    }
  } catch (e) {}

  render();
})();
