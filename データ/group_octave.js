window.__addMusic({
  "kind": "group",
  "id": "octave",
  "order": 1,
  "title": "オクターブごと",
  "lead": "1 オクターブ（ドから上のドまでの 8 音）ずつ覚える。8 音だけなので早く固まる。固まったら隣のオクターブへ進み、最後にオクターブの番号まで答えて区別する。全部が達成になったら、次の「単音」で範囲を混ぜて仕上げる。",
  "intro": [
    "1 オクターブは、ある音から、上の同じ名前の音まで（ドから上のドまで）。上のドは周波数がちょうど 2 倍で、よく溶け合うので同じ名前で呼ぶ。",
    {"staff": {"clef": "treble", "notes": [["C4"], ["D4"], ["E4"], ["F4"], ["G4"], ["A4"], ["B4"], ["C5"]], "names": "octave", "caption": "ト音記号の C4〜C5（▶ で上がる）"}},
    "オクターブの番号は国際式で数える。ピアノの真ん中のドが C4。番号は C で変わり、B4 の次が C5 になる（A4 = 440 Hz のラは、真ん中のドのすぐ上のラ）。",
    {"table": "place", "note": "C4"},
    {"list": [
      "8 音だけを先に固める。ドの位置さえ覚えれば、線・間・線…と 1 つずつ上がるだけで残りが読める",
      "同じ文字は、1 オクターブ上で線と間が入れ替わる（ト音記号の C4 は線、C5 は間）。線と間を合わせて 7 段上が同じ文字",
      "進め方: ト音記号の C4〜C5 → C5〜C6 → 番号まで答える → ヘ音記号の C3〜C4 → C2〜C3 → 番号まで。全部が達成になったら「単音」で混ぜる"
    ]},
    {"staff": {"clef": "bass", "notes": [["C3"], ["D3"], ["E3"], ["F3"], ["G3"], ["A3"], ["B3"], ["C4"]], "names": "octave", "caption": "ヘ音記号の C3〜C4"}},
    "ト音記号とヘ音記号を上下に並べた大譜表では、C4 が 2 つの五線のちょうど間に来る（上の五線の下第1線と、下の五線の上第1線が同じ音）。"
  ],
  "ranges": [
    {"id": "octave-treble-4", "type": "note", "title": "ト音記号・C4〜C5", "lead": "真ん中のド C4（下第1線）から C5（第3間）まで",
     "spec": {"clef": "treble", "low": "C4", "high": "C5", "accidentals": false}},
    {"id": "octave-treble-5", "type": "note", "title": "ト音記号・C5〜C6", "lead": "C5（第3間）から C6（上第2線）まで",
     "spec": {"clef": "treble", "low": "C5", "high": "C6", "accidentals": false}},
    {"id": "octave-treble-num", "type": "note", "title": "ト音記号・番号まで（C4〜C6）", "lead": "2 オクターブを混ぜ、C4・C5 のようにオクターブの番号まで答える",
     "spec": {"clef": "treble", "low": "C4", "high": "C6", "accidentals": false, "octave": true}},
    {"id": "octave-bass-3", "type": "note", "title": "ヘ音記号・C3〜C4", "lead": "C3（第2間）から真ん中のド C4（上第1線）まで",
     "spec": {"clef": "bass", "low": "C3", "high": "C4", "accidentals": false}},
    {"id": "octave-bass-2", "type": "note", "title": "ヘ音記号・C2〜C3", "lead": "C2（下第2線）から C3（第2間）まで",
     "spec": {"clef": "bass", "low": "C2", "high": "C3", "accidentals": false}},
    {"id": "octave-bass-num", "type": "note", "title": "ヘ音記号・番号まで（C2〜C4）", "lead": "2 オクターブを混ぜ、C2・C3 のようにオクターブの番号まで答える",
     "spec": {"clef": "bass", "low": "C2", "high": "C4", "accidentals": false, "octave": true}},
    {"id": "octave-alto-3", "type": "note", "title": "ハ音記号・C3〜C4", "lead": "C3（下第2間）から真ん中のド C4（第3線）まで",
     "spec": {"clef": "alto", "low": "C3", "high": "C4", "accidentals": false}},
    {"id": "octave-alto-4", "type": "note", "title": "ハ音記号・C4〜C5", "lead": "真ん中のド C4（第3線）から C5（上第2間）まで",
     "spec": {"clef": "alto", "low": "C4", "high": "C5", "accidentals": false}}
  ]
});
