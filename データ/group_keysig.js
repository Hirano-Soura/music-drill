window.__addMusic({
  "kind": "group",
  "id": "keysig",
  "order": 3,
  "title": "調号",
  "lead": "調号を見て調を答える（長調と、同じ調号の短調＝平行調）。逆に、調の名前から調号を答える。♯・♭ 4 つまでを先に固め、7 つまでへ広げる。",
  "intro": [
    "調号は、音部記号のすぐ右に書く ♯ か ♭ のまとまり。曲の終わりまで、その文字の音すべて（どのオクターブでも）に効く。",
    {"list": [
      "♯ は F C G D A E B の順に付く。♭ はその逆で B E A D G C F の順",
      "♯ の長調: いちばん右の ♯ の半音上が主音（F♯ 1 つならト長調）",
      "♭ の長調: 右から 2 つ目の ♭ が主音（B♭ E♭ なら変ロ長調）。♭ 1 つだけはヘ長調",
      "同じ調号の短調（平行調）は、長調の主音から短3度下が主音（ハ長調とイ短調、ト長調とホ短調）"
    ]},
    {"table": "keysig", "max": 7},
    {"staff": {"clef": "treble", "fifths": 3, "caption": "♯ 3 つ（▶ でその長調の音階）"}},
    {"staff": {"clef": "treble", "fifths": -3, "caption": "♭ 3 つ（▶ でその長調の音階）"}},
    "調の名前は、日本式では長調・短調の前に音名（ハ・ト・変ロ…）を付ける。英米式は G major・E minor、ドイツ式は G-Dur・e-Moll（短調は小文字）。"
  ],
  "ranges": [
    {"id": "keysig-read-4", "type": "keysig", "title": "調号 → 調（4 つまで）", "lead": "ト音記号。♯・♭ 0〜4 つ",
     "spec": {"clef": "treble", "max": 4, "dir": "read"}},
    {"id": "keysig-write-4", "type": "keysig", "title": "調 → 調号（4 つまで）", "lead": "長調と短調の名前から、♯・♭ の数を答える",
     "spec": {"clef": "treble", "max": 4, "dir": "write"}},
    {"id": "keysig-read-7", "type": "keysig", "title": "調号 → 調（7 つまで）", "lead": "ト音記号。♯・♭ 0〜7 つ",
     "spec": {"clef": "treble", "max": 7, "dir": "read"}},
    {"id": "keysig-bass-7", "type": "keysig", "title": "調号 → 調（ヘ音記号）", "lead": "ヘ音記号の調号の位置で。♯・♭ 0〜7 つ",
     "spec": {"clef": "bass", "max": 7, "dir": "read"}},
    {"id": "keysig-write-7", "type": "keysig", "title": "調 → 調号（7 つまで）", "lead": "長調と短調の名前から、♯・♭ の数を答える",
     "spec": {"clef": "treble", "max": 7, "dir": "write"}}
  ]
});
