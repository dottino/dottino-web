/* Dottino Grade 5 Theory — Publication-Grade Bravura / VexFlow Score Renderer
   Generous 16–18px staff spacing, 4 clefs (treble, bass, alto, tenor), up to 6 sharps/flats,
   plus Dark Spruce Hero specimen styling. */
(function () {
  function VF() {
    if (!window.Vex) return null;
    return window.Vex.Flow || window.Vex;
  }

  function parseNoteSpec(n, clef) {
    const vf = VF();
    // n: { keys: ['c/3', 'f#/3'], dur: 'w'|'h'|'q'|'8'|'16'|'qr'|'8r'|'hr', dots: 0|1, accs: ['#','b','n','##','bb'], color?: string }
    const durStr = n.dur || 'q';
    const isRest = durStr.endsWith('r');
    const cleanDur = isRest ? durStr : durStr;
    const sn = new vf.StaveNote({
      clef: clef || 'treble',
      keys: n.keys || (isRest ? ['b/4'] : ['c/4']),
      duration: cleanDur,
      auto_stem: !isRest && cleanDur !== 'w',
    });
    if (n.dots) {
      for (let d = 0; d < n.dots; d++) {
        if (vf.Dot && vf.Dot.buildAndAttach) vf.Dot.buildAndAttach([sn], { all: true });
      }
    }
    if (n.accs && !isRest) {
      n.accs.forEach((acc, idx) => {
        if (acc) sn.addModifier(new vf.Accidental(acc), idx);
      });
    } else if (!isRest && n.keys) {
      // Auto-attach explicit accidentals written in keys like 'f#/4', 'bb/3', 'cn/4', 'f##/4'
      n.keys.forEach((k, idx) => {
        const m = k.match(/^[a-g](##|bb|#|b|n)\//i);
        if (m && n.explicitAcc !== false) {
          sn.addModifier(new vf.Accidental(m[1]), idx);
        }
      });
    }
    if (n.color) {
      sn.setStyle({ fillStyle: n.color, strokeStyle: n.color });
    }
    if (n.keyColors) {
      n.keyColors.forEach((col, idx) => {
        if (col) sn.setKeyStyle(idx, { fillStyle: col, strokeStyle: col });
      });
    }
    if (n.label) {
      const ann = new vf.Annotation(n.label)
        .setFont('Atkinson Hyperlegible', 13, 'bold')
        .setVerticalJustification(vf.Annotation.VerticalJustify.BOTTOM);
      sn.addModifier(ann, 0);
    }
    return sn;
  }

  /**
   * Render a single-bar or multi-bar score into `container`.
   * spec: {
   *   clef?: 'treble'|'bass'|'alto'|'tenor',
   *   keySig?: 'C'|'G'|'D'|'A'|'E'|'B'|'F#'|'F'|'Bb'|'Eb'|'Ab'|'Db'|'Gb',
   *   timeSig?: '4/4'|'3/4'|'6/8'|'9/8'|'5/4'|'7/8'|'5/8'|...,
   *   bars?: Array<{ notes: Array<NoteSpec>, beams?: Array<[startIdx, endIdx]>, tuplets?: Array<[startIdx, endIdx, numNotes]> }>,
   *   notes?: Array<NoteSpec>, // shorthand for 1 bar
   *   dark?: boolean,          // dark spruce cover style (white staff & gold highlights)
   *   width?: number,
   *   height?: number,
   *   scale?: number           // default 1.38 -> ~14-16px staff spacing crisp engraving
   * }
   */
  function renderScore(container, spec) {
    if (!container) return;
    container.innerHTML = '';
    const vf = VF();
    if (!vf) {
      container.innerHTML = '<div style="padding:12px;color:#5C6461;font-size:14px">Score preview unavailable.</div>';
      return;
    }

    const bars = spec.bars || [{ notes: spec.notes || [], beams: spec.beams, tuplets: spec.tuplets }];
    const scale = spec.scale || 1.36;
    const barCount = bars.length;
    const maxNotesInBar = bars.reduce((mx, b) => Math.max(mx, (b.notes || []).length), 0);
    const hasLabels = bars.some((b) => (b.notes || []).some((n) => !!n.label));
    const hasLowTreble = (spec.clef || 'treble') === 'treble' && bars.some((b) => (b.notes || []).some((n) => (n.keys || []).some((k) => /\/[23]$/.test(k))));
    const minAutoBarW = barCount === 1
      ? Math.max(300, maxNotesInBar * 44 + 46)
      : (barCount === 2 ? 235 : 190);
    const baseBarW = Math.max(spec.barWidth || 0, minAutoBarW);
    const leftPad = 14;
    const firstExtra = (spec.keySig && spec.keySig !== 'C' ? 56 : 16) + (spec.timeSig ? 34 : 0) + 34;
    const computedW = leftPad * 2 + firstExtra + barCount * baseBarW;
    const totalW = spec.width ? Math.max(spec.width, computedW) : computedW;
    const minH = (hasLabels && hasLowTreble) ? 150 : ((hasLabels || hasLowTreble) ? 138 : 132);
    const totalH = Math.max(spec.height || 132, minH);

    const renderer = new vf.Renderer(container, vf.Renderer.Backends.SVG);
    renderer.resize(Math.round(totalW * scale), Math.round(totalH * scale));
    const ctx = renderer.getContext();
    ctx.scale(scale, scale);

    const fg = spec.dark ? '#FFFDF9' : '#181C1B';
    const staveStroke = spec.dark ? 'rgba(255,253,249,0.52)' : '#2B312F';
    ctx.setFillStyle(fg);
    ctx.setStrokeStyle(fg);

    let x = leftPad;
    const y = spec.staveY || 18;
    const clef = spec.clef || 'treble';

    bars.forEach((bar, bIdx) => {
      const w = (bIdx === 0 ? baseBarW + firstExtra : baseBarW);
      const stave = new vf.Stave(x, y, w);
      stave.setStyle({ strokeStyle: staveStroke, fillStyle: fg });
      if (bIdx === 0) {
        stave.addClef(clef);
        if (spec.keySig && spec.keySig !== 'C') stave.addKeySignature(spec.keySig);
        if (spec.timeSig) stave.addTimeSignature(spec.timeSig);
      }
      if (bIdx === barCount - 1 && spec.endBar === 'final') {
        stave.setEndBarType(vf.Barline.type.END);
      }
      stave.setContext(ctx).draw();

      if (bar.notes && bar.notes.length) {
        const vfNotes = bar.notes.map((n) => {
          const copy = Object.assign({}, n);
          if (spec.dark && !copy.color) copy.color = '#FFFDF9';
          return parseNoteSpec(copy, clef);
        });

        const voice = new vf.Voice({ num_beats: 4, beat_value: 4 }).setStrict(false);
        voice.addTickables(vfNotes);

        const beams = [];
        if (bar.beams && bar.beams.length) {
          bar.beams.forEach(([s, e]) => {
            const slice = vfNotes.slice(s, e + 1);
            if (slice.length >= 2) {
              const bm = new vf.Beam(slice);
              if (spec.dark) bm.setStyle({ fillStyle: '#FFFDF9', strokeStyle: '#FFFDF9' });
              beams.push(bm);
            }
          });
        }

        const tuplets = [];
        if (bar.tuplets && bar.tuplets.length) {
          bar.tuplets.forEach(([s, e, num]) => {
            const slice = vfNotes.slice(s, e + 1);
            if (slice.length >= 2) {
              tuplets.push(new vf.Tuplet(slice, { num_notes: num || slice.length }));
            }
          });
        }

        const noteStartX = stave.getNoteStartX();
        const availW = Math.max(80, x + w - noteStartX - 18);
        new vf.Formatter().joinVoices([voice]).format([voice], availW);
        voice.draw(ctx, stave);
        beams.forEach((bm) => bm.setContext(ctx).draw());
        tuplets.forEach((tp) => tp.setContext(ctx).draw());
      }
      x += w;
    });

    const svg = container.querySelector('svg');
    if (svg) {
      svg.setAttribute('viewBox', `0 0 ${Math.round(totalW * scale)} ${Math.round(totalH * scale)}`);
      svg.style.width = '100%';
      svg.style.maxWidth = Math.round(totalW * scale) + 'px';
      svg.style.height = 'auto';
    }
  }

  window.TheoryStaff = { renderScore };
})();
