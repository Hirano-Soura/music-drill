window.__addMusic({
  "kind": "group",
  "id": "note",
  "order": 2,
  "title": "単音",
  "lead": "五線の 1 音を音名で答える。オクターブごとに覚えた音を、ここで広い範囲に混ぜて仕上げる。まず五線の中、次に加線、最後に ♯・♭ の付いた音。ト音記号とヘ音記号の両方を読めるようにする。",
  "intro": [
    "五線は下から第1線〜第5線と数え、線と線の間を下から第1間〜第4間と数える。五線からはみ出す音は、短い線（加線）を足して書き、五線に近い側から下第1線・上第1線…と数える。",
    {"table": "lines", "clefs": ["treble", "bass"]},
    {"staff": {"clef": "treble", "notes": [["E4"], ["F4"], ["G4"], ["A4"], ["B4"], ["C5"], ["D5"], ["E5"], ["F5"]], "names": "class", "caption": "ト音記号の五線の中（下から）"}},
    {"staff": {"clef": "bass", "notes": [["G2"], ["A2"], ["B2"], ["C3"], ["D3"], ["E3"], ["F3"], ["G3"], ["A3"]], "names": "class", "caption": "ヘ音記号の五線の中（下から）"}},
    {"list": [
      "ト音記号は、渦巻きの中心の第2線が G（ソ）。ヘ音記号は、2 つの点に挟まれた第4線が F（ファ）。この線から近い音を数えると速い",
      "線と間は交互に並ぶ。線の音から 1 つ上の間は 2 度上（隣の文字）、1 つ上の線は 3 度上（1 つ飛ばした文字）",
      "覚え方の例: ト音記号の間は下から F A C E（英語の face）、線は E G B D F"
    ]},
    {"table": "place", "note": "C4"},
    "♯（シャープ）は半音上げ、♭（フラット）は半音下げ、♮（ナチュラル）は元の高さに戻す。臨時記号は音符の左に書き、その小節の中の同じ位置の音に効く。",
    {"staff": {"clef": "treble", "notes": [["F#4"], ["Bb4"], ["C#5"], ["Eb5"]], "names": "class", "caption": "♯・♭ の付いた音"}},
    "E と F、B と C の間はもともと半音なので、E♯ は F と、C♭ は B と同じ鍵盤になる（異名同音）。このドリルでは、書かれた文字のとおりに答える。"
  ],
  "ranges": [
    {"id": "note-treble", "type": "note", "title": "ト音記号・五線の中", "lead": "E4（第1線）〜 F5（第5線）",
     "spec": {"clef": "treble", "low": "E4", "high": "F5", "accidentals": false}},
    {"id": "note-treble-ledger", "type": "note", "title": "ト音記号・加線まで", "lead": "A3（下第2線）〜 C6（上第2線）",
     "spec": {"clef": "treble", "low": "A3", "high": "C6", "accidentals": false}},
    {"id": "note-bass", "type": "note", "title": "ヘ音記号・五線の中", "lead": "G2（第1線）〜 A3（第5線）",
     "spec": {"clef": "bass", "low": "G2", "high": "A3", "accidentals": false}},
    {"id": "note-bass-ledger", "type": "note", "title": "ヘ音記号・加線まで", "lead": "C2（下第2線）〜 E4（上第2線）",
     "spec": {"clef": "bass", "low": "C2", "high": "E4", "accidentals": false}},
    {"id": "note-treble-acc", "type": "note", "title": "ト音記号・♯ と ♭", "lead": "C4 〜 A5 に、♯・♭ の付いた音を混ぜる",
     "spec": {"clef": "treble", "low": "C4", "high": "A5", "accidentals": true}},
    {"id": "note-bass-acc", "type": "note", "title": "ヘ音記号・♯ と ♭", "lead": "E2 〜 C4 に、♯・♭ の付いた音を混ぜる",
     "spec": {"clef": "bass", "low": "E2", "high": "C4", "accidentals": true}},
    {"id": "note-alto", "type": "note", "title": "ハ音記号（アルト記号）", "lead": "ビオラの楽譜。第3線が C4。E3 〜 A4",
     "spec": {"clef": "alto", "low": "E3", "high": "A4", "accidentals": false}}
  ]
});
