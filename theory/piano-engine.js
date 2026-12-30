/* Dottino Piano Audio Engine — Salamander Grand Piano CC-BY 3.0 (/audio/sal/)
   Shared by Hero live specimen, 7-section Rule Primers, and Post-Exam Make It Right review. */
(function () {
  let ctx = null;
  let bus = null;
  let room = null;
  let gen = 0;
  let timers = [];
  let rafId = 0;
  let unlocked = false;
  const buf = {};
  const loads = {};
  const NM3 = ['C', 'Ds', 'Fs', 'A'];

  const baseOf = (m) => Math.max(36, Math.min(96, 36 + Math.round((m - 36) / 3) * 3));
  const salName = (m) => NM3[((m - 36) / 3) % 4] + (Math.floor(m / 12) - 1) + 'v9';

  function ensureCtx() {
    if (!ctx) {
      try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
      catch (e) { ctx = null; }
    }
    return ctx;
  }

  function unlock() {
    if (!ensureCtx()) return;
    if (ctx.state === 'suspended') ctx.resume();
    if (unlocked) return;
    unlocked = true;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  }
  ['pointerdown', 'touchend', 'keydown'].forEach((ev) => addEventListener(ev, unlock, { passive: true }));

  function decode(url) {
    return fetch(url)
      .then((r) => r.arrayBuffer())
      .then((a) => new Promise((ok, no) => ctx.decodeAudioData(a, ok, no)));
  }

  function loadSample(base) {
    if (!ensureCtx()) return Promise.resolve(null);
    if (!loads[base]) {
      loads[base] = decode('/audio/sal/' + salName(base) + '.mp3')
        .then((b) => { buf[base] = b; return b; })
        .catch(() => null);
    }
    return loads[base];
  }

  function loadAll(midis) {
    return Promise.all([...new Set(midis.map(baseOf))].map(loadSample));
  }

  function getBus() {
    if (bus && bus.context === ctx) return bus;
    bus = ctx.createGain();
    let tail = bus;
    if (typeof ctx.createBiquadFilter === 'function') {
      const low = ctx.createBiquadFilter();
      low.type = 'lowshelf'; low.frequency.value = 210; low.gain.value = 1.4;
      const hi = ctx.createBiquadFilter();
      hi.type = 'highshelf'; hi.frequency.value = 6500; hi.gain.value = -1.0;
      tail.connect(low); low.connect(hi); tail = hi;
      bus.eq = [low, hi];
    }
    if (typeof ctx.createDynamicsCompressor === 'function') {
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -9; comp.knee.value = 12; comp.ratio.value = 2.4;
      tail.connect(comp); comp.connect(ctx.destination);
      bus.comp = comp;
    } else {
      tail.connect(ctx.destination);
    }
    if (!room || room.sampleRate !== ctx.sampleRate) {
      const sr = ctx.sampleRate, len = Math.floor(sr * 0.55);
      room = ctx.createBuffer(2, len, sr);
      const taps = [[[0.02, 0.2], [0.04, 0.11]], [[0.024, 0.2], [0.046, 0.11]]];
      for (let c = 0; c < 2; c++) {
        const d = room.getChannelData(c);
        taps[c].forEach(([sec, amp]) => {
          const idx = Math.floor(sec * sr);
          for (let k = -2; k <= 2; k++) if (idx + k >= 0 && idx + k < len) d[idx + k] += amp;
        });
      }
    }
    const cv = ctx.createConvolver(); cv.buffer = room;
    const wet = ctx.createGain(); wet.gain.value = 0.18;
    cv.connect(wet); wet.connect(bus); bus.verb = cv;
    return bus;
  }

  function stop() {
    gen++;
    timers.forEach(clearTimeout);
    timers = [];
    if (rafId) {
      try { cancelAnimationFrame(rafId); } catch (e) {}
      rafId = 0;
    }
    if (bus && ctx) {
      const b = bus;
      try { b.gain.setTargetAtTime(0, ctx.currentTime, 0.015); } catch (e) {}
      setTimeout(() => { try { b.disconnect(); } catch (e) {} }, 120);
    }
    bus = null;
  }

  function note(m, at, vel, dur) {
    const base = baseOf(m), b = buf[base];
    if (!b || !ctx) return;
    const g = ctx.createGain();
    g.gain.value = (0.42 + 0.56 * (vel || 0.7)) * 0.85;
    g.connect(getBus());
    if (getBus().verb) g.connect(getBus().verb);
    const s = ctx.createBufferSource();
    s.buffer = b;
    s.playbackRate.value = Math.pow(2, (m - base) / 12);
    s.connect(g);
    const t0 = ctx.currentTime + at;
    s.start(t0);
    g.gain.setTargetAtTime(0, t0 + dur, dur < 0.3 ? 0.09 : 0.24);
    s.stop(t0 + dur + 1.4);
  }

  function playInterval(m1, m2) {
    stop(); unlock();
    const myGen = gen;
    return loadAll([m1, m2]).then(() => {
      if (myGen !== gen) return;
      note(m1, 0.04, 0.72, 0.65);
      note(m2, 0.74, 0.78, 0.75);
      note(m1, 1.65, 0.68, 1.35);
      note(m2, 1.66, 0.72, 1.35);
    });
  }

  function playNotes(midis, spacing = 0.38, holdLast = 0.9) {
    stop(); unlock();
    const myGen = gen;
    return loadAll(midis).then(() => {
      if (myGen !== gen) return;
      midis.forEach((m, i) => {
        const last = i === midis.length - 1;
        note(m, 0.04 + i * spacing, 0.72, last ? holdLast : spacing * 0.9);
      });
    });
  }

  function playProgression(chords, spacing = 0.95) {
    // chords: Array<Array<midi>>
    stop(); unlock();
    const myGen = gen;
    const flat = chords.flat();
    return loadAll(flat).then(() => {
      if (myGen !== gen) return;
      chords.forEach((ch, ci) => {
        const t = 0.05 + ci * spacing;
        const dur = ci === chords.length - 1 ? 1.55 : spacing * 0.88;
        ch.forEach((m, ni) => note(m, t + ni * 0.008, ni === ch.length - 1 ? 0.76 : 0.60, dur));
      });
    });
  }

  function playMorendo(isMorendo) {
    stop(); unlock();
    const myGen = gen;
    const line = [69, 67, 65, 64, 62, 60, 57]; // A4 descending phrase
    return loadAll(line).then(() => {
      if (myGen !== gen) return;
      let t = 0.05;
      line.forEach((m, i) => {
        const sp = isMorendo ? 0.34 + i * 0.08 : 0.34;
        const vel = isMorendo ? Math.max(0.16, 0.80 - i * 0.10) : 0.72;
        note(m, t, vel, i === line.length - 1 ? 1.1 : sp * 0.92);
        t += sp;
      });
    });
  }

  function playRhythmPattern(durs, accents, bpm = 120) {
    // durs in eighth-note units; accents array of booleans
    stop(); unlock();
    const myGen = gen;
    const eighth = 30 / bpm;
    return loadAll([64, 72]).then(() => {
      if (myGen !== gen) return;
      let t = 0.05;
      durs.forEach((u, i) => {
        const acc = accents && accents[i];
        note(acc ? 72 : 64, t, acc ? 0.86 : 0.50, u * eighth * 0.8);
        t += u * eighth;
      });
    });
  }

  function playTermDemo(mode) {
    stop(); unlock();
    const myGen = gen;
    const line = [69, 67, 65, 64, 62, 60, 57];
    return loadAll(line).then(() => {
      if (myGen !== gen) return;
      let t = 0.05;
      line.forEach((m, i) => {
        let sp = 0.34, vel = 0.72, dur = 0.32;
        if (mode === 'morendo') {
          sp = 0.34 + i * 0.085;
          vel = Math.max(0.16, 0.80 - i * 0.105);
          dur = i === line.length - 1 ? 1.15 : sp * 0.92;
        } else if (mode === 'stringendo') {
          sp = Math.max(0.16, 0.42 - i * 0.042);
          vel = Math.min(0.92, 0.62 + i * 0.045);
          dur = sp * 0.88;
        } else if (mode === 'staccato') {
          sp = 0.34;
          vel = 0.76;
          dur = 0.10;
        } else {
          dur = i === line.length - 1 ? 0.95 : 0.31;
        }
        note(m, t, vel, dur);
        t += sp;
      });
    });
  }

  function playSequence(events, opts) {
    // events: Array<{ midis: number[], dur: number, gap?: number, vel?: number, noteIdx?: number, label?: string }>
    // opts: { rate?: 0.75 | 1, onStep?: fn(idx, ev), onProgress?: fn(pct), onEnd?: fn(completed) }
    stop(); unlock();
    const myGen = gen;
    const rate = (opts && opts.rate) ? Number(opts.rate) : 1;
    const scale = 1 / Math.max(0.5, Math.min(1.5, rate));
    const list = Array.isArray(events) ? events : [];
    if (!list.length) {
      if (opts && opts.onEnd) opts.onEnd(true);
      return Promise.resolve(true);
    }
    const allMidis = [];
    list.forEach((ev) => { (ev.midis || []).forEach((m) => allMidis.push(m)); });

    return loadAll(allMidis).then(() => {
      if (myGen !== gen) {
        if (opts && opts.onEnd) opts.onEnd(false);
        return false;
      }
      return new Promise((resolve) => {
        let cursor = 0.04;
        const schedule = list.map((ev, idx) => {
          const dur = Math.max(0.08, (ev.dur || 0.4) * scale);
          const stepGap = (ev.gap != null ? ev.gap : ev.dur || 0.4) * scale;
          const start = cursor;
          cursor += Math.max(0.08, stepGap);
          return { idx, ev, start, dur };
        });
        const totalSec = Math.max(0.2, cursor + 0.35 * scale);

        schedule.forEach(({ idx, ev, start, dur }) => {
          const ms = ev.midis || [];
          const vel = ev.vel != null ? ev.vel : 0.74;
          ms.forEach((m, ni) => {
            const v = ms.length > 1 ? (ni === ms.length - 1 ? Math.min(0.84, vel + 0.05) : Math.max(0.48, vel - 0.10)) : vel;
            note(m, start + ni * 0.008, v, ev.hold ? ev.hold * scale : dur * 0.92);
          });
          timers.push(setTimeout(() => {
            if (myGen !== gen) return;
            if (opts && opts.onStep) opts.onStep(idx, ev);
          }, Math.max(0, Math.round(start * 1000))));
        });

        const tStart = performance.now();
        function tick() {
          if (myGen !== gen) {
            resolve(false);
            return;
          }
          const elapsed = (performance.now() - tStart) / 1000;
          const pct = Math.min(100, (elapsed / totalSec) * 100);
          if (opts && opts.onProgress) opts.onProgress(pct);
          if (elapsed < totalSec) {
            rafId = requestAnimationFrame(tick);
          } else {
            rafId = 0;
          }
        }
        if (opts && opts.onProgress) {
          opts.onProgress(2);
          rafId = requestAnimationFrame(tick);
        }

        timers.push(setTimeout(() => {
          if (myGen !== gen) { resolve(false); return; }
          if (opts && opts.onProgress) opts.onProgress(100);
          if (opts && opts.onEnd) opts.onEnd(true);
          resolve(true);
        }, Math.round(totalSec * 1000)));
      });
    });
  }

  window.TheoryPiano = { stop, playInterval, playNotes, playProgression, playMorendo, playRhythmPattern, playTermDemo, playSequence };
})();
