/* Dottino · ABRSM Grade 5 Music Theory · Mastery Pack Papers #4 & #5
   Each paper strictly matches the official 75-mark ABRSM Grade 5 online exam syllabus:
   Sec 1 Rhythm (10) · Sec 2 Pitch (10) · Sec 3 Keys & Scales (15) · Sec 4 Intervals (10)
   Sec 5 Chords (10) · Sec 6 Terms/Signs/Instruments (10) · Sec 7 Music in Context (10) */
(function () {
  window.TheoryPapers = window.TheoryPapers || {};

  // =========================================================================
  // PAPER #4 (37 Groups = 75 Exact Marks · Context Score: B♭ Major 2/4 Allegro)
  // =========================================================================
  const P4_CTX_1 = {
    clef: 'treble', keySig: 'Bb', timeSig: '2/4', scale: 1.14, barWidth: 168,
    bars: [
      { notes: [{ keys: ['f/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['d/5'], dur: 'q' }], beams: [[0, 1]] },
      { notes: [{ keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['a/4'], dur: 'q' }], beams: [[0, 1]] },
      { notes: [{ keys: ['g/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['c/5'], dur: '8' }], beams: [[0, 1], [2, 3]] },
      { notes: [{ keys: ['d/5'], dur: 'h' }] },
    ],
  };
  const P4_CTX_2 = {
    clef: 'treble', keySig: 'Bb', scale: 1.14, barWidth: 168, endBar: 'final',
    bars: [
      { notes: [{ keys: ['e/5'], dur: '8' }, { keys: ['d/5'], dur: '8' }, { keys: ['c/5'], dur: 'q' }], beams: [[0, 1]] },
      { notes: [{ keys: ['f/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }] },
      { notes: [{ keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['a/4'], dur: 'q' }], beams: [[0, 1]] },
      { notes: [{ keys: ['b/4'], dur: 'h' }] },
    ],
  };

  window.TheoryPapers.paper4 = {
    id: 'paper4',
    num: 4,
    title: 'Paper #4 · High-Trap Exam Drill',
    subtitle: 'B♭ Major 2/4 Context · Clef Rewrites · Chromatic Rules · Ornaments',
    paid: true,
    contextLabel: 'Bars 1–4 · Allegro (B♭ Major, 2/4)',
    contextScore: P4_CTX_1,
    contextScore2: P4_CTX_2,
    GROUPS: [
      // SECTION 1: RHYTHM (10 = 3+1+2+1+3)
      {
        id: 'p4_r1', sec: 1, stem: 'Identify the time signature for each of these three bars.',
        items: [
          {
            id: 'p4_r1a', prompt: 'Bar A (two minim beats = alla breve)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['a/4'], dur: 'h' }, { keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }] },
            opts: ['2/2', '4/4', '3/2', '2/4'], ans: '2/2',
            rule: 'Minim + (2 crotchets = minim) clearly grouped in 2 minim beats = 2/2 (alla breve).',
            zhRule: '按两个二分音符大拍分组 = 2/2 拍（二二拍）。',
          },
          {
            id: 'p4_r1b', prompt: 'Bar B (five crotchets grouped 2 + 3)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['b/4'], dur: 'h' }, { keys: ['b/4'], dur: 'h', dots: 1 }] },
            opts: ['5/4', '5/8', '3/2', '7/4'], ans: '5/4',
            rule: 'Minim (2) + dotted minim (3) = 5 crotchet beats = 5/4.',
            zhRule: '二分（2 拍）+ 附点二分（3 拍）= 5/4 拍。',
          },
          {
            id: 'p4_r1c', prompt: 'Bar C (three dotted-minim beats = 9 crotchets)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'h', dots: 1 }, { keys: ['g/4'], dur: 'h', dots: 1 }, { keys: ['g/4'], dur: 'h', dots: 1 }] },
            opts: ['9/4', '9/8', '3/2', '12/8'], ans: '9/4',
            rule: 'Three dotted-minim beats = 9/4 (compound triple time).',
            zhRule: '三个附点二分大拍 = 复三拍 9/4。',
          },
        ],
      },
      {
        id: 'p4_r2', sec: 1, stem: 'Simple & compound conversion.',
        items: [
          {
            id: 'p4_r2a', prompt: 'A bar in 2/4 contains two crotchet beats, each divided into a quaver triplet. Written in 6/8 without triplets, what fills the bar?', marks: 1,
            opts: ['Six normal quavers beamed 3 + 3', 'Six semiquavers beamed 3 + 3', 'Four normal quavers', 'Two dotted minims'],
            ans: 'Six normal quavers beamed 3 + 3',
            rule: '2/4 (two beats of triplets) → 6/8 (two beats of 3 normal quavers).',
            zhRule: '2/4 中两组三连音直接对应 6/8 中 3+3 六个正常八分音符。',
          },
        ],
      },
      {
        id: 'p4_r3', sec: 1, stem: 'Beaming & irregular grouping.',
        items: [
          {
            id: 'p4_r3a', prompt: 'In 5/8 grouped 2 + 3, five quavers are beamed as 3 + 2. Does the beaming match the 2 + 3 grouping?', marks: 1,
            opts: ['False — it must beam 2 + 3 to match the phrasing', 'True — 5/8 beaming order never matters'],
            ans: 'False — it must beam 2 + 3 to match the phrasing',
            rule: 'Always beam irregular bars (5/8, 7/8) to reflect their exact subdivision (2+3 vs 3+2).',
            zhRule: '不规则拍必须按实际强拍结构连符尾（2+3 与 3+2 不可混用）。',
          },
          {
            id: 'p4_r3b', prompt: 'In 3/4 time, six quavers are beamed all together as one single group of six. Is this accepted in standard ABRSM beaming?', marks: 1,
            opts: ['True — all six quavers in a 3/4 bar may be beamed together', 'False — 3/4 can never beam more than two quavers'],
            ans: 'True — all six quavers in a 3/4 bar may be beamed together',
            rule: 'ABRSM allows either 2+2+2 OR all 6 quavers beamed together in 3/4 — just NEVER 3+3 (which implies 6/8)!',
            zhRule: '英皇冷门考点：3/4 拍六个八分音符可写 2+2+2 或全部 6 个连一起，但绝不可写 3+3（那是 6/8）。',
          },
        ],
      },
      {
        id: 'p4_r4', sec: 1, stem: 'Sextuplets and irregular tuplets.',
        items: [
          {
            id: 'p4_r4a', prompt: 'In 4/4 time, a sextuplet of six semiquavers occupies the time of how many normal semiquavers?', marks: 1,
            opts: ['4 normal semiquavers (one crotchet beat)', '6 normal semiquavers', '3 normal semiquavers', '8 normal semiquavers'],
            ans: '4 normal semiquavers (one crotchet beat)',
            rule: 'In simple time, a sextuplet (6) fits into the time of 4 notes of the same value (= 1 crotchet beat).',
            zhRule: '单拍子中，六连音（6 个十六分音符）占 4 个正常十六分音符（即 1 个四分拍）。',
          },
        ],
      },
      {
        id: 'p4_r5', sec: 1, stem: 'Completing bars with rests.',
        items: [
          {
            id: 'p4_r5a', prompt: 'In 2/4 time, beat 1 starts with ONE quaver and the rest of the bar is silent. What rests complete the bar?', marks: 1,
            opts: ['One quaver rest + one crotchet rest', 'One dotted crotchet rest', 'Three quaver rests', 'One minim rest'],
            ans: 'One quaver rest + one crotchet rest',
            rule: 'Finish beat 1 with a quaver rest, then fill beat 2 with a crotchet rest — never merge into a dotted crotchet rest.',
            zhRule: '先补齐第 1 拍（八分休止符），再写第 2 拍（四分休止符），绝不可合并成附点四分休止符。',
            bassoTrap: 'rest',
          },
          {
            id: 'p4_r5b', prompt: 'In 9/8 time, beats 1 and 2 have dotted crotchets. What rest fills beat 3?', marks: 1,
            opts: ['One dotted crotchet rest (or crotchet + quaver rest)', 'One minim rest', 'One crotchet rest', 'One semibreve rest'],
            ans: 'One dotted crotchet rest (or crotchet + quaver rest)',
            rule: 'Beat 3 in 9/8 is one dotted-crotchet beat.',
            zhRule: '9/8 第 3 大拍为一个附点四分休止符。',
          },
          {
            id: 'p4_r5c', prompt: 'In 7/8 (grouped 2 + 2 + 3), beats 1–4 (first four quavers) are played. What rest completes the final 3-quaver group?', marks: 1,
            opts: ['A dotted crotchet rest (or crotchet + quaver rest)', 'A crotchet rest', 'A minim rest', 'A quaver rest'],
            ans: 'A dotted crotchet rest (or crotchet + quaver rest)',
            rule: 'The final 3-quaver group equals 1 dotted crotchet rest.',
            zhRule: '末尾 3 格八分单位用附点四分休止符补齐。',
          },
        ],
      },

      // SECTION 2: PITCH (10 = 1+1+3+2+3)
      {
        id: 'p4_p1', sec: 2, stem: 'Alto clef reading.',
        items: [
          {
            id: 'p4_p1a', prompt: 'Name this note in Alto clef.', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['db/4'], dur: 'w' }] },
            opts: ['D♭4', 'B♭3', 'F♭4', 'C♭4'], ans: 'D♭4',
            rule: 'Alto line 3 = C4 → space 3 just above = D4 → D♭4.',
            zhRule: '中音三线 C4，上方第 3 间即 D4 → D♭4。',
          },
        ],
      },
      {
        id: 'p4_p2', sec: 2, stem: 'Tenor clef reading.',
        items: [
          {
            id: 'p4_p2a', prompt: 'Name this note in Tenor clef.', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['e/4'], dur: 'w' }] },
            opts: ['E4', 'G4', 'C4', 'F4'], ans: 'E4',
            rule: 'Tenor line 4 = C4 → line 5 = E4.',
            zhRule: '次中音四线 C4，五线即 E4。',
          },
        ],
      },
      {
        id: 'p4_p3', sec: 2, stem: 'Transposition: Trumpet in B♭ (Sounding → Written = UP a Major 2nd).',
        items: [
          {
            id: 'p4_p3a', prompt: 'Concert sounding F4 must be WRITTEN for Trumpet in B♭ as:', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['f/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['a/4'], dur: 'h' }] },
            opts: ['G4', 'E♭4', 'G♯4', 'F♯4'], ans: 'G4',
            rule: 'Sounding → Written for B♭ instruments moves UP a Major 2nd: F4 → G4.',
            zhRule: 'B♭ 乐器实音转记谱向上移大二度：F4 → G4。',
            bassoTrap: 'transpose',
          },
          {
            id: 'p4_p3b', prompt: 'Concert sounding A4 must be WRITTEN for Trumpet in B♭ as:', marks: 1,
            opts: ['B4', 'G4', 'B♭4', 'C5'], ans: 'B4',
            rule: 'A4 up a Major 2nd = B4.',
            zhRule: 'A4 向上大二度 = B4。',
          },
          {
            id: 'p4_p3c', prompt: 'Concert key F major (1♭) must be WRITTEN for Trumpet in B♭ in which key?', marks: 1,
            opts: ['G major (1♯)', 'E♭ major (3♭)', 'C major (0♯/♭)', 'B♭ major (2♭)'], ans: 'G major (1♯)',
            rule: 'F major up a Major 2nd = G major (1 sharp).',
            zhRule: 'F 大调向上大二度 = 记谱 G 大调（1 升号）。',
          },
        ],
      },
      {
        id: 'p4_p4', sec: 2, stem: 'Cross-clef octave & pitch comparison.',
        items: [
          {
            id: 'p4_p4a', prompt: 'C3 in the 2nd space of Bass clef is rewritten in Alto clef at the same pitch. Where does C3 sit?', marks: 1,
            opts: ['Space directly below the 1st ledger line below Alto clef', '3rd line of Alto clef', '1st line of Alto clef', '1st ledger line below Alto clef'],
            ans: 'Space directly below the 1st ledger line below Alto clef',
            rule: 'In Alto clef: line 3 = C4, line 2 = A3, line 1 = F3, space below = E3, 1st ledger line below = D3, space below that = C3.',
            zhRule: '中音谱表一线 F3、下加一间 E3、下加一线 D3，再往下一格（下加一线下方）即 C3。',
          },
          {
            id: 'p4_p4b', prompt: 'True or False: G3 on the 4th space of Bass clef is the exact same pitch as G3 on the 2nd space of Tenor clef.', marks: 1,
            opts: ['True — both are G3', 'False — they are an octave apart'], ans: 'True — both are G3',
            rule: 'Bass line 4 = F3 so space 4 = G3; Tenor line 2 = F3 so space 2 = G3.',
            zhRule: '低音第 4 间与次中音第 2 间同为 G3。',
          },
        ],
      },
      {
        id: 'p4_p5', sec: 2, stem: 'Double accidentals & octave transpositions.',
        items: [
          {
            id: 'p4_p5a', prompt: 'Which note is enharmonically equivalent to C𝄪4?', marks: 1,
            opts: ['D4', 'D♯4', 'E♭4', 'C♯4'], ans: 'D4',
            rule: 'C raised by 2 semitones = D4.',
            zhRule: 'C 重升 = D4。',
          },
          {
            id: 'p4_p5b', prompt: 'Which note is enharmonically equivalent to E𝄫4?', marks: 1,
            opts: ['D4', 'D♭4', 'E♭4', 'C♯4'], ans: 'D4',
            rule: 'E lowered by 2 semitones = D4.',
            zhRule: 'E 重降 = D4。',
          },
          {
            id: 'p4_p5c', prompt: 'A Piccolo plays a written G5. What is its actual SOUNDING pitch?', marks: 1,
            opts: ['G6 (one octave higher)', 'G4 (one octave lower)', 'G5 (same pitch)', 'F5'], ans: 'G6 (one octave higher)',
            rule: 'Piccolo sounds ONE OCTAVE HIGHER than written.',
            zhRule: '短笛（Piccolo）实音比记谱高一个八度。',
          },
        ],
      },

      // SECTION 3: KEYS & SCALES (15 = 1+1+3+2+3+2+3)
      {
        id: 'p4_k1', sec: 3, stem: 'Key signature identification.',
        items: [
          {
            id: 'p4_k1a', prompt: 'Which MAJOR key has 4 sharps (F♯ C♯ G♯ D♯) in Alto clef?', marks: 1,
            score: { clef: 'alto', keySig: 'E', notes: [{ keys: ['e/4'], dur: 'w' }] },
            opts: ['E major', 'A major', 'B major', 'D major'], ans: 'E major',
            rule: 'Last sharp D♯ + 1 semitone = E major.',
            zhRule: '第 4 个升号 D♯ 向上半音 = E 大调。',
          },
        ],
      },
      {
        id: 'p4_k2', sec: 3, stem: 'Flat minor key signature.',
        items: [
          {
            id: 'p4_k2a', prompt: 'Which MINOR key has 5 flats (B♭ E♭ A♭ D♭ G♭) in Treble clef?', marks: 1,
            score: { clef: 'treble', keySig: 'Db', notes: [{ keys: ['b/4'], dur: 'w' }] },
            opts: ['B♭ minor', 'D♭ minor', 'F minor', 'E♭ minor'], ans: 'B♭ minor',
            rule: '5 flats = D♭ major; down 3 semitones = B♭ minor.',
            zhRule: '5 降号关系小调为 B♭ 小调。',
          },
        ],
      },
      {
        id: 'p4_k3', sec: 3, stem: 'Identify the key of each melody.',
        items: [
          {
            id: 'p4_k3a', prompt: 'Uses B♭, E♭, A♭, D♭, G♭ and a raised A♮ resolving to B♭.', marks: 1,
            opts: ['B♭ minor', 'D♭ major', 'F minor', 'G♭ major'], ans: 'B♭ minor',
            rule: '5 flats + raised 7th A♮ → B♭ = B♭ minor.',
            zhRule: '5 降号加升高第七级 A♮ 倾倒至 B♭ = B♭ 小调。',
          },
          {
            id: 'p4_k3b', prompt: 'Uses F♯, C♯, G♯, D♯, A♯ and a raised F𝄪 resolving to G♯.', marks: 1,
            opts: ['G♯ minor', 'B major', 'C♯ minor', 'D♯ minor'], ans: 'G♯ minor',
            rule: '5 sharps + F𝄪 leading note → G♯ = G♯ minor.',
            zhRule: '5 升号加导音 F𝄪 解决至 G♯ = G♯ 小调。',
          },
          {
            id: 'p4_k3c', prompt: 'Uses F♯, C♯, G♯ and outlines A – C♯ – E – A with no E♯.', marks: 1,
            opts: ['A major', 'F♯ minor', 'E major', 'D major'], ans: 'A major',
            rule: '3 sharps outlining A major tonic triad without E♯ = A major.',
            zhRule: '3 升号且主和弦为 A–C♯–E、无 E♯ = A 大调。',
          },
        ],
      },
      {
        id: 'p4_k4', sec: 3, stem: 'Relative keys.',
        items: [
          {
            id: 'p4_k4a', prompt: 'What is the relative MINOR of D♭ major?', marks: 1,
            opts: ['B♭ minor', 'A♯ minor', 'F minor', 'G♭ minor'], ans: 'B♭ minor',
            rule: 'D♭ down 3 semitones = B♭ minor.',
            zhRule: 'D♭ 大调关系小调 = B♭ 小调。',
          },
          {
            id: 'p4_k4b', prompt: 'What is the relative MAJOR of F♯ minor?', marks: 1,
            opts: ['A major', 'D major', 'E major', 'B major'], ans: 'A major',
            rule: 'F♯ up 3 semitones = A major.',
            zhRule: 'F♯ 小调关系大调 = A 大调。',
          },
        ],
      },
      {
        id: 'p4_k5', sec: 3, stem: 'Minor & chromatic scales.',
        items: [
          {
            id: 'p4_k5a', prompt: 'F melodic minor ASCENDING: what are the 6th and 7th degrees?', marks: 1,
            opts: ['D♮ and E♮', 'D♭ and E♮', 'D♭ and E♭', 'D♯ and E♯'], ans: 'D♮ and E♮',
            rule: 'F minor has 4 flats (B♭ E♭ A♭ D♭); raising 6th (D♭→D♮) and 7th (E♭→E♮) gives D♮, E♮.',
            zhRule: 'F 小调原有 D♭, E♭，旋律小调上行均还原为 D♮, E♮。',
          },
          {
            id: 'p4_k5b', prompt: 'E melodic minor DESCENDING: what are the 7th and 6th degrees?', marks: 1,
            opts: ['D♮ and C♮', 'D♯ and C♯', 'D♯ and C♮', 'D♮ and C♯'], ans: 'D♮ and C♮',
            rule: 'E minor has only 1 sharp (F♯), so descending melodic minor uses natural D♮ and C♮.',
            zhRule: 'E 小调调号只有 F♯，旋律小调下行 7、6 级均为还原 D♮ 和 C♮。',
          },
          {
            id: 'p4_k5c', prompt: 'In a harmonic chromatic scale (or ABRSM melodic chromatic scale) starting on G, how many total notes span one octave?', marks: 1,
            opts: ['13 notes', '12 notes', '8 notes', '14 notes'], ans: '13 notes',
            rule: 'Any one-octave chromatic scale contains 13 notes (12 semitone steps + both end notes).',
            zhRule: '任何八度半音阶共 13 个音符。',
          },
        ],
      },
      {
        id: 'p4_k6', sec: 3, stem: 'Scale degree names.',
        items: [
          {
            id: 'p4_k6a', prompt: 'In G major, which note is the Submediant (6th degree)?', marks: 1,
            opts: ['E', 'C', 'D', 'F♯'], ans: 'E',
            rule: 'G(1)–A(2)–B(3)–C(4)–D(5)–E(6 = Submediant).',
            zhRule: 'G 大调第 6 级下中音是 E。',
          },
          {
            id: 'p4_k6b', prompt: 'In C minor, which note is the Subdominant (4th degree)?', marks: 1,
            opts: ['F', 'G', 'A♭', 'E♭'], ans: 'F',
            rule: 'C(1)–D(2)–E♭(3)–F(4 = Subdominant).',
            zhRule: 'C 小调第 4 级下属音是 F。',
          },
        ],
      },
      {
        id: 'p4_k7', sec: 3, stem: 'Enharmonic & parallel keys.',
        items: [
          {
            id: 'p4_k7a', prompt: 'Which minor key is enharmonically equivalent to D♯ minor (6 sharps)?', marks: 1,
            opts: ['E♭ minor (6 flats)', 'B♭ minor (5 flats)', 'A♭ minor (7 flats)', 'G♯ minor (5 sharps)'],
            ans: 'E♭ minor (6 flats)',
            rule: 'D♯ minor (6♯) and E♭ minor (6♭) are enharmonic equivalents.',
            zhRule: 'D♯ 小调（6 升）与 E♭ 小调（6 降）互为等音调。',
          },
          {
            id: 'p4_k7b', prompt: 'How many flats are in the key signature of E♭ major?', marks: 1,
            opts: ['3 flats (B♭ E♭ A♭)', '2 flats', '4 flats', '5 flats'], ans: '3 flats (B♭ E♭ A♭)',
            rule: 'E♭ major has 3 flats: B♭, E♭, A♭.',
            zhRule: 'E♭ 大调有 3 个降号（B♭, E♭, A♭）。',
          },
          {
            id: 'p4_k7c', prompt: 'What is the TONIC MINOR of A major (same tonic note, minor mode)?', marks: 1,
            opts: ['A minor (0♯/♭)', 'F♯ minor (3♯)', 'C major', 'E minor'], ans: 'A minor (0♯/♭)',
            rule: 'Tonic (parallel) minor shares the same tonic note A — unlike relative minor (F♯ minor) which shares the key signature.',
            zhRule: '同主音小调（Tonic minor）与关系小调（Relative minor）不同：A 大调同主音小调是 A 小调。',
          },
        ],
      },

      // SECTION 4: INTERVALS (10 = 2+2+2+2+2)
      {
        id: 'p4_i1', sec: 4, stem: 'Simple intervals.',
        items: [
          {
            id: 'p4_i1a', prompt: 'Treble clef: B♭4 up to E5', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['bb/4'], dur: 'w' }, { keys: ['e/5'], dur: 'w' }] },
            opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Major 4th'], ans: 'Augmented 4th',
            rule: 'B–C–D–E = 4th; B♭–E♭ is Perfect 4th, E♮ stretches it → Augmented 4th.',
            zhRule: 'B 到 E 是四度，比 B♭–E♭ 多半音 = 增四度。',
            mir: { type: 'play_interval', label: 'Hear B♭4–E5', m1: 70, m2: 76 },
          },
          {
            id: 'p4_i1b', prompt: 'Bass clef: G♯2 up to F3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['g#/2'], dur: 'w' }, { keys: ['f/3'], dur: 'w' }] },
            opts: ['Diminished 7th', 'Major 6th', 'Minor 7th', 'Augmented 6th'], ans: 'Diminished 7th',
            rule: 'G–F = 7th. G♯–F♯ is Minor 7th (10 st); G♯–F♮ is 9 st → Diminished 7th.',
            zhRule: 'G♯ 到 F 为七度、9 半音 = 减七度（绝不可写作大六度）。',
          },
        ],
      },
      {
        id: 'p4_i2', sec: 4, stem: 'Intervals in Alto & Tenor clefs.',
        items: [
          {
            id: 'p4_i2a', prompt: 'Alto clef: G3 up to D♯4', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['g/3'], dur: 'w' }, { keys: ['d#/4'], dur: 'w' }] },
            opts: ['Augmented 5th', 'Minor 6th', 'Perfect 5th', 'Major 6th'], ans: 'Augmented 5th',
            rule: 'G–D is Perfect 5th; D♯ stretches it → Augmented 5th.',
            zhRule: 'G 到 D♯ 为增五度。',
          },
          {
            id: 'p4_i2b', prompt: 'Tenor clef: C4 up to B♭4', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['c/4'], dur: 'w' }, { keys: ['bb/4'], dur: 'w' }] },
            opts: ['Minor 7th', 'Major 7th', 'Augmented 6th', 'Diminished 7th'], ans: 'Minor 7th',
            rule: 'C–B is Major 7th; B♭ shrinks it → Minor 7th.',
            zhRule: 'C 到 B♭ 为小七度。',
          },
        ],
      },
      {
        id: 'p4_i3', sec: 4, stem: 'Compound intervals.',
        items: [
          {
            id: 'p4_i3a', prompt: 'F3 up to A4', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['f/3'], dur: 'w' }, { keys: ['a/4'], dur: 'w' }] },
            opts: ['Major 10th', 'Major 3rd', 'Minor 10th', 'Perfect 11th'], ans: 'Major 10th',
            rule: 'F–A = Major 3rd; +7 = Major 10th.',
            zhRule: 'F 到 A 为大三度，跨八度 = 大十度。',
            bassoTrap: 'compound',
          },
          {
            id: 'p4_i3b', prompt: 'C3 up to C5', marks: 1,
            opts: ['Perfect 15th (double octave)', 'Perfect 8th', 'Perfect 16th', 'Major 15th'], ans: 'Perfect 15th (double octave)',
            rule: 'Octave (8) + octave (+7) = Perfect 15th (NOT 16th!).',
            zhRule: '两个八度是纯十五度（8+7=15，不是 16 度！）。',
          },
        ],
      },
      {
        id: 'p4_i4', sec: 4, stem: 'Compound altered intervals.',
        items: [
          {
            id: 'p4_i4a', prompt: 'A2 up to E♭4', marks: 1,
            opts: ['Diminished 12th', 'Augmented 11th', 'Perfect 12th', 'Minor 12th'], ans: 'Diminished 12th',
            rule: 'A–E♭ = Diminished 5th; +7 = Diminished 12th.',
            zhRule: 'A 到 E♭ 为减五度，加八度 = 减十二度。',
          },
          {
            id: 'p4_i4b', prompt: 'G3 up to F5', marks: 1,
            opts: ['Minor 14th', 'Major 14th', 'Minor 7th', 'Perfect 15th'], ans: 'Minor 14th',
            rule: 'G–F = Minor 7th; +7 = Minor 14th.',
            zhRule: 'G 到 F 为小七度，跨八度 = 小十四度。',
          },
        ],
      },
      {
        id: 'p4_i5', sec: 4, stem: 'Interval construction.',
        items: [
          {
            id: 'p4_i5a', prompt: 'Which note lies a DIMINISHED 5th above D♯4?', marks: 1,
            opts: ['A♮4', 'A♯4', 'A♭4', 'G♯4'], ans: 'A♮4',
            rule: 'D♯–A♯ is Perfect 5th; A♮ shrinks it by 1 semitone → Diminished 5th.',
            zhRule: 'D♯ 到 A♯ 为纯五度，降成 A♮ 即减五度。',
          },
          {
            id: 'p4_i5b', prompt: 'Which note lies an AUGMENTED 11th above F3?', marks: 1,
            opts: ['B♮4', 'B♭4', 'C♭5', 'B♮3'], ans: 'B♮4',
            rule: 'F–B♮ = Augmented 4th; add an octave → B♮4 (Augmented 11th).',
            zhRule: 'F3 向上增四度为 B♮3，加八度得增十一度 B♮4。',
          },
        ],
      },

      // SECTION 5: CHORDS (10 = 3+2+2+2+1)
      {
        id: 'p4_c1', sec: 5, stem: 'Cadences.',
        items: [
          {
            id: 'p4_c1a', prompt: 'In B♭ MAJOR, a phrase ends with F major → B♭ major (V → I). Name the cadence.', marks: 1,
            opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
            rule: 'V → I = Perfect cadence.',
            zhRule: 'B♭ 大调 F→B♭ 为 V→I 完全终止。',
          },
          {
            id: 'p4_c1b', prompt: 'In A MAJOR, a phrase ends with D major → A major (IV → I). Name the cadence.', marks: 1,
            opts: ['Plagal cadence', 'Perfect cadence', 'Imperfect cadence'], ans: 'Plagal cadence',
            rule: 'IV → I = Plagal cadence.',
            zhRule: 'A 大调 D→A 为 IV→I 变格终止。',
          },
          {
            id: 'p4_c1c', prompt: 'In E MINOR, a phrase ends with A minor → B major (IV → V). Name the cadence.', marks: 1,
            opts: ['Imperfect cadence', 'Perfect cadence', 'Plagal cadence'], ans: 'Imperfect cadence',
            rule: 'Ending on dominant chord V (B major) = Imperfect cadence.',
            zhRule: '停在属和弦 V（B 大三和弦）= 不完全终止。',
          },
        ],
      },
      {
        id: 'p4_c2', sec: 5, stem: 'Inversions.',
        items: [
          {
            id: 'p4_c2a', prompt: 'In B♭ major, identify D3 – F3 – B♭3 (lowest note is D3).', marks: 1,
            score: { clef: 'bass', keySig: 'Bb', notes: [{ keys: ['d/3', 'f/3', 'b/3'], dur: 'w' }] },
            opts: ['Ib', 'Ia', 'Ic', 'IVb'], ans: 'Ib',
            rule: 'B♭–D–F = I; 3rd (D) in bass → Ib.',
            zhRule: 'B♭ 大调 I 级三音 D 在低音 = Ib。',
          },
          {
            id: 'p4_c2b', prompt: 'In C major, identify D3 – G3 – B3 (lowest note is D3).', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['d/3', 'g/3', 'b/3'], dur: 'w' }] },
            opts: ['Vc', 'Va', 'Vb', 'IIa'], ans: 'Vc',
            rule: 'G–B–D = V in C major; 5th (D) in bass → Vc.',
            zhRule: 'C 大调属和弦 G–B–D 五音 D 在低音 = 第二转位 Vc。',
          },
        ],
      },
      {
        id: 'p4_c3', sec: 5, stem: 'Harmonising cadences in A major.',
        items: [
          {
            id: 'p4_c3a', prompt: 'In A major, a Perfect cadence closes with melody B4 → A4. Which chord pair fits?', marks: 1,
            opts: ['V (E–G♯–B) → I (A–C♯–E)', 'IV (D–F♯–A) → I (A–C♯–E)', 'II (B–D–F♯) → V (E–G♯–B)'],
            ans: 'V (E–G♯–B) → I (A–C♯–E)',
            rule: 'B is the 5th of V (E major) resolving to A, root of I.',
            zhRule: 'B 属于 V（E 大三和弦），A 属于 I，构成 V→I 完全终止。',
          },
          {
            id: 'p4_c3b', prompt: 'In A major, an Imperfect cadence ends on melody G♯4. Which chord fits?', marks: 1,
            opts: ['V (E–G♯–B)', 'I (A–C♯–E)', 'IV (D–F♯–A)', 'II (B–D–F♯)'], ans: 'V (E–G♯–B)',
            rule: 'G♯ is the 3rd of V (E–G♯–B).',
            zhRule: 'G♯ 为属和弦 V 的三音，配 V 结束不完全终止。',
          },
        ],
      },
      {
        id: 'p4_c4', sec: 5, stem: 'Four-part harmony.',
        items: [
          {
            id: 'p4_c4a', prompt: 'In D major, notes from bass up are G2 – B2 – E3 – G3.', marks: 1,
            opts: ['IIb', 'IVa', 'IIa', 'IVb'], ans: 'IIb',
            rule: 'E–G–B = II in D major; 3rd (G) in bass → IIb.',
            zhRule: 'E–G–B 为 D 大调 II 级，三音 G 在低音 = IIb。',
          },
          {
            id: 'p4_c4b', prompt: 'In G minor, notes from bass up are D3 – F♯3 – A3 – D4.', marks: 1,
            opts: ['Va', 'Vb', 'Ia', 'IVa'], ans: 'Va',
            rule: 'D–F♯–A = V in G minor (with raised leading note F♯), root D in bass → Va.',
            zhRule: 'D–F♯–A 为 G 小调原位属和弦 Va。',
          },
        ],
      },
      {
        id: 'p4_c5', sec: 5, stem: 'Triad quality in minor keys.',
        items: [
          {
            id: 'p4_c5a', prompt: 'In harmonic minor, chord II (built on the supertonic, e.g. B–D–F in A minor) is what quality of triad?', marks: 1,
            opts: ['Diminished triad', 'Minor triad', 'Major triad', 'Augmented triad'], ans: 'Diminished triad',
            rule: 'In minor keys, supertonic triad II is diminished (B–D–F in A minor), so it is almost always used in 1st inversion (IIb).',
            zhRule: '小调二级三和弦 II 为减三和弦（如 A 小调 B–D–F），因此通常使用第一转位 IIb。',
          },
        ],
      },

      // SECTION 6: TERMS, SIGNS & INSTRUMENTS (10 = 2+2+2+2+2)
      {
        id: 'p4_t1', sec: 6, stem: 'German & French terms.',
        items: [
          {
            id: 'p4_t1a', prompt: 'What does the German term "mässig" mean?', marks: 1,
            opts: ['At a moderate speed', 'Very loud', 'Fast', 'Slow and mournful'], ans: 'At a moderate speed',
            rule: 'German: mässig = at a moderate speed (Italian: moderato).',
            zhRule: '德语 mässig = 适中速度（Moderato）。',
          },
          {
            id: 'p4_t1b', prompt: 'What does the French term "animé" mean?', marks: 1,
            opts: ['Animated, lively', 'Calm', 'Dying away', 'Slow'], ans: 'Animated, lively',
            rule: 'French: animé = animated, lively.',
            zhRule: '法语 animé = 有生气、活泼地。',
          },
        ],
      },
      {
        id: 'p4_t2', sec: 6, stem: 'Italian terms.',
        items: [
          {
            id: 'p4_t2a', prompt: 'What does "sotto voce" mean?', marks: 1,
            opts: ['In an undertone (quietly, hushed)', 'With full voice', 'Suddenly loud', 'In a singing style'],
            ans: 'In an undertone (quietly, hushed)',
            rule: 'Sotto voce literally means “under the voice” — quiet, hushed.',
            zhRule: 'sotto voce = 低声地、轻声细语般。',
          },
          {
            id: 'p4_t2b', prompt: 'What does "rinforzando (rfz)" mean?', marks: 1,
            opts: ['Reinforcing / sudden emphasis on a note or short phrase', 'Gradually softer', 'Very smooth', 'Slowing down'],
            ans: 'Reinforcing / sudden emphasis on a note or short phrase',
            rule: 'Rinforzando (rf / rfz) = reinforcing with sudden emphasis.',
            zhRule: 'rinforzando = 突强、加强语气。',
          },
        ],
      },
      {
        id: 'p4_t3', sec: 6, stem: 'Ornaments & articulations.',
        items: [
          {
            id: 'p4_t3a', prompt: 'A rapid 3-note figure: principal note → note ABOVE → principal note (e.g. D–E–D) is an:', marks: 1,
            opts: ['Upper mordent', 'Lower mordent', 'Turn', 'Appoggiatura'], ans: 'Upper mordent',
            rule: 'Upper mordent (squiggle without vertical line) moves up a step and returns.',
            zhRule: '主音—上方音—主音为上波音（Upper mordent）。',
          },
          {
            id: 'p4_t3b', prompt: 'What does a wavy vertical line next to a chord instruct a pianist or harpist to do?', marks: 1,
            opts: ['Arpeggiate / spread the chord from bottom to top', 'Play staccato', 'Repeat the chord', 'Hold with sustain pedal'],
            ans: 'Arpeggiate / spread the chord from bottom to top',
            rule: 'Wavy vertical line = arpeggiando (spread/rolled chord, bottom to top unless an arrow points down).',
            zhRule: '和弦左侧竖波浪线为琶音记号，自下而上快速滚奏。',
          },
        ],
      },
      {
        id: 'p4_t4', sec: 6, stem: 'String techniques & clefs.',
        items: [
          {
            id: 'p4_t4a', prompt: 'What does "arco" mean after a pizzicato passage?', marks: 1,
            opts: ['Play with the bow again', 'Pluck harder', 'Play near the bridge', 'Use a mute'], ans: 'Play with the bow again',
            rule: 'Pizzicato = pluck; arco = return to bowing.',
            zhRule: 'arco = 恢复拉弓（取消拨弦 pizzicato）。',
          },
          {
            id: 'p4_t4b', prompt: 'Which orchestral instrument frequently reads BOTH Bass clef and Tenor clef (and Treble for very high notes)?', marks: 1,
            opts: ['Cello (or Bassoon / Trombone)', 'Viola', 'Violin', 'Flute'], ans: 'Cello (or Bassoon / Trombone)',
            rule: 'Cello, Bassoon and Tenor Trombone use Bass clef primarily and switch to Tenor clef in their upper register.',
            zhRule: '大提琴、大管与次中音长号均以低音谱号为主、高音区切换次中音谱号。',
          },
        ],
      },
      {
        id: 'p4_t5', sec: 6, stem: 'Transposing instruments & voices.',
        items: [
          {
            id: 'p4_t5a', prompt: 'Which of these orchestral instruments is NON-TRANSPOSING (sounds exactly as written)?', marks: 1,
            opts: ['Trombone', 'Trumpet in B♭', 'Horn in F', 'Clarinet in A'], ans: 'Trombone',
            rule: 'Trombone (and Tuba) are non-transposing concert-pitch instruments in orchestral scores.',
            zhRule: '长号（Trombone）与大号按实音记谱，不移调。',
          },
          {
            id: 'p4_t5b', prompt: 'Which male voice sits between Tenor and Bass?', marks: 1,
            opts: ['Baritone', 'Mezzo-soprano', 'Alto', 'Treble'], ans: 'Baritone',
            rule: 'Male voices high→low: Tenor → Baritone → Bass.',
            zhRule: '男声高到低：Tenor → Baritone（男中音）→ Bass。',
          },
        ],
      },

      // SECTION 7: MUSIC IN CONTEXT (10 = 2+2+2+2+2)
      {
        id: 'p4_m1', sec: 7, contextScore: true, stem: 'Music in Context — Study this 8-bar Allegro melody (Bars 1–8).',
        items: [
          {
            id: 'p4_m1a', prompt: 'What is the key of this 8-bar melody?', marks: 1,
            opts: ['B♭ major', 'G minor', 'E♭ major', 'F major'], ans: 'B♭ major',
            rule: 'Two flats (B♭, E♭), no F♯ leading note for G minor, opening on F–B♭–D and ending A4 → B♭4 = B♭ major.',
            zhRule: '两降号且无 G 小调导音 F♯，结尾 A4→B♭4 落于主音，为 B♭ 大调。',
            mir: { type: 'play_notes', label: 'Hear Bars 1–4 (B♭ Major Allegro)', midis: [65, 70, 74, 72, 70, 69, 67, 69, 70, 72, 74], spacing: 0.28 },
          },
          {
            id: 'p4_m1b', prompt: 'What is the HIGHEST note in the melody?', marks: 1,
            opts: ['F5 (bar 6)', 'E♭5 (bar 5)', 'D5 (bars 1, 4, 5, 6)', 'C5 (bar 2)'], ans: 'F5 (bar 6)',
            rule: 'Bar 6 beat 1 reaches F5 (top line).',
            zhRule: '最高音在第 6 小节第 1 拍的 F5。',
          },
        ],
      },
      {
        id: 'p4_m2', sec: 7, contextScore: true, stem: 'Music in Context — Range & interval.',
        items: [
          {
            id: 'p4_m2a', prompt: 'What is the LOWEST note in the melody?', marks: 1,
            opts: ['F4 (bar 1)', 'G4 (bar 3)', 'A4 (bars 2, 7)', 'B♭4 (bar 8)'], ans: 'F4 (bar 1)',
            rule: 'The very first note (bar 1, F4) is the lowest pitch in the melody.',
            zhRule: '最低音为第 1 小节第 1 个音 F4。',
          },
          {
            id: 'p4_m2b', prompt: 'What is the interval from the opening F4 (bar 1) up to the highest note F5 (bar 6)?', marks: 1,
            opts: ['Perfect 8th (Octave)', 'Perfect 5th', 'Major 7th', 'Major 6th'], ans: 'Perfect 8th (Octave)',
            rule: 'F4 to F5 = exact octave (Perfect 8th).',
            zhRule: 'F4 到 F5 为纯八度。',
          },
        ],
      },
      {
        id: 'p4_m3', sec: 7, contextScore: true, stem: 'Music in Context — Rhythm & scale degrees.',
        items: [
          {
            id: 'p4_m3a', prompt: 'In bar 5 beat 1, the note E is played as E♭ because of the key signature. What is its technical scale-degree name in B♭ major?', marks: 1,
            opts: ['Subdominant (4th)', 'Dominant (5th)', 'Mediant (3rd)', 'Submediant (6th)'], ans: 'Subdominant (4th)',
            rule: 'B♭(1)–C(2)–D(3)–E♭(4 = Subdominant).',
            zhRule: 'B♭ 大调第 4 级下属音是 E♭。',
          },
          {
            id: 'p4_m3b', prompt: 'How many bars consist of ONE single minim lasting the full 2/4 bar?', marks: 1,
            opts: ['2 (bars 4 and 8)', '1 (bar 8 only)', '3', '0'], ans: '2 (bars 4 and 8)',
            rule: 'Bars 4 (D5) and 8 (B♭4) each hold a 2-beat minim.',
            zhRule: '第 4 小节与第 8 小节各为单个满拍二分音符。',
          },
        ],
      },
      {
        id: 'p4_m4', sec: 7, contextScore: true, stem: 'Music in Context — Tempo & cadence.',
        items: [
          {
            id: 'p4_m4a', prompt: 'What does "Allegro" mean?', marks: 1,
            opts: ['Quick, lively', 'Slow and stately', 'Walking pace', 'Moderately slow'], ans: 'Quick, lively',
            rule: 'Allegro = quick, lively.',
            zhRule: 'Allegro = 快板、轻快活泼。',
          },
          {
            id: 'p4_m4b', prompt: 'Bar 7 ends on A4 (leading note in F major = V) resolving to B♭4 in bar 8 (I). Name the cadence.', marks: 1,
            opts: ['Perfect cadence (V → I)', 'Plagal cadence (IV → I)', 'Imperfect cadence (I → V)'], ans: 'Perfect cadence (V → I)',
            rule: 'V (F major) → I (B♭ major) = Perfect cadence.',
            zhRule: 'V→I 完全终止。',
          },
        ],
      },
      {
        id: 'p4_m5', sec: 7, contextScore: true, stem: 'Music in Context — Transposition & bar check.',
        items: [
          {
            id: 'p4_m5a', prompt: 'If a Clarinet in B♭ wanted to SOUND this exact B♭ major melody at concert pitch, in which key would its written part be?', marks: 1,
            opts: ['C major (0♯/♭)', 'A♭ major (4♭)', 'B♭ major (2♭)', 'F major (1♭)'], ans: 'C major (0♯/♭)',
            rule: 'Sounding → Written for B♭ clarinet moves UP a Major 2nd: B♭ major → C major.',
            zhRule: 'B♭ 单簧管要吹出 B♭ 大调实音，记谱需升高大二度写成 C 大调！',
          },
          {
            id: 'p4_m5b', prompt: 'Look at Bar 3: four quavers are beamed 2 + 2. Is this grouping correct for 2/4 time?', marks: 1,
            opts: ['True — shows the two crotchet beats clearly', 'False — must beam 3 + 1'],
            ans: 'True — shows the two crotchet beats clearly',
            rule: 'In 2/4, beaming 2 + 2 clearly separates beat 1 and beat 2 (all 4 beamed is also allowed).',
            zhRule: '2/4 拍按 2+2 连符尾清晰展现两拍结构。',
          },
        ],
      },
    ],
  };

  // =========================================================================
  // PAPER #5 (37 Groups = 75 Exact Marks · Context Score: E Minor 3/4 Andante)
  // =========================================================================
  const P5_CTX_1 = {
    clef: 'treble', keySig: 'G', timeSig: '3/4', scale: 1.13, barWidth: 168,
    bars: [
      { notes: [{ keys: ['e/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }] },
      { notes: [{ keys: ['c/5'], dur: 'h' }, { keys: ['b/4'], dur: 'q' }] },
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: '8' }, { keys: ['f/4'], dur: '8' }, { keys: ['e/4'], dur: 'q' }], beams: [[1, 2]] },
      { notes: [{ keys: ['d#/4'], dur: 'h' }, { keys: ['b/4'], dur: 'q' }] },
    ],
  };
  const P5_CTX_2 = {
    clef: 'treble', keySig: 'G', scale: 1.13, barWidth: 168, endBar: 'final',
    bars: [
      { notes: [{ keys: ['e/5'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
      { notes: [{ keys: ['b/4'], dur: 'h' }, { keys: ['a/4'], dur: 'q' }] },
      { notes: [{ keys: ['g/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' }, { keys: ['d#/4'], dur: 'q' }] },
      { notes: [{ keys: ['e/4'], dur: 'h', dots: 1 }] },
    ],
  };

  window.TheoryPapers.paper5 = {
    id: 'paper5',
    num: 5,
    title: 'Paper #5 · Final Dress Rehearsal',
    subtitle: 'E Minor Context (D♯) · Full 6♯/6♭ Mastery · Mixed Clefs & Cadences',
    paid: true,
    contextLabel: 'Bars 1–4 · Andante espressivo (E Minor)',
    contextScore: P5_CTX_1,
    contextScore2: P5_CTX_2,
    GROUPS: [
      // SECTION 1: RHYTHM (10 = 3+1+2+1+3)
      {
        id: 'p5_r1', sec: 1, stem: 'Identify each time signature.',
        items: [
          {
            id: 'p5_r1a', prompt: 'Bar A (seven crotchets grouped 3 + 4)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['b/4'], dur: 'h', dots: 1 }, { keys: ['b/4'], dur: 'w' }] },
            opts: ['7/4', '7/8', '5/4', '4/2'], ans: '7/4',
            rule: 'Dotted minim (3) + semibreve (4) = 7 crotchet beats = 7/4.',
            zhRule: '附点二分（3 拍）+ 全音符（4 拍）= 7/4 拍。',
          },
          {
            id: 'p5_r1b', prompt: 'Bar B (four dotted-minim beats = 12 crotchets)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['a/4'], dur: 'h', dots: 1 }, { keys: ['a/4'], dur: 'h', dots: 1 }, { keys: ['a/4'], dur: 'h', dots: 1 }, { keys: ['a/4'], dur: 'h', dots: 1 }] },
            opts: ['12/4', '12/8', '4/2', '6/4'], ans: '12/4',
            rule: 'Four dotted-minim beats = 12/4 (compound quadruple time).',
            zhRule: '四个附点二分大拍 = 复四拍 12/4。',
          },
          {
            id: 'p5_r1c', prompt: 'Bar C (three quaver beats)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['c/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }], beams: [[0, 2]] },
            opts: ['3/8', '6/8', '3/4', '2/4'], ans: '3/8',
            rule: 'Three quaver beats = 3/8 (simple triple time).',
            zhRule: '三个八分音符 = 3/8 拍。',
          },
        ],
      },
      {
        id: 'p5_r2', sec: 1, stem: 'Simple / compound time conversion.',
        items: [
          {
            id: 'p5_r2a', prompt: 'Which simple time signature is the direct equivalent of 6/4 (compound duple)?', marks: 1,
            opts: ['2/2', '3/2', '2/4', '3/4'], ans: '2/2',
            rule: '6/4 has 2 dotted-minim beats ↔ 2/2 has 2 minim beats (both duple).',
            zhRule: '6/4 是复二拍（两个附点二分），对应单二拍 2/2（两个二分）。',
          },
        ],
      },
      {
        id: 'p5_r3', sec: 1, stem: 'Grouping & bar-length verification.',
        items: [
          {
            id: 'p5_r3a', prompt: 'In 5/4 (grouped 3 + 2), beats 1–3 have a dotted minim and beats 4–5 have a minim. Is this grouping clear and correct?', marks: 1,
            opts: ['True — clearly shows the 3 + 2 division', 'False — beats 3 and 4 must be tied'],
            ans: 'True — clearly shows the 3 + 2 division',
            rule: 'Dotted minim (3) + minim (2) cleanly reflects 3 + 2 in 5/4.',
            zhRule: '附点二分（3）+ 二分（2）完美体现 5/4 的 3+2 结构。',
          },
          {
            id: 'p5_r3b', prompt: 'In 6/8, a bar contains: dotted crotchet + crotchet + crotchet. Is this bar length correct?', marks: 1,
            opts: ['No — it has 7 quavers (1 quaver too long)', 'Yes — it equals 6 quavers', 'No — it is 1 quaver short'],
            ans: 'No — it has 7 quavers (1 quaver too long)',
            rule: '3 + 2 + 2 = 7 quavers; 6/8 holds only 6 quavers.',
            zhRule: '3+2+2 = 7 个八分单位，超出 6/8 一格。',
          },
        ],
      },
      {
        id: 'p5_r4', sec: 1, stem: 'Duplets & triplets.',
        items: [
          {
            id: 'p5_r4a', prompt: 'In 2/2 time, a crotchet triplet (three crotchets under a 3) occupies the time of how many normal crotchets?', marks: 1,
            opts: ['2 normal crotchets (one minim beat)', '3 normal crotchets', '4 normal crotchets', '1 normal crotchet'],
            ans: '2 normal crotchets (one minim beat)',
            rule: 'A triplet always fits 3 notes into the time of 2 normal notes of the same value (= 1 minim beat).',
            zhRule: '三连音取代 2 个同种正常音符（即 2/2 拍里的 1 个二分大拍）。',
          },
        ],
      },
      {
        id: 'p5_r5', sec: 1, stem: 'Rest grouping.',
        items: [
          {
            id: 'p5_r5a', prompt: 'In 4/4 time, beat 1 has a crotchet, beats 2 & 3 are silent, beat 4 has a crotchet. How must beats 2 & 3 be notated?', marks: 1,
            opts: ['Two separate crotchet rests', 'One minim rest', 'One dotted crotchet rest + quaver rest', 'One semibreve rest'],
            ans: 'Two separate crotchet rests',
            rule: 'NEVER combine beats 2 and 3 of 4/4 into a single minim rest — keep the bar midpoint visible.',
            zhRule: '4/4 拍第 2、3 拍休止必须拆成两个独立四分休止符，绝不可跨中线合并成二分休止符。',
            bassoTrap: 'rest',
          },
          {
            id: 'p5_r5b', prompt: 'In 3/2 time, beat 1 has a minim; beats 2 and 3 are silent. Which rests complete the bar?', marks: 1,
            opts: ['Two separate minim rests', 'One semibreve rest', 'One dotted minim rest', 'Four crotchet rests'],
            ans: 'Two separate minim rests',
            rule: 'Same triple-time rule as 3/4: never combine beats 2 and 3 into one rest.',
            zhRule: '3/2 为单三拍，第 2、3 拍休止写两个独立二分休止符。',
          },
          {
            id: 'p5_r5c', prompt: 'In 12/8 time, the first two dotted-crotchet beats are silent and beats 3–4 are played. What rests fill beats 1 & 2?', marks: 1,
            opts: ['One dotted minim rest (or two dotted crotchet rests)', 'One minim rest', 'Two crotchet rests', 'One semibreve rest'],
            ans: 'One dotted minim rest (or two dotted crotchet rests)',
            rule: 'In 12/8 (quadruple), the first half of the bar (beats 1–2) may use a dotted minim rest (just as 4/4 uses a minim rest).',
            zhRule: '12/8 是复四拍，前半小节（1–2 大拍）可用附点二分休止符。',
          },
        ],
      },

      // SECTION 2: PITCH (10 = 1+1+3+2+3)
      {
        id: 'p5_p1', sec: 2, stem: 'Alto clef reading.',
        items: [
          {
            id: 'p5_p1a', prompt: 'Name this note in Alto clef.', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['g#/3'], dur: 'w' }] },
            opts: ['G♯3', 'B♯3', 'E♯3', 'F♯3'], ans: 'G♯3',
            rule: 'Alto line 3 = C4 → line 2 = A3 → space 1 below line 2 = G3 → G♯3.',
            zhRule: '中音二线 A3，下方第 1 间即 G3 → G♯3。',
          },
        ],
      },
      {
        id: 'p5_p2', sec: 2, stem: 'Tenor clef reading.',
        items: [
          {
            id: 'p5_p2a', prompt: 'Name this note in Tenor clef.', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['c#/4'], dur: 'w' }] },
            opts: ['C♯4', 'A♯3', 'E♯4', 'D♯4'], ans: 'C♯4',
            rule: 'Tenor line 4 IS Middle C (C4) → C♯4.',
            zhRule: '次中音第 4 线即中央 C4 → C♯4。',
          },
        ],
      },
      {
        id: 'p5_p3', sec: 2, stem: 'Horn in F reverse transposition (Sounding → Written = UP a Perfect 5th).',
        items: [
          {
            id: 'p5_p3a', prompt: 'You want a Horn in F to SOUND concert F4. What note must you WRITE?', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['f/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['c/5'], dur: 'h' }] },
            opts: ['C5', 'B♭3', 'C4', 'B4'], ans: 'C5',
            rule: 'Sounding → Written for Horn in F moves UP a Perfect 5th: F4 → C5.',
            zhRule: 'F 圆号实音写记谱向上移纯五度：F4 → C5。',
            bassoTrap: 'transpose',
          },
          {
            id: 'p5_p3b', prompt: 'You want a Horn in F to SOUND concert A4. What note must you WRITE?', marks: 1,
            opts: ['E5', 'D4', 'E♭5', 'F5'], ans: 'E5',
            rule: 'A4 up a Perfect 5th = E5.',
            zhRule: 'A4 向上纯五度 = E5。',
          },
          {
            id: 'p5_p3c', prompt: 'Concert key B♭ major (2♭) must be WRITTEN for Horn in F in which key?', marks: 1,
            opts: ['F major (1♭)', 'E♭ major (3♭)', 'C major (0♯/♭)', 'G major (1♯)'], ans: 'F major (1♭)',
            rule: 'B♭ major up a Perfect 5th = F major (1 flat).',
            zhRule: 'B♭ 大调向上纯五度 = 记谱 F 大调（1 降号）。',
          },
        ],
      },
      {
        id: 'p5_p4', sec: 2, stem: 'Cross-clef comparison.',
        items: [
          {
            id: 'p5_p4a', prompt: 'C4 (Middle C) is placed on the 4th line of Tenor clef. Which line of Alto clef holds the EXACT same note?', marks: 1,
            opts: ['3rd (middle) line', '4th line', '2nd line', '1st ledger line below'], ans: '3rd (middle) line',
            rule: 'Both Alto and Tenor are C-clefs pointing straight to Middle C (line 3 in Alto, line 4 in Tenor).',
            zhRule: '中音谱号与次中音谱号均指向中央 C4：中音在第 3 线，次中音在第 4 线。',
          },
          {
            id: 'p5_p4b', prompt: 'True or False: B3 in the 2nd space of Alto clef is one octave lower than B4 on the 3rd line of Treble clef.', marks: 1,
            opts: ['True — B3 is one octave below B4', 'False — they are the exact same pitch'],
            ans: 'True — B3 is one octave below B4',
            rule: 'Alto line 3 = C4 so space 2 = B3; Treble line 3 = B4 (1 octave higher).',
            zhRule: '中音第 2 间为 B3，比高音三线 B4 正好低一个八度。',
          },
        ],
      },
      {
        id: 'p5_p5', sec: 2, stem: 'Enharmonics & Clef mastery.',
        items: [
          {
            id: 'p5_p5a', prompt: 'Which note is enharmonically equivalent to G𝄪4?', marks: 1,
            opts: ['A4', 'A♯4', 'A♭4', 'G♯4'], ans: 'A4',
            rule: 'G raised by two semitones = A4.',
            zhRule: 'G 重升 = A4。',
          },
          {
            id: 'p5_p5b', prompt: 'Which note is enharmonically equivalent to A𝄫4?', marks: 1,
            opts: ['G4', 'G♭4', 'F♯4', 'A♭4'], ans: 'G4',
            rule: 'A lowered by two semitones = G4.',
            zhRule: 'A 重降 = G4。',
          },
          {
            id: 'p5_p5c', prompt: 'If a Clarinet in A plays written A4, what is its SOUNDING pitch?', marks: 1,
            opts: ['F♯4 (down a Minor 3rd)', 'C5 (up a Minor 3rd)', 'G4 (down a Major 2nd)', 'F♮4 (down a Major 3rd)'],
            ans: 'F♯4 (down a Minor 3rd)',
            rule: 'Clarinet in A sounds a Minor 3rd lower: A4 down 3 semitones = F♯4.',
            zhRule: 'A 调单簧管实音低小三度：A4 向下小三度 = F♯4。',
          },
        ],
      },

      // SECTION 3: KEYS & SCALES (15 = 1+1+3+2+3+2+3)
      {
        id: 'p5_k1', sec: 3, stem: 'Key signature recognition.',
        items: [
          {
            id: 'p5_k1a', prompt: 'Which MINOR key has 6 sharps (F♯ C♯ G♯ D♯ A♯ E♯) in Tenor clef?', marks: 1,
            score: { clef: 'tenor', keySig: 'F#', notes: [{ keys: ['d/4'], dur: 'w' }] },
            opts: ['D♯ minor', 'F♯ minor', 'G♯ minor', 'C♯ minor'], ans: 'D♯ minor',
            rule: '6 sharps = F♯ major; relative minor = D♯ minor.',
            zhRule: '6 升号关系小调为 D♯ 小调。',
          },
        ],
      },
      {
        id: 'p5_k2', sec: 3, stem: 'Key signature recognition.',
        items: [
          {
            id: 'p5_k2a', prompt: 'Which MAJOR key has 4 flats (B♭ E♭ A♭ D♭) in Alto clef?', marks: 1,
            score: { clef: 'alto', keySig: 'Ab', notes: [{ keys: ['a/3'], dur: 'w' }] },
            opts: ['A♭ major', 'D♭ major', 'E♭ major', 'F major'], ans: 'A♭ major',
            rule: 'Second-to-last flat of 4 flats = A♭ major.',
            zhRule: '4 个降号倒数第二个是 A♭，故为 A♭ 大调。',
          },
        ],
      },
      {
        id: 'p5_k3', sec: 3, stem: 'Identify the key of each melody.',
        items: [
          {
            id: 'p5_k3a', prompt: 'Uses 6 flats (B♭ E♭ A♭ D♭ G♭ C♭) and a raised D♮ resolving to E♭.', marks: 1,
            opts: ['E♭ minor', 'G♭ major', 'B♭ minor', 'D♭ major'], ans: 'E♭ minor',
            rule: '6 flats + raised 7th D♮ → E♭ = E♭ minor.',
            zhRule: '6 降号加升高导音 D♮ 解决至 E♭ = E♭ 小调。',
          },
          {
            id: 'p5_k3b', prompt: 'Uses 6 sharps (F♯ C♯ G♯ D♯ A♯ E♯) and a raised C𝄪 resolving to D♯.', marks: 1,
            opts: ['D♯ minor', 'F♯ major', 'G♯ minor', 'B major'], ans: 'D♯ minor',
            rule: '6 sharps + raised 7th C𝄪 → D♯ = D♯ minor.',
            zhRule: '6 升号加导音 C𝄪 解决至 D♯ = D♯ 小调。',
          },
          {
            id: 'p5_k3c', prompt: 'Uses 1 flat (B♭) and a raised C♯ resolving to D.', marks: 1,
            opts: ['D minor', 'F major', 'G minor', 'A minor'], ans: 'D minor',
            rule: '1 flat + raised 7th C♯ → D = D minor.',
            zhRule: '1 降号加升高导音 C♯ 解决至 D = D 小调。',
          },
        ],
      },
      {
        id: 'p5_k4', sec: 3, stem: 'Relative keys.',
        items: [
          {
            id: 'p5_k4a', prompt: 'What is the relative MAJOR of E♭ minor (6 flats)?', marks: 1,
            opts: ['G♭ major', 'F♯ major', 'D♭ major', 'B♭ major'], ans: 'G♭ major',
            rule: 'E♭ up 3 semitones = G♭ major (must use flat spelling to match 6 flats).',
            zhRule: 'E♭ 小调关系大调必须用降号拼写：G♭ 大调。',
          },
          {
            id: 'p5_k4b', prompt: 'What is the relative MINOR of E major (4 sharps)?', marks: 1,
            opts: ['C♯ minor', 'D♭ minor', 'G♯ minor', 'B minor'], ans: 'C♯ minor',
            rule: 'E down 3 semitones = C♯ minor.',
            zhRule: 'E 大调关系小调 = C♯ 小调。',
          },
        ],
      },
      {
        id: 'p5_k5', sec: 3, stem: 'Minor & chromatic scales.',
        items: [
          {
            id: 'p5_k5a', prompt: 'B melodic minor ASCENDING: what are the 6th and 7th degrees?', marks: 1,
            opts: ['G♯ and A♯', 'G♮ and A♯', 'G♮ and A♮', 'G♯ and A♮'], ans: 'G♯ and A♯',
            rule: 'B minor has F♯, C♯; melodic minor ascending raises 6th (G→G♯) and 7th (A→A♯).',
            zhRule: 'B 小调旋律上行升高第 6、7 级 = G♯ 与 A♯。',
          },
          {
            id: 'p5_k5b', prompt: 'C♯ harmonic minor ascending: which accidental is needed on the 7th degree (B)?', marks: 1,
            opts: ['B♯', 'B♮', 'B𝄪', 'C♮'], ans: 'B♯',
            rule: 'C♯ minor has 4 sharps (F♯ C♯ G♯ D♯); raising B a semitone gives B♯ (never write C♮!).',
            zhRule: 'C♯ 小调第七级升高必须写 B♯（绝不可写成 C♮）。',
          },
          {
            id: 'p5_k5c', prompt: 'True or False: Every major scale follows the semitone/tone pattern T–T–S–T–T–T–S.', marks: 1,
            opts: ['True', 'False'], ans: 'True',
            rule: 'All major scales have semitones between degrees 3–4 and 7–8 (T–T–S–T–T–T–S).',
            zhRule: '自然大调固定结构：全全半全全全半。',
          },
        ],
      },
      {
        id: 'p5_k6', sec: 3, stem: 'Scale degree technical names.',
        items: [
          {
            id: 'p5_k6a', prompt: 'In B major, what is the technical name of A♯ (7th degree)?', marks: 1,
            opts: ['Leading note', 'Submediant', 'Dominant', 'Supertonic'], ans: 'Leading note',
            rule: '7th degree = Leading note.',
            zhRule: '第 7 级 = Leading note（导音）。',
          },
          {
            id: 'p5_k6b', prompt: 'In A♭ major, what is the technical name of B♭ (2nd degree)?', marks: 1,
            opts: ['Supertonic', 'Mediant', 'Subdominant', 'Submediant'], ans: 'Supertonic',
            rule: '2nd degree = Supertonic.',
            zhRule: '第 2 级 = Supertonic（上主音）。',
          },
        ],
      },
      {
        id: 'p5_k7', sec: 3, stem: 'Mastery checks.',
        items: [
          {
            id: 'p5_k7a', prompt: 'Which single note is NOT flat in G♭ major (6 flats)?', marks: 1,
            opts: ['F', 'C', 'G', 'B'], ans: 'F',
            rule: 'Flat order B♭ E♭ A♭ D♭ G♭ C♭ — only F remains natural.',
            zhRule: '降号顺序 B E A D G C F，6 降号只剩 F 为还原音。',
          },
          {
            id: 'p5_k7b', prompt: 'How many sharps are in the key signature of A major?', marks: 1,
            opts: ['3 sharps (F♯ C♯ G♯)', '2 sharps', '4 sharps', '1 sharp'], ans: '3 sharps (F♯ C♯ G♯)',
            rule: 'A major = 3 sharps.',
            zhRule: 'A 大调 = 3 个升号。',
          },
          {
            id: 'p5_k7c', prompt: 'In E minor, which note is the Mediant (3rd degree)?', marks: 1,
            opts: ['G', 'F♯', 'A', 'B'], ans: 'G',
            rule: 'E(1)–F♯(2)–G(3 = Mediant).',
            zhRule: 'E 小调第 3 级中音为 G。',
          },
        ],
      },

      // SECTION 4: INTERVALS (10 = 2+2+2+2+2)
      {
        id: 'p5_i1', sec: 4, stem: 'Simple intervals.',
        items: [
          {
            id: 'p5_i1a', prompt: 'Treble clef: E♭4 up to A4', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['eb/4'], dur: 'w' }, { keys: ['a/4'], dur: 'w' }] },
            opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Major 4th'], ans: 'Augmented 4th',
            rule: 'E–F–G–A = 4th; E♭–A♭ is Perfect 4th, A♮ stretches it → Augmented 4th.',
            zhRule: 'E♭ 到 A 为增四度。',
          },
          {
            id: 'p5_i1b', prompt: 'Bass clef: D3 up to A♭3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['d/3'], dur: 'w' }, { keys: ['ab/3'], dur: 'w' }] },
            opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Minor 5th'], ans: 'Diminished 5th',
            rule: 'D–A is Perfect 5th; A♭ shrinks it → Diminished 5th.',
            zhRule: 'D 到 A♭ 为减五度。',
          },
        ],
      },
      {
        id: 'p5_i2', sec: 4, stem: 'Alto & Tenor intervals.',
        items: [
          {
            id: 'p5_i2a', prompt: 'Alto clef: F♯3 up to D4', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['f#/3'], dur: 'w' }, { keys: ['d/4'], dur: 'w' }] },
            opts: ['Minor 6th', 'Major 6th', 'Augmented 5th', 'Diminished 6th'], ans: 'Minor 6th',
            rule: 'F♯–D♯ is Major 6th; F♯–D♮ is 8 semitones → Minor 6th.',
            zhRule: 'F♯ 到 D 为 8 半音六度 = 小六度。',
          },
          {
            id: 'p5_i2b', prompt: 'Tenor clef: B♭3 up to G♯4', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['bb/3'], dur: 'w' }, { keys: ['g#/4'], dur: 'w' }] },
            opts: ['Augmented 6th', 'Minor 7th', 'Major 6th', 'Diminished 7th'], ans: 'Augmented 6th',
            rule: 'B♭–G♮ is Major 6th (9 st); G♯ gives 10 st → Augmented 6th.',
            zhRule: 'B♭ 到 G♯ 为增六度。',
          },
        ],
      },
      {
        id: 'p5_i3', sec: 4, stem: 'Compound intervals.',
        items: [
          {
            id: 'p5_i3a', prompt: 'G2 up to B3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['g/2'], dur: 'w' }, { keys: ['b/3'], dur: 'w' }] },
            opts: ['Major 10th', 'Major 3rd', 'Minor 10th', 'Major 11th'], ans: 'Major 10th',
            rule: 'G–B = Major 3rd; +7 = Major 10th.',
            zhRule: '大三度加八度 = 大十度。',
            bassoTrap: 'compound',
          },
          {
            id: 'p5_i3b', prompt: 'D3 up to A4', marks: 1,
            opts: ['Perfect 12th', 'Perfect 5th', 'Perfect 11th', 'Major 12th'], ans: 'Perfect 12th',
            rule: 'D–A = Perfect 5th; +7 = Perfect 12th.',
            zhRule: '纯五度加八度 = 纯十二度。',
          },
        ],
      },
      {
        id: 'p5_i4', sec: 4, stem: 'Compound intervals with accidentals.',
        items: [
          {
            id: 'p5_i4a', prompt: 'C3 up to D♯4', marks: 1,
            opts: ['Augmented 9th', 'Minor 10th', 'Major 9th', 'Augmented 2nd'], ans: 'Augmented 9th',
            rule: 'C–D♯ = Augmented 2nd; +7 = Augmented 9th.',
            zhRule: '增二度加八度 = 增九度。',
          },
          {
            id: 'p5_i4b', prompt: 'E3 up to C5', marks: 1,
            opts: ['Minor 13th', 'Major 13th', 'Minor 6th', 'Augmented 12th'], ans: 'Minor 13th',
            rule: 'E–C = Minor 6th; +7 = Minor 13th.',
            zhRule: '小六度加八度 = 小十三度。',
          },
        ],
      },
      {
        id: 'p5_i5', sec: 4, stem: 'Interval construction.',
        items: [
          {
            id: 'p5_i5a', prompt: 'Which note lies a DIMINISHED 7th above C♯4?', marks: 1,
            opts: ['B♭4', 'A♯4', 'B♮4', 'B𝄫4'], ans: 'B♭4',
            rule: 'C♯–B♯ = Major 7th, C♯–B♮ = Minor 7th, C♯–B♭ = Diminished 7th.',
            zhRule: 'C 向上七度字母为 B，减七度即 B♭4（不可写 A♯4）。',
          },
          {
            id: 'p5_i5b', prompt: 'Which note lies a MINOR 10th above E3?', marks: 1,
            opts: ['G4', 'G♯4', 'G3', 'F♯4'], ans: 'G4',
            rule: 'Minor 3rd above E3 is G3; add an octave → G4.',
            zhRule: 'E3 向上小三度为 G3，加八度得小十度 G4。',
          },
        ],
      },

      // SECTION 5: CHORDS (10 = 3+2+2+2+1)
      {
        id: 'p5_c1', sec: 5, stem: 'Cadence recognition.',
        items: [
          {
            id: 'p5_c1a', prompt: 'In E MINOR, a phrase ends with B major (B–D♯–F♯) → E minor (E–G–B). Name the cadence.', marks: 1,
            opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
            rule: 'V → I = Perfect cadence.',
            zhRule: 'E 小调 V→I 完全终止。',
          },
          {
            id: 'p5_c1b', prompt: 'In E MAJOR, a phrase ends with A major → E major (IV → I). Name the cadence.', marks: 1,
            opts: ['Plagal cadence', 'Perfect cadence', 'Imperfect cadence'], ans: 'Plagal cadence',
            rule: 'IV → I = Plagal cadence.',
            zhRule: 'E 大调 A→E 为 IV→I 变格终止。',
          },
          {
            id: 'p5_c1c', prompt: 'In A MAJOR, the EXACT same chords (A major → E major) form which cadence?', marks: 1,
            opts: ['Imperfect cadence (I → V)', 'Plagal cadence (IV → I)', 'Perfect cadence (V → I)'],
            ans: 'Imperfect cadence (I → V)',
            rule: 'In A major, A→E is I→V (Imperfect cadence).',
            zhRule: '换成 A 大调，A→E 变成 I→V 不完全终止。',
          },
        ],
      },
      {
        id: 'p5_c2', sec: 5, stem: 'Triad inversions.',
        items: [
          {
            id: 'p5_c2a', prompt: 'In E minor, identify G2 – B2 – E3 (lowest note is G2).', marks: 1,
            score: { clef: 'bass', keySig: 'G', notes: [{ keys: ['g/2', 'b/2', 'e/3'], dur: 'w' }] },
            opts: ['Ib', 'Ia', 'Ic', 'IVb'], ans: 'Ib',
            rule: 'E–G–B = I in E minor; 3rd (G) in bass → Ib.',
            zhRule: 'E 小调主和弦三音 G 在低音 = 第一转位 Ib。',
          },
          {
            id: 'p5_c2b', prompt: 'In A major, identify E3 – A3 – C♯4 (lowest note is E3).', marks: 1,
            score: { clef: 'bass', keySig: 'A', notes: [{ keys: ['e/3', 'a/3', 'c/4'], dur: 'w' }] },
            opts: ['Ic', 'Va', 'Ib', 'IVc'], ans: 'Ic',
            rule: 'A–C♯–E = I in A major; 5th (E) in bass → Ic.',
            zhRule: 'A 大调主和弦五音 E 在低音 = 第二转位 Ic。',
          },
        ],
      },
      {
        id: 'p5_c3', sec: 5, stem: 'Choosing chords in G major.',
        items: [
          {
            id: 'p5_c3a', prompt: 'In G major, melody notes C5 → B4 form a Plagal cadence. Which chord pair fits?', marks: 1,
            opts: ['IV (C–E–G) → I (G–B–D)', 'V (D–F♯–A) → I (G–B–D)', 'II (A–C–E) → V (D–F♯–A)'],
            ans: 'IV (C–E–G) → I (G–B–D)',
            rule: 'C belongs to IV and B belongs to I → IV → I Plagal.',
            zhRule: 'C 属 IV、B 属 I，配 IV→I 变格终止。',
          },
          {
            id: 'p5_c3b', prompt: 'In G major, melody notes E4 → F♯4 → G4 finish a phrase. Which 3-chord cadence fits cleanly?', marks: 1,
            opts: ['IV (or IIb) → V → I', 'I → IV → II', 'V → IV → II'], ans: 'IV (or IIb) → V → I',
            rule: 'E fits IV/II, F♯ fits V, G fits I → standard predominant → V → I Perfect cadence.',
            zhRule: 'E（IV/II）→ F♯（V）→ G（I）构成标准完全终止进行。',
          },
        ],
      },
      {
        id: 'p5_c4', sec: 5, stem: 'Four-part harmony.',
        items: [
          {
            id: 'p5_c4a', prompt: 'In E♭ major, notes from bass up are A♭2 – C3 – F3 – A♭3.', marks: 1,
            opts: ['IIb', 'IVa', 'IIa', 'Vb'], ans: 'IIb',
            rule: 'F–A♭–C = II in E♭ major; 3rd (A♭) in bass → IIb.',
            zhRule: 'F–A♭–C 为 E♭ 大调 II 级，三音 A♭ 在低音 = IIb。',
          },
          {
            id: 'p5_c4b', prompt: 'In D minor, notes from bass up are G2 – B♭2 – D3 – G3.', marks: 1,
            opts: ['IVa', 'IVb', 'IIa', 'Ia'], ans: 'IVa',
            rule: 'G–B♭–D = IV in D minor, root G in bass → IVa.',
            zhRule: 'G–B♭–D 为 D 小调原位下属和弦 IVa。',
          },
        ],
      },
      {
        id: 'p5_c5', sec: 5, stem: 'Bass-line cadential rule.',
        items: [
          {
            id: 'p5_c5a', prompt: 'In a root-position Perfect cadence (Va → Ia), the bass note moves by what interval?', marks: 1,
            opts: ['Down a Perfect 5th (or up a Perfect 4th)', 'Up a Major 2nd', 'Down a Major 3rd', 'Stays on the same note'],
            ans: 'Down a Perfect 5th (or up a Perfect 4th)',
            rule: 'Dominant root (5) to Tonic root (1) moves down a 5th or up a 4th.',
            zhRule: '原位完全终止 Va→Ia 低音固定从属音下行纯五度（或上行纯四度）至主音。',
          },
        ],
      },

      // SECTION 6: TERMS, SIGNS & INSTRUMENTS (10 = 2+2+2+2+2)
      {
        id: 'p5_t1', sec: 6, stem: 'German & French terms.',
        items: [
          {
            id: 'p5_t1a', prompt: 'What does the German term "schnell" mean?', marks: 1,
            opts: ['Fast', 'Slow', 'Calm', 'Sweet'], ans: 'Fast',
            rule: 'German: schnell = fast (Italian: allegro / presto).',
            zhRule: '德语 schnell = 快。',
          },
          {
            id: 'p5_t1b', prompt: 'What does the French term "très" mean (e.g. très lent)?', marks: 1,
            opts: ['Very', 'A little', 'Not too much', 'Gradually'], ans: 'Very',
            rule: 'French: très = very (Italian: molto; German: sehr).',
            zhRule: '法语 très = 非常（对应意大利语 molto、德语 sehr）。',
          },
        ],
      },
      {
        id: 'p5_t2', sec: 6, stem: 'Italian terms.',
        items: [
          {
            id: 'p5_t2a', prompt: 'What does "cantabile" mean?', marks: 1,
            opts: ['In a singing style', 'Heavy and forceful', 'Detached', 'Very fast'], ans: 'In a singing style',
            rule: 'Cantabile = in a singing style.',
            zhRule: 'cantabile = 如歌地。',
          },
          {
            id: 'p5_t2b', prompt: 'What does "a tempo" mean?', marks: 1,
            opts: ['Return to the original speed', 'Slow down immediately', 'Play at any speed you like', 'Play twice as fast'],
            ans: 'Return to the original speed',
            rule: 'A tempo = resume the previous main tempo (e.g. after a ritardando).',
            zhRule: 'a tempo = 恢复原速。',
          },
        ],
      },
      {
        id: 'p5_t3', sec: 6, stem: 'Notation signs & ornaments.',
        items: [
          {
            id: 'p5_t3a', prompt: 'What does "8va" placed ABOVE a passage of notes mean?', marks: 1,
            opts: ['Play one octave higher than written', 'Play one octave lower than written', 'Play eight times', 'Play softly'],
            ans: 'Play one octave higher than written',
            rule: '8va above = octave higher; 8vb (or 8va bassa) below = octave lower.',
            zhRule: '谱表上方 8va = 高八度演奏；下方 8vb = 低八度演奏。',
          },
          {
            id: 'p5_t3b', prompt: 'What does a diagonal slash through a minim stem (tremolo notation) indicate on a string instrument?', marks: 1,
            opts: ['Rapid repetition of the note', 'Pluck once', 'Grace note', 'Pause indefinitely'],
            ans: 'Rapid repetition of the note',
            rule: 'Slashes on a stem indicate measured or unmeasured rapid repetition (tremolo).',
            zhRule: '符干上的斜杠表示震音/快速重复演奏（tremolo）。',
          },
        ],
      },
      {
        id: 'p5_t4', sec: 6, stem: 'Orchestral instruments.',
        items: [
          {
            id: 'p5_t4a', prompt: 'Which of these woodwind instruments has the HIGHEST standard playing range?', marks: 1,
            opts: ['Flute', 'Oboe', 'Clarinet in B♭', 'Bassoon'], ans: 'Flute',
            rule: 'Standard woodwind quartet highest→lowest: Flute → Oboe → Clarinet → Bassoon (with Piccolo even higher).',
            zhRule: '标准木管高到低：长笛→双簧管→单簧管→大管。',
          },
          {
            id: 'p5_t4b', prompt: 'Which pair of instruments are BOTH members of the string family?', marks: 1,
            opts: ['Viola and Harp', 'Cello and Bassoon', 'Violin and Cor anglais', 'Double bass and Tuba'],
            ans: 'Viola and Harp',
            rule: 'Violin, Viola, Cello, Double bass and Harp are all string instruments.',
            zhRule: '中提琴与竖琴（Harp）均属弦乐家族。',
          },
        ],
      },
      {
        id: 'p5_t5', sec: 6, stem: 'Percussion & ensemble.',
        items: [
          {
            id: 'p5_t5a', prompt: 'Which pitched percussion instrument consists of tuned wooden bars struck with mallets?', marks: 1,
            opts: ['Xylophone (or Marimba)', 'Glockenspiel', 'Tubular bells', 'Timpani'], ans: 'Xylophone (or Marimba)',
            rule: 'Xylophone = wooden bars; Glockenspiel = metal bars; Tubular bells = metal tubes.',
            zhRule: '木琴（Xylophone）为木条；钟琴（Glockenspiel）为金属片。',
          },
          {
            id: 'p5_t5b', prompt: 'What is the standard instrumentation of a STRING QUARTET?', marks: 1,
            opts: ['2 Violins, 1 Viola, 1 Cello', '1 Violin, 1 Viola, 1 Cello, 1 Double bass', '2 Violins, 2 Cellos', '1 Violin, 1 Viola, 1 Cello, 1 Piano'],
            ans: '2 Violins, 1 Viola, 1 Cello',
            rule: 'String quartet = 2 Violins, Viola, Cello (no double bass, no piano).',
            zhRule: '标准弦乐四重奏：两把小提琴 + 一把中提琴 + 一把大提琴。',
          },
        ],
      },

      // SECTION 7: MUSIC IN CONTEXT (10 = 2+2+2+2+2)
      {
        id: 'p5_m1', sec: 7, contextScore: true, stem: 'Music in Context — Study this 8-bar Andante espressivo melody (Bars 1–8).',
        items: [
          {
            id: 'p5_m1a', prompt: 'What is the key of this 8-bar melody?', marks: 1,
            opts: ['E minor', 'G major', 'B minor', 'A minor'], ans: 'E minor',
            rule: 'One sharp (F♯) PLUS the unmistakable raised leading note D♯ in bars 4 and 7 resolving to E4 in bar 8 = E minor.',
            zhRule: '一个升号 F♯ 加上第 4、7 小节反复出现的导音 D♯ 并解决至第 8 小节 E4，确定为 E 小调。',
            mir: { type: 'play_notes', label: 'Hear Bars 1–4 (E Minor Andante)', midis: [64, 67, 71, 72, 71, 69, 67, 66, 64, 63, 71], spacing: 0.36 },
          },
          {
            id: 'p5_m1b', prompt: 'What is the HIGHEST note in the melody?', marks: 1,
            opts: ['E5 (bar 5)', 'D5 (bar 5)', 'C5 (bars 2, 5)', 'B4 (bar 1)'], ans: 'E5 (bar 5)',
            rule: 'Bar 5 beat 1 reaches E5 (4th space).',
            zhRule: '最高音在第 5 小节第 1 拍的 E5。',
          },
        ],
      },
      {
        id: 'p5_m2', sec: 7, contextScore: true, stem: 'Music in Context — Range & accidentals.',
        items: [
          {
            id: 'p5_m2a', prompt: 'What is the LOWEST note in the melody?', marks: 1,
            opts: ['D♯4 (bars 4 & 7)', 'E4 (bars 1, 3, 8)', 'F♯4 (bar 7)', 'G4 (bar 1)'], ans: 'D♯4 (bars 4 & 7)',
            rule: 'The raised leading note D♯4 (space below line 1) in bars 4 and 7 is one semitone lower than the tonic E4.',
            zhRule: '最低音是第 4、7 小节的导音 D♯4（比主音 E4 低半音）。',
          },
          {
            id: 'p5_m2b', prompt: 'Why is D natural in bar 5 (beat 2) while D is sharp in bars 4 and 7?', marks: 1,
            opts: ['Descending melodic minor uses D♮, whereas cadential leading notes use D♯', 'Bar 5 forgot the key signature', 'The piece modulated to C major'],
            ans: 'Descending melodic minor uses D♮, whereas cadential leading notes use D♯',
            rule: 'Classic minor-key behaviour: descending scale line E5–D♮5–C5–B4 uses natural D♮, while bars 4 & 7 raise D♯ for dominant harmony.',
            zhRule: '经典小调写法：第 5 小节下行旋律用自然 D♮（E–D–C–B），第 4、7 小节终止处升导音 D♯。',
          },
        ],
      },
      {
        id: 'p5_m3', sec: 7, contextScore: true, stem: 'Music in Context — Scale degrees & intervals.',
        items: [
          {
            id: 'p5_m3a', prompt: 'In bar 1, the melody outlines E4 – G4 – B4. What is the interval from E4 up to G4?', marks: 1,
            opts: ['Minor 3rd', 'Major 3rd', 'Perfect 4th', 'Diminished 3rd'], ans: 'Minor 3rd',
            rule: 'E–G = 3 semitones = Minor 3rd (the defining sound of E minor).',
            zhRule: 'E 到 G 为 3 半音小三度。',
          },
          {
            id: 'p5_m3b', prompt: 'In bar 4 beat 1, D♯4 leaps up to B4 on beat 3. What is the interval from D♯4 up to B4?', marks: 1,
            opts: ['Minor 6th', 'Major 6th', 'Augmented 5th', 'Perfect 5th'], ans: 'Minor 6th',
            rule: 'D–B = 6th; D–B is Major 6th (9 st), raising D to D♯ shrinks it to 8 st → Minor 6th.',
            zhRule: 'D 到 B 为大六度，下方音升为 D♯ 后缩窄成小六度（8 半音）。',
          },
        ],
      },
      {
        id: 'p5_m4', sec: 7, contextScore: true, stem: 'Music in Context — Expression & cadences.',
        items: [
          {
            id: 'p5_m4a', prompt: 'What does "Andante espressivo" mean?', marks: 1,
            opts: ['At a walking pace, expressively', 'Very fast and lightly', 'Slow and detached', 'Loud and dramatic'],
            ans: 'At a walking pace, expressively',
            rule: 'Andante = at a walking pace; espressivo = expressively.',
            zhRule: 'Andante espressivo = 行板、富有表情地。',
          },
          {
            id: 'p5_m4b', prompt: 'Bar 4 rests on D♯4 (3rd of B major = V) in the middle of the piece, while Bar 7–8 moves D♯4 → E4 (V → I). Name the cadence at Bar 4 and Bar 8.', marks: 1,
            opts: ['Bar 4: Imperfect · Bar 8: Perfect', 'Bar 4: Perfect · Bar 8: Plagal', 'Bar 4: Plagal · Bar 8: Imperfect'],
            ans: 'Bar 4: Imperfect · Bar 8: Perfect',
            rule: 'Mid-phrase half close on V (bar 4) = Imperfect; final V → I close onto E (bar 8) = Perfect.',
            zhRule: '第 4 小节半终止停在 V（不完全终止），第 8 小节 V→I 结束（完全终止）。',
          },
        ],
      },
      {
        id: 'p5_m5', sec: 7, contextScore: true, stem: 'Music in Context — Instruments & rhythm.',
        items: [
          {
            id: 'p5_m5a', prompt: 'Which orchestral string instrument could play this exact melody at written pitch in Treble clef?', marks: 1,
            opts: ['Violin', 'Viola', 'Cello', 'Double bass'], ans: 'Violin',
            rule: 'Violin reads Treble clef and fits D♯4–E5 comfortably.',
            zhRule: '小提琴读高音谱号，完全覆盖 D♯4–E5。',
          },
          {
            id: 'p5_m5b', prompt: 'In bar 3, the rhythm is: crotchet + two beamed quavers + crotchet. Does it sum to exactly 3 crotchet beats?', marks: 1,
            opts: ['True (1 + 0.5 + 0.5 + 1 = 3)', 'False'], ans: 'True (1 + 0.5 + 0.5 + 1 = 3)',
            rule: '1 + 1 + 1 = 3 crotchet beats cleanly in 3/4.',
            zhRule: '1 + (0.5+0.5) + 1 = 3 拍，完全准确。',
          },
        ],
      },
    ],
  };
})();
