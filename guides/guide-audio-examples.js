/* Original Click-to-Hear Audio-Score Examples for Dottino's 5 ABRSM Grade 5 Theory SEO Guides
   100% original musical motifs engraved with VexFlow + played via Salamander Grand Piano (/audio/sal/).
   Zero third-party copyrighted scores; zero TTS. */
(function () {
  const BANK = {
    'mock-test': {
      heading: 'Hear 3 high-frequency Grade 5 exam traps (real piano)',
      sub: 'Unlike static worksheets, every example below plays on a real grand piano with live note highlighting and 0.75× slow playback.',
      items: [
        {
          id: 'mock-rhythm-78',
          eyebrow: 'Section 01 · Rhythm & Irregular Time',
          title: '7/8 Irregular Time (3+2+2) vs 9/8 Compound Triple (3+3+3)',
          subtitle: 'Compare 7 beamed quavers against 9 quavers — switch to 0.75× to feel the uneven 3+2+2 pulse.',
          defaultVariant: 0,
          variants: [
            {
              key: '7-8',
              label: '7/8 (3 + 2 + 2)',
              score: {
                clef: 'treble', keySig: 'G', timeSig: '7/8', scale: 1.12, barWidth: 320, height: 118,
                notes: [
                  { keys: ['e/4'], dur: '8' }, { keys: ['f#/4'], dur: '8', explicitAcc: false }, { keys: ['g/4'], dur: '8' },
                  { keys: ['a/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
                  { keys: ['f#/4'], dur: '8', explicitAcc: false }, { keys: ['e/4'], dur: '8' },
                ],
                beams: [[0, 2], [3, 4], [5, 6]],
              },
              events: [
                { midis: [64, 52], dur: 0.24, vel: 0.88, noteIdx: 0, label: 'Group 1 (3) · ONE' },
                { midis: [66], dur: 0.24, vel: 0.62, noteIdx: 1, label: 'Group 1 · 2' },
                { midis: [67], dur: 0.24, vel: 0.62, noteIdx: 2, label: 'Group 1 · 3' },
                { midis: [69, 55], dur: 0.24, vel: 0.84, noteIdx: 3, label: 'Group 2 (2) · ONE' },
                { midis: [67], dur: 0.24, vel: 0.62, noteIdx: 4, label: 'Group 2 · 2' },
                { midis: [66, 59], dur: 0.24, vel: 0.84, noteIdx: 5, label: 'Group 3 (2) · ONE' },
                { midis: [64], dur: 0.42, vel: 0.72, noteIdx: 6, label: 'Group 3 · 2 (= 7 quavers)' },
              ],
            },
            {
              key: '9-8',
              label: '9/8 (3 + 3 + 3)',
              score: {
                clef: 'treble', keySig: 'G', timeSig: '9/8', scale: 1.06, barWidth: 360, height: 118,
                notes: [
                  { keys: ['g/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['b/4'], dur: '8' },
                  { keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['a/4'], dur: '8' },
                  { keys: ['b/4'], dur: '8' }, { keys: ['a/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
                ],
                beams: [[0, 2], [3, 5], [6, 8]],
              },
              events: [
                { midis: [67, 55], dur: 0.24, vel: 0.88, noteIdx: 0, label: 'Beat 1 (3) · ONE' },
                { midis: [69], dur: 0.24, vel: 0.60, noteIdx: 1, label: 'Beat 1 · 2' },
                { midis: [71], dur: 0.24, vel: 0.60, noteIdx: 2, label: 'Beat 1 · 3' },
                { midis: [72, 60], dur: 0.24, vel: 0.82, noteIdx: 3, label: 'Beat 2 (3) · TWO' },
                { midis: [71], dur: 0.24, vel: 0.60, noteIdx: 4, label: 'Beat 2 · 2' },
                { midis: [69], dur: 0.24, vel: 0.60, noteIdx: 5, label: 'Beat 2 · 3' },
                { midis: [71, 62], dur: 0.24, vel: 0.82, noteIdx: 6, label: 'Beat 3 (3) · THREE' },
                { midis: [69], dur: 0.24, vel: 0.60, noteIdx: 7, label: 'Beat 3 · 2' },
                { midis: [67], dur: 0.44, vel: 0.72, noteIdx: 8, label: 'Beat 3 · 3 (= 9 quavers)' },
              ],
            },
          ],
        },
        {
          id: 'mock-interval-compound',
          eyebrow: 'Section 04 · Compound Intervals',
          title: 'Simple Major 3rd (C3–E3) vs Compound Major 10th (C3–E4)',
          subtitle: 'Adding an octave adds +7 to the interval number (3 + 7 = 10th), preserving Major quality.',
          variants: [
            {
              key: 'maj3',
              label: 'Major 3rd (C3–E3)',
              score: {
                clef: 'bass', scale: 1.18, barWidth: 280, height: 124,
                notes: [{ keys: ['c/3', 'e/3'], dur: 'h', label: 'Maj 3rd' }, { keys: ['c/3', 'e/4'], dur: 'h', label: 'Maj 10th' }],
              },
              events: [
                { midis: [48], dur: 0.52, noteIdx: 0, label: 'Lower note · C3' },
                { midis: [52], dur: 0.58, noteIdx: 0, label: 'Upper note · E3 (Major 3rd)' },
                { midis: [48, 52], dur: 1.15, noteIdx: 0, label: 'Major 3rd sounding together' },
              ],
            },
            {
              key: 'maj10',
              label: 'Major 10th (C3–E4)',
              score: {
                clef: 'bass', scale: 1.18, barWidth: 280, height: 124,
                notes: [{ keys: ['c/3', 'e/3'], dur: 'h', label: 'Maj 3rd' }, { keys: ['c/3', 'e/4'], dur: 'h', label: 'Maj 10th' }],
              },
              events: [
                { midis: [48], dur: 0.52, noteIdx: 1, label: 'Lower note · C3' },
                { midis: [64], dur: 0.58, noteIdx: 1, label: 'Upper note · E4 (3 + 7 = 10th)' },
                { midis: [48, 64], dur: 1.15, noteIdx: 1, label: 'Compound Major 10th sounding together' },
              ],
            },
          ],
        },
        {
          id: 'mock-cadence-g',
          eyebrow: 'Section 05 · Chords & Cadences',
          title: 'G Major: Perfect Cadence (V → I) vs Plagal Cadence (IV → I)',
          subtitle: 'Listen to the bass root movement: D → G (5 → 1) feels decisive; C → G (4 → 1) gives the warm “Amen” close.',
          variants: [
            {
              key: 'perfect',
              label: 'Perfect (V → I · D→G)',
              score: {
                clef: 'treble', keySig: 'G', scale: 1.16, barWidth: 290, height: 122,
                notes: [
                  { keys: ['d/4', 'f#/4', 'a/4'], dur: 'h', explicitAcc: false, label: 'V (D maj)' },
                  { keys: ['d/4', 'g/4', 'b/4'], dur: 'h', color: '#1E7F5C', label: 'I (G maj)' },
                ],
              },
              events: [
                { midis: [50, 62, 66, 69], dur: 0.92, noteIdx: 0, label: 'Chord V · D major (Bass D)' },
                { midis: [43, 62, 67, 71], dur: 1.40, noteIdx: 1, label: 'Chord I · G major (Bass G · Perfect ✓)' },
              ],
            },
            {
              key: 'plagal',
              label: 'Plagal (IV → I · C→G)',
              score: {
                clef: 'treble', keySig: 'G', scale: 1.16, barWidth: 290, height: 122,
                notes: [
                  { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', label: 'IV (C maj)' },
                  { keys: ['d/4', 'g/4', 'b/4'], dur: 'h', color: '#1E7F5C', label: 'I (G maj)' },
                ],
              },
              events: [
                { midis: [48, 64, 67, 72], dur: 0.92, noteIdx: 0, label: 'Chord IV · C major (Bass C)' },
                { midis: [43, 62, 67, 71], dur: 1.40, noteIdx: 1, label: 'Chord I · G major (Bass G · Plagal “Amen”)' },
              ],
            },
          ],
        },
      ],
    },

    'transposition': {
      heading: 'Hear Written vs Sounding pitch for all 3 Grade 5 instruments',
      sub: 'Switch between Written and Sounding tabs (or 0.75× slow speed) so your ear locks in why Written → Sounding moves DOWN.',
      items: [
        {
          id: 'tr-bb-clarinet',
          eyebrow: 'Instrument 01 · Clarinet in B♭',
          title: 'Clarinet in B♭: Written C–D–E–F → Sounding B♭–C–D–E♭ (Down Major 2nd)',
          subtitle: 'Reads C, sounds B♭ — every note drops by 1 whole tone (2 semitones).',
          variants: [
            {
              key: 'written',
              label: 'Written (C4–F4)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 122,
                notes: [{ keys: ['c/4'], dur: 'q', label: 'C4' }, { keys: ['d/4'], dur: 'q', label: 'D4' }, { keys: ['e/4'], dur: 'q', label: 'E4' }, { keys: ['f/4'], dur: 'q', label: 'F4' }],
              },
              events: [
                { midis: [60], dur: 0.42, noteIdx: 0, label: 'Written C4' },
                { midis: [62], dur: 0.42, noteIdx: 1, label: 'Written D4' },
                { midis: [64], dur: 0.42, noteIdx: 2, label: 'Written E4' },
                { midis: [65], dur: 0.65, noteIdx: 3, label: 'Written F4' },
              ],
            },
            {
              key: 'sounding',
              label: 'Sounding B♭ (Down Maj 2nd)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 132,
                notes: [{ keys: ['bb/3'], dur: 'q', color: '#1E7F5C', label: 'B♭3' }, { keys: ['c/4'], dur: 'q', color: '#1E7F5C', label: 'C4' }, { keys: ['d/4'], dur: 'q', color: '#1E7F5C', label: 'D4' }, { keys: ['eb/4'], dur: 'q', color: '#1E7F5C', label: 'E♭4' }],
              },
              events: [
                { midis: [58], dur: 0.42, noteIdx: 0, label: 'Sounding B♭3 (down M2)' },
                { midis: [60], dur: 0.42, noteIdx: 1, label: 'Sounding C4' },
                { midis: [62], dur: 0.42, noteIdx: 2, label: 'Sounding D4' },
                { midis: [63], dur: 0.65, noteIdx: 3, label: 'Sounding E♭4' },
              ],
            },
          ],
        },
        {
          id: 'tr-a-clarinet',
          eyebrow: 'Instrument 02 · Clarinet in A',
          title: 'Clarinet in A: Written C–E–G–C → Sounding A–C♯–E–A (Down Minor 3rd)',
          subtitle: 'Reads C, sounds A — drops a Minor 3rd (3 semitones) and adds 3 sharps to the key.',
          variants: [
            {
              key: 'written',
              label: 'Written (C major triad)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 122,
                notes: [{ keys: ['c/4'], dur: 'q', label: 'C4' }, { keys: ['e/4'], dur: 'q', label: 'E4' }, { keys: ['g/4'], dur: 'q', label: 'G4' }, { keys: ['c/5'], dur: 'q', label: 'C5' }],
              },
              events: [
                { midis: [60], dur: 0.42, noteIdx: 0, label: 'Written C4' },
                { midis: [64], dur: 0.42, noteIdx: 1, label: 'Written E4' },
                { midis: [67], dur: 0.42, noteIdx: 2, label: 'Written G4' },
                { midis: [72], dur: 0.68, noteIdx: 3, label: 'Written C5' },
              ],
            },
            {
              key: 'sounding',
              label: 'Sounding A (Down Min 3rd)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 134,
                notes: [{ keys: ['a/3'], dur: 'q', color: '#1E7F5C', label: 'A3' }, { keys: ['c#/4'], dur: 'q', color: '#1E7F5C', label: 'C♯4' }, { keys: ['e/4'], dur: 'q', color: '#1E7F5C', label: 'E4' }, { keys: ['a/4'], dur: 'q', color: '#1E7F5C', label: 'A4' }],
              },
              events: [
                { midis: [57], dur: 0.42, noteIdx: 0, label: 'Sounding A3 (down min 3rd)' },
                { midis: [61], dur: 0.42, noteIdx: 1, label: 'Sounding C♯4' },
                { midis: [64], dur: 0.42, noteIdx: 2, label: 'Sounding E4' },
                { midis: [69], dur: 0.68, noteIdx: 3, label: 'Sounding A4' },
              ],
            },
          ],
        },
        {
          id: 'tr-f-horn',
          eyebrow: 'Instrument 03 · Horn in F',
          title: 'Horn in F: Written G–A–B–C → Sounding C–D–E–F (Down Perfect 5th)',
          subtitle: 'Written G major sounds a Perfect 5th lower in C major (remove 1 sharp).',
          variants: [
            {
              key: 'written',
              label: 'Written (G4–C5)',
              score: {
                clef: 'treble', keySig: 'G', scale: 1.14, barWidth: 290, height: 122,
                notes: [{ keys: ['g/4'], dur: 'q', label: 'G4' }, { keys: ['a/4'], dur: 'q', label: 'A4' }, { keys: ['b/4'], dur: 'q', label: 'B4' }, { keys: ['c/5'], dur: 'q', label: 'C5' }],
              },
              events: [
                { midis: [67], dur: 0.42, noteIdx: 0, label: 'Written G4' },
                { midis: [69], dur: 0.42, noteIdx: 1, label: 'Written A4' },
                { midis: [71], dur: 0.42, noteIdx: 2, label: 'Written B4' },
                { midis: [72], dur: 0.68, noteIdx: 3, label: 'Written C5' },
              ],
            },
            {
              key: 'sounding',
              label: 'Sounding F Horn (Down P5)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 126,
                notes: [{ keys: ['c/4'], dur: 'q', color: '#1E7F5C', label: 'C4' }, { keys: ['d/4'], dur: 'q', color: '#1E7F5C', label: 'D4' }, { keys: ['e/4'], dur: 'q', color: '#1E7F5C', label: 'E4' }, { keys: ['f/4'], dur: 'q', color: '#1E7F5C', label: 'F4' }],
              },
              events: [
                { midis: [60], dur: 0.42, noteIdx: 0, label: 'Sounding C4 (down P5)' },
                { midis: [62], dur: 0.42, noteIdx: 1, label: 'Sounding D4' },
                { midis: [64], dur: 0.42, noteIdx: 2, label: 'Sounding E4' },
                { midis: [65], dur: 0.68, noteIdx: 3, label: 'Sounding F4' },
              ],
            },
          ],
        },
      ],
    },

    'syllabus': {
      heading: 'Hear 3 core Grade 5 syllabus concepts in action',
      sub: 'Press Play all to hear minor scale leading notes, triad inversions, and Italian performance terms on a real grand piano.',
      items: [
        {
          id: 'syl-minor-scale',
          eyebrow: 'Section 03 · Keys & Scales',
          title: 'A Natural Minor (G♮) vs A Harmonic Minor (Raised 7th G♯)',
          subtitle: 'Hear how raising the 7th degree creates the strong semitone pull home to the tonic A.',
          defaultVariant: 1,
          variants: [
            {
              key: 'natural',
              label: 'Natural Minor (G♮)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 120,
                notes: [{ keys: ['e/5'], dur: 'q', label: 'E' }, { keys: ['f/5'], dur: 'q', label: 'F' }, { keys: ['gn/5'], dur: 'q', color: '#8A5A2B', label: 'G♮' }, { keys: ['a/5'], dur: 'h', label: 'A' }],
              },
              events: [
                { midis: [76], dur: 0.38, noteIdx: 0, label: 'E5 (5th)' },
                { midis: [77], dur: 0.38, noteIdx: 1, label: 'F5 (6th)' },
                { midis: [79], dur: 0.46, noteIdx: 2, label: 'G♮5 (whole-tone gap)' },
                { midis: [81], dur: 0.85, noteIdx: 3, label: 'A5 (tonic)' },
              ],
            },
            {
              key: 'harmonic',
              label: 'Harmonic Minor (G♯ ✓)',
              score: {
                clef: 'treble', scale: 1.14, barWidth: 290, height: 120,
                notes: [{ keys: ['e/5'], dur: 'q', label: 'E' }, { keys: ['f/5'], dur: 'q', label: 'F' }, { keys: ['g#/5'], dur: 'q', color: '#1E7F5C', label: 'G♯' }, { keys: ['a/5'], dur: 'h', label: 'A' }],
              },
              events: [
                { midis: [76], dur: 0.38, noteIdx: 0, label: 'E5 (5th)' },
                { midis: [77], dur: 0.38, noteIdx: 1, label: 'F5 (6th)' },
                { midis: [80], dur: 0.50, noteIdx: 2, label: 'G♯5 (raised leading note)' },
                { midis: [81], dur: 0.85, noteIdx: 3, label: 'A5 (resolves home!)' },
              ],
            },
          ],
        },
        {
          id: 'syl-inversions',
          eyebrow: 'Section 05 · Chord Inversions',
          title: 'C Major Triad: Root (Ia) → 1st Inversion (Ib) → 2nd Inversion (Ic)',
          subtitle: 'Inversions depend strictly on the lowest bass note: C = a, E = b, G = c.',
          variants: [
            {
              key: 'inversions',
              label: 'Ia → Ib → Ic',
              score: {
                clef: 'treble', scale: 1.16, barWidth: 310, height: 124,
                notes: [
                  { keys: ['c/4', 'e/4', 'g/4'], dur: 'h', label: 'Ia (C bass)' },
                  { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', label: 'Ib (E bass)' },
                  { keys: ['g/4', 'c/5', 'e/5'], dur: 'h', label: 'Ic (G bass)' },
                ],
              },
              events: [
                { midis: [60, 64, 67], dur: 0.88, noteIdx: 0, label: 'Ia · Root position (C in bass)' },
                { midis: [64, 67, 72], dur: 0.88, noteIdx: 1, label: 'Ib · 1st inversion (E in bass)' },
                { midis: [67, 72, 76], dur: 1.15, noteIdx: 2, label: 'Ic · 2nd inversion (G in bass)' },
              ],
            },
          ],
        },
        {
          id: 'syl-terms',
          eyebrow: 'Section 06 · Performance Terms',
          title: 'Morendo (Dying Away) vs Stringendo (Pressing Faster)',
          subtitle: 'Hearing the expressive gesture makes Italian terms effortless to recall in the exam.',
          variants: [
            {
              key: 'morendo',
              label: 'Morendo (dying away)',
              score: {
                clef: 'treble', scale: 1.10, barWidth: 300, height: 114,
                notes: [
                  { keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' },
                  { keys: ['e/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['c/4'], dur: 'q' },
                ],
              },
              events: [69, 67, 65, 64, 62, 60].map((m, i) => ({
                midis: [m], dur: 0.34 + i * 0.095, vel: Math.max(0.18, 0.80 - i * 0.11), noteIdx: i,
                label: i >= 3 ? 'Morendo · slower & quieter…' : 'Morendo (dying away)',
              })),
            },
            {
              key: 'stringendo',
              label: 'Stringendo (pressing faster)',
              score: {
                clef: 'treble', scale: 1.10, barWidth: 300, height: 114,
                notes: [
                  { keys: ['a/4'], dur: 'q' }, { keys: ['g/4'], dur: 'q' }, { keys: ['f/4'], dur: 'q' },
                  { keys: ['e/4'], dur: 'q' }, { keys: ['d/4'], dur: 'q' }, { keys: ['c/4'], dur: 'q' },
                ],
              },
              events: [69, 67, 65, 64, 62, 60].map((m, i) => ({
                midis: [m], dur: Math.max(0.17, 0.42 - i * 0.045), vel: Math.min(0.90, 0.62 + i * 0.05), noteIdx: i,
                label: 'Stringendo · accelerating with tension',
              })),
            },
          ],
        },
      ],
    },

    'singapore': {
      heading: 'Hear 2 fast-track Singapore Grade 5 exam patterns',
      sub: 'Tap 0.75× slow speed or Play all to review irregular 7/8 beaming and B♭ clarinet transposition before booking your exam.',
      items: [
        {
          id: 'sg-rhythm-78',
          eyebrow: 'Week 1 Sprint · Irregular Time',
          title: '7/8 Grouped 2 + 2 + 3 (Count 7 Quavers, Never 3/4 or 9/8)',
          subtitle: 'Notice the longer 3-quaver group landing at the end of the bar.',
          variants: [
            {
              key: '7-8-223',
              label: 'Hear 7/8 (2 + 2 + 3)',
              score: {
                clef: 'treble', timeSig: '7/8', scale: 1.12, barWidth: 320, height: 118,
                notes: [
                  { keys: ['c/5'], dur: '8' }, { keys: ['b/4'], dur: '8' },
                  { keys: ['a/4'], dur: '8' }, { keys: ['g/4'], dur: '8' },
                  { keys: ['a/4'], dur: '8' }, { keys: ['b/4'], dur: '8' }, { keys: ['c/5'], dur: '8' },
                ],
                beams: [[0, 1], [2, 3], [4, 6]],
              },
              events: [
                { midis: [72, 60], dur: 0.24, vel: 0.88, noteIdx: 0, label: 'Group 1 (2) · ONE' },
                { midis: [71], dur: 0.24, vel: 0.60, noteIdx: 1, label: 'Group 1 · 2' },
                { midis: [69, 57], dur: 0.24, vel: 0.84, noteIdx: 2, label: 'Group 2 (2) · ONE' },
                { midis: [67], dur: 0.24, vel: 0.60, noteIdx: 3, label: 'Group 2 · 2' },
                { midis: [69, 53], dur: 0.24, vel: 0.86, noteIdx: 4, label: 'Group 3 (3) · ONE' },
                { midis: [71], dur: 0.24, vel: 0.62, noteIdx: 5, label: 'Group 3 · 2' },
                { midis: [72], dur: 0.44, vel: 0.76, noteIdx: 6, label: 'Group 3 · 3 (= 7/8)' },
              ],
            },
          ],
        },
        {
          id: 'sg-transpose-bb',
          eyebrow: 'Week 2 Sprint · Transposition',
          title: 'B♭ Clarinet: Written G–A–B–C → Sounding F–G–A–B♭',
          subtitle: 'Written G major drops a Major 2nd to sound in F major (1 flat).',
          variants: [
            {
              key: 'written',
              label: 'Written (G4–C5)',
              score: {
                clef: 'treble', keySig: 'G', scale: 1.14, barWidth: 290, height: 122,
                notes: [{ keys: ['g/4'], dur: 'q', label: 'G4' }, { keys: ['a/4'], dur: 'q', label: 'A4' }, { keys: ['b/4'], dur: 'q', label: 'B4' }, { keys: ['c/5'], dur: 'q', label: 'C5' }],
              },
              events: [
                { midis: [67], dur: 0.42, noteIdx: 0, label: 'Written G4' },
                { midis: [69], dur: 0.42, noteIdx: 1, label: 'Written A4' },
                { midis: [71], dur: 0.42, noteIdx: 2, label: 'Written B4' },
                { midis: [72], dur: 0.66, noteIdx: 3, label: 'Written C5' },
              ],
            },
            {
              key: 'sounding',
              label: 'Sounding (F4–B♭4 · Down M2)',
              score: {
                clef: 'treble', keySig: 'F', scale: 1.14, barWidth: 290, height: 122,
                notes: [{ keys: ['f/4'], dur: 'q', color: '#1E7F5C', label: 'F4' }, { keys: ['g/4'], dur: 'q', color: '#1E7F5C', label: 'G4' }, { keys: ['a/4'], dur: 'q', color: '#1E7F5C', label: 'A4' }, { keys: ['bb/4'], dur: 'q', explicitAcc: false, color: '#1E7F5C', label: 'B♭4' }],
              },
              events: [
                { midis: [65], dur: 0.42, noteIdx: 0, label: 'Sounding F4 (down M2)' },
                { midis: [67], dur: 0.42, noteIdx: 1, label: 'Sounding G4' },
                { midis: [69], dur: 0.42, noteIdx: 2, label: 'Sounding A4' },
                { midis: [70], dur: 0.66, noteIdx: 3, label: 'Sounding B♭4' },
              ],
            },
          ],
        },
      ],
    },

    'hong-kong': {
      heading: 'Hear 2 classic Hong Kong borderline-score traps (支援慢速 0.75× 聆聽)',
      sub: 'Compare identical sounding keys with different exam spellings, and hear how key context flips a cadence from Plagal to Imperfect.',
      items: [
        {
          id: 'hk-enharmonic',
          eyebrow: 'Section 04 · Enharmonic Spelling · 等音音程',
          title: 'Alto Clef: C4–F♯4 (Aug 4th) vs C4–G♭4 (Dim 5th)',
          subtitle: 'Identical piano pitch — count letter names first (C–D–E–F = 4th; C–D–E–F–G = 5th).',
          variants: [
            {
              key: 'aug4',
              label: 'C4–F♯4 (Aug 4th · 增四度)',
              score: {
                clef: 'alto', scale: 1.16, barWidth: 280, height: 124,
                notes: [{ keys: ['c/4', 'f#/4'], dur: 'h', color: '#1E7F5C', label: 'Aug 4th' }, { keys: ['c/4', 'gb/4'], dur: 'h', label: 'Dim 5th' }],
              },
              events: [
                { midis: [60], dur: 0.50, noteIdx: 0, label: 'Middle C (Alto line 3)' },
                { midis: [66], dur: 0.58, noteIdx: 0, label: 'F♯4 (C-D-E-F = 4 letters)' },
                { midis: [60, 66], dur: 1.10, noteIdx: 0, label: 'Augmented 4th together' },
              ],
            },
            {
              key: 'dim5',
              label: 'C4–G♭4 (Dim 5th · 減五度)',
              score: {
                clef: 'alto', scale: 1.16, barWidth: 280, height: 124,
                notes: [{ keys: ['c/4', 'f#/4'], dur: 'h', label: 'Aug 4th' }, { keys: ['c/4', 'gb/4'], dur: 'h', color: '#1E7F5C', label: 'Dim 5th' }],
              },
              events: [
                { midis: [60], dur: 0.50, noteIdx: 1, label: 'Middle C (Alto line 3)' },
                { midis: [66], dur: 0.58, noteIdx: 1, label: 'G♭4 (C-D-E-F-G = 5 letters)' },
                { midis: [60, 66], dur: 1.10, noteIdx: 1, label: 'Identical piano sound · Diminished 5th' },
              ],
            },
          ],
        },
        {
          id: 'hk-cadence-context',
          eyebrow: 'Section 05 · Cadence Context · 終止式調性語境',
          title: 'Same Two Chords (F maj → C maj): Plagal in C vs Imperfect in F',
          subtitle: 'Hear why reading the key signature first is mandatory before naming any Grade 5 cadence.',
          variants: [
            {
              key: 'plagal-c',
              label: 'In C Major → Plagal (IV–I 結束)',
              score: {
                clef: 'treble', scale: 1.16, barWidth: 280, height: 120,
                notes: [{ keys: ['f/4', 'a/4', 'c/5'], dur: 'h', label: 'F maj (IV)' }, { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', color: '#1E7F5C', label: 'C maj (I)' }],
              },
              events: [
                { midis: [48, 55, 60, 64], dur: 0.82, noteIdx: -1, label: 'C major context chord…' },
                { midis: [53, 57, 60, 65], dur: 0.86, noteIdx: 0, label: 'F major (IV)' },
                { midis: [48, 55, 60, 64], dur: 1.35, noteIdx: 1, label: 'C major (I · Plagal resolved home)' },
              ],
            },
            {
              key: 'imperfect-f',
              label: 'In F Major → Imperfect (I–V 懸停)',
              score: {
                clef: 'treble', keySig: 'F', scale: 1.16, barWidth: 280, height: 120,
                notes: [{ keys: ['f/4', 'a/4', 'c/5'], dur: 'h', label: 'F maj (I)' }, { keys: ['e/4', 'g/4', 'c/5'], dur: 'h', color: '#C84B2A', label: 'C maj (V)' }],
              },
              events: [
                { midis: [58, 62, 65, 70], dur: 0.82, noteIdx: -1, label: 'F major context (B♭ chord)…' },
                { midis: [53, 57, 60, 65], dur: 0.86, noteIdx: 0, label: 'F major (I)' },
                { midis: [48, 55, 60, 64], dur: 1.35, noteIdx: 1, label: 'C major (V · Imperfect question!)' },
              ],
            },
          ],
        },
      ],
    },
  };

  function boot() {
    const root = document.getElementById('guide-audio-examples');
    const AS = window.TheoryAudioScore;
    if (!root || !AS) return;
    const slug = root.getAttribute('data-guide');
    const pack = BANK[slug];
    if (!pack) return;

    root.innerHTML = `
      <h2 class="g-h2">${pack.heading}</h2>
      <p class="g-p">${pack.sub}</p>
      <div id="guide-as-playlist"></div>
      <div class="as-stack" id="guide-as-stack"></div>`;

    const stack = document.getElementById('guide-as-stack');
    const handles = [];
    pack.items.forEach((cfg) => {
      const slot = document.createElement('div');
      stack.appendChild(slot);
      const h = AS.mountCard(slot, Object.assign({}, cfg, {
        trackEvent: 'event/guide/hear-example',
        trackLabel: slug + ':' + cfg.id,
      }));
      if (h) handles.push(h);
    });

    AS.mountPlaylist(document.getElementById('guide-as-playlist'), handles, {
      trackEvent: 'event/guide/hear-example',
      page: slug,
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
