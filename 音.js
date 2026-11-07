// 音を鳴らす（改善計画 項目48-1 第5段。計画/音楽.md の決定5・11）
//
// 何をどの順で鳴らすかは 出題.js の sound(q)、周波数は 理論.js の freq が決める。ここは Web Audio で鳴らすだけ（LD-1）。
// 音源ファイルは使わない。発振器（三角波＋倍音の正弦波）を減衰させて、ピアノに近い「打って消える」音にする。
//
// 使い方: MusicSound.play(events)。events は [{t: 始め（秒）, d: 長さ（秒）, notes: [オクターブつきの音]}]
//   play は前に鳴らしていた音を止めてから鳴らす。鳴らせない端末（AudioContext が無い）では false を返す
//   スマホのブラウザは、利用者の操作（タップ）の中で初めて音を出せる。最初の play はボタンを押した処理から呼ぶ
(function (G) {
  "use strict";
  var T = G.MusicTheory;
  var ctx = null, bus = null, oscs = [];

  // 倍音の重ね方（基音に対する倍率・波形・音量）
  var PARTIALS = [{mul: 1, type: "triangle", gain: 1}, {mul: 2, type: "sine", gain: 0.22}, {mul: 3, type: "sine", gain: 0.07}];

  function available() { return !!(G.AudioContext || G.webkitAudioContext); }
  function context() {
    if (ctx) return ctx;
    var AC = G.AudioContext || G.webkitAudioContext;
    if (!AC) return null;
    // iPhone の消音スイッチが入っていても鳴らす（Safari 17 から。無い端末では何もしない）
    try { if (G.navigator && G.navigator.audioSession) G.navigator.audioSession.type = "playback"; } catch (e) {}
    ctx = new AC();
    return ctx;
  }

  // 1 音: 立ち上がり 12ms → 0.25 秒で 35% まで減衰 → 長さ d の後 0.35 秒で消える
  function voice(ac, out, f, t0, d, vol) {
    var g = ac.createGain(), end = t0 + d + 0.35;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(vol * 0.35, t0 + Math.min(0.25, d * 0.6));
    g.gain.setValueAtTime(vol * 0.35, t0 + d);
    g.gain.exponentialRampToValueAtTime(0.0001, end);
    g.connect(out);
    PARTIALS.forEach(function (h) {
      var o = ac.createOscillator(), hg = ac.createGain();
      o.type = h.type;
      o.frequency.setValueAtTime(f * h.mul, t0);
      hg.gain.value = h.gain;
      o.connect(hg); hg.connect(g);
      o.start(t0); o.stop(end + 0.05);
      oscs.push(o);
    });
  }

  // 鳴っている音を止める。いきなり切るとプツッと鳴るので、30ms で音量を下げてから止める
  function stop() {
    if (!ctx || !bus) return;
    var now = ctx.currentTime;
    bus.gain.setTargetAtTime(0, now, 0.01);
    oscs.forEach(function (o) { try { o.stop(now + 0.08); } catch (e) {} });
    oscs = []; bus = null;
  }

  function play(events) {
    var ac = context();
    if (!ac) return false;
    if (ac.state === "suspended" && ac.resume) ac.resume();
    stop();
    bus = ac.createGain();
    bus.gain.value = 0.9;
    bus.connect(ac.destination);
    var t0 = ac.currentTime + 0.03;
    events.forEach(function (e) {
      // 和音は 1 音あたりの音量を下げて、重ねても割れないようにする
      var vol = 0.22 / Math.sqrt(e.notes.length);
      e.notes.forEach(function (p) { voice(ac, bus, T.freq(p), t0 + e.t, e.d, vol); });
    });
    return true;
  }

  G.MusicSound = {play: play, stop: stop, available: available, PARTIALS: PARTIALS};
})(typeof window !== "undefined" ? window : this);
