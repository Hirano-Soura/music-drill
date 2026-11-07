window.__addMusic({
  "kind": "group",
  "id": "interval",
  "order": 4,
  "title": "音程",
  "lead": "2 つの音の隔たりを、度数（何度）と質（長・短・完全・増・減）で答える。まず幹音（♯・♭ の無い音）だけで、次に増4度と減5度、最後に臨時記号つき。",
  "intro": [
    "音程は、下の音から上の音までを、両端の音を含めて文字で数える（C から E は C・D・E の 3 つで 3 度）。同じ音は 1 度、上の同じ文字は 8 度。",
    "同じ度数でも、間の半音の数で質が変わる。1・4・5・8 度は「完全」、2・3・6・7 度は「長」と「短」。完全・長より半音広いと「増」、完全・短より半音狭いと「減」。",
    {"table": "intervals", "from": "C4", "names": ["P1", "m2", "M2", "m3", "M3", "P4", "A4", "d5", "P5", "m6", "M6", "m7", "M7", "P8"]},
    {"staff": {"clef": "treble", "notes": [["C4", "E4"], ["D4", "F4"], ["C4", "G4"], ["F4", "B4"], ["B4", "F5"]], "names": "interval", "caption": "幹音どうしでも、間の半音の数で質が変わる"}},
    {"list": [
      "幹音（♯・♭ の無い音）だけなら、3 度は E–F か B–C の半音を挟むと短3度、挟まなければ長3度",
      "F から B は増4度、B から F は減5度。どちらも半音 6 つで、同じ鍵盤でも書かれた文字で名前が変わる",
      "♯・♭ が付いたら、まず幹音で度数と質を出し、半音広がれば 1 段上（短→長→増）、狭まれば 1 段下（長→短→減）"
    ]}
  ],
  "ranges": [
    {"id": "interval-basic", "type": "interval", "title": "幹音・長短完全", "lead": "ト音記号の C4 〜 C5。長・短・完全の 1〜8 度",
     "spec": {"clef": "treble", "low": "C4", "high": "C5", "accidentals": false, "qualities": ["P", "M", "m"], "maxNum": 8}},
    {"id": "interval-tritone", "type": "interval", "title": "幹音・増4度と減5度まで", "lead": "C4 〜 G5。ファとシの間の増4度・減5度を入れる",
     "spec": {"clef": "treble", "low": "C4", "high": "G5", "accidentals": false, "qualities": ["P", "M", "m", "A", "d"], "maxNum": 8}},
    {"id": "interval-acc", "type": "interval", "title": "♯・♭ つき", "lead": "C4 〜 C5 に ♯・♭ を混ぜる。増・減の音程が増える",
     "spec": {"clef": "treble", "low": "C4", "high": "C5", "accidentals": true, "qualities": ["P", "M", "m", "A", "d"], "maxNum": 8}},
    {"id": "interval-bass", "type": "interval", "title": "ヘ音記号", "lead": "C3 〜 C4。長・短・完全と、増4度・減5度",
     "spec": {"clef": "bass", "low": "C3", "high": "C4", "accidentals": false, "qualities": ["P", "M", "m", "A", "d"], "maxNum": 8}}
  ]
});
