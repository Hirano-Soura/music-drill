window.__addMusic({
  "kind": "group",
  "id": "chord",
  "order": 6,
  "title": "コード",
  "lead": "コード名から構成音を、五線の和音からコード名を答える。三和音から七の和音へ、基本形から転回形へ広げる。同じ構成音で名前が 2 つあるもの（C6 と Am7/C など）は、どちらを選んでも正解。テンションは辞書の分野「コード」と一緒に足す。",
  "intro": [
    "三和音は、根音の上に 3 度ずつ 2 つ重ねた 3 音（根音・第3音・第5音）。七の和音は、さらに 3 度上の第7音を重ねた 4 音。",
    "コード名は「根音の文字＋種類」。種類は、根音から第3音・第5音（・第7音）までの度数の質で決まる。",
    {"table": "chords", "root": "C", "types": ["", "m", "dim", "aug", "sus4", "7", "maj7", "m7", "m7b5", "dim7", "6"]},
    {"staff": {"clef": "treble", "notes": [["C4", "E4", "G4"], ["C4", "Eb4", "G4"], ["G4", "B4", "D5", "F5"], ["D4", "F4", "A4", "C5"]], "names": "chord", "caption": "メジャー・マイナー・七の和音"}},
    "いちばん下の音が根音でない並びを転回形という。コード名は、分母（オンコード）にいちばん下の音を書く（C/E は C の第1転回形、C/G は第2転回形）。",
    {"staff": {"clef": "treble", "notes": [["C4", "E4", "G4"], ["E4", "G4", "C5"], ["G4", "C5", "E5"]], "names": "chord", "caption": "基本形と転回形"}},
    {"list": [
      "五線の和音は、まず 3 度ずつ積み直して根音を探す（E G C なら C E G に直して根音は C）",
      "同じ 4 音でも、どの音を根音と見るかで名前が 2 つになることがある（C E G A は C6 とも Am7/C とも読める）。このドリルではどちらも正解"
    ]}
  ],
  "ranges": [
    {"id": "chord-tones-triad", "type": "chord-tones", "title": "三和音の構成音", "lead": "コード名を見て、構成音を 4 択で",
     "spec": {"clef": "treble", "show": "name", "roots": ["C", "D", "E", "F", "G", "A", "B", "Bb", "Eb", "Ab", "F#"], "types": ["", "m", "dim", "aug", "sus4"]}},
    {"id": "chord-tones-7th", "type": "chord-tones", "title": "七の和音の構成音", "lead": "7・maj7・m7・m7(♭5)・dim7 など",
     "spec": {"clef": "treble", "show": "name", "roots": ["C", "D", "E", "F", "G", "A", "B", "Bb", "Eb", "Ab", "F#"], "types": ["7", "maj7", "m7", "m7b5", "dim7", "mmaj7", "6", "m6"]}},
    {"id": "chord-name-triad", "type": "chord-name", "title": "五線の三和音 → コード名", "lead": "基本形だけ",
     "spec": {"clef": "treble", "low": "C4", "roots": ["C", "D", "E", "F", "G", "A", "B", "Bb", "Eb"], "types": ["", "m", "dim", "aug"], "inversions": false}},
    {"id": "chord-name-inv", "type": "chord-name", "title": "三和音の転回形 → コード名", "lead": "いちばん下の音が根音でないときは、分母（オンコード）で書く",
     "spec": {"clef": "treble", "low": "C4", "roots": ["C", "D", "E", "F", "G", "A", "B", "Bb", "Eb"], "types": ["", "m"], "inversions": true}},
    {"id": "chord-name-7th", "type": "chord-name", "title": "七の和音 → コード名", "lead": "基本形と転回形。6 と m7 の転回形のように、名前が 2 つあるものはどちらも正解",
     "spec": {"clef": "treble", "low": "C4", "roots": ["C", "D", "E", "F", "G", "A", "B", "Bb"], "types": ["7", "maj7", "m7", "m7b5", "6"], "inversions": true}}
  ]
});
