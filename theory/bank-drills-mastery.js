/* Dottino · ABRSM Grade 5 Music Theory · Separated Training/Drill Bank (42 items) & Unseen Mastery Bank (14 items)
   100% independent from Papers #1-#5 Mock Bank — drilling NEVER leaks unseen mock exam questions!
   Zero stem/title spoilers: every staff-based question requires actual score reading. */
(function () {
  // =========================================================================
  // 1. DEDICATED 7-SECTION TRAINING / DRILL BANK (7 Sections x 6 marks = 42 marks)
  // =========================================================================
  const DRILL_GROUPS = [
    // ---------- SECTION 01: RHYTHM (6 marks) ----------
    {
      id: 'dr_r1', sec: 1, errTag: 'rhythm_grouping',
      stem: 'Identify the time signature of each bar shown below.',
      items: [
        {
          id: 'dr_r1a', prompt: 'Bar 1 — Choose the exact time signature.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          ], beams: [[0, 1], [2, 4]] },
          opts: ['5/8', '6/8', '5/4', '3/8'], ans: '5/8',
          rule: 'Five quavers beamed 2 + 3 form irregular time 5/8.',
          zhRule: '全小节 5 个八分音符按 2+3 连符尾，即 5/8 拍。',
          mir: { type: 'rhythm_audio', label: 'Hear 5/8 (2+3) pulse', durs: [1, 1, 1, 1, 1], accents: [1, 0, 1, 0, 0] },
        },
        {
          id: 'dr_r1b', prompt: 'Bar 2 — Choose the exact time signature.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          ], beams: [[0, 2], [3, 5]] },
          opts: ['6/8', '3/4', '9/8', '2/4'], ans: '6/8',
          rule: 'Six quavers beamed 3 + 3 show two dotted-crotchet beats = 6/8 (compound duple).',
          zhRule: '六个八分音符按 3+3 分组为复二拍 6/8（若按 2+2+2 分组才是 3/4）。',
          mir: { type: 'rhythm_fix_68' },
        },
      ],
    },
    {
      id: 'dr_r2', sec: 1, errTag: 'rhythm_grouping',
      stem: 'Irregular divisions and bar-rest accuracy.',
      items: [
        {
          id: 'dr_r2a', prompt: 'In 6/8 time, a duplet of two quavers equals the duration of how many normal quavers?', marks: 1,
          opts: ['3 normal quavers', '2 normal quavers', '4 normal quavers', '1.5 normal quavers'], ans: '3 normal quavers',
          rule: 'In compound time, a duplet fits 2 notes into one compound beat (= 3 normal subdivisions).',
          zhRule: '复拍子中的二连音占 1 个大拍，即 3 个正常八分音符。',
        },
        {
          id: 'dr_r2b', prompt: 'In 4/4 time, beat 1 has a crotchet, beats 2 & 3 are silent, and beat 4 has a crotchet. Which rest notation is correct?', marks: 1,
          opts: ['Two separate crotchet rests', 'One minim rest', 'One dotted crotchet rest + quaver rest', 'One semibreve rest'],
          ans: 'Two separate crotchet rests',
          rule: 'Never merge beats 2 and 3 of 4/4 across the midpoint of the bar.',
          zhRule: '4/4 拍第 2、3 拍休止不可跨中线合并成二分休止符。',
          diagByChoice: {
            'One minim rest': { msg: 'A minim rest hides the middle of the 4/4 bar (between beats 2 and 3). Keep beats 2 and 3 visibly separated.', basso: 'Silence counts, too.' },
          },
          mir: { type: 'rhythm_fix_44_rest' },
        },
      ],
    },
    {
      id: 'dr_r3', sec: 1, errTag: 'rhythm_grouping',
      stem: 'Simple and compound equivalents.',
      items: [
        {
          id: 'dr_r3a', prompt: 'Which simple time signature corresponds directly to 9/8 (compound triple)?', marks: 1,
          opts: ['3/4', '3/2', '6/8', '4/4'], ans: '3/4',
          rule: '9/8 has 3 dotted-crotchet beats ↔ 3/4 has 3 crotchet beats.',
          zhRule: '复三拍 9/8 对应单三拍 3/4。',
        },
        {
          id: 'dr_r3b', prompt: 'In 5/4 (grouped 3 + 2), beats 1–3 are played. Which single rest completes the bar?', marks: 1,
          opts: ['One minim rest', 'One dotted minim rest', 'One crotchet rest', 'One semibreve rest'], ans: 'One minim rest',
          rule: 'The remaining group has 2 crotchet beats = 1 minim rest.',
          zhRule: '后半组占 2 个四分音符，直接用 1 个二分休止符补齐。',
        },
      ],
    },

    // ---------- SECTION 02: PITCH (6 marks) ----------
    {
      id: 'dr_p1', sec: 2, errTag: 'clefs_keys',
      stem: 'Read each note accurately in C-clefs (include octave register).',
      items: [
        {
          id: 'dr_p1a', prompt: 'Name the note shown on this staff.', marks: 1,
          score: { clef: 'alto', notes: [{ keys: ['e/4'], dur: 'w' }] },
          opts: ['E4', 'C4', 'G4', 'D4'], ans: 'E4',
          rule: 'In Alto clef, line 3 = C4, so line 4 = E4.',
          zhRule: '中音谱号第 3 线是 C4，第 4 线即 E4。',
          mir: { type: 'clef_pitch_lab', targetMidi: 64, targetName: 'E4', fromClef: 'alto', toClef: 'treble' },
        },
        {
          id: 'dr_p1b', prompt: 'Name the note shown on this staff.', marks: 1,
          score: { clef: 'tenor', notes: [{ keys: ['f#/3'], dur: 'w' }] },
          opts: ['F♯3', 'A♯3', 'D♯3', 'B♯3'], ans: 'F♯3',
          rule: 'In Tenor clef, line 4 = C4 → line 3 = A3 → line 2 = F3 → F♯3.',
          zhRule: '次中音第 4 线 C4、第 3 线 A3、第 2 线 F3，加升号即 F♯3。',
          mir: { type: 'clef_pitch_lab', targetMidi: 54, targetName: 'F♯3', fromClef: 'tenor', toClef: 'bass' },
        },
      ],
    },
    {
      id: 'dr_p2', sec: 2, errTag: 'transposition',
      stem: 'Transposing instruments: calculate the exact sounding or written pitch.',
      items: [
        {
          id: 'dr_p2a', prompt: 'A Clarinet in B♭ plays this written note. What is its SOUNDING pitch?', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'w' }] },
          opts: ['F4', 'A4', 'E♯4', 'F♯4'], ans: 'F4',
          rule: 'Clarinet in B♭ sounds a Major 2nd LOWER than written: G4 down 2 semitones (1 letter step) = F4.',
          zhRule: 'B♭ 单簧管实音低大二度：G4 向下大二度 = F4。',
          diagByChoice: {
            'A4': { msg: 'You moved UP a Major 2nd instead of DOWN. Written → Sounding for B♭ instruments always moves DOWN.', basso: 'A perfectly good major second. In the other direction.' },
            'E♯4': { msg: 'Same piano key as F4, but moving down a 2nd from G must use the letter F, not E.', basso: 'You’ve found the right key. Now give it the right name.' },
            'F♯4': { msg: 'G4 → F♯4 is only 1 semitone (Minor 2nd). A Major 2nd needs 2 semitones → F4.' },
          },
          mir: { type: 'transpose_builder', writtenName: 'G4', writtenKey: 'g/4', writtenMidi: 67, targetKey: 'f/4', targetName: 'F4', targetMidi: 65, instrument: 'Clarinet in B♭ (down Major 2nd)' },
        },
        {
          id: 'dr_p2b', prompt: 'A Horn in F plays this written note. What is its SOUNDING pitch?', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['d/5'], dur: 'w' }] },
          opts: ['G4', 'A5', 'G♯4', 'A4'], ans: 'G4',
          rule: 'Horn in F sounds a Perfect 5th LOWER than written: D5 down 7 semitones = G4.',
          zhRule: 'F 调圆号实音低纯五度：D5 向下纯五度 = G4。',
          diagByChoice: {
            'A5': { msg: 'You moved UP a Perfect 5th instead of DOWN. Written → Sounding moves DOWN.', basso: 'Right distance. Wrong direction.' },
            'A4': { msg: 'D5 → A4 is a Perfect 4th (5 semitones), not a Perfect 5th (7 semitones).' },
          },
        },
      ],
    },
    {
      id: 'dr_p3', sec: 2, errTag: 'enharmonic',
      stem: 'Enharmonic spelling and Sounding → Written transposition.',
      items: [
        {
          id: 'dr_p3a', prompt: 'Which note is enharmonically equivalent to D𝄫4?', marks: 1,
          opts: ['C4', 'C♯4', 'D♭4', 'B3'], ans: 'C4',
          rule: 'Lowering D4 by two semitones lands on C4.',
          zhRule: 'D 重降（降两个半音）即 C4。',
        },
        {
          id: 'dr_p3b', prompt: 'To make a Clarinet in A SOUND concert D4, which note must you WRITE?', marks: 1,
          opts: ['F4', 'B3', 'E4', 'F♯4'], ans: 'F4',
          rule: 'Sounding → Written for Clarinet in A moves UP a Minor 3rd: D4 → F4.',
          zhRule: 'A 调单簧管实音转记谱向上移小三度：D4 → F4。',
          diagByChoice: {
            'B3': { msg: 'You moved DOWN a Minor 3rd. Going from Sounding → Written moves UP!', basso: 'Right distance. Wrong direction.' },
          },
        },
      ],
    },

    // ---------- SECTION 03: KEYS & SCALES (6 marks) ----------
    {
      id: 'dr_k1', sec: 3, errTag: 'clefs_keys',
      stem: 'Identify each key from its key signature alone.',
      items: [
        {
          id: 'dr_k1a', prompt: 'Which MAJOR key has this key signature?', marks: 1,
          score: { clef: 'treble', keySig: 'Ab', notes: [{ keys: ['a/4'], dur: 'w' }] },
          opts: ['A♭ major', 'D♭ major', 'E♭ major', 'F major'], ans: 'A♭ major',
          rule: '4 flats (B♭ E♭ A♭ D♭): second-to-last flat = A♭ major.',
          zhRule: '4 个降号倒数第二个是 A♭，即 A♭ 大调。',
        },
        {
          id: 'dr_k1b', prompt: 'Which MINOR key has this key signature?', marks: 1,
          score: { clef: 'bass', keySig: 'B', notes: [{ keys: ['g/2'], dur: 'w' }] },
          opts: ['G♯ minor', 'B minor', 'C♯ minor', 'D♯ minor'], ans: 'G♯ minor',
          rule: '5 sharps = B major; down a minor 3rd = G♯ minor.',
          zhRule: '5 个升号大调是 B 大调，关系小调为 G♯ 小调。',
        },
      ],
    },
    {
      id: 'dr_k2', sec: 3, errTag: 'minor_scales',
      stem: 'Harmonic and melodic minor scale accidentals.',
      items: [
        {
          id: 'dr_k2a', prompt: 'In D harmonic minor ascending, which accidental must appear on the 7th degree?', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['d/4'], dur: 'q' }, { keys: ['e/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' },
            { keys: ['a/4'], dur: 'q' }, { keys: ['bb/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' },
          ] },
          opts: ['Raise C♮ to C♯', 'Raise B♭ to B♮', 'Lower F to F♭', 'No accidental needed'], ans: 'Raise C♮ to C♯',
          rule: 'Harmonic minor raises the 7th degree (C → C♯) both ascending and descending.',
          zhRule: 'D 和声小调必须升高第七级 C → C♯。',
          mir: { type: 'scale_editor', scaleName: 'D Harmonic Minor', notes: ['d/4', 'e/4', 'f/4', 'g/4', 'a/4', 'bb/4', 'c/5', 'd/5'], midis: [62, 64, 65, 67, 69, 70, 72, 74], targetIdx: 6, targetAcc: '#', deg6KeySig: 'b', deg6Raised: 'n', deg6RaisedLabel: 'Raise 6th (B♮)' },
        },
        {
          id: 'dr_k2b', prompt: 'In A melodic minor DESCENDING, which notes occupy degrees 7 and 6?', marks: 1,
          opts: ['G♮ and F♮', 'G♯ and F♯', 'G♯ and F♮', 'G♭ and F♮'], ans: 'G♮ and F♮',
          rule: 'Melodic minor descending reverts to the natural minor (key signature of A minor = 0♯/♭ → G♮, F♮).',
          zhRule: '旋律小调下行还原为自然小调：A 小调下行为 G♮ 和 F♮。',
        },
      ],
    },
    {
      id: 'dr_k3', sec: 3, errTag: 'clefs_keys',
      stem: 'Relative keys and scale-degree technical names.',
      items: [
        {
          id: 'dr_k3a', prompt: 'What is the relative MINOR of D♭ major?', marks: 1,
          opts: ['B♭ minor', 'A♯ minor', 'F minor', 'E♭ minor'], ans: 'B♭ minor',
          rule: 'D♭ down 3 semitones = B♭ minor (shares 5 flats).',
          zhRule: 'D♭ 大调关系小调 = B♭ 小调（同为 5 降号）。',
        },
        {
          id: 'dr_k3b', prompt: 'In A major, what is the technical name of D (4th degree)?', marks: 1,
          opts: ['Subdominant', 'Dominant', 'Submediant', 'Mediant'], ans: 'Subdominant',
          rule: '4th scale degree is always the Subdominant.',
          zhRule: '第 4 级 = Subdominant（下属音）。',
        },
      ],
    },

    // ---------- SECTION 04: INTERVALS (6 marks) ----------
    {
      id: 'dr_i1', sec: 4, errTag: 'enharmonic',
      stem: 'Name each interval precisely from the staff (number AND quality).',
      items: [
        {
          id: 'dr_i1a', prompt: 'Interval 1 — Name this interval.', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'w' }, { keys: ['c#/5'], dur: 'w' }] },
          opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Minor 5th'], ans: 'Augmented 4th',
          rule: 'G–A–B–C = 4 letters; G–C is Perfect 4th (5 st), C♯ makes 6 st → Augmented 4th.',
          zhRule: 'G 到 C 为四度，加升号成 6 半音即增四度。',
          diagByChoice: {
            'Diminished 5th': { msg: '6 semitones is right, but G–A–B–C spans 4 letter names (a 4th), not 5 letters (G–D♭).', basso: 'Same sound. Different paperwork.' },
          },
          mir: { type: 'enharmonic_editor', clef: 'treble', lowKey: 'g/4', lowName: 'G4', lowMidi: 67, startKey: 'db/5', startLetter: 'd', startOct: 5, startAcc: 'b', targetLetter: 'c', targetOct: 5, targetAcc: '#', targetLabel: 'Augmented 4th (G–C♯)', startLabel: 'Diminished 5th (G–D♭)', targetMidi: 73 },
        },
        {
          id: 'dr_i1b', prompt: 'Interval 2 — Name this interval.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['a/2'], dur: 'w' }, { keys: ['eb/3'], dur: 'w' }] },
          opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Minor 5th'], ans: 'Diminished 5th',
          rule: 'A–B–C–D–E = 5 letters; A–E is Perfect 5th (7 st), E♭ shrinks it to 6 st → Diminished 5th.',
          zhRule: 'A 到 E 为五度，降半音即减五度。',
        },
      ],
    },
    {
      id: 'dr_i2', sec: 4, errTag: 'enharmonic',
      stem: 'Compound intervals from the staff.',
      items: [
        {
          id: 'dr_i2a', prompt: 'Interval 3 — Name this compound interval.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['e/2'], dur: 'w' }, { keys: ['g/3'], dur: 'w' }] },
          opts: ['Minor 10th', 'Minor 3rd', 'Major 10th', 'Perfect 11th'], ans: 'Minor 10th',
          rule: 'E2–G2 is Minor 3rd; add an octave (+7) → Minor 10th (15 semitones).',
          zhRule: 'E2 到 G3 是小三度加八度（+7）= 小十度。',
          diagByChoice: {
            'Minor 3rd': { msg: 'Right quality (Minor) and simple number (3rd), but the upper note is over an octave higher (+7 → 10th).', basso: 'An octave appears to have gone missing.' },
          },
          mir: { type: 'compound_octave', label: 'Compare Minor 3rd (E2–G2) vs Minor 10th (E2–G3)', base: 40, simple: 43, compound: 55 },
        },
        {
          id: 'dr_i2b', prompt: 'Interval 4 — Name this interval in Alto clef.', marks: 1,
          score: { clef: 'alto', notes: [{ keys: ['d/4'], dur: 'w' }, { keys: ['bb/4'], dur: 'w' }] },
          opts: ['Minor 6th', 'Major 6th', 'Augmented 5th', 'Perfect 5th'], ans: 'Minor 6th',
          rule: 'D–B♮ is Major 6th (9 st); B♭ shrinks it to 8 st → Minor 6th.',
          zhRule: '中音谱号 D4 到 B♭4 为 8 半音六度 = 小六度。',
        },
      ],
    },
    {
      id: 'dr_i3', sec: 4, errTag: 'enharmonic',
      stem: 'Interval construction.',
      items: [
        {
          id: 'dr_i3a', prompt: 'Which note lies a DIMINISHED 7th above B3?', marks: 1,
          opts: ['A♭4', 'G♯4', 'A♮4', 'A𝄫4'], ans: 'A♭4',
          rule: '7th above B is A. B–A♯ = Maj 7th, B–A♮ = Min 7th, B–A♭ = Diminished 7th (9 st).',
          zhRule: 'B 向上七度字母必须是 A，减七度为 A♭4（不可写 G♯4）。',
          diagByChoice: {
            'G♯4': { msg: 'Same 9 semitones, but B–G is a 6th (Major 6th), not a 7th!', basso: 'Same sound. Different paperwork.' },
          },
        },
        {
          id: 'dr_i3b', prompt: 'Which note lies a PERFECT 12th above C3?', marks: 1,
          opts: ['G4', 'G3', 'F4', 'A4'], ans: 'G4',
          rule: 'Perfect 5th above C3 is G3; add an octave → G4.',
          zhRule: 'C3 向上纯五度为 G3，加八度 = 纯十二度 G4。',
        },
      ],
    },

    // ---------- SECTION 05: CHORDS (6 marks) ----------
    {
      id: 'dr_c1', sec: 5, errTag: 'cadence_harmony',
      stem: 'Identify the cadence from the chords and key context.',
      items: [
        {
          id: 'dr_c1a', prompt: 'In G MAJOR, a phrase ends with the two chords shown below. Name the cadence.', marks: 1,
          score: { clef: 'treble', keySig: 'G', notes: [{ keys: ['e/4', 'g/4', 'c/5'], dur: 'h' }, { keys: ['d/4', 'g/4', 'b/4'], dur: 'h' }] },
          opts: ['Plagal cadence', 'Perfect cadence', 'Imperfect cadence'], ans: 'Plagal cadence',
          rule: 'C major (IV) → G major (I) in G major is a Plagal (“Amen”) cadence.',
          zhRule: 'G 大调中 C→G 为 IV→I，变格终止（Plagal）。',
          mir: { type: 'blind_cadence_lab' },
        },
        {
          id: 'dr_c1b', prompt: 'In C MAJOR, those exact same two chords (C major → G major) form which cadence?', marks: 1,
          opts: ['Imperfect cadence', 'Plagal cadence', 'Perfect cadence'], ans: 'Imperfect cadence',
          rule: 'In C major, C is I and G is V → ending on V is an Imperfect cadence.',
          zhRule: '换成 C 大调，C→G 变成 I→V，停在属和弦上是不完全终止。',
        },
      ],
    },
    {
      id: 'dr_c2', sec: 5, errTag: 'cadence_harmony',
      stem: 'Identify each triad and its inversion from the Bass staff.',
      items: [
        {
          id: 'dr_c2a', prompt: 'In D major, identify this chord and inversion.', marks: 1,
          score: { clef: 'bass', keySig: 'D', notes: [{ keys: ['f/2', 'a/2', 'd/3'], dur: 'w' }] },
          opts: ['Ib', 'Ia', 'Ic', 'IVb'], ans: 'Ib',
          rule: 'Notes D–F♯–A = chord I in D major; the 3rd (F♯) is in the bass → Ib.',
          zhRule: 'D 大调主和弦三音 F♯ 在最低音，故为第一转位 Ib。',
        },
        {
          id: 'dr_c2b', prompt: 'In C major, identify this chord and inversion.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['c/3', 'f/3', 'a/3'], dur: 'w' }] },
          opts: ['IVc', 'Ia', 'IVb', 'IIc'], ans: 'IVc',
          rule: 'Notes F–A–C = chord IV in C major; the 5th (C) is in the bass → IVc.',
          zhRule: 'C 大调下属和弦 F–A–C 五音 C 在低音 = 第二转位 IVc。',
        },
      ],
    },
    {
      id: 'dr_c3', sec: 5, errTag: 'cadence_harmony',
      stem: 'Harmonising cadences and chord progressions.',
      items: [
        {
          id: 'dr_c3a', prompt: 'In A minor, which chord MUST finish an Imperfect cadence?', marks: 1,
          opts: ['V (E–G♯–B)', 'I (A–C–E)', 'IV (D–F–A)', 'II (B–D–F)'], ans: 'V (E–G♯–B)',
          rule: 'Every Imperfect cadence ends on dominant chord V (major triad with raised leading note G♯ in A minor).',
          zhRule: '小调不完全终止必停在带导音的大属和弦 V（E–G♯–B）。',
        },
        {
          id: 'dr_c3b', prompt: 'In F major, the progression Ic → Va → Ia forms which cadence?', marks: 1,
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'Cadential 6/4 (Ic → Va → Ia) is structurally a V → I Perfect cadence.',
          zhRule: '终止四六进行 Ic→Va→Ia 属于完全终止。',
        },
      ],
    },

    // ---------- SECTION 06: TERMS, SIGNS & INSTRUMENTS (6 marks) ----------
    {
      id: 'dr_t1', sec: 6, errTag: 'terms_instruments',
      stem: 'French, German and Italian terms.',
      items: [
        {
          id: 'dr_t1a', prompt: 'What does the German term "langsam" mean?', marks: 1,
          opts: ['Slow', 'Lively', 'Peaceful', 'Loud'], ans: 'Slow',
          rule: 'German: langsam = slow; schnell = fast; ruhig = peaceful.',
          zhRule: '德语 langsam = 慢。',
          mir: { type: 'term_toggle_lab' },
        },
        {
          id: 'dr_t1b', prompt: 'What does the French term "sans" mean (e.g. sans sourdine)?', marks: 1,
          opts: ['Without', 'With', 'Very', 'Slowly'], ans: 'Without',
          rule: 'French: sans = without (Italian: senza; German: ohne).',
          zhRule: '法语 sans = 无、不带（对应意大利语 senza）。',
        },
      ],
    },
    {
      id: 'dr_t2', sec: 6, errTag: 'terms_instruments',
      stem: 'Ornaments and string directions.',
      items: [
        {
          id: 'dr_t2a', prompt: 'What does "col legno" instruct a string player to do?', marks: 1,
          opts: ['Tap or bow the string with the wood of the bow', 'Bow near the bridge', 'Play with a mute', 'Pluck the strings'],
          ans: 'Tap or bow the string with the wood of the bow',
          rule: 'Col legno = with the wood of the bow.',
          zhRule: 'col legno = 用弓杆（木头部分）击弦或擦弦。',
        },
        {
          id: 'dr_t2b', prompt: 'Which ornament alternates rapidly between the written note and the note a step above for the full duration?', marks: 1,
          opts: ['Trill', 'Acciaccatura', 'Lower mordent', 'Turn'], ans: 'Trill',
          rule: 'Trill = sustained rapid alternation with the upper neighbour.',
          zhRule: '持续快速交替主音与上方邻音为颤音（Trill）。',
        },
      ],
    },
    {
      id: 'dr_t3', sec: 6, errTag: 'terms_instruments',
      stem: 'Orchestral instrument facts.',
      items: [
        {
          id: 'dr_t3a', prompt: 'Which woodwind instrument has NO reed?', marks: 1,
          opts: ['Flute', 'Clarinet', 'Oboe', 'Bassoon'], ans: 'Flute',
          rule: 'Flute (and Piccolo) produce sound by blowing across an embouchure hole — no reed.',
          zhRule: '长笛不用簧片（气柱吹过吹孔边沿发声）。',
        },
        {
          id: 'dr_t3b', prompt: 'Which percussion instrument produces DEFINITE pitch?', marks: 1,
          opts: ['Glockenspiel', 'Snare drum', 'Bass drum', 'Castanets'], ans: 'Glockenspiel',
          rule: 'Glockenspiel (tuned metal bars) plays definite musical pitches.',
          zhRule: '钟琴（Glockenspiel）有固定音高。',
        },
      ],
    },

    // ---------- SECTION 07: MUSIC IN CONTEXT (6 marks, own original 4-bar A Major 3/4 excerpt) ----------
    {
      id: 'dr_m1', sec: 7, errTag: 'score_context',
      stem: 'Music in Context — Study this original 4-bar Grazioso melody.',
      items: [
        {
          id: 'dr_m1a', prompt: 'What is the key of this 4-bar melody?', marks: 1,
          score: {
            clef: 'treble', keySig: 'A', timeSig: '3/4', scale: 1.12, barWidth: 165, endBar: 'final',
            bars: [
              { notes: [{ keys: ['e/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
              { notes: [{ keys: ['e/5'], dur: 'h' }, { keys: ['d/5'], dur: 'q' }] },
              { notes: [{ keys: ['c/5'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }] },
              { notes: [{ keys: ['a/4'], dur: 'h', dots: 1 }] },
            ],
          },
          opts: ['A major', 'F♯ minor', 'E major', 'D major'], ans: 'A major',
          rule: 'Three sharps (F♯, C♯, G♯), no E♯ leading note for F♯ minor, outlining A–C♯–E and closing G♯4 → A4 = A major.',
          zhRule: '三个升号，无 F♯ 小调导音 E♯，开头勾勒 A 大三和弦且结尾 G♯→A 收束于主音，为 A 大调。',
          mir: { type: 'score_evidence_lab', barsDesc: ['Bar 1: E4–A4–C♯5 (tonic triad)', 'Bar 2: E5 (highest note) → D5', 'Bar 3: C♯5–B4–G♯4 (dominant V)', 'Bar 4: A4 (dotted minim tonic)'], highestBar: 2, keyEvidenceBar: 3 },
        },
        {
          id: 'dr_m1b', prompt: 'In which bar does the HIGHEST note of the excerpt appear?', marks: 1,
          opts: ['Bar 2 (E5)', 'Bar 1 (C♯5)', 'Bar 3 (C♯5)', 'Bar 4 (A4)'], ans: 'Bar 2 (E5)',
          rule: 'Bar 2 beat 1 reaches E5 (4th space).',
          zhRule: '最高音在第 2 小节第 1 拍的 E5。',
        },
      ],
    },
    {
      id: 'dr_m2', sec: 7, errTag: 'score_context',
      stem: 'Music in Context — Intervals, rhythm and terms on the 4-bar Grazioso melody.',
      items: [
        {
          id: 'dr_m2a', prompt: 'In bar 1, what is the interval from beat 2 up to beat 3?', marks: 1,
          score: { clef: 'treble', keySig: 'A', notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
          opts: ['Major 3rd', 'Minor 3rd', 'Perfect 4th', 'Augmented 3rd'], ans: 'Major 3rd',
          rule: 'Because of the 3-sharp key signature, C is C♯: A4 up to C♯5 = 4 semitones = Major 3rd.',
          zhRule: '注意调号带 C♯：A4 到 C♯5 为大三度（不是小三度）。',
        },
        {
          id: 'dr_m2b', prompt: 'What does "Grazioso" mean?', marks: 1,
          opts: ['Gracefully', 'Heavily', 'Very fast', 'Mournfully'], ans: 'Gracefully',
          rule: 'Grazioso = gracefully.',
          zhRule: 'Grazioso = 优雅地。',
        },
      ],
    },
    {
      id: 'dr_m3', sec: 7, errTag: 'score_context',
      stem: 'Music in Context — Cadence and instrumentation.',
      items: [
        {
          id: 'dr_m3a', prompt: 'Bar 3 ends on G♯4 (leading note) resolving to A4 in bar 4. Which cadence closes this excerpt?', marks: 1,
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'G♯ belongs to E major (V) resolving to A major (I) = Perfect cadence.',
          zhRule: '导音 G♯（属和弦 V）解决至主音 A（I）= 完全终止。',
        },
        {
          id: 'dr_m3b', prompt: 'Which orchestral instrument could play this excerpt at written pitch?', marks: 1,
          opts: ['Violin', 'Horn in F', 'Clarinet in B♭', 'Double bass'], ans: 'Violin',
          rule: 'Violin is non-transposing in Treble clef and fits E4–E5 easily.',
          zhRule: '小提琴读高音谱号且不移调，完全适配 E4–E5。',
        },
      ],
    },
  ];

  // =========================================================================
  // 2. UNSEEN MASTERY TRANSFER BANK (14 brand-new unseen items, 2 per section)
  //    Zero note-name spoilers — used ONLY to verify independent mastery after fixing!
  // =========================================================================
  const UNSEEN_CHECKS = [
    // Sec 1 Rhythm
    {
      id: 'un_r1', sec: 1, errTag: 'rhythm_grouping',
      prompt: 'Unseen Check · Identify the time signature of this bar.',
      score: { clef: 'treble', notes: [
        { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
        { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
        { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
      ], beams: [[0, 2], [3, 4], [5, 6]] },
      opts: ['7/8', '6/8', '9/8', '5/8'], ans: '7/8',
      wrongHint: 'Count how many quavers sit in each beamed group (3 + 2 + 2), then add all three groups together.',
      rule: '7 quavers beamed 3 + 2 + 2 = irregular 7/8.',
    },
    {
      id: 'un_r2', sec: 1, errTag: 'rhythm_grouping',
      prompt: 'Unseen Check · In 3/4 time, beat 1 has a crotchet and beats 2 & 3 are silent. Choose the valid rest grouping.',
      opts: ['Two separate crotchet rests', 'One minim rest', 'One dotted crotchet rest + quaver rest'], ans: 'Two separate crotchet rests',
      wrongHint: 'In triple time (3/4), never merge weak beats 2 and 3 into a single rest.',
      rule: 'Never merge beats 2 & 3 in triple time.',
    },
    // Sec 2 Pitch / Transposition
    {
      id: 'un_p1', sec: 2, errTag: 'transposition',
      prompt: 'Unseen Check · A Clarinet in B♭ plays this written note. Choose its exact SOUNDING pitch.',
      score: { clef: 'treble', notes: [{ keys: ['f/4'], dur: 'w' }] },
      opts: ['E♭4', 'G4', 'D♯4', 'E♮4'], ans: 'E♭4',
      wrongHint: 'Clarinet in B♭ sounds a Major 2nd LOWER than written: step down 1 letter from F to E, and count 2 semitones.',
      rule: 'F4 down a Major 2nd = E♭4 (letter down from F is E, 2 semitones → E♭4, never D♯4).',
    },
    {
      id: 'un_p2', sec: 2, errTag: 'clefs_keys',
      prompt: 'Unseen Check · Name this note in Alto clef.',
      score: { clef: 'alto', notes: [{ keys: ['a/3'], dur: 'w' }] },
      opts: ['A3', 'C4', 'F3', 'G3'], ans: 'A3',
      wrongHint: 'In Alto clef, the middle (3rd) line is C4 — count down one line from C4.',
      rule: 'Alto clef line 3 = C4 → line 2 = A3.',
    },
    // Sec 3 Keys & Scales
    {
      id: 'un_k1', sec: 3, errTag: 'minor_scales',
      prompt: 'Unseen Check · In E harmonic minor ascending, which accidental must be added on the 7th degree?',
      opts: ['D♯', 'D♮', 'C♯', 'D𝄪'], ans: 'D♯',
      wrongHint: 'Harmonic minor raises the 7th scale degree (one letter below E) by a semitone.',
      rule: 'E minor has F♯; harmonic minor raises the 7th degree D → D♯.',
    },
    {
      id: 'un_k2', sec: 3, errTag: 'clefs_keys',
      prompt: 'Unseen Check · Which MAJOR key has this key signature?',
      score: { clef: 'treble', keySig: 'E', notes: [{ keys: ['e/4'], dur: 'w' }] },
      opts: ['E major', 'A major', 'B major', 'D major'], ans: 'E major',
      wrongHint: 'Find the last sharp (F♯ C♯ G♯ D♯) and move up one semitone for the Major tonic.',
      rule: '4 sharps (last sharp D♯ + 1 semitone) = E major.',
    },
    // Sec 4 Intervals
    {
      id: 'un_i1', sec: 4, errTag: 'enharmonic',
      prompt: 'Unseen Check · Name this interval precisely (zero note hints).',
      score: { clef: 'bass', notes: [{ keys: ['d/3'], dur: 'w' }, { keys: ['ab/3'], dur: 'w' }] },
      opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Minor 5th'], ans: 'Diminished 5th',
      wrongHint: 'Count inclusive letter names on the Bass staff first (D–E–F–G–A = 5th), then count semitones.',
      rule: 'D3–A♭3 spans 5 letters (D–E–F–G–A) and 6 semitones → Diminished 5th (not Augmented 4th D–G♯).',
    },
    {
      id: 'un_i2', sec: 4, errTag: 'enharmonic',
      prompt: 'Unseen Check · Name this compound interval.',
      score: { clef: 'bass', notes: [{ keys: ['f/2'], dur: 'w' }, { keys: ['a/3'], dur: 'w' }] },
      opts: ['Major 10th', 'Major 3rd', 'Minor 10th', 'Perfect 11th'], ans: 'Major 10th',
      wrongHint: 'Notice the upper note is more than an octave above the lower note: take the simple interval and add 7.',
      rule: 'F2–A2 is Major 3rd; add an octave (+7) = Major 10th.',
    },
    // Sec 5 Chords
    {
      id: 'un_c1', sec: 5, errTag: 'cadence_harmony',
      prompt: 'Unseen Check · In D MAJOR, a phrase closes with A major → D major. Name the cadence.',
      opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
      wrongHint: 'Work out which scale degree A is in D major (5th = V) moving to D (1st = I).',
      rule: 'In D major, A is V and D is I → V → I Perfect cadence.',
    },
    {
      id: 'un_c2', sec: 5, errTag: 'cadence_harmony',
      prompt: 'Unseen Check · In G major, identify this Bass-clef triad and inversion.',
      score: { clef: 'bass', keySig: 'G', notes: [{ keys: ['b/2', 'd/3', 'g/3'], dur: 'w' }] },
      opts: ['Ib', 'Ia', 'Ic', 'Vb'], ans: 'Ib',
      wrongHint: 'Identify the root triad (G–B–D = I) and check which chord tone sits on the bottom (B = 3rd → b).',
      rule: 'G–B–D = I in G major; 3rd (B) in bass → Ib.',
    },
    // Sec 6 Terms
    {
      id: 'un_t1', sec: 6, errTag: 'terms_instruments',
      prompt: 'Unseen Check · What does the Italian term "perdendosi" mean?',
      opts: ['Dying away', 'Getting faster', 'Loud and dramatic', 'Crisp and detached'], ans: 'Dying away',
      wrongHint: 'Perdendosi comes from the Italian for “losing itself” — closely related to morendo.',
      rule: 'Perdendosi (like morendo and smorzando) means dying away.',
    },
    {
      id: 'un_t2', sec: 6, errTag: 'terms_instruments',
      prompt: 'Unseen Check · Which woodwind instrument uses a SINGLE reed?',
      opts: ['Clarinet', 'Oboe', 'Bassoon', 'Flute'], ans: 'Clarinet',
      wrongHint: 'Oboe and Bassoon use double reeds; Flute has no reed.',
      rule: 'Clarinet uses a single reed.',
    },
    // Sec 7 Context
    {
      id: 'un_m1', sec: 7, errTag: 'score_context',
      prompt: 'Unseen Check · A melody has 2 flats (B♭, E♭), opens on G–B♭–D, and features F♯ resolving to G. What is the key?',
      opts: ['G minor', 'B♭ major', 'D minor', 'C minor'], ans: 'G minor',
      wrongHint: 'Look at the raised accidental (F♯) pulling up a semitone to G — that is the leading note of the minor key.',
      rule: '2 flats + raised 7th F♯ resolving to G confirms G minor.',
    },
    {
      id: 'un_m2', sec: 7, errTag: 'score_context',
      prompt: 'Unseen Check · Which orchestral string instrument uses Alto clef as its primary clef?',
      opts: ['Viola', 'Violin', 'Cello', 'Double bass'], ans: 'Viola',
      wrongHint: 'Violin uses Treble, Cello uses Bass/Tenor, Double bass uses Bass — which middle string instrument uses Alto?',
      rule: 'Viola primarily reads Alto clef.',
    },
  ];

  const ERROR_LABELS = {
    rhythm_grouping: { en: 'Irregular / Compound Rhythm & Rest Grouping', zh: '不规则/复拍子与休止符分组', mins: 4, next: 'Fix beat totals & grouping on the staff' },
    transposition: { en: 'Transposition Direction & Enharmonic Spelling', zh: '移调方向与等音拼写', mins: 4, next: 'Compare written vs sounding pitch on piano' },
    clefs_keys: { en: 'Alto/Tenor Clefs & 5♯/6♭ Key Signatures', zh: '中音/次中音谱号与高升降调号', mins: 3, next: 'Read C-clefs and key signatures without hints' },
    minor_scales: { en: 'Harmonic & Melodic Minor Accidentals', zh: '和声与旋律小调变音记号', mins: 3, next: 'Raise/restore degrees 6 & 7 by ear and sight' },
    enharmonic: { en: 'Enharmonic & Compound Intervals (+7 Rule)', zh: '等音音程与复音程（+7 铁律）', mins: 4, next: 'Count letters first, then semitones + octave' },
    cadence_harmony: { en: 'Cadence Context & Triad Inversions', zh: '终止式调性语境与三和弦转位', mins: 5, next: 'Hear identical chords switch function by key' },
    terms_instruments: { en: 'Italian/French/German Terms & Instruments', zh: '意法德音乐术语、装饰音与乐器', mins: 3, next: 'Compare performance markings by ear' },
    score_context: { en: 'Music in Context Evidence Reading', zh: '综合读谱证据定位', mins: 4, next: 'Locate key, range & cadence directly on score' },
  };

  window.TheoryDrills = {
    DRILL_GROUPS,
    UNSEEN_CHECKS,
    ERROR_LABELS,
  };
})();
