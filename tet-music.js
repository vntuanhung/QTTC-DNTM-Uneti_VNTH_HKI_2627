/* Nhạc nền Năm mới 2027 – phối giao hưởng tổng hợp bằng WebAudio (không dùng file ghi âm).
   Chỉ dùng giai điệu thuộc phạm vi công cộng (Auld Lang Syne, Ode to Joy) và 1 giai điệu tự sáng tác. */
(function () {
'use strict';
var N = function (s) { // 'F4' → midi
  var m = /^([A-G])(#|b)?(\d)$/.exec(s); var b = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
  return 12 * (+m[3] + 1) + b;
};
var CH = { // hợp âm: tên → [nốt gốc, kiểu]
  C: [48, 'M'], C7: [48, '7'], D: [50, 'M'], Dm: [50, 'm'], E: [52, 'M'], Em: [52, 'm'], F: [53, 'M'], G: [55, 'M'], G7: [55, '7'], A: [45, 'M'], A7: [45, '7'], Am: [45, 'm'], Bb: [46, 'M'], Bm: [47, 'm']
};
var Q = { M: [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10] };
function mel(str) { return str.trim().split(/\s+/).map(function (t) { var p = t.split(':'); return [p[0] === 'r' ? null : N(p[0]), +p[1]]; }); }

var SONGS = [
  { title: 'Auld Lang Syne – Giao hưởng mừng năm mới', bpm: 76, beats: 4, lead: 'strings',
    pick: 3, // ô nhịp lấy đà
    mel: mel('r:3 C4:1 F4:1.5 F4:.5 F4:1 A4:1 G4:1.5 F4:.5 G4:1 A4:.5 G4:.5 F4:1.5 F4:.5 A4:1 C5:1 D5:3 D5:1 ' +
      'C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:.5 G4:.5 F4:1.5 D4:.5 D4:1 C4:1 F4:3 D5:1 ' +
      'C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 D5:1 C5:1.5 A4:.5 A4:1 C5:1 D5:3 D5:1 ' +
      'C5:1.5 A4:.5 A4:1 F4:1 G4:1.5 F4:.5 G4:1 A4:.5 G4:.5 F4:1.5 D4:.5 D4:1 C4:1 F4:4'),
    ch: [null, 'F', 'C', 'F', 'Bb', 'F', 'C', 'Bb', 'F', 'F', 'C', 'F', 'Bb', 'F', 'C', 'Bb', 'F'] },
  { title: 'Ode to Joy – Khúc hoan ca (Beethoven)', bpm: 104, beats: 4, lead: 'brass',
    mel: mel('F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 F#4:1.5 E4:.5 E4:2 ' +
      'F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 E4:1.5 D4:.5 D4:2 ' +
      'E4:1 E4:1 F#4:1 D4:1 E4:1 F#4:.5 G4:.5 F#4:1 D4:1 E4:1 F#4:.5 G4:.5 F#4:1 E4:1 D4:1 E4:1 A3:2 ' +
      'F#4:1 F#4:1 G4:1 A4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 D4:1 E4:1 F#4:1 E4:1.5 D4:.5 D4:2'),
    ch: ['D', 'A', 'D', 'A', 'D', 'A', 'D', 'D', 'A', 'D', 'A', 'A', 'D', 'A', 'D', 'D'] },
  { title: 'Khúc Xuân 2027 (sáng tác riêng cho trang ôn tập)', bpm: 92, beats: 4, lead: 'flute',
    mel: mel('G4:1 A4:1 B4:2 D5:1 B4:1 A4:2 G4:1 E4:1 G4:1 A4:1 B4:4 ' +
      'D5:1 E5:1 D5:1 B4:1 A4:1 B4:.5 A4:.5 G4:2 E4:1 G4:1 A4:1 B4:1 A4:4 ' +
      'G4:1 A4:1 B4:2 D5:1 E5:1 D5:2 E5:1 G5:1 E5:1 D5:1 B4:4 ' +
      'A4:1 B4:1 D5:1 B4:1 A4:1 G4:1 E4:1 A4:1 G4:4 r:4'),
    ch: ['G', 'Em', 'C', 'G', 'G', 'C', 'Am', 'D', 'G', 'C', 'Em', 'G', 'D', 'C', 'G', 'G'] }
];

var ctx = null, master, rev, revIn, timer = null, idx = 0, vol = 0.6;
var J = { playing: false, onchange: null };
function midi(m) { return 440 * Math.pow(2, (m - 69) / 12); }
function init() {
  if (ctx) return;
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  master = ctx.createGain(); master.gain.value = vol; master.connect(ctx.destination);
  rev = ctx.createConvolver(); var len = ctx.sampleRate * 3.2, buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (var c = 0; c < 2; c++) { var d = buf.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  rev.buffer = buf; revIn = ctx.createGain(); revIn.gain.value = 0.55; revIn.connect(rev); rev.connect(master);
}
function out(g, dry) { var d = ctx.createGain(); d.gain.value = dry == null ? 0.7 : dry; g.connect(d); d.connect(master); g.connect(revIn); }

/* Bộ nhạc cụ */
function strings(f, t, dur, amp) { // dàn dây: 3 sóng răng cưa lệch nhẹ + lọc thấp, attack chậm
  var g = ctx.createGain(), lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800; lp.Q.value = .4;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + Math.min(.35, dur * .4)); g.gain.setValueAtTime(amp, t + dur * .85); g.gain.linearRampToValueAtTime(0, t + dur + .45);
  [-7, 0, 6].forEach(function (dt) { var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = dt; var vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 5.2; vg.gain.value = 4; vib.connect(vg); vg.connect(o.detune); o.connect(lp); o.start(t); o.stop(t + dur + .5); vib.start(t); vib.stop(t + dur + .5); });
  lp.connect(g); out(g, .5);
}
function brass(f, t, dur, amp) { // kèn đồng: lọc mở nhanh rồi đóng
  var o = ctx.createOscillator(), o2 = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = o2.type = 'sawtooth'; o.frequency.value = f; o2.frequency.value = f; o2.detune.value = 5; lp.type = 'lowpass';
  lp.frequency.setValueAtTime(400, t); lp.frequency.linearRampToValueAtTime(2600, t + .08); lp.frequency.exponentialRampToValueAtTime(1100, t + .5);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + .06); g.gain.setValueAtTime(amp * .85, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur + .2);
  o.connect(lp); o2.connect(lp); lp.connect(g); out(g, .6); o.start(t); o2.start(t); o.stop(t + dur + .3); o2.stop(t + dur + .3);
}
function flute(f, t, dur, amp) {
  var o = ctx.createOscillator(), g = ctx.createGain(), vib = ctx.createOscillator(), vg = ctx.createGain();
  o.type = 'sine'; o.frequency.value = f; vib.frequency.value = 5; vg.gain.value = f * .006; vib.connect(vg); vg.connect(o.frequency);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + .07); g.gain.setValueAtTime(amp * .9, t + dur * .8); g.gain.linearRampToValueAtTime(0, t + dur + .15);
  o.connect(g); out(g, .65); o.start(t); vib.start(t); o.stop(t + dur + .2); vib.stop(t + dur + .2);
}
function harp(f, t, amp) {
  var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'triangle'; o.frequency.value = f;
  g.gain.setValueAtTime(amp, t); g.gain.exponentialRampToValueAtTime(.0005, t + 1.6); o.connect(g); out(g, .6); o.start(t); o.stop(t + 1.7);
}
function bass(f, t, dur, amp) { // contrabass
  var o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain(); o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = 420;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + .08); g.gain.linearRampToValueAtTime(0, t + dur); o.connect(lp); lp.connect(g); out(g, .8); o.start(t); o.stop(t + dur + .05);
}
function timpani(f, t, amp) {
  var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f * 1.5, t); o.frequency.exponentialRampToValueAtTime(f, t + .12);
  g.gain.setValueAtTime(amp, t); g.gain.exponentialRampToValueAtTime(.001, t + 1.4); o.connect(g); out(g, .9); o.start(t); o.stop(t + 1.5);
}
function cymbal(t, amp) {
  var len = ctx.sampleRate * 2, b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
  for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  var s = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = b; hp.type = 'highpass'; hp.frequency.value = 5000;
  g.gain.setValueAtTime(amp, t); g.gain.exponentialRampToValueAtTime(.001, t + 2); s.connect(hp); hp.connect(g); out(g, .5); s.start(t);
}

