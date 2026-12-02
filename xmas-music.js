/* xmas-music.js – Nhạc Jazz Giáng sinh tự tổng hợp bằng Web Audio (không dùng file ghi âm).
   Các giai điệu đều là ca khúc dân gian/cổ điển thuộc phạm vi công cộng, được phối lại kiểu jazz trio:
   piano điện (giai điệu) + hợp âm 7 + bass đi bộ (walking bass) + trống chổi/ride nhịp swing.
   API: window.XmasJazz = { play(), pause(), next(), toggle(), setVolume(0..1), playing, title(), onchange } */
(function () {
  'use strict';
  /* ---------- Ký hiệu nốt ---------- */
  var NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function midi(n) { var m = /^([A-G])(#|b)?(\d)$/.exec(n); return 12 * (Number(m[3]) + 1) + NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0); }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  var DUR = { w: 4, 'h.': 3, h: 2, 'q.': 1.5, q: 1, 'e.': .75, e: .5, s: .25 };
  function mel(str) { return str.trim().split(/\s+/).map(function (t) { var p = t.split(':'); return { n: p[0] === 'r' ? null : midi(p[0]), d: DUR[p[1]] }; }); }
  var CH = { // hợp âm (bậc so với nốt gốc)
    maj7: [0, 4, 7, 11], '6': [0, 4, 7, 9], '7': [0, 4, 7, 10], m7: [0, 3, 7, 10], m6: [0, 3, 7, 9], dim7: [0, 3, 6, 9], '9': [0, 4, 10, 14]
  };
  function chord(s) { var m = /^([A-G])(#|b)?(.*)$/.exec(s); return { root: NOTE[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0), q: CH[m[3]] || CH.maj7 }; }

  /* ---------- Danh sách bài (giai điệu phạm vi công cộng) ---------- */
  var SONGS = [
    { title: 'Jingle Bells', bpm: 168, meter: 4, pick: 0,
      mel: mel('E4:q E4:q E4:h E4:q E4:q E4:h E4:q G4:q C4:q. D4:e E4:w F4:q F4:q F4:q. F4:e F4:q E4:q E4:q E4:e E4:e E4:q D4:q D4:q E4:q D4:h G4:h ' +
        'E4:q E4:q E4:h E4:q E4:q E4:h E4:q G4:q C4:q. D4:e E4:w F4:q F4:q F4:q. F4:e F4:q E4:q E4:q E4:e E4:e G4:q G4:q F4:q D4:q C4:w'),
      ch: 'C6 C6 C6 C6 F6 C6 D7 G7 C6 C6 C6 C6 F6 C6 G7 C6' },
    { title: 'We Wish You a Merry Christmas', bpm: 150, meter: 3, pick: 1,
      mel: mel('G4:q C5:q C5:e D5:e C5:e B4:e A4:q A4:q A4:q D5:q D5:e E5:e D5:e C5:e B4:q G4:q G4:q E5:q E5:e F5:e E5:e D5:e C5:q A4:q G4:e G4:e A4:q D5:q B4:q C5:h.'),
      ch: 'Cmaj7 F6 D7 G7 E7 Am7 Dm7 G7 C6' },
    { title: 'Silent Night', bpm: 78, meter: 3, pick: 0, ballad: true,
      mel: mel('G4:q. A4:e G4:q E4:h. G4:q. A4:e G4:q E4:h. D5:h D5:q B4:h. C5:h C5:q G4:h. A4:h A4:q C5:q. B4:e A4:q G4:q. A4:e G4:q E4:h. ' +
        'A4:h A4:q C5:q. B4:e A4:q G4:q. A4:e G4:q E4:h. D5:h D5:q F5:q. D5:e B4:q C5:h. E5:h. C5:q G4:q E4:q G4:q. F4:e D4:q C4:h.'),
      ch: 'Cmaj7 Cmaj7 Cmaj7 Cmaj7 G7 G7 Cmaj7 Cmaj7 F6 F6 Cmaj7 Cmaj7 F6 F6 Cmaj7 Cmaj7 G7 G7 Cmaj7 Cmaj7 Cmaj7 G7 C6' },
    { title: 'Deck the Halls', bpm: 152, meter: 4, pick: 0,
      mel: mel('G4:q. F4:e E4:q D4:q C4:q D4:q E4:q C4:q D4:e E4:e F4:e D4:e E4:q. D4:e C4:q B3:q C4:h ' +
        'G4:q. F4:e E4:q D4:q C4:q D4:q E4:q C4:q D4:e E4:e F4:e D4:e E4:q. D4:e C4:q B3:q C4:h ' +
        'D4:q. E4:e F4:q D4:q E4:q. F4:e G4:q D4:q E4:e F#4:e G4:q A4:e B4:e C5:q B4:q A4:q G4:h ' +
        'G4:q. F4:e E4:q D4:q C4:q D4:q E4:q C4:q A4:e A4:e A4:e A4:e G4:q. F4:e E4:q D4:q C4:h'),
      ch: 'C6 C6 G7 C6 C6 C6 G7 C6 Dm7 C6 D7 G7 C6 C6 F6 C6' },
    { title: 'Joy to the World', bpm: 132, meter: 4, pick: 0,
      mel: mel('C5:h B4:q. A4:e G4:h. F4:q E4:h D4:h C4:h. G4:q A4:h. A4:q B4:h. B4:q C5:h. C5:q C5:q B4:q A4:q G4:q G4:q. F4:e E4:q C5:q ' +
        'C5:q B4:q A4:q G4:q G4:q. F4:e E4:q E4:q E4:q E4:q E4:q E4:e F4:e G4:h. F4:e E4:e D4:q D4:q D4:q D4:e E4:e F4:h. E4:e D4:e C4:q C5:h A4:q G4:q. F4:e E4:q F4:q E4:h D4:h C4:w'),
      ch: 'C6 F6 G7 C6 F6 G7 C6 C6 C6 C6 C6 C6 C6 G7 G7 C6 F6 G7 C6' },
    { title: 'O Christmas Tree', bpm: 112, meter: 3, pick: 1, ballad: true,
      mel: mel('C4:q F4:e. F4:s F4:q. G4:e A4:e. A4:s A4:q. A4:e G4:e A4:e Bb4:q E4:q G4:q F4:h ' +
        'C5:e C5:e A4:e D5:q. C5:e C5:e Bb4:e Bb4:q. Bb4:e Bb4:e G4:e C5:q. Bb4:e Bb4:e A4:e A4:q. ' +
        'C4:q F4:e. F4:s F4:q. G4:e A4:e. A4:s A4:q. A4:e G4:e A4:e Bb4:q E4:q G4:q F4:h'),
      ch: 'F6 F6 C7 F6 C7 F6 C7 F6 F6 F6 C7 F6' }
  ];

  /* ---------- Web Audio ---------- */
  var ac = null, master, comp, verbIn, playing = false, vol = 0.55, cur = Math.floor(Math.random() * SONGS.length), timer = null, nextAt = 0, evs = [], evi = 0, songEnd = 0;
  function ensure() {
    if (ac) return;
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = vol;
    comp = ac.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3;
    master.connect(comp); comp.connect(ac.destination);
    // hồi âm phòng nhỏ (impulse tự tạo)
    var len = ac.sampleRate * 1.8, ir = ac.createBuffer(2, len, ac.sampleRate);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
    var cv = ac.createConvolver(); cv.buffer = ir; var vg = ac.createGain(); vg.gain.value = 0.22;
    verbIn = ac.createGain(); verbIn.connect(cv); cv.connect(vg); vg.connect(master);
  }
  var noiseBuf = null;
  function noise() { if (noiseBuf) return noiseBuf; var n = ac.sampleRate, b = ac.createBuffer(1, n, n), d = b.getChannelData(0); for (var i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return (noiseBuf = b); }
  function out(g, wet) { g.connect(master); var w = ac.createGain(); w.gain.value = wet; g.connect(w); w.connect(verbIn); }
  function ep(t, f, dur, amp) { // piano điện / vibraphone cho giai điệu
    var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.008); g.gain.exponentialRampToValueAtTime(amp * 0.35, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0008, t + Math.max(0.35, dur) + 0.6);
    var o1 = ac.createOscillator(); o1.type = 'sine'; o1.frequency.value = f;
    var o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 4.01; var g2 = ac.createGain(); g2.gain.value = 0.12;
    var o3 = ac.createOscillator(); o3.type = 'triangle'; o3.frequency.value = f * 2; var g3 = ac.createGain(); g3.gain.value = 0.18;
    o1.connect(g); o2.connect(g2); g2.connect(g); o3.connect(g3); g3.connect(g); out(g, 0.5);
    var end = t + Math.max(0.35, dur) + 0.7; [o1, o2, o3].forEach(function (o) { o.start(t); o.stop(end); });
  }
  function pad(t, freqs, dur, amp) { // hợp âm comp (rhodes mềm)
    var g = ac.createGain(), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    lp.connect(g); out(g, 0.45);
    freqs.forEach(function (f) { var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(lp); o.start(t); o.stop(t + dur + 0.05); });
  }
  function bass(t, f, dur, amp) {
    var g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(amp, t + 0.01); g.gain.exponentialRampToValueAtTime(amp * 0.4, t + 0.18); g.gain.exponentialRampToValueAtTime(0.0008, t + dur * 0.95);
    var o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = f; var o2 = ac.createOscillator(); o2.type = 'triangle'; o2.frequency.value = f; var g2 = ac.createGain(); g2.gain.value = 0.35;
    o.connect(g); o2.connect(g2); g2.connect(g); out(g, 0.1); o.start(t); o2.start(t); o.stop(t + dur); o2.stop(t + dur);
  }
  function cym(t, amp, len, fq) { // ride / hi-hat / chổi
    var s = ac.createBufferSource(); s.buffer = noise(); var f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = fq || 7000;
    var g = ac.createGain(); g.gain.setValueAtTime(amp, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(f); f.connect(g); out(g, 0.25); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02);
  }
  function brush(t, amp, len) { var s = ac.createBufferSource(); s.buffer = noise(); var f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 3000; f.Q.value = 0.6;
    var g = ac.createGain(); g.gain.setValueAtTime(0.0008, t); g.gain.linearRampToValueAtTime(amp, t + len * 0.6); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    s.connect(f); f.connect(g); out(g, 0.3); s.start(t, Math.random() * 0.5); s.stop(t + len + 0.02); }

  /* ---------- Dựng sự kiện cho một bài (phối swing) ---------- */
  function swing(b) { var i = Math.floor(b), f = b - i; return i + (Math.abs(f - 0.5) < 1e-6 ? 2 / 3 : f < 0.5 ? f * 4 / 3 : 2 / 3 + (f - 0.5) * 2 / 3); }
  function build(song, t0) {
    var spb = 60 / song.bpm, M = song.meter, out_ = [], b = 0, T = function (beat) { return t0 + swing(beat) * spb; };
    var lead = M === 3 && song.pick ? -1 : 0; // nốt nhấc (anacrusis) của bài nhịp 3
    var choruses = song.ballad ? 1 : 2;
    var chords = song.ch.split(' ').map(chord);
    var melBeats = song.mel.reduce(function (s, n) { return s + n.d; }, 0), pickLen = song.pick || 0;
    var bars = Math.ceil((melBeats - pickLen) / M);
    for (var k = 0; k < choruses; k++) {
      var base = k * (bars * M + M) + (k ? 0 : 0);
      // giai điệu (lần 2 lên 1 quãng tám, chơi thoáng hơn)
      b = base + (pickLen ? M - pickLen : 0);
      song.mel.forEach(function (n) {
        if (n.n !== null) { var tt = T(b), te = T(b + n.d); out_.push({ t: tt, f: function (tt, te, m) { return function () { ep(tt, hz(m), te - tt, k ? 0.16 : 0.2); }; }(tt, te, n.n + (k ? 12 : 0)) }); }
        b += n.d;
      });
      // hợp âm, bass, trống theo từng ô nhịp
      for (var bar = 0; bar < bars + (pickLen ? 1 : 0); bar++) {
        var ci = Math.min(chords.length - 1, Math.max(0, bar - (pickLen ? 1 : 0))), c = chords[ci], nx = chords[Math.min(chords.length - 1, ci + 1)];
        var bb = base + bar * M, rootM = 36 + ((c.root + 12) % 12); if (rootM < 40) rootM += 12;
        var voic = c.q.map(function (x) { return hz(52 + ((c.root + x) % 12) + (((c.root + x) % 12) < 4 ? 12 : 0)); });
        if (bar === 0 && pickLen) continue;
        // comp: kiểu Charleston (phách 1 và "và" của 2) cho nhịp 4; phách 2–3 cho nhịp 3
        var hits = song.ballad ? [0] : (M === 4 ? [0, 1.5] : [1, 2]);
        hits.forEach(function (h) { var tt = T(bb + h); out_.push({ t: tt, f: function (tt, v, d) { return function () { pad(tt, v, d, 0.045); }; }(tt, voic, song.ballad ? spb * M * 0.95 : spb * 0.9) }); });
        // walking bass: gốc – nốt hợp âm – quãng 5 – nốt dẫn tới hợp âm sau
        var tones = M === 4 ? [0, c.q[1], 7, ((nx.root - c.root + 12) % 12) - 1] : (song.ballad ? [0, 7, c.q[1]] : [0, c.q[1], 7]);
        tones.forEach(function (x, i) { var tt = T(bb + i); out_.push({ t: tt, f: function (tt, f) { return function () { bass(tt, f, spb * 0.95, 0.32); }; }(tt, hz(rootM + x)) }); });
        // trống: ride swing (1, 2, 2&, 3, 4, 4&) + hi-hat phách 2, 4; bài chậm dùng chổi
        for (var i = 0; i < M; i++) {
          if (song.ballad) { var tb = T(bb + i); out_.push({ t: tb, f: function (tb, l) { return function () { brush(tb, 0.05, l); }; }(tb, spb * 0.9) }); }
          else {
            var tr = T(bb + i); out_.push({ t: tr, f: function (tr) { return function () { cym(tr, 0.05, 0.35, 6500); }; }(tr) });
            if (i % 2 === 1) {
              var t2 = T(bb + i + 0.5); out_.push({ t: t2, f: function (t2) { return function () { cym(t2, 0.035, 0.25, 6500); }; }(t2) });
              out_.push({ t: tr, f: function (th) { return function () { cym(th, 0.05, 0.05, 9000); }; }(tr) });
            }
          }
        }
      }
    }
    var total = choruses * (bars * M + M);
    out_.sort(function (a, b) { return a.t - b.t; });
    return { evs: out_, end: t0 + swing(total) * spb + 1.2 };
  }

  /* ---------- Bộ lập lịch ---------- */
  function startSong() { var r = build(SONGS[cur], ac.currentTime + 0.15); evs = r.evs; evi = 0; songEnd = r.end; fire(); }
  function tick() {
    if (!playing) return;
    var horizon = ac.currentTime + 0.25;
    while (evi < evs.length && evs[evi].t < horizon) { try { evs[evi].f(); } catch (e) { } evi++; }
    if (evi >= evs.length && ac.currentTime > songEnd) { cur = (cur + 1) % SONGS.length; startSong(); }
  }
  function fire() { if (api.onchange) api.onchange(); }
  var api = {
    get playing() { return playing; },
    title: function () { return SONGS[cur].title; },
    play: function () { ensure(); if (ac.state === 'suspended') ac.resume(); if (playing) return; playing = true; startSong(); timer = setInterval(tick, 40); },
    pause: function () { playing = false; clearInterval(timer); if (ac) { master.gain.setTargetAtTime(0, ac.currentTime, 0.05); var a = ac; setTimeout(function () { if (!playing) a.suspend(); master.gain.value = vol; }, 300); } fire(); },
    toggle: function () { if (playing) api.pause(); else api.play(); },
    next: function () { cur = (cur + 1) % SONGS.length; if (playing) { api.pause(); setTimeout(api.play, 350); } else fire(); },
    setVolume: function (v) { vol = v; if (master) master.gain.value = v; },
    onchange: null
  };
  window.XmasJazz = api;
})();
