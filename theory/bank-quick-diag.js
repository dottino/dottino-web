/* Dottino · ABRSM Grade 5 Music Theory · Independent 15-Min Quick Diagnostic Bank
   14 Groups = 31 Exact Marks across all 7 syllabus sections — 100% SEPARATE from Papers #1-#5 & Drill Bank!
   Sec 1 Rhythm (2 grps / 5 marks) · Sec 2 Pitch (2 grps / 4 marks) · Sec 3 Keys & Scales (3 grps / 7 marks)
   Sec 4 Intervals (2 grps / 4 marks) · Sec 5 Chords (2 grps / 5 marks) · Sec 6 Terms/Instruments (2 grps / 4 marks)
   Sec 7 Music in Context (1 grp / 2 marks, own original 4-bar C Major 4/4 Allegro moderato score). */
(function () {
  const QUICK_CTX = {
    clef: 'treble', keySig: 'C', timeSig: '4/4', scale: 1.13, barWidth: 168, endBar: 'final',
    bars: [
      { notes: [{ keys: ['g/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }, { keys: ['e/5'], dur: '8' }, { keys: ['d/5'], dur: '8' }, { keys: ['c/5'], dur: 'q' }], beams: [[2, 3]] },
      { notes: [{ keys: ['f/5'], dur: 'h' }, { keys: ['e/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }] },
      { notes: [{ keys: ['e/5'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }] },
      { notes: [{ keys: ['c/5'], dur: 'w' }] },
    ],
  };

  const GROUPS = [
    // ==================== SECTION 01: RHYTHM (2 groups / 5 marks) ====================
    {
      id: 'qd_r1', sec: 1, errTag: 'rhythm_grouping',
      stem: 'Identify the exact time signature for each of these three bars.',
      items: [
        {
          id: 'qd_r1a', prompt: 'Bar A — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
            { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
          ], beams: [[0, 2], [3, 4]] },
          opts: ['5/8', '3/4', '6/8', '5/4'], ans: '5/8',
          rule: 'Five quavers grouped 3 + 2 form irregular time 5/8.',
          zhRule: '全小节共 5 个八分音符，按 3+2 分组，为 5/8 不规则拍。',
          mir: { type: 'rhythm_audio', label: 'Hear 5/8 (3+2) pulse', durs: [1, 1, 1, 1, 1], accents: [1, 0, 0, 1, 0] },
        },
        {
          id: 'qd_r1b', prompt: 'Bar B — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['a/4'], dur: 'q', dots: 1 }, { keys: ['a/4'], dur: 'q', dots: 1 },
            { keys: ['a/4'], dur: 'q', dots: 1 }, { keys: ['a/4'], dur: 'q', dots: 1 },
          ] },
          opts: ['12/8', '4/4', '9/8', '6/4'], ans: '12/8',
          rule: 'Four dotted-crotchet beats (= 12 quavers) = 12/8, compound quadruple time.',
          zhRule: '四个附点四分音符构成复四拍 12/8。',
        },
        {
          id: 'qd_r1c', prompt: 'Bar C — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['a/4'], dur: 'h' }, { keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'h' },
          ] },
          opts: ['3/2', '6/4', '3/4', '4/4'], ans: '3/2',
          rule: 'Three minim beats (minim + two crotchets + minim) = 3/2 (simple triple time).',
          zhRule: '三个二分大拍合计 3/2 拍。',
        },
      ],
    },
    {
      id: 'qd_r2', sec: 1, errTag: 'rhythm_grouping',
      stem: 'Beaming, bar length and rest grouping.',
      items: [
        {
          id: 'qd_r2a', prompt: 'In 7/8 (grouped 2 + 2 + 3), a bar contains: 2 quavers + 2 quavers + 1 crotchet + 1 crotchet rest. Is the bar length valid?', marks: 1,
          opts: ['No — it has 1 quaver too many (8 quavers total)', 'Yes — it equals 7 quavers', 'No — it is 1 quaver short', 'No — it is 2 quavers too long'],
          ans: 'No — it has 1 quaver too many (8 quavers total)',
          rule: '2 + 2 + 2 + 2 = 8 quavers. Replace the crotchet rest with a quaver rest to complete 7/8 cleanly.',
          zhRule: '2+2+2+2 = 8 个八分单位，多出 1 格；应将末尾四分休止符改为八分休止符。',
          mir: { type: 'rhythm_fix_78' },
        },
        {
          id: 'qd_r2b', prompt: 'In 4/4 time, beat 1 has a crotchet, beats 2 & 3 are silent, and beat 4 has a crotchet. Which rest notation is correct?', marks: 1,
          opts: ['Two separate crotchet rests', 'One minim rest', 'One dotted crotchet rest + quaver rest', 'One semibreve rest'],
          ans: 'Two separate crotchet rests',
          rule: 'In 4/4, never bridge beats 2 and 3 across the midpoint of the bar with a single minim rest.',
          zhRule: '4/4 拍中第 2、3 拍休止不可跨越小节中线合并为二分休止符，须写成两个四分休止符。',
          diagByChoice: {
            'One minim rest': { msg: 'A single minim rest hides the middle of the 4/4 bar (between beats 2 and 3). Keep the midpoint visible.', basso: 'Silence counts, too.' },
          },
          mir: { type: 'rhythm_fix_44_rest' },
        },
      ],
    },

    // ==================== SECTION 02: PITCH (2 groups / 4 marks) ====================
    {
      id: 'qd_p1', sec: 2, errTag: 'clefs_keys',
      stem: 'Read this note accurately in Alto clef (include octave register).',
      items: [
        {
          id: 'qd_p1a', prompt: 'Name the note shown on this staff.', marks: 1,
          score: { clef: 'alto', notes: [{ keys: ['g#/4'], dur: 'w' }] },
          opts: ['G♯4', 'E♯4', 'B♯4', 'F♯4'], ans: 'G♯4',
          rule: 'In Alto clef, line 3 = C4, line 4 = E4, top (5th) line = G4 → G♯4.',
          zhRule: '中音三线 C4、四线 E4、五线 G4，加升号即 G♯4。',
          mir: { type: 'clef_pitch_lab', targetMidi: 68, targetName: 'G♯4', fromClef: 'alto', toClef: 'treble' },
        },
      ],
    },
    {
      id: 'qd_p2', sec: 2, errTag: 'transposition',
      stem: 'Transposition: A Clarinet in B♭ plays the three written notes shown below. Give the exact SOUNDING pitch for each note.',
      items: [
        {
          id: 'qd_p2a', prompt: 'Note 1 (first note in the bar) — Sounds as:', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['b/4'], dur: 'h' }] },
          opts: ['F4', 'A4', 'E♯4', 'F♯4'], ans: 'F4',
          rule: 'Clarinet in B♭ sounds a Major 2nd LOWER than written: G4 down 2 semitones (1 letter down to F) = F4.',
          zhRule: 'B♭ 乐器实音低大二度：G4 向下大二度 = F4（字母须为 F，不可写 E♯4）。',
          diagByChoice: {
            'E♯4': { msg: 'Right piano key, wrong letter name! Down a 2nd from G must use the letter F → respell E♯4 as F4.', zh: '琴键对了但音名字母不对：从 G 向下二度必须是 F，改写为 F4。', basso: 'You’ve found the right key. Now give it the right name.' },
            'A4': { msg: 'Right interval (Major 2nd), wrong direction! Written → Sounding moves DOWN for B♭ instruments.', zh: '大二度音程对了，但方向反了：记谱转实音要往下移。', basso: 'A perfectly good major second. In the other direction.' },
            'F♯4': { msg: 'Right letter (F), but G4 → F♯4 is only 1 semitone (Minor 2nd). Count 2 semitones down to F4.', zh: '字母对了，但 G4→F♯4 仅降 1 半音；大二度需降 2 半音至 F4。' },
          },
          mir: { type: 'transpose_builder', writtenName: 'G4', writtenKey: 'g/4', writtenMidi: 67, targetKey: 'f/4', targetName: 'F4', targetMidi: 65, instrument: 'Clarinet in B♭ (down Major 2nd)' },
        },
        {
          id: 'qd_p2b', prompt: 'Note 2 (second note in the bar) — Sounds as:', marks: 1,
          opts: ['G4', 'B4', 'G♯4', 'G♭4'], ans: 'G4',
          rule: 'A4 down a Major 2nd = G4.',
          zhRule: 'A4 向下大二度 = G4。',
          diagByChoice: {
            'B4': { msg: 'You moved UP a Major 2nd instead of DOWN.', basso: 'A perfectly good major second. In the other direction.' },
          },
        },
        {
          id: 'qd_p2c', prompt: 'Note 3 (third note in the bar) — Sounds as:', marks: 1,
          opts: ['A4', 'C♯5', 'A♯4', 'A♭4'], ans: 'A4',
          rule: 'B4 down a Major 2nd = A4.',
          zhRule: 'B4 向下大二度 = A4。',
          diagByChoice: {
            'C♯5': { msg: 'You moved UP a Major 2nd instead of DOWN.', basso: 'A perfectly good major second. In the other direction.' },
          },
        },
      ],
    },

    // ==================== SECTION 03: KEYS & SCALES (3 groups / 7 marks) ====================
    {
      id: 'qd_k1', sec: 3, errTag: 'clefs_keys',
      stem: 'Key signature recognition.',
      items: [
        {
          id: 'qd_k1a', prompt: 'Which MAJOR key has this key signature?', marks: 1,
          score: { clef: 'bass', keySig: 'E', notes: [{ keys: ['e/3'], dur: 'w' }] },
          opts: ['E major', 'A major', 'B major', 'C♯ major'], ans: 'E major',
          rule: '4 sharps (F♯ C♯ G♯ D♯): last sharp D♯ + 1 semitone = E major.',
          zhRule: '4 个升号最后一个是 D♯，向上半音得 E 大调。',
        },
      ],
    },
    {
      id: 'qd_k2', sec: 3, errTag: 'clefs_keys',
      stem: 'Identify the key of each melody (use accidentals & leading-note clues).',
      items: [
        {
          id: 'qd_k2a', prompt: 'Melody 1 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['g/4'], dur: 'q' }, { keys: ['bb/4'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['f#/4'], dur: 'q' }, { keys: ['g/4'], dur: 'h' },
          ] },
          opts: ['G minor', 'B♭ major', 'D minor', 'C minor'], ans: 'G minor',
          rule: 'B♭ + raised leading note F♯ resolving to G confirms G minor.',
          zhRule: '降 B 加上升高导音 F♯ 解决至 G，明确为 G 小调。',
        },
        {
          id: 'qd_k2b', prompt: 'Melody 2 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['ab/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }, { keys: ['eb/5'], dur: 'q' }, { keys: ['db/5'], dur: 'q' }, { keys: ['c/5'], dur: 'h' },
          ] },
          opts: ['A♭ major', 'F minor', 'D♭ major', 'E♭ major'], ans: 'A♭ major',
          rule: '4 flats (B♭ E♭ A♭ D♭) outlining the A♭ major triad with no E♮ leading note = A♭ major.',
          zhRule: '4 降号且主三和弦清晰为 A♭–C–E♭，无 F 小调导音 E♮，为 A♭ 大调。',
        },
        {
          id: 'qd_k2c', prompt: 'Melody 3 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['e/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['f#/4'], dur: 'q' }, { keys: ['d#/4'], dur: 'q' }, { keys: ['e/4'], dur: 'h' },
          ] },
          opts: ['E minor', 'G major', 'B minor', 'A minor'], ans: 'E minor',
          rule: 'F♯ + raised 7th D♯ resolving to E confirms E minor.',
          zhRule: 'F♯ 加上升高导音 D♯ 解决至 E，明确为 E 小调。',
        },
      ],
    },
    {
      id: 'qd_k3', sec: 3, errTag: 'minor_scales',
      stem: 'Minor scales and chromatic scale rules.',
      items: [
        {
          id: 'qd_k3a', prompt: 'This ascending D harmonic minor scale has ONE wrong note. Which single fix makes it correct?', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['d/4'], dur: 'q' }, { keys: ['e/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' },
            { keys: ['a/4'], dur: 'q' }, { keys: ['bb/4'], dur: 'q' }, { keys: ['cn/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' },
          ] },
          opts: ['Raise C♮ to C♯ (7th degree)', 'Raise B♭ to B♮ (6th degree)', 'Lower F to F♭ (3rd degree)', 'Raise A to A♯ (5th degree)'],
          ans: 'Raise C♮ to C♯ (7th degree)',
          rule: 'Harmonic minor always raises ONLY the 7th degree (C♮ → C♯) both ascending and descending.',
          zhRule: '和声小调固定只升高第 7 级（C♮ → C♯）。',
          mir: { type: 'scale_editor', scaleName: 'D Harmonic Minor', notes: ['d/4', 'e/4', 'f/4', 'g/4', 'a/4', 'bb/4', 'c/5', 'd/5'], midis: [62, 64, 65, 67, 69, 70, 72, 74], targetIdx: 6, targetAcc: '#', deg6KeySig: 'b', deg6Raised: 'n', deg6RaisedLabel: 'Raise 6th (B♮)' },
        },
        {
          id: 'qd_k3b', prompt: 'In G melodic minor DESCENDING (without key signature), which pair occupies degrees 7 and 6?', marks: 1,
          opts: ['F♮ and E♭', 'F♯ and E♮', 'F♯ and E♭', 'F♮ and E♮'], ans: 'F♮ and E♭',
          rule: 'Melodic minor descending reverts to the natural minor (G minor key signature = B♭, E♭; F is natural).',
          zhRule: '旋律小调下行还原为自然小调：G 小调调号含 E♭，故下行为 F♮ 与 E♭。',
        },
        {
          id: 'qd_k3c', prompt: 'True or False: In a correctly notated ABRSM chromatic scale, a letter name may appear at most TWICE in a row.', marks: 1,
          opts: ['True — never three times in a row', 'False — three times in a row is standard'],
          ans: 'True — never three times in a row',
          rule: 'No letter name may appear more than twice consecutively in a chromatic scale.',
          zhRule: '英皇半音阶铁律：同一字母最多连续出现两次，绝不可三次。',
        },
      ],
    },

    // ==================== SECTION 04: INTERVALS (2 groups / 4 marks) ====================
    {
      id: 'qd_i1', sec: 4, errTag: 'enharmonic',
      stem: 'Name each interval precisely from the staff (number AND quality).',
      items: [
        {
          id: 'qd_i1a', prompt: 'Interval A — Name this Bass-clef interval precisely.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['f/2'], dur: 'w' }, { keys: ['b/2'], dur: 'w' }] },
          opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Perfect 5th'], ans: 'Augmented 4th',
          rule: 'F–G–A–B = 4 letters; F–B♭ is Perfect 4th (5 st), F–B♮ is 6 st → Augmented 4th.',
          zhRule: 'F 到 B 为四度，6 个半音即增四度（若写 F–C♭ 才是减五度）。',
          diagByChoice: {
            'Diminished 5th': { msg: '6 semitones is right, but F–G–A–B spans 4 letters (a 4th), not 5 letters (F–C♭).', basso: 'Same sound. Different paperwork.' },
          },
          mir: { type: 'enharmonic_editor', clef: 'bass', lowKey: 'f/2', lowName: 'F2', lowMidi: 41, startKey: 'cb/3', startLetter: 'c', startOct: 3, startAcc: 'b', targetLetter: 'b', targetOct: 2, targetAcc: '', targetLabel: 'Augmented 4th (F2–B2)', startLabel: 'Diminished 5th (F2–C♭3)', targetMidi: 47 },
        },
        {
          id: 'qd_i1b', prompt: 'Interval B — Name this Treble-clef interval precisely.', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['c/4'], dur: 'w' }, { keys: ['gb/4'], dur: 'w' }] },
          opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Diminished 4th'], ans: 'Diminished 5th',
          rule: 'C–D–E–F–G = 5 letters; C–G is Perfect 5th (7 st), G♭ shrinks it to 6 st → Diminished 5th.',
          zhRule: 'C 到 G 为五度，降半音即减五度。',
          diagByChoice: {
            'Augmented 4th': { msg: '6 semitones is right, but C–D–E–F–G spans 5 letters (a 5th), not 4 letters (C–F♯).', basso: 'Same sound. Different paperwork.' },
          },
        },
      ],
    },
    {
      id: 'qd_i2', sec: 4, errTag: 'enharmonic',
      stem: 'Compound intervals (wider than an octave).',
      items: [
        {
          id: 'qd_i2a', prompt: 'Interval A — Name this compound interval precisely.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['g/2'], dur: 'w' }, { keys: ['b/3'], dur: 'w' }] },
          opts: ['Major 10th', 'Major 3rd', 'Minor 10th', 'Major 11th'], ans: 'Major 10th',
          rule: 'G2–B2 is Major 3rd; add an octave (+7) → Major 10th (16 semitones).',
          zhRule: '单音程大三度加八度（+7）= 大十度。',
          diagByChoice: {
            'Major 3rd': { msg: 'Right quality and simple distance, but the upper note is over an octave higher (+7 → Major 10th).', basso: 'An octave appears to have gone missing.' },
          },
          mir: { type: 'compound_octave', label: 'Compare Major 3rd (G2–B2) vs Major 10th (G2–B3)', base: 43, simple: 47, compound: 59 },
        },
        {
          id: 'qd_i2b', prompt: 'What is the compound interval from C3 up to G4?', marks: 1,
          opts: ['Perfect 12th', 'Perfect 5th', 'Perfect 11th', 'Major 12th'], ans: 'Perfect 12th',
          rule: 'C–G = Perfect 5th; +7 = Perfect 12th (19 semitones).',
          zhRule: '纯五度加八度（+7）= 纯十二度。',
        },
      ],
    },

    // ==================== SECTION 05: CHORDS (2 groups / 5 marks) ====================
    {
      id: 'qd_c1', sec: 5, errTag: 'cadence_harmony',
      stem: 'Cadence recognition — notice how key context changes identical chords.',
      items: [
        {
          id: 'qd_c1a', prompt: 'In B♭ MAJOR, identify the cadence formed by these two chords.', marks: 1,
          score: { clef: 'treble', keySig: 'Bb', notes: [{ keys: ['e/4', 'g/4', 'b/4'], dur: 'h' }, { keys: ['d/4', 'f/4', 'b/4'], dur: 'h' }] },
          opts: ['Plagal cadence', 'Imperfect cadence', 'Perfect cadence'], ans: 'Plagal cadence',
          rule: 'In B♭ major, E♭ is IV and B♭ is I → IV → I Plagal (“Amen”) cadence.',
          zhRule: 'B♭ 大调中 E♭→B♭ 为 IV→I，变格终止（Plagal）。',
          mir: { type: 'blind_cadence_lab' },
        },
        {
          id: 'qd_c1b', prompt: 'In E♭ MAJOR, those exact same two chords (E♭ major → B♭ major) form which cadence?', marks: 1,
          opts: ['Imperfect cadence', 'Plagal cadence', 'Perfect cadence'], ans: 'Imperfect cadence',
          rule: 'In E♭ major, E♭ is I and B♭ is V → ending on V is an Imperfect cadence.',
          zhRule: '换成 E♭ 大调，E♭→B♭ 变成 I→V，停在属和弦上是不完全终止。',
        },
        {
          id: 'qd_c1c', prompt: 'In D MAJOR, identify the cadence formed by these two chords.', marks: 1,
          score: { clef: 'treble', keySig: 'D', notes: [{ keys: ['e/4', 'a/4', 'c/5'], dur: 'h' }, { keys: ['f/4', 'a/4', 'd/5'], dur: 'h' }] },
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'In D major, A major (V) → D major (I) forms a Perfect cadence.',
          zhRule: 'D 大调中 A→D 为 V→I 完全终止。',
        },
      ],
    },
    {
      id: 'qd_c2', sec: 5, errTag: 'cadence_harmony',
      stem: 'Triad inversions and cadence chords.',
      items: [
        {
          id: 'qd_c2a', prompt: 'In G major, identify this triad and its inversion.', marks: 1,
          score: { clef: 'bass', keySig: 'G', notes: [{ keys: ['b/2', 'd/3', 'g/3'], dur: 'w' }] },
          opts: ['Ib', 'Ia', 'Ic', 'Vb'], ans: 'Ib',
          rule: 'G–B–D = I in G major; 3rd (B) is in the bass → 1st inversion = Ib.',
          zhRule: 'G 大调主和弦三音 B 在最低音 = 第一转位 Ib。',
        },
        {
          id: 'qd_c2b', prompt: 'In C major, an Imperfect cadence finishes on melody note B4. Which chord MUST be chosen?', marks: 1,
          opts: ['V (G–B–D)', 'I (C–E–G)', 'IV (F–A–C)', 'II (D–F–A)'], ans: 'V (G–B–D)',
          rule: 'Imperfect cadences always end on V; in C major, V is G–B–D (containing B4).',
          zhRule: '不完全终止必停在 V（C 大调属和弦 G–B–D 含旋律音 B4）。',
        },
      ],
    },

    // ==================== SECTION 06: TERMS, SIGNS & INSTRUMENTS (2 groups / 4 marks) ====================
    {
      id: 'qd_t1', sec: 6, errTag: 'terms_instruments',
      stem: 'Italian, French & German performance terms.',
      items: [
        {
          id: 'qd_t1a', prompt: 'What does the Italian term "morendo" mean?', marks: 1,
          opts: ['Dying away (softer & slower)', 'Getting faster', 'Crisp and detached', 'Playfully'], ans: 'Dying away (softer & slower)',
          rule: 'Morendo = dying away (gradually softer and often slightly slower).',
          zhRule: 'morendo = 逐渐消逝（渐弱渐慢）。',
          mir: { type: 'term_toggle_lab' },
        },
        {
          id: 'qd_t1b', prompt: 'What does the French term "doux" mean?', marks: 1,
          opts: ['Sweet, soft', 'Quick', 'Loud', 'Heavy'], ans: 'Sweet, soft',
          rule: 'French: doux = sweet/soft (equivalent to Italian dolce).',
          zhRule: '法语 doux = 柔和甜美。',
        },
      ],
    },
    {
      id: 'qd_t2', sec: 6, errTag: 'terms_instruments',
      stem: 'Ornaments and orchestral instruments.',
      items: [
        {
          id: 'qd_t2a', prompt: 'Which woodwind instrument uses a DOUBLE reed?', marks: 1,
          opts: ['Oboe', 'Clarinet', 'Flute', 'Piccolo'], ans: 'Oboe',
          rule: 'Oboe, Cor anglais and Bassoon use a double reed; Clarinet = single reed; Flute/Piccolo = no reed.',
          zhRule: '双簧管（Oboe）使用双簧片。',
        },
        {
          id: 'qd_t2b', prompt: 'Which of these percussion instruments produces DEFINITE pitch?', marks: 1,
          opts: ['Xylophone', 'Triangle', 'Cymbals', 'Side drum (snare)'], ans: 'Xylophone',
          rule: 'Xylophone plays tuned, definite pitches; triangle, cymbals and snare drum have indefinite pitch.',
          zhRule: '木琴（Xylophone）有固定音高；三角铁、钹、小军鼓均无固定音高。',
        },
      ],
    },

    // ==================== SECTION 07: MUSIC IN CONTEXT (1 group / 2 marks, own 4-bar score) ====================
    {
      id: 'qd_m1', sec: 7, errTag: 'score_context',
      stem: 'Music in Context — Study this original 4-bar Allegro moderato melody.',
      items: [
        {
          id: 'qd_m1a', prompt: 'What is the key of this 4-bar melody?', marks: 1,
          score: QUICK_CTX,
          opts: ['C major', 'A minor', 'G major', 'F major'], ans: 'C major',
          rule: 'Zero sharps/flats, no G♯ leading note for A minor, opening G–C–E triad and ending B4 → C5 = C major.',
          zhRule: '无升降号、无 A 小调导音 G♯，且以 B4 导音收束于主音 C5，确定为 C 大调。',
          mir: { type: 'score_evidence_lab', barsDesc: ['Bar 1: G4–C5–E5–D5–C5 (tonic triad)', 'Bar 2: F5 (highest note)', 'Bar 3: D5–B4 (dominant V leading note)', 'Bar 4: C5 tonic whole note'], highestBar: 2, keyEvidenceBar: 3 },
        },
        {
          id: 'qd_m1b', prompt: 'In which bar does the HIGHEST note of the excerpt appear?', marks: 1,
          opts: ['Bar 2 (F5)', 'Bar 1 (E5)', 'Bar 3 (E5)', 'Bar 4 (C5)'], ans: 'Bar 2 (F5)',
          rule: 'Bar 2 beat 1 reaches F5 (top line of the Treble staff).',
          zhRule: '最高音在第 2 小节第 1 拍的五线 F5。',
        },
      ],
    },
  ];

  window.TheoryQuickDiag = {
    GROUPS,
    QUICK_CTX,
  };
})();
