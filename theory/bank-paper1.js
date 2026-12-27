/* Dottino · ABRSM Grade 5 Music Theory · Original Paper #1 (37 Groups = 75 Exact Marks)
   Quick Diagnostic subset: 14 Groups covering all 7 Sections.
   Includes: 7 Three-Minute Rule Primers, Make It Right interactive configs, Save the Pass (47->50),
   and P18 Restrained Basso Quip Library.
   Independent practice paper built around the ABRSM Grade 5 syllabus; not affiliated with ABRSM. */
(function () {
  const SECTIONS = [
    { id: 1, key: 'rhythm', name: 'Rhythm', zh: '节奏与拍号', max: 10 },
    { id: 2, key: 'pitch', name: 'Pitch', zh: '音高、谱号与移调', max: 10 },
    { id: 3, key: 'keys', name: 'Keys & Scales', zh: '调性与音阶', max: 15 },
    { id: 4, key: 'intervals', name: 'Intervals', zh: '音程与复音程', max: 10 },
    { id: 5, key: 'chords', name: 'Chords', zh: '和弦与终止式', max: 10 },
    { id: 6, key: 'terms', name: 'Terms, Signs & Instruments', zh: '术语、记号与乐器', max: 10 },
    { id: 7, key: 'context', name: 'Music in Context', zh: '综合读谱', max: 10 },
  ];

  // Shared 8-bar original Music in Context score (G major, 3/4, Allegretto)
  const CONTEXT_SCORE = {
    clef: 'treble',
    keySig: 'G',
    timeSig: '3/4',
    scale: 1.15,
    barWidth: 165,
    endBar: 'final',
    bars: [
      { notes: [{ keys: ['d/5'], dur: 'q' }, { keys: ['b/4'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['d/5'], dur: 'q' }], beams: [[1, 2]] },
      { notes: [{ keys: ['e/5'], dur: 'h' }, { keys: ['d/5'], dur: 'q' }] },
      { notes: [{ keys: ['c/5'], dur: 'q' }, { keys: ['a/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['c/5'], dur: 'q' }], beams: [[1, 2]] },
      { notes: [{ keys: ['b/4'], dur: 'h', dots: 1 }] },
    ],
  };
  const CONTEXT_SCORE_2 = {
    clef: 'treble',
    keySig: 'G',
    scale: 1.15,
    barWidth: 165,
    endBar: 'final',
    bars: [
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
      { notes: [{ keys: ['d/5'], dur: 'h' }, { keys: ['g/5'], dur: 'q' }] },
      { notes: [{ keys: ['f/5'], dur: 'q' }, { keys: ['e/5'], dur: '8' }, { keys: ['d/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['a/4'], dur: '8' }], beams: [[1, 2], [3, 4]] },
      { notes: [{ keys: ['g/4'], dur: 'h', dots: 1 }] },
    ],
  };

  // 7 Three-Minute Rule Primers (completing the self-study loop before drilling)
  const PRIMERS = [
    {
      secId: 1,
      title: '1. Rhythm: Irregular Time & Grouping',
      zhTitle: '节奏核心规则：不规则拍与音值分组',
      points: [
        '<b>5/4, 7/4, 5/8, 7/8</b> are irregular time signatures (grouped in 2s and 3s, e.g. 7/8 = 2+2+3 or 3+2+2).',
        '<b>9/8 is compound triple</b> (3 dotted-crotchet beats: 3+3+3), NOT irregular time.',
        '<b>Grouping rule:</b> Always keep main beats visible — never beam across the middle of a 4/4 bar or merge beats 2+3 in 3/4 with a single rest.',
      ],
      zhNote: '考场高频坑：9/8 是复三拍（3+3+3），不是不规则拍；7/8 必须看清 2+2+3 的分组边界，休止符也要遵守拍组。',
      demoType: 'rhythm_contrast',
      demoLabel: 'Hear 6 quavers grouped as 3/4 (2+2+2) vs 6/8 (3+3)',
    },
    {
      secId: 2,
      title: '2. Pitch: Alto & Tenor Clefs + Transposition',
      zhTitle: '音高核心规则：中音/次中音谱号与移调方向',
      points: [
        '<b>Alto clef:</b> Middle C (C4) sits on the <b>3rd (middle) line</b>.',
        '<b>Tenor clef:</b> Middle C (C4) sits on the <b>4th line</b> from the bottom.',
        '<b>Transposing instruments:</b> Written → Sounding moves <b>DOWN</b> (B♭ clarinet: down Major 2nd; A clarinet: down Minor 3rd; F horn: down Perfect 5th). Sounding → Written moves <b>UP</b>.',
      ],
      zhNote: '最容易丢 3 分的陷阱：算对了音程却移反了方向。记住口诀——“实音比记谱低（B♭/A/F 乐器皆如此），写给乐手看要写高”。',
      demoType: 'transposition',
      demoLabel: 'Hear B♭ Clarinet written C–D–E–F vs sounding B♭–C–D–E♭',
    },
    {
      secId: 3,
      title: '3. Keys & Scales: Up to 6♯ / 6♭ & Minor Forms',
      zhTitle: '调性与音阶：六升六降与小调变音',
      points: [
        '<b>Order of sharps:</b> F C G D A E B (last sharp + 1 semitone = Major key). <b>Flats:</b> B E A D G C F (second-to-last flat = Major key).',
        '<b>Harmonic minor:</b> Raise the <b>7th degree</b> both ascending and descending.',
        '<b>Melodic minor:</b> Raise 6th & 7th going <b>up</b>; restore both to key signature going <b>down</b>.',
      ],
      zhNote: '判断一段旋律是什么调，不要只看最后一个音！一定要找有没有升高的导音（如 F♯ 小调里的 E♯）。',
      demoType: 'scale_fix',
      demoLabel: 'Hear A natural minor (G♮–A) vs A harmonic minor (G♯–A)',
    },
    {
      secId: 4,
      title: '4. Intervals: Count Letters First, Quality Second',
      zhTitle: '音程铁律：先数音名字母，再算半音性质',
      points: [
        '<b>Rule 1 (Number):</b> Count inclusive letter names (C–D–E–F = 4th; C–D–E–F–G = 5th). C–F♯ is an Augmented 4th; C–G♭ is a Diminished 5th.',
        '<b>Rule 2 (Compound):</b> Intervals over an octave add 7 (e.g. Major 3rd + octave = <b>Major 10th</b>, never Major 11th).',
        '<b>Major / Perfect ladder:</b> 1, 4, 5, 8 are Perfect (shrink = Diminished, stretch = Augmented). 2, 3, 6, 7 are Major/Minor.',
      ],
      zhNote: '音程必考死穴：等音（C–F♯ 与 C–G♭）在钢琴上是同一组键，但谱面字母数不同，考场绝不能互换。',
      demoType: 'interval_cmp',
      demoLabel: 'Hear Major 3rd (C3–E3) vs Compound Major 10th (C3–E4)',
    },
    {
      secId: 5,
      title: '5. Chords & Cadences: Context Defines Function',
      zhTitle: '和弦与终止式：同两个和弦，换调功能全变',
      points: [
        '<b>Inversions depend ONLY on the lowest bass note:</b> Root in bass = <b>a</b>, 3rd in bass = <b>b</b>, 5th in bass = <b>c</b>.',
        '<b>3 Exam Cadences:</b> V → I = <b>Perfect</b> (finished), IV → I = <b>Plagal</b> (“Amen”), anything → V = <b>Imperfect</b> (unfinished question).',
        '<b>Context trap:</b> F major → C major is <b>Plagal (IV→I)</b> in C major, but <b>Imperfect (I→V)</b> in F major!',
      ],
      zhNote: '点击右侧按钮对比听：末尾两个和弦一模一样，只改变前面的调性引子，耳朵立刻就能听出一个是“结束”，一个是“悬着”。',
      demoType: 'cadence_context',
      demoLabel: 'Compare F→C in C major (Plagal) vs F major (Imperfect)',
    },
    {
      secId: 6,
      title: '6. Terms, Ornaments & Orchestral Instruments',
      zhTitle: '术语、装饰音与管弦乐器',
      points: [
        'Grade 5 adds <b>French & German terms</b> alongside Italian (e.g. <i>vite</i> = quick, <i>ruhig</i> = peaceful, <i>morendo</i> = dying away).',
        '<b>Ornaments:</b> Know the written-out shapes of Trill, Upper/Lower Mordent, Turn, and Acciaccatura.',
        '<b>Instruments:</b> Know woodwind reeds (Clarinet = single; Oboe/Bassoon = double), Viola = Alto clef, Timpani = definite pitch.',
      ],
      zhNote: '法德术语和乐器发声结构是送分板块，考前刷两遍高危混淆词（如单簧片 vs 双簧片）最容易快速提分。',
      demoType: 'morendo',
      demoLabel: 'Hear Plain tempo/dynamics vs Morendo (dying away)',
    },
    {
      secId: 7,
      title: '7. Music in Context: Score Evidence Checklist',
      zhTitle: '综合读谱：10 分高性价比拿分法',
      points: [
        'Always check <b>clef + key signature + accidentals</b> first before answering any pitch or key question.',
        'For <b>highest / lowest note</b> questions, scan bar by bar and verify whether the question asks for <i>written</i> or <i>sounding</i> pitch.',
        'Count beats carefully in dotted notes and verify performance terms against the Italian/French/German glossary.',
      ],
      zhNote: '综合题虽然有 10 分，但 80% 是前面六个板块的直接应用——先扫谱号、调号和最高最低音，最稳拿分。',
      demoType: 'context_play',
      demoLabel: 'Hear the 8-bar G major Allegretto excerpt',
    },
  ];

  // 37 Groups = 75 exact 1-mark scoring units
  const GROUPS = [
    // ==================== SECTION 01: RHYTHM (10 marks = 3 + 1 + 2 + 1 + 3) ====================
    {
      id: 'r1', sec: 1, quick: true,
      stem: 'Identify the correct time signature for each of the following three bars.',
      zh: '判断以下三个小节各自的正确拍号（注意区分复三拍 9/8 与不规则拍 7/8、5/4）。',
      items: [
        {
          id: 'r1a', prompt: 'Bar A — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          ], beams: [[0, 1], [2, 3], [4, 6]] },
          opts: ['7/8', '3/4', '6/8', '7/4'], ans: '7/8',
          rule: 'Seven quaver beats grouped 2 + 2 + 3 make 7/8 (irregular time).',
          zhRule: '全小节共 7 个八分音符，按 2+2+3 分组，即 7/8 不规则拍。',
          mir: { type: 'rhythm_audio', label: 'Hear 7/8 (2+2+3) pulse', durs: [1, 1, 1, 1, 1, 1, 1], accents: [1, 0, 1, 0, 1, 0, 0] },
        },
        {
          id: 'r1b', prompt: 'Bar B — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            { keys: ['b/4'], dur: 'q', dots: 1 },
            { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
          ], beams: [[0, 2], [4, 6]] },
          opts: ['9/8', '3/4', '6/8', '9/4'], ans: '9/8',
          rule: 'Three beats of three quavers (3 + 3 + 3 = 9 quavers) is 9/8, compound triple time.',
          zhRule: '三组各 3 个八分音符（共 9 个八分单位），为复三拍 9/8。',
          mir: { type: 'rhythm_audio', label: 'Hear 9/8 (3+3+3) compound triple', durs: [1, 1, 1, 3, 1, 1, 1], accents: [1, 0, 0, 1, 1, 0, 0] },
        },
        {
          id: 'r1c', prompt: 'Bar C — Identify the time signature of this bar.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['b/4'], dur: 'h', dots: 1 },
            { keys: ['b/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' },
          ] },
          opts: ['5/4', '5/8', '3/2', '4/4'], ans: '5/4',
          rule: 'A dotted minim (3 crotchets) plus two crotchets equals 5 crotchet beats = 5/4.',
          zhRule: '附点二分音符（3 拍）+ 两个四分音符（2 拍）= 共 5 个四分音符，即 5/4 拍。',
        },
      ],
    },
    {
      id: 'r2', sec: 1, quick: false,
      stem: 'Simple and compound time conversion.',
      zh: '单拍子与复拍子等值转换。',
      items: [
        {
          id: 'r2a', prompt: 'A bar in 6/8 contains a dotted crotchet followed by three beamed quavers. Rewritten in simple duple time (2/4) with the same rhythmic effect, what replaces the three quavers?', marks: 1,
          score: { clef: 'treble', timeSig: '6/8', notes: [
            { keys: ['g/4'], dur: 'q', dots: 1 },
            { keys: ['g/4'], dur: '8' }, { keys: ['g/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
          ], beams: [[1, 3]] },
          opts: ['A quaver triplet', 'Three normal quavers', 'A semiquaver triplet', 'A quaver duplet'], ans: 'A quaver triplet',
          rule: 'Compound → simple: each dotted-crotchet beat becomes a crotchet beat, so 3 quavers become a quaver triplet.',
          zhRule: '6/8 转 2/4（复二拍转单二拍）：附点四分变四分，原来占 1 大拍的 3 个八分音符必须写成八分音符三连音。',
        },
      ],
    },
    {
      id: 'r3', sec: 1, quick: true,
      stem: 'Beaming, grouping and completing bars with rests.',
      zh: '音值分组与补全休止符（注意 7/8 与 6/8 的拍组边界）。',
      items: [
        {
          id: 'r3a', prompt: 'In 7/8 (grouped 2 + 2 + 3), a bar currently has: 2 quavers + 2 quavers + 1 crotchet + 1 crotchet rest. Is the bar length correct?', marks: 1,
          opts: ['No — it has 1 quaver too many (8 quavers total)', 'Yes — it equals 7 quavers', 'No — it is 1 quaver short', 'No — it is 2 quavers too long'],
          ans: 'No — it has 1 quaver too many (8 quavers total)',
          rule: '2 + 2 + 2 (crotchet) + 2 (crotchet rest) = 8 quavers. Change the crotchet rest to a quaver rest to make 7/8.',
          zhRule: '2+2+2+2 = 8 个八分单位，多出 1 格！需把最后一个四分休止符改为八分休止符。',
          bassoTrap: 'rest',
          mir: { type: 'rhythm_fix_78' },
        },
        {
          id: 'r3b', prompt: 'Look at how the six quavers are beamed in this 6/8 bar. Is this grouping correct for 6/8?', marks: 1,
          score: { clef: 'treble', timeSig: '6/8', notes: [
            { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
            { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
            { keys: ['a/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
          ], beams: [[0, 1], [2, 3], [4, 5]] },
          opts: ['False — 6/8 must beam as 3 + 3', 'True — pairs are standard in 6/8'], ans: 'False — 6/8 must beam as 3 + 3',
          rule: '2 + 2 + 2 shows 3/4 (three crotchet beats). 6/8 has two dotted-crotchet beats, so six quavers beam 3 + 3.',
          zhRule: '2+2+2 是 3/4 拍的写法；6/8 是复二拍，六个八分音符必须按 3+3 分两组连符尾。',
        },
      ],
    },
    {
      id: 'r4', sec: 1, quick: false,
      stem: 'Irregular time divisions (duplets in compound time).',
      zh: '复拍子中的二连音时值换算。',
      items: [
        {
          id: 'r4a', prompt: 'In 9/8 time, a duplet of two quavers occupies the time of how many normal quavers?', marks: 1,
          opts: ['3 normal quavers (one dotted crotchet)', '2 normal quavers (one crotchet)', '4 normal quavers', '1.5 normal quavers'],
          ans: '3 normal quavers (one dotted crotchet)',
          rule: 'In compound time, a duplet fits 2 notes into the time of 3 (one dotted-crotchet beat).',
          zhRule: '复拍子中，二连音等于 3 个同种正常音符的时值（即 1 个附点四分大拍）。',
        },
      ],
    },
    {
      id: 'r5', sec: 1, quick: false,
      stem: 'Choose the single rest (or rest combination) that correctly completes each bar.',
      zh: '为以下三个不完整小节选出符合分组规范的休止符。',
      items: [
        {
          id: 'r5a', prompt: 'In 3/4 time: Beat 1 has a crotchet; Beats 2 & 3 are silent. Which rest notation is correct?', marks: 1,
          score: { clef: 'treble', timeSig: '3/4', notes: [{ keys: ['g/4'], dur: 'q' }] },
          opts: ['Two separate crotchet rests', 'One minim rest', 'One dotted crotchet rest + quaver rest', 'One semibreve rest'],
          ans: 'Two separate crotchet rests',
          rule: 'In 3/4, never combine beats 2 and 3 into a single minim rest — write two separate crotchet rests.',
          zhRule: '3/4 拍中，第 2 拍和第 3 拍休止不可合并成二分休止符，必须写成两个独立的四分休止符。',
          bassoTrap: 'rest',
        },
        {
          id: 'r5b', prompt: 'In 12/8 time, a bar has three dotted-crotchet beats filled. What single rest completes the 4th beat?', marks: 1,
          opts: ['A dotted crotchet rest (or crotchet + quaver rest)', 'A minim rest', 'A crotchet rest', 'A semibreve rest'],
          ans: 'A dotted crotchet rest (or crotchet + quaver rest)',
          rule: 'Each main beat in 12/8 is a dotted crotchet (= 3 quavers).',
          zhRule: '12/8 为复四拍，每一大拍是一个附点四分音符，故第 4 拍补附点四分休止符。',
        },
        {
          id: 'r5c', prompt: 'In 5/8 time (grouped 3 + 2), the first three quavers are played. What single rest completes the bar?', marks: 1,
          opts: ['A crotchet rest', 'A dotted crotchet rest', 'A quaver rest', 'A minim rest'],
          ans: 'A crotchet rest',
          rule: 'The remaining group has 2 quavers = 1 crotchet rest.',
          zhRule: '5/8 按 3+2 分组，后半组占 2 个八分音符，直接用 1 个四分休止符补齐。',
        },
      ],
    },

    // ==================== SECTION 02: PITCH (10 marks = 1 + 1 + 3 + 2 + 3) ====================
    {
      id: 'p1', sec: 2, quick: true,
      stem: 'Alto clef pitch reading.',
      zh: '中音谱号（Alto clef）识读。',
      items: [
        {
          id: 'p1a', prompt: 'Name this note in Alto clef (including octave register).', marks: 1,
          score: { clef: 'alto', notes: [{ keys: ['f#/4'], dur: 'w' }] },
          opts: ['F♯4', 'D♯5', 'A♯3', 'G♯4'], ans: 'F♯4',
          rule: 'In Alto clef, the middle (3rd) line is C4. Count up: space 3 = D4, line 4 = E4, space 4 = F4 → F♯4.',
          zhRule: '中音谱号第 3 线是中央 C4，向上数：第 3 间 D4、第 4 线 E4、第 4 间 F4，加升号即 F♯4。',
          mir: { type: 'play_notes', label: 'Hear F♯4 on piano', midis: [66] },
        },
      ],
    },
    {
      id: 'p2', sec: 2, quick: false,
      stem: 'Tenor clef pitch reading.',
      zh: '次中音谱号（Tenor clef）识读。',
      items: [
        {
          id: 'p2a', prompt: 'Name this note in Tenor clef.', marks: 1,
          score: { clef: 'tenor', notes: [{ keys: ['bb/3'], dur: 'w' }] },
          opts: ['B♭3', 'D♭4', 'G♭3', 'E♭4'], ans: 'B♭3',
          rule: 'In Tenor clef, the 4th line is C4. One space below line 4 is B3 → B♭3.',
          zhRule: '次中音谱号第 4 线是中央 C4，下方紧挨着的第 3 间就是 B3，加降号即 B♭3。',
          mir: { type: 'play_notes', label: 'Hear B♭3 on piano', midis: [58] },
        },
      ],
    },
    {
      id: 'p3', sec: 2, quick: true,
      stem: 'Transposition: A Clarinet in B♭ plays the four written notes shown below. Give the exact SOUNDING pitch for the first three notes.',
      zh: 'B♭ 调单簧管移调：请读出下方五线谱上的记谱音，并选出前三个音各自对应的实际音响（实音）。',
      items: [
        {
          id: 'p3a', prompt: 'Note 1 (first note in the bar) — Sounds as:', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['c/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['e/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' }] },
          opts: ['B♭3', 'D4', 'A♯3', 'B3'], ans: 'B♭3',
          rule: 'B♭ instruments sound a Major 2nd LOWER than written. C4 down a Major 2nd is B♭3 (not A♯3 — wrong letter!).',
          zhRule: 'B♭ 乐器实音比记谱低一个大二度。C4 向下大二度是 B♭3（不能写等音 A♯3，音名字母不对）。',
          diagByChoice: {
            'A♯3': { msg: 'Right piano key, wrong letter name! Moving down a 2nd from C must land on a B, not an A. Keep the exact same key and respell A♯3 as B♭3.', zh: '琴键找对了，但音名字母不对：从 C 向下二度字母必须是 B，把 A♯3 改写成 B♭3。', basso: 'You’ve found the right key. Now give it the right name.' },
            'D4': { msg: 'Right interval (Major 2nd), wrong direction! Written → Sounding for B♭ instruments moves DOWN, not up.', zh: '移调音程（大二度）对了，但方向反了：B♭ 乐器实音比记谱低。', basso: 'A perfectly good major second. In the other direction.' },
            'B3': { msg: 'Right letter (B), but C4 → B3 is only 1 semitone (Minor 2nd). Count two semitones down to B♭3.', zh: '字母对了，但 C4 到 B3 只降了 1 个半音（小二度）；大二度需要降 2 个半音到 B♭3。' },
          },
          mir: { type: 'transpose_builder', writtenName: 'C4', writtenKey: 'c/4', writtenMidi: 60, targetKey: 'bb/3', targetName: 'B♭3', targetMidi: 58, instrument: 'Clarinet in B♭ (down Major 2nd)' },
        },
        {
          id: 'p3b', prompt: 'Note 2 (second note in the bar) — Sounds as:', marks: 1,
          opts: ['C4', 'E4', 'C♯4', 'B♭3'], ans: 'C4',
          rule: 'D4 down a Major 2nd (2 semitones, 1 letter step down) is C4.',
          zhRule: 'D4 向下移大二度（降两个半音、字母退一位）得到 C4。',
          diagByChoice: {
            'E4': { msg: 'You moved UP a Major 2nd instead of DOWN.', basso: 'A perfectly good major second. In the other direction.' },
          },
        },
        {
          id: 'p3c', prompt: 'Note 3 (third note in the bar) — Sounds as:', marks: 1,
          opts: ['D4', 'F♯4', 'D♯4', 'D♭4'], ans: 'D4',
          rule: 'E4 down a Major 2nd is D4.',
          zhRule: 'E4 向下移大二度得到 D4。',
          diagByChoice: {
            'F♯4': { msg: 'You moved UP a Major 2nd instead of DOWN.', basso: 'A perfectly good major second. In the other direction.' },
          },
        },
      ],
    },
    {
      id: 'p4', sec: 2, quick: false,
      stem: 'Rewriting at the same pitch across clefs.',
      zh: '跨谱号同音高改写。',
      items: [
        {
          id: 'p4a', prompt: 'Middle C (C4) written on the 3rd line of Alto clef sits where in Bass clef at the EXACT same pitch?', marks: 1,
          opts: ['1st ledger line above the Bass staff', '2nd space from the bottom', '1st ledger line below the Bass staff', 'Top line of the Bass staff'],
          ans: '1st ledger line above the Bass staff',
          rule: 'Middle C (C4) is the 1st ledger line above Bass clef, 1st ledger line below Treble clef, line 3 in Alto, line 4 in Tenor.',
          zhRule: '中央 C4 在低音谱表位于上加一线（高音谱表下加一线、中音三线、次中音四线）。',
        },
        {
          id: 'p4b', prompt: 'True or False: A3 on the 3rd line of Tenor clef sounds at the exact same pitch as A3 on the top line of Bass clef.', marks: 1,
          score: { clef: 'tenor', notes: [{ keys: ['a/3'], dur: 'w' }] },
          opts: ['True — both are A3', 'False — they are an octave apart'], ans: 'True — both are A3',
          rule: 'In Tenor clef, line 4 = C4 → line 3 = A3. Top line of Bass clef is also A3.',
          zhRule: '次中音谱号第 4 线是 C4，故第 3 线是 A3；低音谱表第 5 线同样是 A3，二者完全同音高。',
        },
      ],
    },
    {
      id: 'p5', sec: 2, quick: false,
      stem: 'Enharmonic equivalents and Horn in F transposition.',
      zh: '等音与 F 调圆号移调。',
      items: [
        {
          id: 'p5a', prompt: 'Which note is enharmonically equivalent to E♯4?', marks: 1,
          opts: ['F4', 'F♯4', 'E♭4', 'G♭4'], ans: 'F4',
          rule: 'E and F are only a semitone apart, so raising E by a semitone (E♯) lands on the same piano key as F.',
          zhRule: 'E 与 F 本身相差半音，故 E♯ 与 F 在十二平均律钢琴上是同一个键。',
          bassoTrap: 'enharmonic',
        },
        {
          id: 'p5b', prompt: 'Which note is enharmonically equivalent to C♭4?', marks: 1,
          opts: ['B3', 'B4', 'B♭3', 'C♯4'], ans: 'B3',
          rule: 'Lowering C4 by one semitone lands on B3 (note the octave number changes from 4 to 3!).',
          zhRule: 'C4 降低一个半音是 B3（注意八度编号从 4 变为 3）。',
        },
        {
          id: 'p5c', prompt: 'A Horn in F plays a written C5. What is its SOUNDING pitch?', marks: 1,
          opts: ['F4 (down a Perfect 5th)', 'G5 (up a Perfect 5th)', 'F5 (up a Perfect 4th)', 'G4 (down a Perfect 4th)'],
          ans: 'F4 (down a Perfect 5th)',
          rule: 'Horn in F sounds a Perfect 5th LOWER than written: C5 down a Perfect 5th = F4.',
          zhRule: 'F 调圆号实音比记谱低一个纯五度：C5 向下纯五度是 F4。',
        },
      ],
    },

    // ==================== SECTION 03: KEYS & SCALES (15 marks = 1 + 1 + 3 + 2 + 3 + 2 + 3) ====================
    {
      id: 'k1', sec: 3, quick: true,
      stem: 'Key signature identification (sharp keys up to 6♯).',
      zh: '升号调调号识别（最多 6 个升号）。',
      items: [
        {
          id: 'k1a', prompt: 'Which MAJOR key has this key signature?', marks: 1,
          score: { clef: 'bass', keySig: 'B', notes: [{ keys: ['b/2'], dur: 'w' }] },
          opts: ['B major', 'F♯ major', 'E major', 'G♯ major'], ans: 'B major',
          rule: '5 sharps (F♯ C♯ G♯ D♯ A♯): raise the last sharp (A♯) by a semitone → B major.',
          zhRule: '5 个升号最后一个是 A♯，向上半音即大调主音 B 大调。',
        },
      ],
    },
    {
      id: 'k2', sec: 3, quick: false,
      stem: 'Key signature identification (flat keys up to 6♭).',
      zh: '降号调调号识别（最多 6 个降号）。',
      items: [
        {
          id: 'k2a', prompt: 'Which MINOR key shares this key signature?', marks: 1,
          score: { clef: 'alto', keySig: 'Gb', notes: [{ keys: ['e/4'], dur: 'w' }] },
          opts: ['E♭ minor', 'G♭ minor', 'B♭ minor', 'C♭ minor'], ans: 'E♭ minor',
          rule: '6 flats = G♭ major. Go down 3 semitones (minor 3rd) to find the relative minor → E♭ minor.',
          zhRule: '6 个降号的大调是 G♭ 大调，向下小三度找到关系小调 E♭ 小调。',
        },
      ],
    },
    {
      id: 'k3', sec: 3, quick: true,
      stem: 'Identify the key of each melody (use accidentals & leading-note clues, not just the last note).',
      zh: '根据旋律中的临时变音记号与导音特征判断调性。',
      items: [
        {
          id: 'k3a', prompt: 'Melody 1 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['f#/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['c#/5'], dur: 'q' },
            { keys: ['e#/5'], dur: 'q' }, { keys: ['f#/5'], dur: 'h' },
          ] },
          opts: ['F♯ minor', 'A major', 'C♯ minor', 'B minor'], ans: 'F♯ minor',
          rule: 'Three sharps (F♯ C♯ G♯) plus raised 7th E♯ pulling to F♯ unmistakably confirms F♯ minor.',
          zhRule: 'F♯/C♯/G♯ 加上升高的第七级导音 E♯ 解决到 F♯，明确指向 F♯ 小调。',
          mir: { type: 'play_notes', label: 'Hear F♯ minor melody with E♯ leading note', midis: [66, 69, 73, 77, 78] },
        },
        {
          id: 'k3b', prompt: 'Melody 2 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['db/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' }, { keys: ['ab/4'], dur: 'q' }, { keys: ['db/5'], dur: 'h' },
          ] },
          opts: ['D♭ major', 'B♭ minor', 'G♭ major', 'A♭ major'], ans: 'D♭ major',
          rule: '5 flats with a clear D♭ major tonic triad (D♭–F–A♭) and no A♮ leading note = D♭ major.',
          zhRule: '5 个降号且勾勒出清晰 D♭–F–A♭ 主三和弦，无 A♮ 导音，为 D♭ 大调。',
        },
        {
          id: 'k3c', prompt: 'Melody 3 — Identify the key of this melody.', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['c/5'], dur: 'q' }, { keys: ['eb/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['bn/4'], dur: 'q' }, { keys: ['c/5'], dur: 'h' },
          ] },
          opts: ['C minor', 'E♭ major', 'G minor', 'F minor'], ans: 'C minor',
          rule: '3 flats (B♭ E♭ A♭) + raised 7th B♮ resolving to C = C minor.',
          zhRule: '3 个降号加上升高导音 B♮ 解决到 C，明确为 C 小调。',
        },
      ],
    },
    {
      id: 'k4', sec: 3, quick: false,
      stem: 'Relative major and minor keys.',
      zh: '关系大小调换算。',
      items: [
        {
          id: 'k4a', prompt: 'What is the relative MINOR of A♭ major?', marks: 1,
          opts: ['F minor', 'C minor', 'B♭ minor', 'E♭ minor'], ans: 'F minor',
          rule: 'Count down 3 semitones (a minor 3rd) from A♭ → F minor (both have 4 flats).',
          zhRule: '从 A♭ 向下小三度（3 个半音）得 F 小调（同为 4 个降号）。',
        },
        {
          id: 'k4b', prompt: 'What is the relative MAJOR of C♯ minor?', marks: 1,
          opts: ['E major', 'A major', 'B major', 'E♭ major'], ans: 'E major',
          rule: 'Count up 3 semitones (a minor 3rd) from C♯ → E major (both have 4 sharps).',
          zhRule: '从 C♯ 向上小三度得 E 大调（同为 4 个升号）。',
        },
      ],
    },
    {
      id: 'k5', sec: 3, quick: true,
      stem: 'Minor scales (harmonic & melodic) and chromatic scale rules.',
      zh: '和声/旋律小调改错与半音阶规则。',
      items: [
        {
          id: 'k5a', prompt: 'This ascending A harmonic minor scale contains ONE wrong note. Which single fix makes it correct?', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['a/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' },
            { keys: ['e/5'], dur: 'q' }, { keys: ['f/5'], dur: 'q' }, { keys: ['gn/5'], dur: 'q' }, { keys: ['a/5'], dur: 'q' },
          ] },
          opts: ['Raise G♮ to G♯ (7th degree)', 'Raise F to F♯ (6th degree)', 'Lower B to B♭ (2nd degree)', 'Lower C to C♭ (3rd degree)'],
          ans: 'Raise G♮ to G♯ (7th degree)',
          rule: 'Harmonic minor always raises the 7th degree by a semitone (G → G♯) to create the leading note.',
          zhRule: '和声小调必须升高第七级（G → G♯）形成导音。',
          mir: { type: 'scale_editor', scaleName: 'A Harmonic Minor', notes: ['a/4', 'b/4', 'c/5', 'd/5', 'e/5', 'f/5', 'g/5', 'a/5'], midis: [69, 71, 72, 74, 76, 77, 79, 81], targetIdx: 6, targetAcc: '#', baseNote: 'g/5', baseMidi: 79 },
        },
        {
          id: 'k5b', prompt: 'D melodic minor DESCENDING (without key signature): which pair of notes belongs on degrees 7 and 6?', marks: 1,
          opts: ['C♮ and B♭', 'C♯ and B♮', 'C♯ and B♭', 'C♮ and B♮'], ans: 'C♮ and B♭',
          rule: 'Melodic minor descending reverts to the natural minor (key signature of D minor = 1 flat, B♭; C is natural).',
          zhRule: '旋律小调下行还原为自然小调：D 小调调号为 B♭，故下行第 7、6 级为 C♮ 与 B♭。',
        },
        {
          id: 'k5c', prompt: 'True or False: In a correctly notated chromatic scale, you may use the same letter name three times in a row (e.g. G♭ – G♮ – G♯).', marks: 1,
          opts: ['False — never more than twice in a row', 'True — any enharmonic spelling is allowed'],
          ans: 'False — never more than twice in a row',
          rule: 'In ABRSM chromatic scales, no letter name may appear more than twice in a row (and every letter A–G must appear at least once).',
          zhRule: '英皇半音阶记谱铁律：同一个音名字母绝不可连续出现三次（且 A–G 每个字母至少出现一次）。',
        },
      ],
    },
    {
      id: 'k6', sec: 3, quick: false,
      stem: 'Technical names of scale degrees.',
      zh: '音级专业英文名称（主音、下属音、导音等）。',
      items: [
        {
          id: 'k6a', prompt: 'In E♭ major, what is the technical name of the note A♭ (4th degree)?', marks: 1,
          opts: ['Subdominant', 'Dominant', 'Submediant', 'Mediant'], ans: 'Subdominant',
          rule: 'Scale degrees: 1 Tonic, 2 Supertonic, 3 Mediant, 4 Subdominant, 5 Dominant, 6 Submediant, 7 Leading note.',
          zhRule: '第四级固定称为 Subdominant（下属音）；第六级才是 Submediant（下中音），切勿混淆。',
        },
        {
          id: 'k6b', prompt: 'In G minor, what is the technical name of F♯ (raised 7th degree)?', marks: 1,
          opts: ['Leading note', 'Submediant', 'Supertonic', 'Dominant'], ans: 'Leading note',
          rule: 'The 7th degree resolving up a semitone to the tonic is always the Leading note.',
          zhRule: '小调升高的第七级向主音倾倒，称为 Leading note（导音）。',
        },
      ],
    },
    {
      id: 'k7', sec: 3, quick: false,
      stem: 'Advanced key signatures and minor key mechanics.',
      zh: '高升降调号细节与小调结构。',
      items: [
        {
          id: 'k7a', prompt: 'F♯ major has 6 sharps. Which single letter name is NOT sharp in its key signature?', marks: 1,
          opts: ['B', 'E', 'A', 'D'], ans: 'B',
          rule: 'Order of sharps: F♯ C♯ G♯ D♯ A♯ E♯ — only B remains natural.',
          zhRule: '升号顺序 F C G D A E B，前 6 个全升，只剩 B 为还原音。',
        },
        {
          id: 'k7b', prompt: 'In G♯ harmonic minor, which accidental is required on the 7th degree (F)?', marks: 1,
          opts: ['F𝄪 (double sharp)', 'F♯ (single sharp)', 'F♮ (natural)', 'G♮'], ans: 'F𝄪 (double sharp)',
          rule: 'G♯ minor already has F♯ in its 5-sharp key signature; raising it a semitone for harmonic minor produces F𝄪.',
          zhRule: 'G♯ 小调调号本身已有 F♯，和声小调升高第七级必须写成重升 F𝄪。',
        },
        {
          id: 'k7c', prompt: 'A one-octave chromatic scale starting and ending on D contains how many notes in total?', marks: 1,
          opts: ['13 notes', '12 notes', '8 notes', '14 notes'], ans: '13 notes',
          rule: '12 semitone steps require 13 notes (including both the starting D and the octave D).',
          zhRule: '一个八度含 12 个半音步，加上起止两个 D 共 13 个音符。',
        },
      ],
    },

    // ==================== SECTION 04: INTERVALS (10 marks = 2 + 2 + 2 + 2 + 2) ====================
    {
      id: 'i1', sec: 4, quick: true,
      stem: 'Name each interval precisely (number AND quality). Watch enharmonic spelling!',
      zh: '精确命名音程（度数 + 性质），警惕增四度与减五度的等音陷阱。',
      items: [
        {
          id: 'i1a', prompt: 'Interval A — Name this interval precisely (number and quality).', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['c/3'], dur: 'w' }, { keys: ['f#/3'], dur: 'w' }] },
          opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Perfect 5th'], ans: 'Augmented 4th',
          rule: 'Count letters C–D–E–F = 4th. C–F is Perfect 4th (5 semitones); F♯ stretches it to 6 semitones → Augmented 4th.',
          zhRule: 'C 到 F 是四个字母（四度），比纯四度多一个半音即增四度；若是 C–G♭ 才是减五度。',
          diagByChoice: {
            'Diminished 5th': { msg: '6 semitones is right, but C–D–E–F spans 4 letters (a 4th), not 5 letters (C–G♭).', zh: '半音数（6 个）没错，但 C–D–E–F 是 4 个字母（四度），写成 C–G♭ 才是减五度。', basso: 'Same sound. Different paperwork.' },
          },
          mir: { type: 'enharmonic_editor', clef: 'bass', lowKey: 'c/3', lowName: 'C3', lowMidi: 48, startKey: 'gb/3', startLetter: 'g', startOct: 3, startAcc: 'b', targetLetter: 'f', targetOct: 3, targetAcc: '#', targetLabel: 'Augmented 4th (C3–F♯3)', startLabel: 'Diminished 5th (C3–G♭3)', targetMidi: 54 },
        },
        {
          id: 'i1b', prompt: 'Interval B — Name this interval precisely.', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['e/4'], dur: 'w' }, { keys: ['bb/4'], dur: 'w' }] },
          opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Minor 5th'], ans: 'Diminished 5th',
          rule: 'E–F–G–A–B = 5th. E–B is Perfect 5th (7 semitones); B♭ shrinks it to 6 semitones → Diminished 5th.',
          zhRule: 'E 到 B 是五个字母（五度），比纯五度少一个半音即减五度。',
          mir: { type: 'play_interval', label: 'Hear E4–B♭4 (Diminished 5th)', m1: 64, m2: 70 },
        },
      ],
    },
    {
      id: 'i2', sec: 4, quick: false,
      stem: 'Identify intervals across Treble and Alto clefs.',
      zh: '高音与中音谱号下的音程辨认。',
      items: [
        {
          id: 'i2a', prompt: 'Interval A — Name this interval precisely.', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['f/4'], dur: 'w' }, { keys: ['c#/5'], dur: 'w' }] },
          opts: ['Augmented 5th', 'Minor 6th', 'Perfect 5th', 'Major 6th'], ans: 'Augmented 5th',
          rule: 'F–G–A–B–C = 5th. F–C is Perfect 5th (7 semitones); C♯ makes 8 semitones → Augmented 5th (not Minor 6th).',
          zhRule: 'F 到 C 是五度，C♯ 比纯五度多半音为增五度（虽与 F–D♭ 小六度同音，但拼写不同）。',
          mir: { type: 'play_interval', label: 'Hear F4–C♯5', m1: 65, m2: 73 },
        },
        {
          id: 'i2b', prompt: 'Interval B — Name this interval precisely.', marks: 1,
          score: { clef: 'alto', notes: [{ keys: ['b/3'], dur: 'w' }, { keys: ['g/4'], dur: 'w' }] },
          opts: ['Minor 6th', 'Major 6th', 'Augmented 5th', 'Perfect 5th'], ans: 'Minor 6th',
          rule: 'B–C–D–E–F–G = 6th. B major has G♯ (Major 6th); G♮ is 1 semitone smaller → Minor 6th (8 semitones).',
          zhRule: 'B 到 G 为六度，B 大调第六音为 G♯，现为 G♮ 少半音，即小六度。',
        },
      ],
    },
    {
      id: 'i3', sec: 4, quick: true,
      stem: 'Compound intervals (wider than an octave).',
      zh: '复音程识别（超过一个八度，记得加上 7 度）。',
      items: [
        {
          id: 'i3a', prompt: 'Interval A — Name this interval precisely.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['c/3'], dur: 'w' }, { keys: ['e/4'], dur: 'w' }] },
          opts: ['Major 10th', 'Major 3rd', 'Minor 10th', 'Major 11th'], ans: 'Major 10th',
          rule: 'C3–C4 = octave (8) + 2 steps to E4 = 10th (or simple Major 3rd + 7 = Major 10th, 16 semitones).',
          zhRule: '复音程口诀：单音程度数 + 7。C3 到 E4 是大三度加八度 = 大十度（不是大三度，也不是大十一度）。',
          diagByChoice: {
            'Major 3rd': { msg: 'Right quality and simple distance, but the upper note is more than an octave away (+7 → Major 10th).', basso: 'An octave appears to have gone missing.' },
          },
          mir: { type: 'compound_octave', label: 'Compare Major 3rd (C3–E3) vs Major 10th (C3–E4)', base: 48, simple: 52, compound: 64 },
        },
        {
          id: 'i3b', prompt: 'Bass/Treble range: G3 up to C5', marks: 1,
          opts: ['Perfect 11th', 'Perfect 4th', 'Perfect 12th', 'Augmented 11th'], ans: 'Perfect 11th',
          rule: 'G3–G4 (octave) + up to C5 (4th) → 4 + 7 = Perfect 11th (17 semitones).',
          zhRule: 'G 到 C 是纯四度，跨一个八度后 4 + 7 = 纯十一度。',
        },
      ],
    },
    {
      id: 'i4', sec: 4, quick: false,
      stem: 'Compound intervals with accidentals.',
      zh: '带变音记号的复音程。',
      items: [
        {
          id: 'i4a', prompt: 'D3 up to B♭4', marks: 1,
          opts: ['Minor 13th', 'Major 13th', 'Minor 6th', 'Augmented 12th'], ans: 'Minor 13th',
          rule: 'D–B♭ is Minor 6th; add 7 for the octave → Minor 13th (20 semitones).',
          zhRule: 'D 到 B♭ 为小六度，加一个八度（+7）= 小十三度。',
        },
        {
          id: 'i4b', prompt: 'C3 up to F♯4 (compound tritone)', marks: 1,
          opts: ['Augmented 11th', 'Diminished 12th', 'Perfect 11th', 'Augmented 4th'], ans: 'Augmented 11th',
          rule: 'C–F♯ is Augmented 4th; add 7 → Augmented 11th (18 semitones). C3–G♭4 would be Diminished 12th.',
          zhRule: 'C 到 F♯ 是增四度，跨八度后 4 + 7 = 增十一度（若写成 C3–G♭4 才是减十二度）。',
        },
      ],
    },
    {
      id: 'i5', sec: 4, quick: false,
      stem: 'Interval construction: select the exact upper note.',
      zh: '按指定音程构写上方音（注意音名字母与变音记号）。',
      items: [
        {
          id: 'i5a', prompt: 'Which note sits a DIMINISHED 7th above F♯4?', marks: 1,
          opts: ['E♭5', 'D♯5', 'E♮5', 'D♮5'], ans: 'E♭5',
          rule: 'Letter 7th above F is E. F♯–E♯ = Major 7th, F♯–E♮ = Minor 7th, F♯–E♭ = Diminished 7th (9 semitones).',
          zhRule: 'F 向上七度字母必须是 E；F♯ 到 E♮ 是小七度，再缩半音即减七度 E♭5（不能写成等音 D♯5）。',
          mir: { type: 'play_interval', label: 'Hear F♯4–E♭5 (Diminished 7th)', m1: 66, m2: 75 },
        },
        {
          id: 'i5b', prompt: 'Which note sits a MAJOR 9th above E♭3?', marks: 1,
          opts: ['F4', 'F♯4', 'F3', 'E♮4'], ans: 'F4',
          rule: 'Major 2nd above E♭3 is F3; add an octave → F4 (14 semitones).',
          zhRule: 'E♭3 向上大二度是 F3，再加一个八度得大九度 F4。',
        },
      ],
    },

    // ==================== SECTION 05: CHORDS (10 marks = 3 + 2 + 2 + 2 + 1) ====================
    {
      id: 'c1', sec: 5, quick: true,
      stem: 'Cadence recognition — notice how key context changes the exact same two chords!',
      zh: '终止式辨认（注意调性上下文如何改变完全相同的两个和弦）。',
      items: [
        {
          id: 'c1a', prompt: 'In C MAJOR, identify the cadence formed by these two chords.', marks: 1,
          score: { clef: 'treble', notes: [{ keys: ['f/4', 'a/4', 'c/5'], dur: 'h' }, { keys: ['e/4', 'g/4', 'c/5'], dur: 'h' }] },
          opts: ['Plagal cadence', 'Imperfect cadence', 'Perfect cadence'], ans: 'Plagal cadence',
          rule: 'In C major, F is IV and C is I. IV → I is a Plagal (“Amen”) cadence.',
          zhRule: '在 C 大调中，F→C 是 IV→I（下属到主），即变格终止（Plagal）。',
          mir: { type: 'blind_cadence_lab' },
        },
        {
          id: 'c1b', prompt: 'Now in F MAJOR, a phrase ends with the EXACT same two chords (F major → C major). Name the cadence.', marks: 1,
          opts: ['Imperfect cadence', 'Plagal cadence', 'Perfect cadence'], ans: 'Imperfect cadence',
          rule: 'In F major, F is I and C is V. Any cadence ending on V is an Imperfect cadence.',
          zhRule: '换成 F 大调后，同样的 F→C 变成了 I→V，停在属和弦 V 上即不完全终止（Imperfect）。',
        },
        {
          id: 'c1c', prompt: 'In G MAJOR, identify the cadence formed by these two chords.', marks: 1,
          score: { clef: 'treble', keySig: 'G', notes: [{ keys: ['d/4', 'f/4', 'a/4'], dur: 'h' }, { keys: ['d/4', 'g/4', 'b/4'], dur: 'h' }] },
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'V → I (Dominant to Tonic) creates the strongest sense of closure: Perfect cadence.',
          zhRule: 'G 大调中 D→G 为 V→I（属到主），为完全终止（Perfect）。',
          mir: { type: 'play_prog', label: 'Hear Perfect cadence in G major (V → I)', chords: [[55, 59, 62, 67], [50, 57, 62, 66], [55, 59, 62, 67]] },
        },
      ],
    },
    {
      id: 'c2', sec: 5, quick: false,
      stem: 'Triad inversions (a = root position, b = 1st inversion, c = 2nd inversion).',
      zh: '三和弦转位判断（永远只看最低实际音）。',
      items: [
        {
          id: 'c2a', prompt: 'In C major, identify this triad and its inversion.', marks: 1,
          score: { clef: 'bass', notes: [{ keys: ['e/3', 'g/3', 'c/4'], dur: 'w' }] },
          opts: ['Ib', 'Ia', 'Ic', 'Vb'], ans: 'Ib',
          rule: 'Notes C–E–G form chord I in C major; the 3rd (E) is in the bass → 1st inversion = Ib.',
          zhRule: '构成音 C–E–G 为主和弦 I，三音 E 在最低声部，故为第一转位 Ib。',
          mir: { type: 'play_prog', label: 'Hear Ia (C–E–G) vs Ib (E–G–C) vs Ic (G–C–E)', chords: [[48, 52, 55, 60], [52, 55, 60, 64], [55, 60, 64, 67]] },
        },
        {
          id: 'c2b', prompt: 'In G major, identify this triad and its inversion.', marks: 1,
          score: { clef: 'bass', keySig: 'G', notes: [{ keys: ['d/3', 'g/3', 'b/3'], dur: 'w' }] },
          opts: ['Ic', 'Va', 'Ib', 'IVc'], ans: 'Ic',
          rule: 'Notes G–B–D form chord I in G major; the 5th (D) is in the bass → 2nd inversion = Ic.',
          zhRule: '构成音 G–B–D 为 G 大调主和弦 I，五音 D 在低音，为第二转位 Ic。',
        },
      ],
    },
    {
      id: 'c3', sec: 5, quick: true,
      stem: 'Choosing suitable chords (I, II, IV or V) for a melody in D major.',
      zh: '在 D 大调中为旋律终止处选配恰当和弦（I, II, IV, V）。',
      items: [
        {
          id: 'c3a', prompt: 'In D major, the final melody note of an IMPERFECT cadence is E4 (2nd degree). Which chord must finish an Imperfect cadence?', marks: 1,
          opts: ['V (A–C♯–E)', 'I (D–F♯–A)', 'IV (G–B–D)', 'II (E–G–B)'], ans: 'V (A–C♯–E)',
          rule: 'An Imperfect cadence MUST end on chord V. In D major, V is A–C♯–E (which contains the melody note E4).',
          zhRule: '不完全终止必须停在属和弦 V 上；D 大调的 V 为 A–C♯–E，恰好包含旋律音 E4。',
          mir: { type: 'play_prog', label: 'Hear D major Imperfect cadence (I → V)', chords: [[50, 57, 62, 66], [45, 57, 61, 64]] },
        },
        {
          id: 'c3b', prompt: 'In D major, the final two melody notes of a PERFECT cadence are C♯5 → D5. Which chord pair fits?', marks: 1,
          opts: ['V → I', 'IV → I', 'II → V', 'I → IV'], ans: 'V → I',
          rule: 'C♯ is the 3rd of V (A–C♯–E) resolving to D, the root of I (D–F♯–A) → V → I (Perfect cadence).',
          zhRule: 'C♯ 属于属和弦 V，D 属于主和弦 I，构成 V→I 完全终止。',
          mir: { type: 'play_prog', label: 'Hear D major Perfect cadence (V → I)', chords: [[45, 57, 61, 64], [50, 57, 62, 66]] },
        },
      ],
    },
    {
      id: 'c4', sec: 5, quick: false,
      stem: 'Identify chords I, II, IV, V and their inversions in four-part harmony.',
      zh: '四声部织体中的和弦级数与转位辨认。',
      items: [
        {
          id: 'c4a', prompt: 'In F major, the four sounding notes from bottom to top are B♭2 – D3 – F3 – B♭3.', marks: 1,
          opts: ['IVa', 'IVb', 'IIa', 'Va'], ans: 'IVa',
          rule: 'In F major, B♭–D–F is chord IV (subdominant) with root B♭ in the bass → IVa.',
          zhRule: 'F 大调中 B♭–D–F 是下属和弦 IV，根音 B♭ 在最低音，故为原位 IVa。',
        },
        {
          id: 'c4b', prompt: 'In C major, the sounding notes from bottom to top are F3 – A3 – D4.', marks: 1,
          opts: ['IIb', 'IVa', 'IIa', 'IVb'], ans: 'IIb',
          rule: 'Rearrange into 3rds: D–F–A = chord II in C major. The 3rd (F) is in the bass → IIb (very common before V!).',
          zhRule: '整理成三度叠置为 D–F–A（C 大调二级和弦 II），三音 F 在最低音，即第一转位 IIb（考场最常接在 V 前）。',
        },
      ],
    },
    {
      id: 'c5', sec: 5, quick: false,
      stem: 'The cadential 6/4 progression.',
      zh: '终止四六和弦进行。',
      items: [
        {
          id: 'c5a', prompt: 'In G major, the progression Ic → Va → Ia forms which cadence?', marks: 1,
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'Ic acts as a decoration of Va resolving to Ia — the structural cadence is V → I (Perfect).',
          zhRule: 'Ic→Va→Ia 是最经典的终止四六进行，结构上归属于 V→I 完全终止。',
          mir: { type: 'play_prog', label: 'Hear Ic → Va → Ia in G major', chords: [[50, 59, 62, 67], [50, 57, 62, 66], [55, 59, 62, 67]] },
        },
      ],
    },

    // ==================== SECTION 06: TERMS, SIGNS & INSTRUMENTS (10 marks = 2+2+2+2+2) ====================
    {
      id: 't1', sec: 6, quick: true,
      stem: 'Italian & German musical terms.',
      zh: '意大利语与德语常用考纲术语。',
      items: [
        {
          id: 't1a', prompt: 'What does the Italian term "morendo" mean?', marks: 1,
          opts: ['Dying away (slower & softer)', 'Getting faster and louder', 'In a singing style', 'Detached and crisp'],
          ans: 'Dying away (slower & softer)',
          rule: 'Morendo literally means “dying away” — gradually becoming softer and often slightly slower.',
          zhRule: 'morendo 意为“逐渐消逝”（音量渐弱且通常略渐慢）。点击下方对比听原速与 morendo 示范。',
          mir: { type: 'term_toggle_lab' },
        },
        {
          id: 't1b', prompt: 'What does the German term "ruhig" mean?', marks: 1,
          opts: ['Peaceful, calm', 'Fast, lively', 'Heavy, weighted', 'Loud, forceful'], ans: 'Peaceful, calm',
          rule: 'German Grade 5 terms: ruhig = peaceful/calm; langsam = slow; lebhaft = lively; mässig = at a moderate speed.',
          zhRule: '德语 ruhig 意为“平静、安宁的”（注意区别于 schnell 快速、lebhaft 活泼）。',
        },
      ],
    },
    {
      id: 't2', sec: 6, quick: false,
      stem: 'French & Italian performance directions.',
      zh: '法语与意大利语演奏指示。',
      items: [
        {
          id: 't2a', prompt: 'What does the French term "vite" mean?', marks: 1,
          opts: ['Quick', 'Slow', 'Sweetly', 'Sadly'], ans: 'Quick',
          rule: 'French Grade 5 terms: vite = quick; lent = slow; doux = sweet/soft; animé = animated.',
          zhRule: '法语 vite 意为“快速地”；lent 为慢，doux 为柔和甜美。',
        },
        {
          id: 't2b', prompt: 'What does "attacca" at the end of a movement mean?', marks: 1,
          opts: ['Go straight on to the next section without a break', 'Play with sudden force', 'Repeat from the sign', 'Gradually slow down'],
          ans: 'Go straight on to the next section without a break',
          rule: 'Attacca instructs performers to begin the next movement/section immediately with no pause.',
          zhRule: 'attacca 指示紧接下一乐章/乐段，中间不要停顿。',
        },
      ],
    },
    {
      id: 't3', sec: 6, quick: true,
      stem: 'Ornaments (identifying the ornament from its written-out shape).',
      zh: '装饰音辨认（从展开的音型识别对应记号）。',
      items: [
        {
          id: 't3a', prompt: 'A single principal note followed rapidly by the note above, back to the principal note, the note below, and back to the principal note (e.g. C–D–C–B–C) is a:', marks: 1,
          score: { clef: 'treble', notes: [
            { keys: ['c/5'], dur: '16' }, { keys: ['d/5'], dur: '16' }, { keys: ['c/5'], dur: '16' }, { keys: ['b/4'], dur: '16' }, { keys: ['c/5'], dur: 'q' },
          ], beams: [[0, 3]] },
          opts: ['Turn', 'Upper mordent', 'Trill', 'Acciaccatura'], ans: 'Turn',
          rule: 'A turn winds around the principal note using BOTH the upper and lower neighbouring notes.',
          zhRule: '回音（Turn）围绕主音同时经过上方和下方辅助音；波音（Mordent）只动一个方向。',
          mir: { type: 'play_notes', label: 'Hear Turn slowly (C–D–C–B–C)', midis: [72, 74, 72, 71, 72], spacing: 0.24 },
        },
        {
          id: 't3b', prompt: 'A rapid alternation between the written note and the note immediately above it, sustained for the note’s duration, is a:', marks: 1,
          opts: ['Trill (tr)', 'Lower mordent', 'Appoggiatura', 'Turn'], ans: 'Trill (tr)',
          rule: 'A trill alternates rapidly between the principal note and the note a step above.',
          zhRule: '颤音（Trill）是主音与上方相邻音的持续快速交替。',
          mir: { type: 'play_notes', label: 'Hear Trill (C–D alternation)', midis: [72, 74, 72, 74, 72, 74, 72], spacing: 0.12 },
        },
      ],
    },
    {
      id: 't4', sec: 6, quick: false,
      stem: 'Orchestral instruments: reeds, families and clefs.',
      zh: '管弦乐器家族、簧片与常用谱号。',
      items: [
        {
          id: 't4a', prompt: 'Which woodwind instrument uses a SINGLE reed?', marks: 1,
          opts: ['Clarinet', 'Oboe', 'Bassoon', 'Flute'], ans: 'Clarinet',
          rule: 'Clarinet (and saxophone) = single reed; Oboe & Bassoon = double reed; Flute = no reed (air blown across edge).',
          zhRule: '单簧管用单簧片；双簧管和大管用双簧片；长笛不用簧片。',
        },
        {
          id: 't4b', prompt: 'Which string instrument uses the ALTO clef as its main clef?', marks: 1,
          opts: ['Viola', 'Violin', 'Cello', 'Double bass'], ans: 'Viola',
          rule: 'Violin = Treble; Viola = Alto; Cello = Bass (plus Tenor/Treble for high passages); Double bass = Bass (sounds an octave lower).',
          zhRule: '中提琴（Viola）以中音谱号为主要谱号；大提琴主用低音谱号、高音区用次中音谱号。',
        },
      ],
    },
    {
      id: 't5', sec: 6, quick: false,
      stem: 'Voices and percussion pitch.',
      zh: '人声声部与打击乐有无固定音高。',
      items: [
        {
          id: 't5a', prompt: 'Which order lists the four standard choral voices from HIGHEST to LOWEST?', marks: 1,
          opts: ['Soprano, Alto, Tenor, Bass', 'Alto, Soprano, Tenor, Bass', 'Soprano, Tenor, Alto, Bass', 'Soprano, Mezzo, Bass, Tenor'],
          ans: 'Soprano, Alto, Tenor, Bass',
          rule: 'Highest to lowest standard SATB order: Soprano → Alto → Tenor → Bass (with Mezzo-soprano & Baritone in between).',
          zhRule: '标准混声四部由高到低为 SATB：女高音 Soprano、女低音 Alto、男高音 Tenor、男低音 Bass。',
        },
        {
          id: 't5b', prompt: 'Which percussion instrument produces DEFINITE pitch?', marks: 1,
          opts: ['Timpani', 'Side drum (snare)', 'Cymbals', 'Triangle'], ans: 'Timpani',
          rule: 'Timpani, xylophone, glockenspiel and tubular bells have definite pitch; snare drum, cymbals and triangle have indefinite pitch.',
          zhRule: '定音鼓（Timpani）有固定音高；小军鼓、钹、三角铁均为无固定音高打击乐。',
        },
      ],
    },

    // ==================== SECTION 07: MUSIC IN CONTEXT (10 marks = 2+2+2+2+2) ====================
    {
      id: 'm1', sec: 7, quick: true,
      stem: 'Music in Context — Study this 8-bar Allegretto melody (Bars 1–8) and answer the questions.',
      zh: '综合读谱：观察这段 8 小节 Allegretto 旋律（第 1–8 小节）并作答。',
      contextScore: true,
      items: [
        {
          id: 'm1a', prompt: 'What is the key of this 8-bar melody?', marks: 1,
          opts: ['G major', 'E minor', 'D major', 'C major'], ans: 'G major',
          rule: 'One sharp (F♯), no D♯ leading note for E minor, and a clear V → I close onto G in bar 8 = G major.',
          zhRule: '一个升号 F♯，全曲无 E 小调导音 D♯，且第 7–8 小节以 F♯ 导音收束于主音 G，确定为 G 大调。',
          mir: { type: 'score_evidence_lab', barsDesc: ['Bars 1–4: 1 sharp (F♯), opens D–B–C–D–E–D', 'Bar 6 beat 3: G5 (highest note)', 'Bar 7: F♯5 leading note outlines D7 (V7)', 'Bar 8: G4 tonic close (lowest note)'], highestBar: 6, keyEvidenceBar: 7 },
        },
        {
          id: 'm1b', prompt: 'What is the HIGHEST sounding note in the entire melody?', marks: 1,
          opts: ['G5 (bar 6)', 'F♯5 (bar 7)', 'E5 (bar 2)', 'D5 (bar 1)'], ans: 'G5 (bar 6)',
          rule: 'Scanning bar by bar, bar 6 beat 3 reaches G5 (space above the top line).',
          zhRule: '逐小节扫最高点：第 6 小节第 3 拍到达上加一间的 G5。',
        },
      ],
    },
    {
      id: 'm2', sec: 7, quick: false,
      stem: 'Music in Context — Pitch range and interval.',
      zh: '综合读谱：音域极值与音程关系。',
      contextScore: true,
      items: [
        {
          id: 'm2a', prompt: 'What is the LOWEST note in the melody?', marks: 1,
          opts: ['G4 (bar 8)', 'A4 (bar 3 & 5)', 'B4 (bar 1 & 4)', 'F♯4'], ans: 'G4 (bar 8)',
          rule: 'Bar 8 settles on the tonic G4 (2nd line of the Treble staff).',
          zhRule: '最低音落在第 8 小节第二线的 G4。',
        },
        {
          id: 'm2b', prompt: 'What is the melodic interval from bar 1 (beat 1) up to bar 6 (beat 3)?', marks: 1,
          opts: ['Perfect 4th', 'Perfect 5th', 'Major 3rd', 'Augmented 4th'], ans: 'Perfect 4th',
          rule: 'Bar 1 beat 1 is D5 and bar 6 beat 3 is G5: D–E–F♯–G = 4 letter names, 5 semitones → Perfect 4th.',
          zhRule: '第 1 小节第 1 拍 D5 到第 6 小节第 3 拍 G5 为四个音名、五个半音，即纯四度。',
        },
      ],
    },
    {
      id: 'm3', sec: 7, quick: false,
      stem: 'Music in Context — Rhythm & scale degree.',
      zh: '综合读谱：节奏时值与音级功能。',
      contextScore: true,
      items: [
        {
          id: 'm3a', prompt: 'How many DOTTED MINIMS appear across bars 1–8?', marks: 1,
          opts: ['2 (bars 4 and 8)', '1 (bar 8 only)', '3 (bars 2, 4 and 8)', '4'], ans: '2 (bars 4 and 8)',
          rule: 'Only bars 4 (B4) and 8 (G4) hold a full 3-beat dotted minim; bars 2 and 6 use a minim + crotchet.',
          zhRule: '只有第 4 小节与第 8 小节是满三拍的附点二分音符（第 2、6 小节是二分+四分）。',
        },
        {
          id: 'm3b', prompt: 'What is the technical scale-degree name of the note on bar 7, beat 1 in this key?', marks: 1,
          opts: ['Leading note (7th)', 'Submediant (6th)', 'Dominant (5th)', 'Subdominant (4th)'], ans: 'Leading note (7th)',
          rule: 'Bar 7 beat 1 is F♯5 — the 7th degree (Leading note) of G major.',
          zhRule: '第 7 小节第 1 拍为 F♯5，是 G 大调第七级导音（Leading note）。',
        },
      ],
    },
    {
      id: 'm4', sec: 7, quick: false,
      stem: 'Music in Context — Performance direction & implied cadence.',
      zh: '综合读谱：速度术语与终止式判断。',
      contextScore: true,
      items: [
        {
          id: 'm4a', prompt: 'The piece is marked "Allegretto". What does Allegretto mean?', marks: 1,
          opts: ['Fairly quick (slightly slower than Allegro)', 'Very slow and solemn', 'As fast as possible', 'At a walking pace'],
          ans: 'Fairly quick (slightly slower than Allegro)',
          rule: 'Allegretto = fairly quick / moderately fast (a touch calmer than Allegro).',
          zhRule: 'Allegretto 意为“小快板/稍快”，比 Allegro 略从容。',
        },
        {
          id: 'm4b', prompt: 'Look at the harmonic outline of bar 7 moving into bar 8. Which cadence ends the piece?', marks: 1,
          opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
          rule: 'Bar 7 outlines D7 (V7) resolving to G (I) in bar 8 — a classic Perfect cadence.',
          zhRule: '第 7 小节勾勒属七和弦 D7（V7）并解决至第 8 小节主音 G（I），为完全终止。',
          mir: { type: 'play_prog', label: 'Hear Bars 7–8 cadence (V7 → I)', chords: [[50, 57, 60, 66], [55, 59, 62, 67]] },
        },
      ],
    },
    {
      id: 'm5', sec: 7, quick: false,
      stem: 'Music in Context — Instrumentation & bar check.',
      zh: '综合读谱：乐器适配与小节拍数核对。',
      contextScore: true,
      items: [
        {
          id: 'm5a', prompt: 'Which NON-TRANSPOSING orchestral instrument could play this exact melody comfortably at written pitch?', marks: 1,
          opts: ['Violin', 'Clarinet in B♭', 'Horn in F', 'Double bass'], ans: 'Violin',
          rule: 'Violin (as well as Flute and Oboe) is non-transposing in Treble clef and fits G4–G5 comfortably; Clarinet in B♭ and Horn in F transpose.',
          zhRule: '小提琴不移调且音域完全覆盖 G4–G5；B♭ 单簧管与 F 圆号均为移调乐器，低音提琴低八度。',
        },
        {
          id: 'm5b', prompt: 'True or False: Every single bar from Bar 1 to Bar 8 contains exactly 3 crotchet beats.', marks: 1,
          opts: ['True', 'False'], ans: 'True',
          rule: 'Every bar sums cleanly to 3 crotchet beats in 3/4 (including Bar 7: 1 + 0.5 + 0.5 + 0.5 + 0.5 = 3).',
          zhRule: '第 1 至 8 小节每小节均严格等于 3 个四分音符（含第 7 小节 1+四个八分音符=3 拍）。',
        },
      ],
    },
  ];

  // Save the Pass (47 -> 50): 3 realistic 1-mark examiner fixes with red-marked VexFlow snippets & error-specific feedback
  const SAVE_THE_PASS = [
    {
      id: 'sp1',
      title: 'Fix #1 · D Harmonic Minor Ascending',
      given: 'Red mark on the 7th degree of Basso’s scale:',
      score: { clef: 'treble', scale: 1.02, barWidth: 235, height: 102, notes: [
        { keys: ['a/4'], dur: 'q' }, { keys: ['bb/4'], dur: 'q' },
        { keys: ['cn/5'], dur: 'q', color: '#D94E34', label: '✗' }, { keys: ['d/5'], dur: 'q' },
      ] },
      fixedScore: { clef: 'treble', scale: 1.02, barWidth: 235, height: 102, notes: [
        { keys: ['a/4'], dur: 'q' }, { keys: ['bb/4'], dur: 'q' },
        { keys: ['c#/5'], dur: 'q', color: '#1E7F5C', label: '✓' }, { keys: ['d/5'], dur: 'q' },
      ] },
      prompt: 'Fix the red note to recover 1 mark:',
      opts: ['Raise B♭ → B♮', 'Raise C♮ → C♯', 'Lower D → D♭'],
      ans: 'Raise C♮ → C♯',
      wrongHints: {
        'Raise B♭ → B♮': 'Raising degree 6 creates melodic minor — harmonic minor only raises degree 7 (C♮ → C♯).',
        'Lower D → D♭': 'Never alter the tonic D! Raise the 7th degree below it instead.',
      },
      explain: 'Harmonic minor always raises the 7th degree: C♮ → C♯ (+1 mark).',
    },
    {
      id: 'sp2',
      title: 'Fix #2 · B♭ Clarinet Written C4 → Sounding',
      given: 'Basso moved UP to D4 (red mark):',
      score: { clef: 'treble', scale: 1.06, barWidth: 225, height: 102, notes: [
        { keys: ['c/4'], dur: 'h', label: 'Written' },
        { keys: ['d/4'], dur: 'h', color: '#D94E34', label: 'Basso ✗' },
      ] },
      fixedScore: { clef: 'treble', scale: 1.06, barWidth: 225, height: 102, notes: [
        { keys: ['c/4'], dur: 'h', label: 'Written' },
        { keys: ['bb/3'], dur: 'h', color: '#1E7F5C', label: 'B♭3 ✓' },
      ] },
      prompt: 'Replace Basso’s D4 with the right sounding pitch:',
      opts: ['Move DOWN to A♯3', 'Keep D4 (already right)', 'Move DOWN to B♭3'],
      ans: 'Move DOWN to B♭3',
      wrongHints: {
        'Move DOWN to A♯3': 'Right piano key, wrong letter name! Down a 2nd from C must use the letter B → B♭3.',
        'Keep D4 (already right)': 'Written → Sounding for B♭ instruments moves DOWN a Major 2nd, not up.',
      },
      explain: 'Written → Sounding moves DOWN a Major 2nd: C4 → B♭3 (+1 mark).',
    },
    {
      id: 'sp3',
      title: 'Fix #3 · 3/4 Bar with Beats 2 & 3 Silent',
      given: 'Basso merged beats 2 & 3 into a minim rest:',
      score: { clef: 'treble', timeSig: '3/4', scale: 1.06, barWidth: 220, height: 102, notes: [
        { keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'hr', color: '#D94E34', label: '✗' },
      ] },
      fixedScore: { clef: 'treble', timeSig: '3/4', scale: 1.06, barWidth: 220, height: 102, notes: [
        { keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'qr', color: '#1E7F5C' }, { keys: ['b/4'], dur: 'qr', color: '#1E7F5C', label: '✓' },
      ] },
      prompt: 'Fix beats 2 & 3 on the staff:',
      opts: ['One dotted crotchet rest', 'Two separate crotchet rests', 'Leave the minim rest'],
      ans: 'Two separate crotchet rests',
      wrongHints: {
        'One dotted crotchet rest': 'A dotted crotchet rest is only 1.5 beats — the bar would be short by a quaver.',
        'Leave the minim rest': 'In 3/4, never combine weak beats 2 & 3 into a single minim rest.',
      },
      explain: 'Never combine beats 2 and 3 into a minim rest in 3/4 (+1 mark).',
    },
  ];

  // Restrained Basso Copy Library (PDF P18 + Review P5/P7 — NEVER fires on <50 or mismatched traps!)
  const BASSO_QUIPS = {
    dist: { en: 'I shall have to find something harder.', zh: '看来得找点更难的了。' },
    merit: { en: 'Rather good, actually.', zh: '说真的，相当不错。' },
    pass: { en: 'A pass. Precisely what was required.', zh: '及格。刚好符合要求。' },
    examinerPass: { en: 'A pass. Precisely as planned.', zh: '及格。分毫不差。' },
    traps: {
      rest: { en: 'Silence counts, too.', zh: '沉默也得算拍。' },
      enharmonic: { en: 'Same sound. Different paperwork.', zh: '声音一样，写法另算。' },
      spelling: { en: 'You’ve found the right key. Now give it the right name.', zh: '琴键找对了，给它换个正确的名字。' },
      compound: { en: 'An octave appears to have gone missing.', zh: '好像少了一个八度。' },
      transpose: { en: 'A perfectly good major second. In the other direction.', zh: '很标准的大二度——不过方向反了。' },
    },
  };

  window.TheoryPaper1 = {
    SECTIONS,
    PRIMERS,
    GROUPS,
    CONTEXT_SCORE,
    CONTEXT_SCORE_2,
    SAVE_THE_PASS,
    BASSO_QUIPS,
  };
})();