/* Bộ lập lịch */
var song, ev, evi, t0, spb, nextAt;
function load(i) {
  song = SONGS[i]; spb = 60 / song.bpm; ev = []; var beat = 0;
  song.mel.forEach(function (n) { if (n[0] != null) ev.push({ b: beat, k: 'm', m: n[0], d: n[1] }); beat += n[1]; });
  var total = Math.ceil(beat / song.beats) * song.beats, bars = total / song.beats;
  for (var bar = 0; bar < bars; bar++) {
    var name = song.ch[bar]; if (!name) continue; var c = CH[name], bb = bar * song.beats;
    ev.push({ b: bb, k: 'pad', c: c, d: song.beats });
    ev.push({ b: bb, k: 'bass', m: c[0] - 12, d: song.beats / 2 }); ev.push({ b: bb + song.beats / 2, k: 'bass', m: c[0] - 12 + 7, d: song.beats / 2 });
    for (var h = 0; h < song.beats * 2; h++) ev.push({ b: bb + h / 2, k: 'harp', m: c[0] + 12 + Q[c[1]][h % Q[c[1]].length] + (h >= 4 ? 12 : 0) });
    if (bar % 4 === 0) ev.push({ b: bb, k: 'timp', m: c[0] - 12 });
    if (bar % 8 === 0) ev.push({ b: bb, k: 'cym' });
  }
  ev.push({ b: total + 1.5, k: 'end' });
  ev.sort(function (a, b) { return a.b - b.b; }); evi = 0; t0 = ctx.currentTime + .15;
}
function play1(e, t) {
  if (e.k === 'm') {
    var f = midi(e.m), d = e.d * spb;
    if (song.lead === 'brass') { brass(f, t, d, .16); strings(f, t, d, .05); }
    else if (song.lead === 'flute') { flute(f, t, d, .2); strings(f, t, d, .04); }
    else { strings(f, t, d, .09); flute(f * 2, t, d, .05); }
  } else if (e.k === 'pad') { Q[e.c[1]].forEach(function (iv) { strings(midi(e.c[0] + 12 + iv), t, e.d * spb, .022); }); }
  else if (e.k === 'bass') bass(midi(e.m), t, e.d * spb * .9, .14);
  else if (e.k === 'harp') harp(midi(e.m), t, .035);
  else if (e.k === 'timp') timpani(midi(e.m), t, .5);
  else if (e.k === 'cym') cymbal(t, .07);
}
function tick() {
  var horizon = ctx.currentTime + .4;
  while (evi < ev.length && t0 + ev[evi].b * spb < horizon) {
    var e = ev[evi++];
    if (e.k === 'end') { idx = (idx + 1) % SONGS.length; load(idx); t0 = Math.max(t0 + e.b * spb, ctx.currentTime + .1); emit(); return; }
    play1(e, t0 + e.b * spb);
  }
}
function emit() { if (J.onchange) J.onchange(); }
J.title = function () { return SONGS[idx].title; };
J.play = function () {
  init(); if (ctx.state === 'suspended') ctx.resume();
  if (J.playing) return; J.playing = true; master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(vol, ctx.currentTime);
  load(idx); timer = setInterval(tick, 100); emit();
};
J.pause = function () {
  if (!J.playing) return; J.playing = false; clearInterval(timer); timer = null;
  master.gain.setTargetAtTime(0, ctx.currentTime, .08); emit();
};
J.toggle = function () { J.playing ? J.pause() : J.play(); };
J.next = function () {
  idx = (idx + 1) % SONGS.length;
  if (J.playing) { J.pause(); setTimeout(J.play, 250); } else emit();
};
J.setVolume = function (v) { vol = Math.max(0, Math.min(1, v)); if (ctx && J.playing) master.gain.setTargetAtTime(vol, ctx.currentTime, .05); };
document.addEventListener('visibilitychange', function () { if (document.hidden && J.playing) J.pause(); });
window.TetMusic = J;
})();
