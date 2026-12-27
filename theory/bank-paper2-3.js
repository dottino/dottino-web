/* Dottino · ABRSM Grade 5 Music Theory · Mastery Pack Papers #2 & #3
   Each paper strictly matches the official 75-mark ABRSM Grade 5 online exam syllabus:
   Sec 1 Rhythm (10) · Sec 2 Pitch (10) · Sec 3 Keys & Scales (15) · Sec 4 Intervals (10)
   Sec 5 Chords (10) · Sec 6 Terms/Signs/Instruments (10) · Sec 7 Music in Context (10) */
(function () {
  window.TheoryPapers = window.TheoryPapers || {};

  // =========================================================================
  // PAPER #2 (37 Groups = 75 Exact Marks · Context Score: D Major 4/4 Moderato)
  // =========================================================================
  const P2_CTX_1 = {
    clef: 'treble', keySig: 'D', timeSig: '4/4', scale: 1.12, barWidth: 170,
    bars: [
      { notes: [{ keys: ['d/5'], dur: 'q' }, { keys: ['f/5'], dur: '8' }, { keys: ['e/5'], dur: '8' }, { keys: ['d/5'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }], beams: [[1, 2]] },
      { notes: [{ keys: ['b/4'], dur: 'h' }, { keys: ['a/4'], dur: 'h' }] },
      { notes: [{ keys: ['g/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
      { notes: [{ keys: ['b/4'], dur: 'h', dots: 1 }, { keys: ['a/4'], dur: 'q' }] },
    ],
  };
  const P2_CTX_2 = {
    clef: 'treble', keySig: 'D', scale: 1.12, barWidth: 170, endBar: 'final',
    bars: [
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['f/5'], dur: 'q' }, { keys: ['e/5'], dur: 'q' }] },
      { notes: [{ keys: ['g/5'], dur: 'h' }, { keys: ['f/5'], dur: 'q' }, { keys: ['e/5'], dur: 'q' }] },
      { notes: [{ keys: ['d/5'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['c/5'], dur: 'h' }] },
      { notes: [{ keys: ['d/5'], dur: 'w' }] },
    ],
  };

  window.TheoryPapers.paper2 = {
    id: 'paper2',
    num: 2,
    title: 'Paper #2 · Standard Mock',
    subtitle: 'D Major Context · A Clarinet · 5♭ / 4♯ · Compound & Minor Chords',
    paid: true,
    contextLabel: 'Bars 1–4 · Moderato (D Major)',
    contextScore: P2_CTX_1,
    contextScore2: P2_CTX_2,
    GROUPS: [
      // SECTION 1: RHYTHM (10 = 3+1+2+1+3)
      {
        id: 'p2_r1', sec: 1, stem: 'Identify the exact time signature for each of these three bars.',
        items: [
          {
            id: 'p2_r1a', prompt: 'Bar A (five quaver beats grouped 3 + 2)', marks: 1,
            score: { clef: 'treble', notes: [
              { keys: ['c/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['c/5'], dur: '8' },
              { keys: ['c/5'], dur: '8' }, { keys: ['c/5'], dur: '8' },
            ], beams: [[0, 2], [3, 4]] },
            opts: ['5/8', '5/4', '6/8', '3/4'], ans: '5/8',
            rule: 'Five quavers grouped 3 + 2 make irregular time 5/8.',
            zhRule: '全小节 5 个八分音符按 3+2 分组，为 5/8 不规则拍。',
            mir: { type: 'rhythm_audio', label: 'Hear 5/8 (3+2) pulse', durs: [1, 1, 1, 1, 1], accents: [1, 0, 0, 1, 0] },
          },
          {
            id: 'p2_r1b', prompt: 'Bar B (three minim beats)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['b/4'], dur: 'h' }, { keys: ['b/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['b/4'], dur: 'h' }] },
            opts: ['3/2', '6/4', '3/4', '4/4'], ans: '3/2',
            rule: 'Minim + (2 crotchets = minim) + minim = 3 minim beats = 3/2 (simple triple time).',
            zhRule: '三个二分音符大拍合计 3/2 拍（注意不是 6/4 复二拍）。',
          },
          {
            id: 'p2_r1c', prompt: 'Bar C (four dotted-crotchet beats)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['a/4'], dur: 'q', dots: 1 }, { keys: ['a/4'], dur: 'q', dots: 1 }, { keys: ['a/4'], dur: 'q', dots: 1 }, { keys: ['a/4'], dur: 'q', dots: 1 }] },
            opts: ['12/8', '4/4', '9/8', '6/4'], ans: '12/8',
            rule: 'Four dotted-crotchet beats (= 12 quavers) = 12/8, compound quadruple time.',
            zhRule: '四个附点四分音符构成复四拍 12/8。',
          },
        ],
      },
      {
        id: 'p2_r2', sec: 1, stem: 'Simple and compound time equivalence.',
        items: [
          {
            id: 'p2_r2a', prompt: 'A bar in 3/4 contains three crotchets, the second beat divided into a quaver triplet. Which compound time signature gives the same rhythmic effect without triplets?', marks: 1,
            opts: ['9/8', '6/8', '12/8', '3/8'], ans: '9/8',
            rule: 'Simple triple (3/4) converts directly to compound triple (9/8); each crotchet becomes a dotted crotchet.',
            zhRule: '单三拍 3/4 对应复三拍 9/8，原来的三连音在 9/8 里写为正常 3 个八分音符。',
          },
        ],
      },
      {
        id: 'p2_r3', sec: 1, stem: 'Beaming & rhythmic grouping accuracy.',
        items: [
          {
            id: 'p2_r3a', prompt: 'In 4/4 time, four quavers occupy beats 2 and 3 and are all beamed together as one group of four. Is this beaming correct?', marks: 1,
            score: { clef: 'treble', timeSig: '4/4', notes: [
              { keys: ['g/4'], dur: 'q' },
              { keys: ['g/4'], dur: '8' }, { keys: ['g/4'], dur: '8' }, { keys: ['g/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
              { keys: ['g/4'], dur: 'q' },
            ], beams: [[1, 4]] },
            opts: ['False — never beam across the middle of a 4/4 bar (between beats 2 and 3)', 'True — four quavers should always be beamed together'],
            ans: 'False — never beam across the middle of a 4/4 bar (between beats 2 and 3)',
            rule: 'In 4/4, keep the midpoint between beat 2 and beat 3 visible: beam beat 2 separately from beat 3.',
            zhRule: '4/4 拍铁律：第 2 拍与第 3 拍之间的中线必须清晰断开，绝不可跨中线连四根符尾。',
          },
          {
            id: 'p2_r3b', prompt: 'In 7/4 time (grouped 4 + 3), a bar has a semibreve followed by a dotted minim. Is this bar complete?', marks: 1,
            opts: ['True — 4 + 3 = 7 crotchet beats', 'False — it has 6 beats', 'False — it has 8 beats'],
            ans: 'True — 4 + 3 = 7 crotchet beats',
            rule: 'Semibreve (4 crotchets) + dotted minim (3 crotchets) = 7 crotchets = complete 7/4 bar.',
            zhRule: '全音符（4 拍）+ 附点二分音符（3 拍）= 7 拍，完全吻合 7/4。',
          },
        ],
      },
      {
        id: 'p2_r4', sec: 1, stem: 'Irregular note divisions (quintuplets).',
        items: [
          {
            id: 'p2_r4a', prompt: 'In 4/4 time, a quintuplet of five semiquavers fits into the time of how many normal semiquavers?', marks: 1,
            opts: ['4 normal semiquavers (one crotchet beat)', '5 normal semiquavers', '3 normal semiquavers', '6 normal semiquavers'],
            ans: '4 normal semiquavers (one crotchet beat)',
            rule: 'In simple time, a quintuplet (5) replaces 4 notes of the same value (= 1 crotchet beat).',
            zhRule: '单拍子中，五连音（5 个十六分音符）取代 4 个正常十六分音符（即 1 个四分拍）。',
          },
        ],
      },
      {
        id: 'p2_r5', sec: 1, stem: 'Completing bars with correctly grouped rests.',
        items: [
          {
            id: 'p2_r5a', prompt: 'In 4/4 time, beats 1 and 2 are silent, and beats 3 and 4 have two crotchets. What single rest should fill beats 1 & 2?', marks: 1,
            opts: ['One minim rest', 'Two separate crotchet rests', 'One dotted minim rest', 'One semibreve rest'],
            ans: 'One minim rest',
            rule: 'In 4/4, beats 1–2 (first half) or beats 3–4 (second half) ARE grouped as a single minim rest — never beats 2–3.',
            zhRule: '4/4 拍前半小节（1–2 拍）或后半小节（3–4 拍）可用单个二分休止符；只有 2–3 拍禁止合并。',
          },
          {
            id: 'p2_r5b', prompt: 'In 6/8 time, the entire bar is silent. Which rest is ALWAYS used for a whole silent bar in 6/8?', marks: 1,
            opts: ['A semibreve (whole-bar) rest', 'A dotted minim rest', 'Two dotted crotchet rests', 'Six quaver rests'],
            ans: 'A semibreve (whole-bar) rest',
            rule: 'A whole silent bar in virtually any time signature (except 4/2) uses a semibreve rest.',
            zhRule: '除 4/2 外，任何拍号的整小节休止统一使用全休止符（semibreve rest）。',
            bassoTrap: 'rest',
          },
          {
            id: 'p2_r5c', prompt: 'In 3/8 time, beat 1 has a quaver; beats 2 and 3 are silent. Which rests complete the bar?', marks: 1,
            opts: ['Two separate quaver rests', 'One crotchet rest', 'One dotted quaver rest', 'One minim rest'],
            ans: 'Two separate quaver rests',
            rule: 'In 3/8 (simple triple), avoid merging beats 2 & 3 into a single crotchet rest — write two quaver rests.',
            zhRule: '3/8 与 3/4 规则一致：第 2、3 拍休止写两个独立八分休止符，避免合并。',
          },
        ],
      },

      // SECTION 2: PITCH (10 = 1+1+3+2+3)
      {
        id: 'p2_p1', sec: 2, stem: 'Alto clef pitch reading.',
        items: [
          {
            id: 'p2_p1a', prompt: 'Name this note in Alto clef.', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['eb/3'], dur: 'w' }] },
            opts: ['E♭3', 'G♭3', 'C♭4', 'A♭3'], ans: 'E♭3',
            rule: 'Alto clef line 3 = C4 → line 2 = A3 → line 1 = F3 → space below line 1 = E3 → E♭3.',
            zhRule: '中音三线 C4，二线 A3，一线 F3，下加一间即 E3（加降号为 E♭3）。',
            mir: { type: 'play_notes', label: 'Hear E♭3 on piano', midis: [51] },
          },
        ],
      },
      {
        id: 'p2_p2', sec: 2, stem: 'Tenor clef pitch reading.',
        items: [
          {
            id: 'p2_p2a', prompt: 'Name this note in Tenor clef.', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['g#/4'], dur: 'w' }] },
            opts: ['G♯4', 'E♯4', 'B♯4', 'F♯4'], ans: 'G♯4',
            rule: 'Tenor clef line 4 = C4 → line 5 = E4 → space above line 5 = F4 → 1st ledger line above = G4 → G♯4.',
            zhRule: '次中音四线 C4，五线 E4，上加一间 F4，上加一线即 G4 → G♯4。',
          },
        ],
      },
      {
        id: 'p2_p3', sec: 2, stem: 'Transposition: Clarinet in A (sounds a MINOR 3rd LOWER than written). Find the SOUNDING pitch of each written note.',
        items: [
          {
            id: 'p2_p3a', prompt: 'Written C5 for Clarinet in A sounds as:', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['c/5'], dur: 'q' }, { keys: ['e/5'], dur: 'q' }, { keys: ['g/5'], dur: 'h' }] },
            opts: ['A4', 'E♭5', 'A♭4', 'B♭4'], ans: 'A4',
            rule: 'Clarinet in A sounds a Minor 3rd (3 semitones, 3 letters down) LOWER than written: C5 → A4.',
            zhRule: 'A 调单簧管实音比记谱低小三度（3 个半音）：C5 向下小三度 = A4。',
            bassoTrap: 'transpose',
            mir: { type: 'play_notes', label: 'Hear Written (C5–E5–G5) vs Sounding (A4–C♯5–E5)', midis: [72, 76, 79, 69, 73, 76], spacing: 0.36 },
          },
          {
            id: 'p2_p3b', prompt: 'Written E5 for Clarinet in A sounds as:', marks: 1,
            opts: ['C♯5', 'C♮5', 'D♭5', 'G5'], ans: 'C♯5',
            rule: 'E5 down a Minor 3rd = C♯5 (letter 3rd below E is C; 3 semitones down from E is C♯, NOT D♭!).',
            zhRule: 'E 向下三度字母必须是 C，降 3 半音得 C♯5（绝不能写等音 D♭5）。',
          },
          {
            id: 'p2_p3c', prompt: 'Written G5 for Clarinet in A sounds as:', marks: 1,
            opts: ['E5', 'E♭5', 'B♭5', 'F5'], ans: 'E5',
            rule: 'G5 down a Minor 3rd (3 semitones) = E5.',
            zhRule: 'G5 向下小三度（3 个半音）= E5。',
          },
        ],
      },
      {
        id: 'p2_p4', sec: 2, stem: 'Cross-clef same-pitch rewriting.',
        items: [
          {
            id: 'p2_p4a', prompt: 'G4 on the 2nd line of Treble clef sits where in Alto clef at the exact same pitch?', marks: 1,
            opts: ['Top (5th) line of Alto clef', '4th line of Alto clef', '3rd line of Alto clef', '1st ledger line above Alto clef'],
            ans: 'Top (5th) line of Alto clef',
            rule: 'Alto clef line 3 = C4, line 4 = E4, line 5 = G4 — identical to Treble line 2.',
            zhRule: '中音谱表三线 C4、四线 E4、五线 G4，与高音二线 G4 完全同音高。',
          },
          {
            id: 'p2_p4b', prompt: 'True or False: D4 in the 3rd space of Alto clef sounds at the exact same pitch as D4 in the 4th space of Tenor clef.', marks: 1,
            opts: ['True — both are D4', 'False — they are a 3rd apart'], ans: 'True — both are D4',
            rule: 'Alto line 3 = C4 so space 3 = D4; Tenor line 4 = C4 so space 4 = D4.',
            zhRule: '中音三线上方（第 3 间）和次中音四线上方（第 4 间）都是 D4。',
          },
        ],
      },
      {
        id: 'p2_p5', sec: 2, stem: 'Reverse transposition (Sounding → Written) & enharmonics.',
        items: [
          {
            id: 'p2_p5a', prompt: 'You want a Trumpet in B♭ to SOUND a concert B♭4. What note must you WRITE in the trumpet part?', marks: 1,
            opts: ['C5 (up a Major 2nd)', 'A♭4 (down a Major 2nd)', 'B♭4 (no change)', 'C♯5'], ans: 'C5 (up a Major 2nd)',
            rule: 'Sounding → Written moves UP: B♭4 up a Major 2nd = C5.',
            zhRule: '实音写记谱要“往上移”：B♭4 向上大二度 = 记谱 C5。',
            bassoTrap: 'transpose',
          },
          {
            id: 'p2_p5b', prompt: 'Which note is enharmonically equivalent to F♭4?', marks: 1,
            opts: ['E4', 'E♭4', 'G♭4', 'D♯4'], ans: 'E4',
            rule: 'F lowered by one semitone lands on E4.',
            zhRule: 'F 降半音即 E4。',
          },
          {
            id: 'p2_p5c', prompt: 'Which note is enharmonically equivalent to B♯3?', marks: 1,
            opts: ['C4', 'C3', 'C♯4', 'A𝄪3'], ans: 'C4',
            rule: 'Raising B3 by a semitone crosses the octave boundary into Middle C (C4).',
            zhRule: 'B3 升半音跨入下一个八度，即中央 C4。',
          },
        ],
      },

      // SECTION 3: KEYS & SCALES (15 = 1+1+3+2+3+2+3)
      {
        id: 'p2_k1', sec: 3, stem: 'Key signature identification (flat keys).',
        items: [
          {
            id: 'p2_k1a', prompt: 'Which MAJOR key has 5 flats (B♭ E♭ A♭ D♭ G♭) in Tenor clef?', marks: 1,
            score: { clef: 'tenor', keySig: 'Db', notes: [{ keys: ['d/4'], dur: 'w' }] },
            opts: ['D♭ major', 'G♭ major', 'A♭ major', 'B♭ major'], ans: 'D♭ major',
            rule: 'Second-to-last flat rule: B♭ E♭ A♭ [D♭] G♭ → D♭ major.',
            zhRule: '降号调倒数第二个降号即大调名：倒数第二为 D♭，故为 D♭ 大调。',
          },
        ],
      },
      {
        id: 'p2_k2', sec: 3, stem: 'Key signature identification (sharp minor keys).',
        items: [
          {
            id: 'p2_k2a', prompt: 'Which MINOR key has 4 sharps (F♯ C♯ G♯ D♯) in Bass clef?', marks: 1,
            score: { clef: 'bass', keySig: 'E', notes: [{ keys: ['c/3'], dur: 'w' }] },
            opts: ['C♯ minor', 'E minor', 'G♯ minor', 'F♯ minor'], ans: 'C♯ minor',
            rule: '4 sharps = E major; down 3 semitones → relative minor C♯ minor.',
            zhRule: '4 个升号大调为 E 大调，向下小三度得关系小调 C♯ 小调。',
          },
        ],
      },
      {
        id: 'p2_k3', sec: 3, stem: 'Identify the key of each melody from its accidentals.',
        items: [
          {
            id: 'p2_k3a', prompt: 'Uses F♯, C♯ and a prominent A♯ resolving up to B.', marks: 1,
            score: { clef: 'treble', notes: [
              { keys: ['b/4'], dur: 'q' }, { keys: ['d/5'], dur: 'q' }, { keys: ['f#/5'], dur: 'q' }, { keys: ['a#/4'], dur: 'q' }, { keys: ['b/4'], dur: 'h' },
            ] },
            opts: ['B minor', 'D major', 'F♯ minor', 'G major'], ans: 'B minor',
            rule: 'F♯ + C♯ (2 sharps) plus raised 7th A♯ → B clearly confirms B minor.',
            zhRule: '2 升号加升高导音 A♯ 解决至 B，确定为 B 小调。',
            mir: { type: 'play_notes', label: 'Hear B minor motif with A♯', midis: [71, 74, 78, 70, 71] },
          },
          {
            id: 'p2_k3b', prompt: 'Uses B♭, E♭, A♭, D♭ and a raised E♮ resolving to F.', marks: 1,
            score: { clef: 'treble', notes: [
              { keys: ['f/4'], dur: 'q' }, { keys: ['ab/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['en/4'], dur: 'q' }, { keys: ['f/4'], dur: 'h' },
            ] },
            opts: ['F minor', 'A♭ major', 'C minor', 'B♭ minor'], ans: 'F minor',
            rule: '4 flats plus raised 7th E♮ resolving to F = F minor.',
            zhRule: '4 降号加还原第七级 E♮ 倾倒至 F，为 F 小调。',
          },
          {
            id: 'p2_k3c', prompt: 'Uses F♯, C♯, G♯, D♯, A♯ and outlines B – D♯ – F♯ – B with no A𝄪.', marks: 1,
            opts: ['B major', 'G♯ minor', 'E major', 'F♯ major'], ans: 'B major',
            rule: '5 sharps outlining the B major triad with no F𝄪 leading note = B major.',
            zhRule: '5 升号且主三和弦清晰为 B–D♯–F♯、无 G♯ 小调导音 F𝄪，故为 B 大调。',
          },
        ],
      },
      {
        id: 'p2_k4', sec: 3, stem: 'Relative major and minor pairs.',
        items: [
          {
            id: 'p2_k4a', prompt: 'What is the relative MINOR of B major (5 sharps)?', marks: 1,
            opts: ['G♯ minor', 'G minor', 'D♯ minor', 'C♯ minor'], ans: 'G♯ minor',
            rule: 'B down a minor 3rd (3 semitones) = G♯ minor.',
            zhRule: 'B 向下小三度 = G♯ 小调（5 升号）。',
          },
          {
            id: 'p2_k4b', prompt: 'What is the relative MAJOR of B♭ minor (5 flats)?', marks: 1,
            opts: ['D♭ major', 'G♭ major', 'A♭ major', 'D major'], ans: 'D♭ major',
            rule: 'B♭ up a minor 3rd (3 semitones) = D♭ major.',
            zhRule: 'B♭ 向上小三度 = D♭ 大调（5 降号）。',
          },
        ],
      },
      {
        id: 'p2_k5', sec: 3, stem: 'Minor scale construction & chromatic rules.',
        items: [
          {
            id: 'p2_k5a', prompt: 'C melodic minor ASCENDING (without key signature): which pair of notes belongs on degrees 6 and 7?', marks: 1,
            score: { clef: 'treble', notes: [
              { keys: ['c/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['eb/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' },
              { keys: ['g/4'], dur: 'q' }, { keys: ['an/4'], dur: 'q', color: '#1E7F5C' }, { keys: ['bn/4'], dur: 'q', color: '#1E7F5C' }, { keys: ['c/5'], dur: 'q' },
            ] },
            opts: ['A♮ and B♮', 'A♭ and B♮', 'A♭ and B♭', 'A♯ and B♯'], ans: 'A♮ and B♮',
            rule: 'C minor has B♭, E♭, A♭; melodic minor ascending raises both 6th (A♭→A♮) and 7th (B♭→B♮).',
            zhRule: 'C 小调原本降 A、B，旋律小调上行升高第 6、7 级变为 A♮ 与 B♮。',
            mir: { type: 'play_notes', label: 'Hear C melodic minor ascending', midis: [60, 62, 63, 65, 67, 69, 71, 72], spacing: 0.28 },
          },
          {
            id: 'p2_k5b', prompt: 'E♭ harmonic minor ascending: which accidental is needed on the 7th degree (D)?', marks: 1,
            opts: ['D♮ (natural)', 'D♯ (sharp)', 'D♭ (flat)', 'D𝄪 (double sharp)'], ans: 'D♮ (natural)',
            rule: 'E♭ minor has 6 flats (including D♭); raising D♭ by a semitone gives D♮.',
            zhRule: 'E♭ 小调 6 个降号包含 D♭，升高第七级即将 D♭ 还原为 D♮。',
          },
          {
            id: 'p2_k5c', prompt: 'In a chromatic scale starting on C, which of these 3-note spellings breaks the ABRSM notation rule?', marks: 1,
            opts: ['A♭ – A♮ – A♯', 'G – G♯ – A', 'C – D♭ – D♮', 'E – F – F♯'], ans: 'A♭ – A♮ – A♯',
            rule: 'The letter A appears 3 times in a row — strictly forbidden in ABRSM chromatic scale notation.',
            zhRule: '字母 A 连续出现三次，违反英皇半音阶记谱规范。',
          },
        ],
      },
      {
        id: 'p2_k6', sec: 3, stem: 'Technical names of scale degrees.',
        items: [
          {
            id: 'p2_k6a', prompt: 'In A major, what is the technical name of F♯ (6th degree)?', marks: 1,
            opts: ['Submediant', 'Subdominant', 'Mediant', 'Supertonic'], ans: 'Submediant',
            rule: '6th degree = Submediant (3rd below the upper tonic).',
            zhRule: '第 6 级 = Submediant（下中音）。',
          },
          {
            id: 'p2_k6b', prompt: 'In B♭ major, what is the technical name of C (2nd degree)?', marks: 1,
            opts: ['Supertonic', 'Mediant', 'Dominant', 'Leading note'], ans: 'Supertonic',
            rule: '2nd degree (one step above Tonic) = Supertonic.',
            zhRule: '第 2 级 = Supertonic（上主音）。',
          },
        ],
      },
      {
        id: 'p2_k7', sec: 3, stem: 'Key signature details & enharmonic keys.',
        items: [
          {
            id: 'p2_k7a', prompt: 'Which major key is enharmonically equivalent to F♯ major (6 sharps)?', marks: 1,
            opts: ['G♭ major (6 flats)', 'D♭ major (5 flats)', 'C♭ major (7 flats)', 'B major (5 sharps)'], ans: 'G♭ major (6 flats)',
            rule: 'F♯ major (6♯) and G♭ major (6♭) sound identical on the piano.',
            zhRule: 'F♯ 大调（6 升）与 G♭ 大调（6 降）互为等音调。',
          },
          {
            id: 'p2_k7b', prompt: 'In D♯ harmonic minor (6 sharps), what is the raised 7th degree?', marks: 1,
            opts: ['C𝄪 (double sharp)', 'C♯ (single sharp)', 'C♮ (natural)', 'D♮'], ans: 'C𝄪 (double sharp)',
            rule: 'D♯ minor already has C♯ in its 6-sharp key signature; raising C♯ a semitone produces C𝄪.',
            zhRule: 'D♯ 小调调号已带 C♯，升高第七级必写重升 C𝄪。',
          },
          {
            id: 'p2_k7c', prompt: 'What is the 4th sharp added in standard sharp key-signature order?', marks: 1,
            opts: ['D♯', 'G♯', 'A♯', 'C♯'], ans: 'D♯',
            rule: 'Sharp order: 1 F♯, 2 C♯, 3 G♯, 4 D♯, 5 A♯, 6 E♯.',
            zhRule: '升号顺序 F C G D A E B，第 4 个是 D♯。',
          },
        ],
      },

      // SECTION 4: INTERVALS (10 = 2+2+2+2+2)
      {
        id: 'p2_i1', sec: 4, stem: 'Simple intervals with accidentals.',
        items: [
          {
            id: 'p2_i1a', prompt: 'Treble clef: D4 up to G♯4', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['d/4'], dur: 'w' }, { keys: ['g#/4'], dur: 'w' }] },
            opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Minor 5th'], ans: 'Augmented 4th',
            rule: 'D–E–F–G = 4th. D–G is Perfect 4th (5 st); G♯ stretches it to 6 st → Augmented 4th.',
            zhRule: 'D 到 G 是四度，G♯ 比纯四度多半音即增四度。',
            bassoTrap: 'enharmonic',
            mir: { type: 'play_interval', label: 'Hear D4–G♯4 (Augmented 4th)', m1: 62, m2: 68 },
          },
          {
            id: 'p2_i1b', prompt: 'Bass clef: B2 up to F3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['b/2'], dur: 'w' }, { keys: ['f/3'], dur: 'w' }] },
            opts: ['Diminished 5th', 'Perfect 5th', 'Augmented 4th', 'Minor 5th'], ans: 'Diminished 5th',
            rule: 'B–C–D–E–F = 5th. B–F♯ is Perfect 5th (7 st); B–F♮ is 6 st → Diminished 5th.',
            zhRule: 'B 到 F 为五度，纯五度应是 B–F♯，现为 F♮ 少半音即减五度。',
          },
        ],
      },
      {
        id: 'p2_i2', sec: 4, stem: 'Intervals in Alto and Tenor clefs.',
        items: [
          {
            id: 'p2_i2a', prompt: 'Alto clef: C4 up to A♭4', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['c/4'], dur: 'w' }, { keys: ['ab/4'], dur: 'w' }] },
            opts: ['Minor 6th', 'Major 6th', 'Augmented 5th', 'Diminished 6th'], ans: 'Minor 6th',
            rule: 'C–A is Major 6th (9 st); A♭ shrinks it to 8 st → Minor 6th.',
            zhRule: 'C 到 A♭ 为 8 个半音六度 = 小六度。',
          },
          {
            id: 'p2_i2b', prompt: 'Tenor clef: F3 up to D♯4', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['f/3'], dur: 'w' }, { keys: ['d#/4'], dur: 'w' }] },
            opts: ['Augmented 6th', 'Minor 7th', 'Major 6th', 'Diminished 7th'], ans: 'Augmented 6th',
            rule: 'F–D is Major 6th (9 st); D♯ adds 1 semitone → Augmented 6th (not Minor 7th, which would be F–E♭).',
            zhRule: 'F 到 D 为大六度，D♯ 再扩半音为增六度（字母为 6 度不可写作小七度）。',
          },
        ],
      },
      {
        id: 'p2_i3', sec: 4, stem: 'Compound intervals.',
        items: [
          {
            id: 'p2_i3a', prompt: 'Bass clef: D3 up to F4', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['d/3'], dur: 'w' }, { keys: ['f/4'], dur: 'w' }] },
            opts: ['Minor 10th', 'Minor 3rd', 'Major 10th', 'Minor 11th'], ans: 'Minor 10th',
            rule: 'D3–F3 = Minor 3rd; add an octave (+7) → Minor 10th (15 semitones).',
            zhRule: 'D 到 F 是小三度，跨八度 +7 = 小十度。',
            bassoTrap: 'compound',
            mir: { type: 'compound_octave', label: 'Hear Minor 3rd vs Minor 10th', base: 50, simple: 53, compound: 65 },
          },
          {
            id: 'p2_i3b', prompt: 'E3 up to B4', marks: 1,
            opts: ['Perfect 12th', 'Perfect 5th', 'Perfect 11th', 'Major 12th'], ans: 'Perfect 12th',
            rule: 'E–B = Perfect 5th; add an octave (+7) → Perfect 12th (19 semitones).',
            zhRule: 'E 到 B 为纯五度，加八度（+7）= 纯十二度。',
          },
        ],
      },
      {
        id: 'p2_i4', sec: 4, stem: 'Compound intervals with accidentals.',
        items: [
          {
            id: 'p2_i4a', prompt: 'G3 up to A♭4', marks: 1,
            opts: ['Minor 9th', 'Major 9th', 'Minor 2nd', 'Augmented 8th'], ans: 'Minor 9th',
            rule: 'G–A♭ = Minor 2nd; +7 = Minor 9th (13 semitones).',
            zhRule: 'G 到 A♭ 为小二度，加八度 = 小九度。',
          },
          {
            id: 'p2_i4b', prompt: 'F3 up to C♯5', marks: 1,
            opts: ['Augmented 12th', 'Minor 13th', 'Perfect 12th', 'Augmented 5th'], ans: 'Augmented 12th',
            rule: 'F–C♯ = Augmented 5th; +7 = Augmented 12th (20 semitones).',
            zhRule: 'F 到 C♯ 是增五度，加八度（+7）= 增十二度。',
          },
        ],
      },
      {
        id: 'p2_i5', sec: 4, stem: 'Interval construction.',
        items: [
          {
            id: 'p2_i5a', prompt: 'Which note lies a DIMINISHED 4th above C♯4?', marks: 1,
            opts: ['F♮4', 'E♯4', 'F♯4', 'F♭4'], ans: 'F♮4',
            rule: '4th above C is F. C♯–F♯ = Perfect 4th (5 st); lowering to F♮ gives 4 semitones → Diminished 4th.',
            zhRule: 'C 向上四度字母是 F；C♯ 到 F♯ 为纯四度，降成 F♮ 即减四度（虽与大三度同音，字母必须是 F）。',
          },
          {
            id: 'p2_i5b', prompt: 'Which note lies a MAJOR 13th above C3?', marks: 1,
            opts: ['A4', 'A♭4', 'A3', 'B4'], ans: 'A4',
            rule: 'Major 6th above C3 is A3; add an octave → A4.',
            zhRule: 'C3 向上大六度是 A3，再加八度即大十三度 A4。',
          },
        ],
      },

      // SECTION 5: CHORDS (10 = 3+2+2+2+1)
      {
        id: 'p2_c1', sec: 5, stem: 'Cadences in minor and major keys.',
        items: [
          {
            id: 'p2_c1a', prompt: 'In A MINOR, a phrase ends with E major (E–G♯–B) → A minor (A–C–E). Name the cadence.', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['e/4', 'g#/4', 'b/4'], dur: 'h' }, { keys: ['e/4', 'a/4', 'c/5'], dur: 'h' }] },
            opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
            rule: 'In A minor, E major (with raised G♯) is V and A minor is I → V → I Perfect cadence.',
            zhRule: 'A 小调中 E 大三和弦（带导音 G♯）为属和弦 V，解决至主和弦 I，为完全终止。',
            mir: { type: 'play_prog', label: 'Hear A minor Perfect cadence (V → I)', chords: [[45, 57, 60, 64], [40, 56, 59, 64], [45, 57, 60, 64]] },
          },
          {
            id: 'p2_c1b', prompt: 'In D MAJOR, a phrase ends with G major → D major (IV → I). Name the cadence.', marks: 1,
            opts: ['Plagal cadence', 'Perfect cadence', 'Imperfect cadence'], ans: 'Plagal cadence',
            rule: 'In D major, G is IV and D is I → IV → I Plagal cadence.',
            zhRule: 'D 大调中 G→D 为 IV→I，变格终止（Plagal）。',
            mir: { type: 'play_prog', label: 'Hear D major Plagal cadence (IV → I)', chords: [[50, 57, 62, 66], [43, 55, 59, 62], [50, 57, 62, 66]] },
          },
          {
            id: 'p2_c1c', prompt: 'In G MAJOR, a phrase ends with A minor → D major (II → V). Name the cadence.', marks: 1,
            opts: ['Imperfect cadence', 'Perfect cadence', 'Plagal cadence'], ans: 'Imperfect cadence',
            rule: 'Any cadence finishing on chord V (here II → V in G major) is an Imperfect cadence.',
            zhRule: '任何停在属和弦 V 上的终止（此处 II→V）均为不完全终止。',
          },
        ],
      },
      {
        id: 'p2_c2', sec: 5, stem: 'Triad inversions.',
        items: [
          {
            id: 'p2_c2a', prompt: 'In F major, identify E3 – G3 – C4 (lowest note is E3).', marks: 1,
            score: { clef: 'bass', keySig: 'F', notes: [{ keys: ['e/3', 'g/3', 'c/4'], dur: 'w' }] },
            opts: ['Vb', 'Va', 'Vc', 'Ib'], ans: 'Vb',
            rule: 'In F major, C–E–G is V. The 3rd (E) is in the bass → 1st inversion = Vb.',
            zhRule: 'F 大调属和弦 V 为 C–E–G，三音 E 在低音即第一转位 Vb。',
          },
          {
            id: 'p2_c2b', prompt: 'In D major, identify D3 – G3 – B3 (lowest note is D3).', marks: 1,
            score: { clef: 'bass', keySig: 'D', notes: [{ keys: ['d/3', 'g/3', 'b/3'], dur: 'w' }] },
            opts: ['IVc', 'Ia', 'IVb', 'IIc'], ans: 'IVc',
            rule: 'Notes G–B–D = IV in D major; the 5th (D) is in the bass → 2nd inversion = IVc.',
            zhRule: '构成音 G–B–D 为 D 大调 IV 级，五音 D 在低音即第二转位 IVc。',
          },
        ],
      },
      {
        id: 'p2_c3', sec: 5, stem: 'Choosing chords (I, II, IV, V) in B♭ major.',
        items: [
          {
            id: 'p2_c3a', prompt: 'In B♭ major, a Perfect cadence closes with melody notes A4 → B♭4. Which chords fit?', marks: 1,
            opts: ['V (F–A–C) → I (B♭–D–F)', 'IV (E♭–G–B♭) → I (B♭–D–F)', 'II (C–E♭–G) → V (F–A–C)', 'I → IV'],
            ans: 'V (F–A–C) → I (B♭–D–F)',
            rule: 'A is the 3rd of V (F major) resolving to B♭, the root of I (B♭ major).',
            zhRule: 'A 属于属和弦 V（F–A–C），B♭ 属于主和弦 I，构成 V→I 完全终止。',
          },
          {
            id: 'p2_c3b', prompt: 'In B♭ major, which chord contains the melody note G4 and prepares chord V smoothly?', marks: 1,
            opts: ['IV (E♭–G–B♭) or II (C–E♭–G)', 'I (B♭–D–F)', 'V (F–A–C)'],
            ans: 'IV (E♭–G–B♭) or II (C–E♭–G)',
            rule: 'Both IV (E♭–G–B♭) and II (C–E♭–G) contain G and act as classic predominant chords moving to V.',
            zhRule: 'IV 与 II 均包含 G 音，是最典型的下属功能前置和弦，顺滑接向 V。',
          },
        ],
      },
      {
        id: 'p2_c4', sec: 5, stem: 'Four-part harmony chord identification.',
        items: [
          {
            id: 'p2_c4a', prompt: 'In G major, the four notes from bass up are C3 – E3 – A3 – C4.', marks: 1,
            opts: ['IIb', 'IVa', 'IIa', 'IVb'], ans: 'IIb',
            rule: 'A–C–E = chord II in G major; 3rd (C) in the bass → IIb.',
            zhRule: '整理为 A–C–E（G 大调 II 级），三音 C 在低音为 IIb。',
          },
          {
            id: 'p2_c4b', prompt: 'In E minor, the notes from bass up are B2 – D♯3 – F♯3 – B3.', marks: 1,
            opts: ['Va', 'Vb', 'Ia', 'IVa'], ans: 'Va',
            rule: 'B–D♯–F♯ = dominant chord V in E minor (with raised leading note D♯), root B in bass → Va.',
            zhRule: 'B–D♯–F♯ 为 E 小调属和弦 V，根音 B 在低音为原位 Va。',
          },
        ],
      },
      {
        id: 'p2_c5', sec: 5, stem: 'Cadential progression recognition.',
        items: [
          {
            id: 'p2_c5a', prompt: 'In C major, which chord progression gives a textbook Plagal cadence?', marks: 1,
            opts: ['IVa → Ia (F → C)', 'Va → Ia (G → C)', 'Ia → Va (C → G)', 'IIb → Va (Dm/F → G)'],
            ans: 'IVa → Ia (F → C)',
            rule: 'IV → I is Plagal (“Amen”).',
            zhRule: 'IVa→Ia 即变格终止。',
          },
        ],
      },

      // SECTION 6: TERMS, SIGNS & INSTRUMENTS (10 = 2+2+2+2+2)
      {
        id: 'p2_t1', sec: 6, stem: 'German & French performance terms.',
        items: [
          {
            id: 'p2_t1a', prompt: 'What does the German term "lebhaft" mean?', marks: 1,
            opts: ['Lively', 'Slow', 'Peaceful', 'Dying away'], ans: 'Lively',
            rule: 'German tempo/character terms: lebhaft = lively; langsam = slow; ruhig = peaceful; traurig = sad.',
            zhRule: '德语 lebhaft = 活泼生动（对应意大利语 vivace）。',
          },
          {
            id: 'p2_t1b', prompt: 'What does the French term "lent" mean?', marks: 1,
            opts: ['Slow', 'Quick', 'Sweet', 'Moderate'], ans: 'Slow',
            rule: 'French: lent = slow; vite = quick; modéré = at a moderate speed.',
            zhRule: '法语 lent = 慢（对应意大利语 lento）。',
          },
        ],
      },
      {
        id: 'p2_t2', sec: 6, stem: 'Italian expressions and articulation.',
        items: [
          {
            id: 'p2_t2a', prompt: 'What does "smorzando" mean?', marks: 1,
            opts: ['Dying away in tone and speed', 'Sudden strong accent', 'Very broad and majestic', 'Playfully'],
            ans: 'Dying away in tone and speed',
            rule: 'Smorzando (smorz.) means dying away — closely related to morendo and perdendosi.',
            zhRule: 'smorzando = 渐慢渐弱直至消失（与 morendo 近义）。',
          },
          {
            id: 'p2_t2b', prompt: 'What does "con sordino" instruct a string or brass player to do?', marks: 1,
            opts: ['Play with a mute', 'Remove the mute', 'Pluck the strings', 'Play near the bridge'],
            ans: 'Play with a mute',
            rule: 'Con sordino = with mute; senza sordino = without mute.',
            zhRule: 'con sordino = 加弱音器；senza sordino = 摘去弱音器。',
          },
        ],
      },
      {
        id: 'p2_t3', sec: 6, stem: 'Ornaments.',
        items: [
          {
            id: 'p2_t3a', prompt: 'A tiny crushed grace note with a diagonal slash through its stem, played as quickly as possible before the main note, is an:', marks: 1,
            opts: ['Acciaccatura', 'Appoggiatura', 'Upper mordent', 'Turn'], ans: 'Acciaccatura',
            rule: 'Acciaccatura = crushed grace note (with slash); Appoggiatura = leaning note taking half the main note’s value (no slash).',
            zhRule: '带斜杠的极短倚音叫 Acciaccatura（短倚音）；不带斜杠占主音一半时值的是 Appoggiatura（长倚音）。',
          },
          {
            id: 'p2_t3b', prompt: 'A rapid 3-note figure: principal note → note BELOW → principal note (e.g. G–F♯–G) is a:', marks: 1,
            opts: ['Lower mordent', 'Upper mordent', 'Turn', 'Trill'], ans: 'Lower mordent',
            rule: 'Lower mordent (vertical line through the squiggle) dips to the lower neighbour and returns.',
            zhRule: '主音—下方音—主音的三音快速装饰为下波音（Lower mordent）。',
            mir: { type: 'play_notes', label: 'Hear Lower Mordent (G–F♯–G)', midis: [67, 66, 67], spacing: 0.14 },
          },
        ],
      },
      {
        id: 'p2_t4', sec: 6, stem: 'Orchestral instruments & playing techniques.',
        items: [
          {
            id: 'p2_t4a', prompt: 'Which pair of woodwind instruments BOTH use a DOUBLE reed?', marks: 1,
            opts: ['Oboe and Bassoon', 'Clarinet and Oboe', 'Flute and Bassoon', 'Clarinet and Cor anglais'],
            ans: 'Oboe and Bassoon',
            rule: 'Double-reed woodwinds: Oboe, Cor anglais, Bassoon, Contrabassoon.',
            zhRule: '双簧管（Oboe）与大管（Bassoon）均使用双簧片。',
          },
          {
            id: 'p2_t4b', prompt: 'What does "sul ponticello" instruct a string player to do?', marks: 1,
            opts: ['Bow near the bridge (glassy, eerie tone)', 'Bow over the fingerboard', 'Pluck with the finger', 'Hit the strings with the wood of the bow'],
            ans: 'Bow near the bridge (glassy, eerie tone)',
            rule: 'Sul ponticello = near the bridge; sul tasto = over the fingerboard; col legno = with the wood of the bow.',
            zhRule: 'sul ponticello = 靠近琴马运弓（玻璃般金属音色）。',
          },
        ],
      },
      {
        id: 'p2_t5', sec: 6, stem: 'Brass, strings & transposing families.',
        items: [
          {
            id: 'p2_t5a', prompt: 'Which brass instrument uses a SLIDE rather than valves to change pitch?', marks: 1,
            opts: ['Trombone', 'French horn', 'Trumpet', 'Tuba'], ans: 'Trombone',
            rule: 'Trombone changes tube length with a slide; Trumpet, French horn and Tuba use valves.',
            zhRule: '长号（Trombone）用拉管改变音高，其余常见铜管用活塞键。',
          },
          {
            id: 'p2_t5b', prompt: 'Which string instrument sounds ONE OCTAVE LOWER than written?', marks: 1,
            opts: ['Double bass', 'Cello', 'Viola', 'Harp'], ans: 'Double bass',
            rule: 'Double bass reads Bass clef and sounds an octave lower than written.',
            zhRule: '低音提琴（Double bass）实际音响比记谱低一个八度。',
          },
        ],
      },

      // SECTION 7: MUSIC IN CONTEXT (10 = 2+2+2+2+2)
      {
        id: 'p2_m1', sec: 7, contextScore: true, stem: 'Music in Context — Study this 8-bar Moderato melody (Bars 1–8).',
        items: [
          {
            id: 'p2_m1a', prompt: 'What is the key of this 8-bar melody?', marks: 1,
            opts: ['D major', 'B minor', 'G major', 'A major'], ans: 'D major',
            rule: 'Two sharps (F♯, C♯), no A♯ leading note for B minor, opening on D5–F♯5 and ending on C♯5 → D5 = D major.',
            zhRule: '两个升号（F♯, C♯），无 B 小调导音 A♯，首尾均稳落 D 大调主音。',
            mir: { type: 'play_notes', label: 'Hear Bars 1–4 (D Major Moderato)', midis: [74, 78, 76, 74, 69, 71, 69, 67, 71, 74, 73, 71, 69], spacing: 0.34 },
          },
          {
            id: 'p2_m1b', prompt: 'What is the HIGHEST note in the entire melody?', marks: 1,
            opts: ['G5 (bar 6)', 'F♯5 (bars 1, 5, 6)', 'E5 (bars 1, 5, 6)', 'D5 (bar 8)'], ans: 'G5 (bar 6)',
            rule: 'Bar 6 beat 1 reaches G5 (space above the top line).',
            zhRule: '全曲最高点在第 6 小节第 1 拍的 G5。',
          },
        ],
      },
      {
        id: 'p2_m2', sec: 7, contextScore: true, stem: 'Music in Context — Pitch range & interval.',
        items: [
          {
            id: 'p2_m2a', prompt: 'What is the LOWEST note in the melody?', marks: 1,
            opts: ['G4 (bar 3)', 'A4 (bars 1, 2, 4, 5)', 'B4 (bar 2)', 'D5 (bar 1)'], ans: 'G4 (bar 3)',
            rule: 'Bar 3 beat 1 dips to G4 on the 2nd line.',
            zhRule: '最低音落在第 3 小节第 1 拍的 G4。',
          },
          {
            id: 'p2_m2b', prompt: 'What is the harmonic/melodic interval from the lowest note (G4, bar 3) up to the highest note (G5, bar 6)?', marks: 1,
            opts: ['Perfect 8th (Octave)', 'Major 7th', 'Perfect 5th', 'Major 9th'], ans: 'Perfect 8th (Octave)',
            rule: 'G4 up to G5 spans exactly one octave (Perfect 8th).',
            zhRule: 'G4 到 G5 恰好为一个纯八度。',
          },
        ],
      },
      {
        id: 'p2_m3', sec: 7, contextScore: true, stem: 'Music in Context — Rhythm & scale degrees.',
        items: [
          {
            id: 'p2_m3a', prompt: 'How many bars contain a SEMIBREVE (whole note)?', marks: 1,
            opts: ['1 (bar 8 only)', '2 (bars 4 and 8)', '0', '3'], ans: '1 (bar 8 only)',
            rule: 'Only the final bar (bar 8, D5) holds a 4-beat semibreve.',
            zhRule: '全曲只有第 8 小节是 4 拍全音符。',
          },
          {
            id: 'p2_m3b', prompt: 'In bar 7, the final minim is C♯5. What is its technical scale-degree name in D major?', marks: 1,
            opts: ['Leading note (7th)', 'Submediant (6th)', 'Dominant (5th)', 'Supertonic (2nd)'], ans: 'Leading note (7th)',
            rule: 'C♯ is the 7th degree of D major, pulling directly up to D in bar 8.',
            zhRule: 'D 大调中 C♯ 是第七级导音（Leading note）。',
          },
        ],
      },
      {
        id: 'p2_m4', sec: 7, contextScore: true, stem: 'Music in Context — Tempo & bar-beat check.',
        items: [
          {
            id: 'p2_m4a', prompt: 'The piece is marked "Moderato". What does Moderato mean?', marks: 1,
            opts: ['At a moderate speed', 'Very slow', 'Very fast', 'Gradually getting faster'], ans: 'At a moderate speed',
            rule: 'Moderato = at a moderate speed (between Andante and Allegro).',
            zhRule: 'Moderato = 中板（适中速度）。',
          },
          {
            id: 'p2_m4b', prompt: 'Bar 7 ends on C♯5 (3rd of A major = V) resolving to D5 in bar 8 (root of D major = I). Which cadence closes the melody?', marks: 1,
            opts: ['Perfect cadence (V → I)', 'Plagal cadence (IV → I)', 'Imperfect cadence (I → V)'], ans: 'Perfect cadence (V → I)',
            rule: 'V (A major) → I (D major) gives a decisive Perfect cadence.',
            zhRule: '属和弦 V 解决至主和弦 I = 完全终止。',
          },
        ],
      },
      {
        id: 'p2_m5', sec: 7, contextScore: true, stem: 'Music in Context — Instruments & notation.',
        items: [
          {
            id: 'p2_m5a', prompt: 'Which woodwind instrument could play this exact melody at written pitch (non-transposing)?', marks: 1,
            opts: ['Flute (or Oboe)', 'Clarinet in B♭', 'Clarinet in A', 'Bassoon'], ans: 'Flute (or Oboe)',
            rule: 'Flute and Oboe are non-transposing Treble-clef woodwinds; G4–G5 sits comfortably in their middle register.',
            zhRule: '长笛与双簧管均为高音谱号不移调木管，完全适配 G4–G5。',
          },
          {
            id: 'p2_m5b', prompt: 'In bar 4, a dotted minim is followed by a crotchet. How many crotchet beats does that dotted minim last?', marks: 1,
            opts: ['3 crotchet beats', '2 crotchet beats', '1.5 crotchet beats', '4 crotchet beats'], ans: '3 crotchet beats',
            rule: 'A minim (2 beats) + dot (half = 1 beat) = 3 crotchet beats.',
            zhRule: '附点二分音符 = 2 + 1 = 3 个四分拍。',
          },
        ],
      },
    ],
  };

  // =========================================================================
  // PAPER #3 (37 Groups = 75 Exact Marks · Context Score: F Major 6/8 Andantino)
  // =========================================================================
  const P3_CTX_1 = {
    clef: 'treble', keySig: 'F', timeSig: '6/8', scale: 1.12, barWidth: 170,
    bars: [
      { notes: [{ keys: ['c/5'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['f/4'], dur: '8' }, { keys: ['g/4'], dur: 'q', dots: 1 }], beams: [[0, 2]] },
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['b/4'], dur: '8' }, { keys: ['c/5'], dur: 'q', dots: 1 }] },
      { notes: [{ keys: ['d/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['g/4'], dur: '8' }, { keys: ['f/4'], dur: '8' }], beams: [[0, 2], [3, 5]] },
      { notes: [{ keys: ['g/4'], dur: 'h', dots: 1 }] },
    ],
  };
  const P3_CTX_2 = {
    clef: 'treble', keySig: 'F', scale: 1.12, barWidth: 170, endBar: 'final',
    bars: [
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['c/5'], dur: '8' }, { keys: ['f/5'], dur: 'q', dots: 1 }] },
      { notes: [{ keys: ['e/5'], dur: '8' }, { keys: ['d/5'], dur: '8' }, { keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: 'q', dots: 1 }], beams: [[0, 2]] },
      { notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['f/4'], dur: '8' }, { keys: ['g/4'], dur: 'q' }, { keys: ['e/4'], dur: '8' }] },
      { notes: [{ keys: ['f/4'], dur: 'h', dots: 1 }] },
    ],
  };

  window.TheoryPapers.paper3 = {
    id: 'paper3',
    num: 3,
    title: 'Paper #3 · Compound & Transposition Focus',
    subtitle: 'F Major 6/8 Context · Horn in F · 6♯ / 6♭ Keys · Diminished & Augmented',
    paid: true,
    contextLabel: 'Bars 1–4 · Andantino (F Major, 6/8)',
    contextScore: P3_CTX_1,
    contextScore2: P3_CTX_2,
    GROUPS: [
      // SECTION 1: RHYTHM (10 = 3+1+2+1+3)
      {
        id: 'p3_r1', sec: 1, stem: 'Identify the time signature for each bar.',
        items: [
          {
            id: 'p3_r1a', prompt: 'Bar A (two dotted-minim beats = 6 crotchets grouped 3 + 3)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['a/4'], dur: 'h', dots: 1 }] },
            opts: ['6/4', '3/2', '6/8', '4/4'], ans: '6/4',
            rule: 'Two dotted-minim beats (3 crotchets + dotted minim) = 6/4, compound duple time.',
            zhRule: '两组各 3 个四分音符（附点二分大拍）= 复二拍 6/4。',
          },
          {
            id: 'p3_r1b', prompt: 'Bar B (seven quavers grouped 3 + 2 + 2)', marks: 1,
            score: { clef: 'treble', notes: [
              { keys: ['b/4'], dur: 'q', dots: 1 },
              { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
              { keys: ['b/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
            ], beams: [[1, 2], [3, 4]] },
            opts: ['7/8', '6/8', '5/8', '7/4'], ans: '7/8',
            rule: 'Dotted crotchet (3 quavers) + 2 quavers + 2 quavers = 7/8.',
            zhRule: '3+2+2 = 7 个八分单位，即 7/8 不规则拍。',
          },
          {
            id: 'p3_r1c', prompt: 'Bar C (four minim beats = 4/2 alla breve double)', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'w' }, { keys: ['g/4'], dur: 'h' }, { keys: ['g/4'], dur: 'h' }] },
            opts: ['4/2', '2/2', '4/4', '3/2'], ans: '4/2',
            rule: 'Semibreve (2 minims) + minim + minim = 4 minim beats = 4/2.',
            zhRule: '全音符（2 个二分）+ 两个二分 = 共 4 个二分大拍，即 4/2 拍。',
          },
        ],
      },
      {
        id: 'p3_r2', sec: 1, stem: 'Compound to simple time conversion.',
        items: [
          {
            id: 'p3_r2a', prompt: 'Convert a bar in 12/8 into its equivalent SIMPLE time signature.', marks: 1,
            opts: ['4/4', '3/4', '2/4', '4/2'], ans: '4/4',
            rule: '12/8 = compound quadruple (4 dotted-crotchet beats) ↔ 4/4 = simple quadruple (4 crotchet beats).',
            zhRule: '12/8 是复四拍，对应单四拍 4/4。',
          },
        ],
      },
      {
        id: 'p3_r3', sec: 1, stem: 'Beaming & tie accuracy.',
        items: [
          {
            id: 'p3_r3a', prompt: 'In 9/8 time, nine quavers are beamed 3 + 3 + 3. Is this correct?', marks: 1,
            opts: ['True — 9/8 has three dotted-crotchet beats (3 + 3 + 3)', 'False — 9/8 should be beamed 4 + 5'],
            ans: 'True — 9/8 has three dotted-crotchet beats (3 + 3 + 3)',
            rule: '9/8 is compound triple: always group into three beats of 3 quavers.',
            zhRule: '9/8 是复三拍，必须按 3+3+3 分组。',
          },
          {
            id: 'p3_r3b', prompt: 'In 6/8 time, a note lasts 4 quavers starting on quaver 2 (beats 1.33 to 2.66). Should it be written as a single minim or tied notes?', marks: 1,
            opts: ['Tied across the midpoint (crotchet tied to crotchet)', 'A single minim'],
            ans: 'Tied across the midpoint (crotchet tied to crotchet)',
            rule: 'In 6/8, NEVER hide the middle of the bar (between quavers 3 and 4) with a single minim — tie across beat 2.',
            zhRule: '6/8 拍绝不能用单个二分音符跨过第 3、4 个八分音符之间的中线，必须用延音线断开。',
          },
        ],
      },
      {
        id: 'p3_r4', sec: 1, stem: 'Triplets and duplets.',
        items: [
          {
            id: 'p3_r4a', prompt: 'In 6/8 time, a quadruplet of four quavers takes the time of how many normal quavers?', marks: 1,
            opts: ['3 normal quavers (one dotted-crotchet beat)', '4 normal quavers', '6 normal quavers', '2 normal quavers'],
            ans: '3 normal quavers (one dotted-crotchet beat)',
            rule: 'In compound time, both duplets (2) and quadruplets (4) fit into 1 compound beat (= 3 normal subdivisions).',
            zhRule: '复拍子中，二连音和四连音均取代 1 个复拍大拍（即 3 个正常同种音符）。',
          },
        ],
      },
      {
        id: 'p3_r5', sec: 1, stem: 'Rest completion.',
        items: [
          {
            id: 'p3_r5a', prompt: 'In 4/2 time, an ENTIRE bar is silent. Which special rest is used exclusively for a full bar of 4/2?', marks: 1,
            opts: ['A breve rest', 'A semibreve rest', 'Two minim rests', 'Four crotchet rests'], ans: 'A breve rest',
            rule: '4/2 is the one famous ABRSM exception where a whole silent bar uses a BREVE rest.',
            zhRule: '英皇经典特例：只有 4/2 拍整小节休止使用二全休止符（breve rest）。',
            bassoTrap: 'rest',
          },
          {
            id: 'p3_r5b', prompt: 'In 6/8, quaver 1 is played; quavers 2–6 are silent. What is the cleanest rest grouping?', marks: 1,
            opts: ['Quaver rest + quaver rest + dotted crotchet rest', 'Crotchet rest + dotted crotchet rest', 'Minim rest + quaver rest', 'Dotted minim rest'],
            ans: 'Quaver rest + quaver rest + dotted crotchet rest',
            rule: 'Complete beat 1 first (quaver 2 + quaver 3 as two quaver rests — never a crotchet rest on the offbeat of a 3-group), then beat 2 as a dotted crotchet rest.',
            zhRule: '6/8 第一大拍内：后两个八分休止必须分开写两个八分休止符（不可合并为四分休止），第二大拍补附点四分休止符。',
          },
          {
            id: 'p3_r5c', prompt: 'In 5/4 (grouped 2 + 3), beats 1–2 have a minim. What rest completes beats 3–5?', marks: 1,
            opts: ['A dotted minim rest (or minim + crotchet rest)', 'A semibreve rest', 'A crotchet rest', 'One minim rest'],
            ans: 'A dotted minim rest (or minim + crotchet rest)',
            rule: 'Beats 3–5 form the 3-beat group = 3 crotchets of rest.',
            zhRule: '后半组为 3 拍，补足 3 拍休止。',
          },
        ],
      },

      // SECTION 2: PITCH (10 = 1+1+3+2+3)
      {
        id: 'p3_p1', sec: 2, stem: 'Alto clef pitch reading.',
        items: [
          {
            id: 'p3_p1a', prompt: 'Name this note in Alto clef.', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['b/4'], dur: 'w' }] },
            opts: ['B4', 'G4', 'D5', 'A4'], ans: 'B4',
            rule: 'Alto clef line 5 = G4 → space above = A4 → 1st ledger line above = B4.',
            zhRule: '中音五线 G4，上加一间 A4，上加一线 B4。',
          },
        ],
      },
      {
        id: 'p3_p2', sec: 2, stem: 'Tenor clef pitch reading.',
        items: [
          {
            id: 'p3_p2a', prompt: 'Name this note in Tenor clef.', marks: 1,
            score: { clef: 'tenor', notes: [{ keys: ['d/3'], dur: 'w' }] },
            opts: ['D3', 'F3', 'B2', 'G3'], ans: 'D3',
            rule: 'Tenor line 4 = C4, line 3 = A3, line 2 = F3, line 1 = D3.',
            zhRule: '次中音四线 C4、三线 A3、二线 F3、一线 D3。',
          },
        ],
      },
      {
        id: 'p3_p3', sec: 2, stem: 'Horn in F transposition (Written → Sounding = DOWN a Perfect 5th).',
        items: [
          {
            id: 'p3_p3a', prompt: 'Written G4 for Horn in F sounds as:', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['g/4'], dur: 'q' }, { keys: ['a/4'], dur: 'q' }, { keys: ['b/4'], dur: 'q' }, { keys: ['c/5'], dur: 'q' }] },
            opts: ['C4', 'D5', 'C♯4', 'D4'], ans: 'C4',
            rule: 'G4 down a Perfect 5th (7 semitones) = C4.',
            zhRule: 'F 圆号实音低纯五度：G4 向下纯五度 = C4。',
            bassoTrap: 'transpose',
            mir: { type: 'play_notes', label: 'Hear Written (G4–C5) vs Sounding (C4–F4)', midis: [67, 69, 71, 72, 60, 62, 64, 65], spacing: 0.34 },
          },
          {
            id: 'p3_p3b', prompt: 'Written B4 for Horn in F sounds as:', marks: 1,
            opts: ['E4', 'E♭4', 'F♯5', 'F4'], ans: 'E4',
            rule: 'B4 down a Perfect 5th = E4.',
            zhRule: 'B4 向下纯五度 = E4。',
          },
          {
            id: 'p3_p3c', prompt: 'If a Horn in F part is written in G major (1♯), what is its SOUNDING concert key?', marks: 1,
            opts: ['C major (0♯/♭)', 'D major (2♯)', 'F major (1♭)', 'G major (1♯)'], ans: 'C major (0♯/♭)',
            rule: 'Sounding key moves DOWN a Perfect 5th: G major → C major.',
            zhRule: '调号同样向下移纯五度：记谱 G 大调 → 实音 C 大调。',
          },
        ],
      },
      {
        id: 'p3_p4', sec: 2, stem: 'Cross-clef equivalence.',
        items: [
          {
            id: 'p3_p4a', prompt: 'F3 on the 4th line of Bass clef sits where in Tenor clef at the same pitch?', marks: 1,
            opts: ['2nd line of Tenor clef', '3rd line of Tenor clef', '1st line of Tenor clef', '4th line of Tenor clef'],
            ans: '2nd line of Tenor clef',
            rule: 'Tenor line 4 = C4, line 3 = A3, line 2 = F3 (same as Bass line 4).',
            zhRule: '次中音二线与低音四线同为 F3。',
          },
          {
            id: 'p3_p4b', prompt: 'E4 on the bottom (1st) line of Treble clef sits where in Alto clef?', marks: 1,
            opts: ['4th line of Alto clef', '3rd line of Alto clef', '2nd line of Alto clef', '5th line of Alto clef'],
            ans: '4th line of Alto clef',
            rule: 'Alto line 3 = C4 → line 4 = E4.',
            zhRule: '中音四线 = E4，与高音一线完全同音高。',
          },
        ],
      },
      {
        id: 'p3_p5', sec: 2, stem: 'Enharmonics & Sounding → Written transposition.',
        items: [
          {
            id: 'p3_p5a', prompt: 'Which note is enharmonically equivalent to F𝄪4 (F double sharp)?', marks: 1,
            opts: ['G4', 'G♯4', 'F♯4', 'A♭4'], ans: 'G4',
            rule: 'Raising F by two semitones lands on G4.',
            zhRule: 'F 重升（升两个半音）等于 G4。',
          },
          {
            id: 'p3_p5b', prompt: 'Which note is enharmonically equivalent to B𝄫4 (B double flat)?', marks: 1,
            opts: ['A4', 'A♭4', 'G♯4', 'B♭4'], ans: 'A4',
            rule: 'Lowering B by two semitones lands on A4.',
            zhRule: 'B 重降（降两个半音）等于 A4。',
          },
          {
            id: 'p3_p5c', prompt: 'You want a Clarinet in A to SOUND concert C4. What note must you WRITE?', marks: 1,
            opts: ['E♭4 (up a Minor 3rd)', 'A3 (down a Minor 3rd)', 'D4 (up a Major 2nd)', 'E♮4 (up a Major 3rd)'],
            ans: 'E♭4 (up a Minor 3rd)',
            rule: 'Sounding → Written for Clarinet in A moves UP a Minor 3rd: C4 → E♭4.',
            zhRule: '实音转记谱向上移小三度：C4 → E♭4。',
          },
        ],
      },

      // SECTION 3: KEYS & SCALES (15 = 1+1+3+2+3+2+3)
      {
        id: 'p3_k1', sec: 3, stem: '6-sharp key signature.',
        items: [
          {
            id: 'p3_k1a', prompt: 'Which MAJOR key has 6 sharps (F♯ C♯ G♯ D♯ A♯ E♯)?', marks: 1,
            score: { clef: 'treble', keySig: 'F#', notes: [{ keys: ['f/4'], dur: 'w' }] },
            opts: ['F♯ major', 'B major', 'C♯ major', 'D♯ major'], ans: 'F♯ major',
            rule: 'Last sharp E♯ + 1 semitone = F♯ major.',
            zhRule: '第 6 个升号 E♯ 向上半音即 F♯ 大调。',
          },
        ],
      },
      {
        id: 'p3_k2', sec: 3, stem: '6-flat key signature.',
        items: [
          {
            id: 'p3_k2a', prompt: 'Which MAJOR key has 6 flats (B♭ E♭ A♭ D♭ G♭ C♭)?', marks: 1,
            score: { clef: 'bass', keySig: 'Gb', notes: [{ keys: ['g/2'], dur: 'w' }] },
            opts: ['G♭ major', 'D♭ major', 'C♭ major', 'E♭ major'], ans: 'G♭ major',
            rule: 'Second-to-last flat in 6 flats is G♭ → G♭ major.',
            zhRule: '6 个降号倒数第二个为 G♭，故为 G♭ 大调。',
          },
        ],
      },
      {
        id: 'p3_k3', sec: 3, stem: 'Melody key identification.',
        items: [
          {
            id: 'p3_k3a', prompt: 'Contains B♭, E♭ and a raised F♯ resolving to G.', marks: 1,
            opts: ['G minor', 'B♭ major', 'D minor', 'C minor'], ans: 'G minor',
            rule: '2 flats + F♯ leading note = G minor.',
            zhRule: '2 降号 + 升高导音 F♯ = G 小调。',
          },
          {
            id: 'p3_k3b', prompt: 'Contains F♯, C♯, G♯, D♯ and a raised B♯ resolving to C♯.', marks: 1,
            opts: ['C♯ minor', 'E major', 'G♯ minor', 'F♯ minor'], ans: 'C♯ minor',
            rule: '4 sharps + raised 7th B♯ → C♯ = C♯ minor.',
            zhRule: '4 升号 + 导音 B♯ = C♯ 小调。',
          },
          {
            id: 'p3_k3c', prompt: 'Contains B♭, E♭, A♭ and outlines E♭ – G – B♭ – E♭ with no B♮.', marks: 1,
            opts: ['E♭ major', 'C minor', 'A♭ major', 'B♭ major'], ans: 'E♭ major',
            rule: '3 flats + E♭ tonic triad and no B♮ leading note = E♭ major.',
            zhRule: '3 降号且主三和弦为 E♭–G–B♭，无 C 小调导音 B♮，为 E♭ 大调。',
          },
        ],
      },
      {
        id: 'p3_k4', sec: 3, stem: 'Relative keys.',
        items: [
          {
            id: 'p3_k4a', prompt: 'What is the relative MINOR of F♯ major (6 sharps)?', marks: 1,
            opts: ['D♯ minor', 'E♭ minor', 'C♯ minor', 'G♯ minor'], ans: 'D♯ minor',
            rule: 'F♯ down a minor 3rd = D♯ minor (must use sharp spelling to share the 6-sharp key signature!).',
            zhRule: 'F♯ 大调的关系小调必须用升号拼写：D♯ 小调（不是 E♭ 小调）。',
          },
          {
            id: 'p3_k4b', prompt: 'What is the relative MAJOR of G minor (2 flats)?', marks: 1,
            opts: ['B♭ major', 'E♭ major', 'F major', 'D major'], ans: 'B♭ major',
            rule: 'G up a minor 3rd = B♭ major.',
            zhRule: 'G 向上小三度 = B♭ 大调。',
          },
        ],
      },
      {
        id: 'p3_k5', sec: 3, stem: 'Scales & accidentals.',
        items: [
          {
            id: 'p3_k5a', prompt: 'G melodic minor ASCENDING: what are the 6th and 7th degrees?', marks: 1,
            opts: ['E♮ and F♯', 'E♭ and F♯', 'E♭ and F♮', 'E♯ and F♯'], ans: 'E♮ and F♯',
            rule: 'G minor has B♭ and E♭; raising 6th and 7th ascending gives E♮ and F♯.',
            zhRule: 'G 小调原有降 E，旋律小调上行升高第 6、7 级得 E♮ 与 F♯。',
          },
          {
            id: 'p3_k5b', prompt: 'F♯ harmonic minor DESCENDING: is the 7th degree (E♯) STILL raised when descending?', marks: 1,
            opts: ['Yes — harmonic minor keeps the raised 7th both up and down', 'No — it reverts to E♮ going down'],
            ans: 'Yes — harmonic minor keeps the raised 7th both up and down',
            rule: 'Harmonic minor is identical ascending and descending (always raised 7th). Only melodic minor changes on the way down.',
            zhRule: '和声小调上下行完全一样（第七级永远升高）；只有旋律小调下行才还原。',
          },
          {
            id: 'p3_k5c', prompt: 'How many semitones separate the 6th and 7th degrees of ANY harmonic minor scale?', marks: 1,
            opts: ['3 semitones (Augmented 2nd)', '2 semitones (Major 2nd)', '1 semitone (Minor 2nd)', '4 semitones'],
            ans: '3 semitones (Augmented 2nd)',
            rule: 'The signature sound of harmonic minor is the 3-semitone Augmented 2nd gap between degree 6 and raised degree 7.',
            zhRule: '和声小调第 6、7 级之间固定形成 3 个半音的增二度。',
          },
        ],
      },
      {
        id: 'p3_k6', sec: 3, stem: 'Scale degree technical names.',
        items: [
          {
            id: 'p3_k6a', prompt: 'In D major, what is the technical name of F♯ (3rd degree)?', marks: 1,
            opts: ['Mediant', 'Submediant', 'Dominant', 'Supertonic'], ans: 'Mediant',
            rule: '3rd degree (midway between Tonic and Dominant) = Mediant.',
            zhRule: '第 3 级 = Mediant（中音）。',
          },
          {
            id: 'p3_k6b', prompt: 'In F major, what is the technical name of C (5th degree)?', marks: 1,
            opts: ['Dominant', 'Subdominant', 'Tonic', 'Leading note'], ans: 'Dominant',
            rule: '5th degree = Dominant.',
            zhRule: '第 5 级 = Dominant（属音）。',
          },
        ],
      },
      {
        id: 'p3_k7', sec: 3, stem: 'Key signature order & structure.',
        items: [
          {
            id: 'p3_k7a', prompt: 'What is the 5th flat added in flat key-signature order?', marks: 1,
            opts: ['G♭', 'D♭', 'C♭', 'A♭'], ans: 'G♭',
            rule: 'Flat order: 1 B♭, 2 E♭, 3 A♭, 4 D♭, 5 G♭, 6 C♭.',
            zhRule: '降号顺序 B E A D G C F，第 5 个是 G♭。',
          },
          {
            id: 'p3_k7b', prompt: 'Which flat key signature has 4 flats (B♭ E♭ A♭ D♭)?', marks: 1,
            opts: ['A♭ major / F minor', 'D♭ major / B♭ minor', 'E♭ major / C minor', 'G♭ major / E♭ minor'],
            ans: 'A♭ major / F minor',
            rule: '4 flats = A♭ major and its relative F minor.',
            zhRule: '4 个降号 = A♭ 大调 / F 小调。',
          },
          {
            id: 'p3_k7c', prompt: 'In E major, which note is the Subdominant (4th degree)?', marks: 1,
            opts: ['A', 'B', 'G♯', 'C♯'], ans: 'A',
            rule: 'E (1) – F♯ (2) – G♯ (3) – A (4 = Subdominant).',
            zhRule: 'E 大调第 4 级下属音是 A。',
          },
        ],
      },

      // SECTION 4: INTERVALS (10 = 2+2+2+2+2)
      {
        id: 'p3_i1', sec: 4, stem: 'Simple intervals.',
        items: [
          {
            id: 'p3_i1a', prompt: 'Treble clef: A4 up to D♯5', marks: 1,
            score: { clef: 'treble', notes: [{ keys: ['a/4'], dur: 'w' }, { keys: ['d#/5'], dur: 'w' }] },
            opts: ['Augmented 4th', 'Diminished 5th', 'Perfect 4th', 'Major 4th'], ans: 'Augmented 4th',
            rule: 'A–B–C–D = 4th; A–D is Perfect 4th, D♯ stretches it → Augmented 4th.',
            zhRule: 'A 到 D 为四度，D♯ 扩半音 = 增四度。',
            mir: { type: 'play_interval', label: 'Hear A4–D♯5', m1: 69, m2: 75 },
          },
          {
            id: 'p3_i1b', prompt: 'Bass clef: C♯3 up to G3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['c#/3'], dur: 'w' }, { keys: ['g/3'], dur: 'w' }] },
            opts: ['Diminished 5th', 'Augmented 4th', 'Perfect 5th', 'Minor 5th'], ans: 'Diminished 5th',
            rule: 'C♯–G♯ is Perfect 5th; C♯–G♮ is 1 semitone smaller → Diminished 5th.',
            zhRule: 'C♯ 到 G 为五度，比 C♯–G♯ 纯五度少半音 = 减五度。',
          },
        ],
      },
      {
        id: 'p3_i2', sec: 4, stem: 'Intervals in Alto & Bass clefs.',
        items: [
          {
            id: 'p3_i2a', prompt: 'Alto clef: E4 up to C5', marks: 1,
            score: { clef: 'alto', notes: [{ keys: ['e/4'], dur: 'w' }, { keys: ['c/5'], dur: 'w' }] },
            opts: ['Minor 6th', 'Major 6th', 'Perfect 5th', 'Augmented 5th'], ans: 'Minor 6th',
            rule: 'E–C♯ is Major 6th; E–C♮ is 8 semitones → Minor 6th.',
            zhRule: 'E 到 C 为 8 半音六度 = 小六度。',
          },
          {
            id: 'p3_i2b', prompt: 'Bass clef: A♭2 up to F♯3', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['ab/2'], dur: 'w' }, { keys: ['f#/3'], dur: 'w' }] },
            opts: ['Augmented 6th', 'Minor 7th', 'Major 6th', 'Major 7th'], ans: 'Augmented 6th',
            rule: 'A♭–F♮ is Major 6th (9 st); F♯ stretches it to 10 st → Augmented 6th.',
            zhRule: 'A♭ 到 F 为大六度，F♯ 扩半音 = 增六度（经典增六音程）。',
          },
        ],
      },
      {
        id: 'p3_i3', sec: 4, stem: 'Compound intervals.',
        items: [
          {
            id: 'p3_i3a', prompt: 'C3 up to D4', marks: 1,
            score: { clef: 'bass', notes: [{ keys: ['c/3'], dur: 'w' }, { keys: ['d/4'], dur: 'w' }] },
            opts: ['Major 9th', 'Major 2nd', 'Minor 9th', 'Major 10th'], ans: 'Major 9th',
            rule: 'Major 2nd + octave (+7) = Major 9th (14 semitones).',
            zhRule: '大二度加八度 = 大九度。',
            bassoTrap: 'compound',
          },
          {
            id: 'p3_i3b', prompt: 'A2 up to F♯4', marks: 1,
            opts: ['Major 13th', 'Minor 13th', 'Major 6th', 'Perfect 12th'], ans: 'Major 13th',
            rule: 'A–F♯ = Major 6th; +7 = Major 13th (21 semitones).',
            zhRule: 'A 到 F♯ 为大六度，加八度（+7）= 大十三度。',
          },
        ],
      },
      {
        id: 'p3_i4', sec: 4, stem: 'Compound dissonant intervals.',
        items: [
          {
            id: 'p3_i4a', prompt: 'C3 up to B4', marks: 1,
            opts: ['Major 14th', 'Major 7th', 'Minor 14th', 'Perfect 15th'], ans: 'Major 14th',
            rule: 'Major 7th + octave (+7) = Major 14th (23 semitones).',
            zhRule: '大七度 + 7 = 大十四度。',
          },
          {
            id: 'p3_i4b', prompt: 'E3 up to B♭4', marks: 1,
            opts: ['Diminished 12th', 'Augmented 11th', 'Perfect 12th', 'Diminished 5th'], ans: 'Diminished 12th',
            rule: 'E–B♭ = Diminished 5th; +7 = Diminished 12th (18 semitones).',
            zhRule: 'E 到 B♭ 是减五度，加八度（+7）= 减十二度。',
          },
        ],
      },
      {
        id: 'p3_i5', sec: 4, stem: 'Interval construction.',
        items: [
          {
            id: 'p3_i5a', prompt: 'Which note sits an AUGMENTED 2nd above F4?', marks: 1,
            opts: ['G♯4', 'A♭4', 'G♮4', 'G♭4'], ans: 'G♯4',
            rule: 'Letter 2nd above F is G. F–G is Major 2nd (2 st); G♯ gives 3 semitones → Augmented 2nd (not A♭, which is Minor 3rd).',
            zhRule: 'F 向上二度字母必须是 G，故增二度写 G♯4（A♭4 是小三度）。',
          },
          {
            id: 'p3_i5b', prompt: 'Which note sits a PERFECT 11th above D3?', marks: 1,
            opts: ['G4', 'G♯4', 'G3', 'A4'], ans: 'G4',
            rule: 'Perfect 4th above D3 is G3; add an octave → G4.',
            zhRule: 'D3 向上纯四度为 G3，加八度 = 纯十一度 G4。',
          },
        ],
      },

      // SECTION 5: CHORDS (10 = 3+2+2+2+1)
      {
        id: 'p3_c1', sec: 5, stem: 'Cadence recognition.',
        items: [
          {
            id: 'p3_c1a', prompt: 'In F MAJOR, a phrase ends with B♭ major → F major (IV → I). Name the cadence.', marks: 1,
            opts: ['Plagal cadence', 'Perfect cadence', 'Imperfect cadence'], ans: 'Plagal cadence',
            rule: 'IV → I = Plagal cadence.',
            zhRule: 'F 大调 B♭→F 为 IV→I，变格终止。',
            mir: { type: 'play_prog', label: 'Hear F major Plagal cadence (IV → I)', chords: [[53, 57, 60, 65], [46, 58, 62, 65], [53, 57, 60, 65]] },
          },
          {
            id: 'p3_c1b', prompt: 'In B♭ MAJOR, the EXACT same two chords (B♭ major → F major) form which cadence?', marks: 1,
            opts: ['Imperfect cadence (I → V)', 'Plagal cadence (IV → I)', 'Perfect cadence (V → I)'], ans: 'Imperfect cadence (I → V)',
            rule: 'In B♭ major, B♭ is I and F is V → ending on V is an Imperfect cadence.',
            zhRule: '换成 B♭ 大调后，同样的 B♭→F 变成 I→V，停在属和弦 V 上即不完全终止。',
          },
          {
            id: 'p3_c1c', prompt: 'In D MINOR, a phrase ends with A major (A–C♯–E) → D minor (D–F–A). Name the cadence.', marks: 1,
            opts: ['Perfect cadence', 'Plagal cadence', 'Imperfect cadence'], ans: 'Perfect cadence',
            rule: 'V (with raised leading note C♯) → I = Perfect cadence.',
            zhRule: 'D 小调 V→I = 完全终止。',
          },
        ],
      },
      {
        id: 'p3_c2', sec: 5, stem: 'Triad inversions.',
        items: [
          {
            id: 'p3_c2a', prompt: 'In A major, identify G♯2 – B2 – E3 (lowest note is G♯2).', marks: 1,
            score: { clef: 'bass', keySig: 'A', notes: [{ keys: ['g/2', 'b/2', 'e/3'], dur: 'w' }] },
            opts: ['Vb', 'Va', 'Vc', 'Ib'], ans: 'Vb',
            rule: 'E–G♯–B = V in A major; 3rd (G♯) in bass → Vb.',
            zhRule: 'A 大调 V 级 E–G♯–B，三音 G♯ 在低音 = Vb。',
          },
          {
            id: 'p3_c2b', prompt: 'In E♭ major, identify B♭2 – E♭3 – G3 (lowest note is B♭2).', marks: 1,
            score: { clef: 'bass', keySig: 'Eb', notes: [{ keys: ['b/2', 'e/3', 'g/3'], dur: 'w' }] },
            opts: ['Ic', 'Va', 'Ib', 'IVc'], ans: 'Ic',
            rule: 'E♭–G–B♭ = I in E♭ major; 5th (B♭) in bass → Ic.',
            zhRule: 'E♭ 大调 I 级五音 B♭ 在低音 = 第二转位 Ic。',
          },
        ],
      },
      {
        id: 'p3_c3', sec: 5, stem: 'Selecting chords for melodies in E♭ major.',
        items: [
          {
            id: 'p3_c3a', prompt: 'In E♭ major, the melody at a Plagal cadence moves A♭4 → G4. Which chord pair matches?', marks: 1,
            opts: ['IV (A♭–C–E♭) → I (E♭–G–B♭)', 'V (B♭–D–F) → I (E♭–G–B♭)', 'II (F–A♭–C) → V (B♭–D–F)'],
            ans: 'IV (A♭–C–E♭) → I (E♭–G–B♭)',
            rule: 'A♭ belongs to IV and G belongs to I → IV → I Plagal cadence.',
            zhRule: 'A♭ 属 IV 级，G 属 I 级，配 IV→I 变格终止。',
          },
          {
            id: 'p3_c3b', prompt: 'In E♭ major, an Imperfect cadence finishes on melody note D5. Which chord MUST be used?', marks: 1,
            opts: ['V (B♭–D–F)', 'I (E♭–G–B♭)', 'IV (A♭–C–E♭)', 'II (F–A♭–C)'], ans: 'V (B♭–D–F)',
            rule: 'Imperfect cadences end on V; B♭–D–F contains D5.',
            zhRule: '不完全终止必停在 V（B♭–D–F 恰好含旋律音 D5）。',
          },
        ],
      },
      {
        id: 'p3_c4', sec: 5, stem: 'Four-part harmony chords.',
        items: [
          {
            id: 'p3_c4a', prompt: 'In A minor, notes from bass up are D3 – F3 – A3 – D4.', marks: 1,
            opts: ['IVa', 'IIa', 'Ia', 'IVb'], ans: 'IVa',
            rule: 'In A minor, D–F–A is the subdominant triad IV in root position → IVa.',
            zhRule: 'A 小调 D–F–A 为原位下属和弦 IVa。',
          },
          {
            id: 'p3_c4b', prompt: 'In F major, notes from bass up are B♭2 – D3 – G3 – B♭3.', marks: 1,
            opts: ['IIb', 'IVa', 'IIa', 'Vb'], ans: 'IIb',
            rule: 'G–B♭–D = chord II in F major; 3rd (B♭) in bass → IIb.',
            zhRule: '整理为 G–B♭–D（F 大调 II 级），三音 B♭ 在低音 = IIb。',
          },
        ],
      },
      {
        id: 'p3_c5', sec: 5, stem: 'Chord function.',
        items: [
          {
            id: 'p3_c5a', prompt: 'Which chord inversion is standard in a cadential 6/4 progression right before Va → Ia?', marks: 1,
            opts: ['Ic (2nd inversion tonic)', 'Ib (1st inversion tonic)', 'IVc', 'IIc'], ans: 'Ic (2nd inversion tonic)',
            rule: 'The cadential 6/4 is always Ic → Va → Ia.',
            zhRule: '终止四六进行固定为 Ic → Va → Ia。',
          },
        ],
      },

      // SECTION 6: TERMS, SIGNS & INSTRUMENTS (10 = 2+2+2+2+2)
      {
        id: 'p3_t1', sec: 6, stem: 'French & German terms.',
        items: [
          {
            id: 'p3_t1a', prompt: 'What does the French term "doux" (or "douce") mean?', marks: 1,
            opts: ['Sweet, soft', 'Loud, bold', 'Fast', 'Heavy'], ans: 'Sweet, soft',
            rule: 'French: doux/douce = sweet, soft (equivalent to Italian dolce).',
            zhRule: '法语 doux = 柔和甜美（对应意大利语 dolce）。',
          },
          {
            id: 'p3_t1b', prompt: 'What does the German term "traurig" mean?', marks: 1,
            opts: ['Sad', 'Joyful', 'Quick', 'Calm'], ans: 'Sad',
            rule: 'German: traurig = sad; fröhlich = cheerful; langsam = slow.',
            zhRule: '德语 traurig = 悲伤的。',
          },
        ],
      },
      {
        id: 'p3_t2', sec: 6, stem: 'Italian terms.',
        items: [
          {
            id: 'p3_t2a', prompt: 'What does "stringendo" mean?', marks: 1,
            opts: ['Gradually getting faster (pressing on)', 'Gradually getting slower', 'Sustained smoothly', 'Detached'],
            ans: 'Gradually getting faster (pressing on)',
            rule: 'Stringendo = pressing on / gradually getting faster (often with rising excitement).',
            zhRule: 'stringendo = 渐快、催紧。',
          },
          {
            id: 'p3_t2b', prompt: 'What does "largamente" mean?', marks: 1,
            opts: ['Broadly', 'Lightly', 'Sweetly', 'Playfully'], ans: 'Broadly',
            rule: 'Largamente = broadly (related to largo).',
            zhRule: 'largamente = 宽广地。',
          },
        ],
      },
      {
        id: 'p3_t3', sec: 6, stem: 'Ornaments & repeat signs.',
        items: [
          {
            id: 'p3_t3a', prompt: 'A leaning grace note WITHOUT a slash through its stem, played ON the beat taking half the main note’s value, is an:', marks: 1,
            opts: ['Appoggiatura', 'Acciaccatura', 'Trill', 'Lower mordent'], ans: 'Appoggiatura',
            rule: 'Appoggiatura = unslashed leaning note played on the beat.',
            zhRule: '不带斜杠、落在拍点上占主音一半时值的倚音叫 Appoggiatura（长倚音）。',
          },
          {
            id: 'p3_t3b', prompt: 'What does "Dal Segno (D.S.) al Fine" instruct the performer to do?', marks: 1,
            opts: ['Go back to the sign (𝄋) and play until Fine', 'Go back to the very beginning and play until Fine', 'Jump straight to the Coda', 'Play twice from the end'],
            ans: 'Go back to the sign (𝄋) and play until Fine',
            rule: 'Dal Segno = from the sign (𝄋); Da Capo (D.C.) = from the very beginning.',
            zhRule: 'Dal Segno = 从记号 𝄋 处反复至 Fine 结束（区别于 Da Capo 从头反复）。',
          },
        ],
      },
      {
        id: 'p3_t4', sec: 6, stem: 'Orchestral instruments.',
        items: [
          {
            id: 'p3_t4a', prompt: 'Which instrument is the LOWEST-pitched standard member of the orchestral brass family?', marks: 1,
            opts: ['Tuba', 'Trombone', 'French horn', 'Bassoon'], ans: 'Tuba',
            rule: 'Standard orchestral brass from highest to lowest: Trumpet → French horn → Trombone → Tuba. (Bassoon is woodwind!)',
            zhRule: '铜管由高到低：小号→圆号→长号→大号（Tuba）；注意大管属于木管。',
          },
          {
            id: 'p3_t4b', prompt: 'Which instrument is a transposing woodwind pitched in F (sounding a Perfect 5th lower)?', marks: 1,
            opts: ['Cor anglais (English horn)', 'Oboe', 'Clarinet in B♭', 'Bassoon'], ans: 'Cor anglais (English horn)',
            rule: 'Cor anglais is a double-reed woodwind pitched in F (sounds a Perfect 5th lower, just like the Horn in F).',
            zhRule: '英国管（Cor anglais）是 F 调移调双簧木管，实音比记谱低纯五度。',
          },
        ],
      },
      {
        id: 'p3_t5', sec: 6, stem: 'Voices & percussion.',
        items: [
          {
            id: 'p3_t5a', prompt: 'Which female voice lies between Soprano and Alto?', marks: 1,
            opts: ['Mezzo-soprano', 'Baritone', 'Countertenor', 'Contralto'], ans: 'Mezzo-soprano',
            rule: 'Female voices high→low: Soprano → Mezzo-soprano → Alto (Contralto). Male: Tenor → Baritone → Bass.',
            zhRule: '女声高到低：Soprano → Mezzo-soprano（女中音）→ Alto。',
          },
          {
            id: 'p3_t5b', prompt: 'Which percussion instrument has INDEFINITE pitch?', marks: 1,
            opts: ['Tambourine', 'Timpani', 'Xylophone', 'Glockenspiel'], ans: 'Tambourine',
            rule: 'Tambourine has indefinite pitch; Timpani, Xylophone and Glockenspiel all play definite musical notes.',
            zhRule: '铃鼓（Tambourine）无固定音高；定音鼓、木琴、钟琴均有固定音高。',
          },
        ],
      },

      // SECTION 7: MUSIC IN CONTEXT (10 = 2+2+2+2+2)
      {
        id: 'p3_m1', sec: 7, contextScore: true, stem: 'Music in Context — Study this 8-bar Andantino melody in 6/8 (Bars 1–8).',
        items: [
          {
            id: 'p3_m1a', prompt: 'What is the key of this 8-bar melody?', marks: 1,
            opts: ['F major', 'D minor', 'C major', 'B♭ major'], ans: 'F major',
            rule: 'One flat (B♭), no C♯ leading note for D minor, opening on C–A–F triad and ending on E4 → F4 = F major.',
            zhRule: '一个降号 B♭，无 D 小调导音 C♯，开头勾勒 F 大三和弦且第 8 小节收束于 F4，为 F 大调。',
            mir: { type: 'play_notes', label: 'Hear Bars 1–4 (F Major 6/8)', midis: [72, 69, 65, 67, 69, 70, 72, 74, 72, 70, 69, 67, 65, 67], spacing: 0.28 },
          },
          {
            id: 'p3_m1b', prompt: 'What is the HIGHEST note in the melody?', marks: 1,
            opts: ['F5 (bar 5)', 'E5 (bar 6)', 'D5 (bar 3)', 'C5 (bar 1)'], ans: 'F5 (bar 5)',
            rule: 'Bar 5 beat 2 reaches F5 on the top (5th) line.',
            zhRule: '最高音在第 5 小节第 2 大拍的五线 F5。',
          },
        ],
      },
      {
        id: 'p3_m2', sec: 7, contextScore: true, stem: 'Music in Context — Lowest note & interval.',
        items: [
          {
            id: 'p3_m2a', prompt: 'What is the LOWEST note in the melody?', marks: 1,
            opts: ['E4 (bar 7)', 'F4 (bars 1, 3, 8)', 'G4 (bar 4)', 'A4 (bar 2)'], ans: 'E4 (bar 7)',
            rule: 'Bar 7’s final quaver dips to E4 (bottom line), the leading note resolving to F4.',
            zhRule: '最低音在第 7 小节最后一个八分音符一线 E4。',
          },
          {
            id: 'p3_m2b', prompt: 'What is the interval from the lowest note (E4, bar 7) up to the highest note (F5, bar 5)?', marks: 1,
            opts: ['Minor 9th', 'Major 9th', 'Perfect 8th', 'Minor 2nd'], ans: 'Minor 9th',
            rule: 'E4–F4 is Minor 2nd; add an octave (+7) → Minor 9th (13 semitones).',
            zhRule: 'E4 到 F5 是小二度加八度 = 小九度。',
          },
        ],
      },
      {
        id: 'p3_m3', sec: 7, contextScore: true, stem: 'Music in Context — Metre & phrasing.',
        items: [
          {
            id: 'p3_m3a', prompt: 'How many main dotted-crotchet beats are in each bar of 6/8?', marks: 1,
            opts: ['2 dotted-crotchet beats (compound duple)', '6 dotted-crotchet beats', '3 crotchet beats', '4 quaver beats'],
            ans: '2 dotted-crotchet beats (compound duple)',
            rule: '6/8 is compound duple = 2 dotted-crotchet beats per bar.',
            zhRule: '6/8 是复二拍，每小节有 2 个附点四分大拍。',
          },
          {
            id: 'p3_m3b', prompt: 'Bar 4 settles on a dotted minim G4 (2nd degree) after an F major phrase. Which note is the Dominant (5th degree) of F major?', marks: 1,
            opts: ['C', 'B♭', 'G', 'A'], ans: 'C',
            rule: 'F(1)–G(2)–A(3)–B♭(4)–C(5 = Dominant).',
            zhRule: 'F 大调第五级属音为 C。',
          },
        ],
      },
      {
        id: 'p3_m4', sec: 7, contextScore: true, stem: 'Music in Context — Tempo & cadence.',
        items: [
          {
            id: 'p3_m4a', prompt: 'What does "Andantino" mean?', marks: 1,
            opts: ['Slightly faster than Andante (or slightly slower in older usage)', 'Very fast and fiery', 'As slow as possible', 'Sudden stop'],
            ans: 'Slightly faster than Andante (or slightly slower in older usage)',
            rule: 'Andantino is the diminutive of Andante (in ABRSM Grade 5, generally slightly faster than Andante, though historically also slightly slower).',
            zhRule: 'Andantino = 小行板（略快于 Andante，早期用法中也可指略慢）。',
          },
          {
            id: 'p3_m4b', prompt: 'Bar 7 ends with G4–E4 (C major = V) resolving to F4 in bar 8 (I). Name the cadence.', marks: 1,
            opts: ['Perfect cadence (V → I)', 'Plagal cadence (IV → I)', 'Imperfect cadence (I → V)'], ans: 'Perfect cadence (V → I)',
            rule: 'C major (V) resolving to F major (I) = Perfect cadence.',
            zhRule: '属和弦 V 解决至主和弦 I = 完全终止。',
          },
        ],
      },
      {
        id: 'p3_m5', sec: 7, contextScore: true, stem: 'Music in Context — Instruments & note values.',
        items: [
          {
            id: 'p3_m5a', prompt: 'In bar 2, the note on beat 1 is A4 followed by a quaver B♭4. Because of the key signature, is the B in bar 2 played as B♭ or B♮?', marks: 1,
            opts: ['B♭ (key signature applies throughout)', 'B♮ (only applies to bar 1)'], ans: 'B♭ (key signature applies throughout)',
            rule: 'Key signature flats apply to every octave in every bar unless cancelled by a natural.',
            zhRule: '调号中的降号对全曲所有八度持续生效，除非出现还原记号。',
          },
          {
            id: 'p3_m5b', prompt: 'Which orchestral instrument could play this melody at written pitch in Treble clef?', marks: 1,
            opts: ['Oboe', 'Viola', 'Cello', 'Horn in F'], ans: 'Oboe',
            rule: 'Oboe reads Treble clef at concert pitch and fits E4–F5 easily; Viola uses Alto clef, Cello Bass/Tenor, Horn in F transposes.',
            zhRule: '双簧管不移调、读高音谱号，完全覆盖 E4–F5。',
          },
        ],
      },
    ],
  };
})();
