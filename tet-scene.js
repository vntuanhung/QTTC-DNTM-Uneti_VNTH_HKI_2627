/* Nền động Năm mới 2027 & Tết: pháo hoa, đèn lồng, cành đào – mai, cánh hoa rơi (canvas) */
(function () {
'use strict';
var cv, cx, W, H, DPR, raf = null, last = 0, t = 0;
var stars = [], petals = [], rockets = [], sparks = [], city = [], nextFw = 0;
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var HUES = [0, 30, 45, 200, 300, 340, 120];

function rnd(a, b) { return a + Math.random() * (b - a); }
function size() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  stars = []; for (var i = 0; i < Math.round(W * H / 9000); i++) stars.push({ x: Math.random() * W, y: Math.random() * H * .6, r: rnd(.3, 1.3), p: Math.random() * 6 });
  city = []; var x = 0; while (x < W) { var w = rnd(26, 70); city.push({ x: x, w: w, h: rnd(.06, .2) * H, win: Math.random() }); x += w + rnd(0, 6); }
  petals = []; for (var j = 0; j < Math.round(W / 22); j++) petals.push(newPetal(true));
}
function newPetal(any) { return { x: rnd(-40, W), y: any ? rnd(-H, H) : rnd(-60, -10), s: rnd(4, 8), vx: rnd(.2, .9), vy: rnd(.4, 1.1), a: rnd(0, 6.28), va: rnd(-.04, .04), mai: Math.random() < .4 }; }

function launch() {
  var x = rnd(W * .1, W * .9);
  rockets.push({ x: x, y: H * .88, vx: rnd(-.6, .6), vy: -rnd(H / 115, H / 85), ty: rnd(H * .12, H * .42), h: HUES[Math.floor(Math.random() * HUES.length)] });
}
function burst(r) {
  var n = Math.round(rnd(60, 110)), sp = rnd(2.2, 4.2), ring = Math.random() < .3, h2 = Math.random() < .4 ? r.h + 40 : r.h;
  for (var i = 0; i < n; i++) {
    var a = i / n * 6.283 + rnd(0, .1), v = ring ? sp : sp * Math.sqrt(Math.random());
    sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(55, 85), max: 85, h: i % 2 ? r.h : h2 });
  }
}

/* Vẽ */
function sky() {
  var g = cx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#070b1f'); g.addColorStop(.55, '#1a1140'); g.addColorStop(.85, '#4a1230'); g.addColorStop(1, '#6b1a1a');
  cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  stars.forEach(function (s) { cx.globalAlpha = .4 + .6 * Math.abs(Math.sin(t * .8 + s.p)); cx.fillStyle = '#fff'; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.283); cx.fill(); });
  cx.globalAlpha = 1;
}
function skyline() {
  cx.fillStyle = '#0a0716';
  city.forEach(function (b) {
    cx.fillRect(b.x, H - b.h, b.w, b.h);
    cx.fillStyle = 'rgba(255,210,120,.55)';
    for (var yy = H - b.h + 8; yy < H - 8; yy += 12) for (var xx = b.x + 5; xx < b.x + b.w - 6; xx += 10) if (((xx * 7 + yy * 13) | 0) % 5 < 2 * b.win) cx.fillRect(xx, yy, 3, 5);
    cx.fillStyle = '#0a0716';
  });
}
function title() {
  var fs = Math.min(W / 5.2, H / 3.6), y = H * .5;
  cx.save(); cx.textAlign = 'center'; cx.textBaseline = 'middle';
  cx.font = '800 ' + fs + 'px "Be Vietnam Pro",system-ui,sans-serif';
  var g = cx.createLinearGradient(0, y - fs / 2, 0, y + fs / 2); g.addColorStop(0, '#fff3b0'); g.addColorStop(.5, '#ffc93c'); g.addColorStop(1, '#e8891a');
  cx.shadowColor = 'rgba(255,190,60,.55)'; cx.shadowBlur = 30 + 10 * Math.sin(t * 2);
  cx.globalAlpha = .6; cx.fillStyle = g; cx.fillText('2027', W / 2, y);
  cx.shadowBlur = 12; cx.font = '700 ' + Math.max(16, fs * .2) + 'px "Be Vietnam Pro",system-ui,sans-serif'; cx.fillStyle = '#ffe9a8';
  cx.fillText('Chúc Mừng Năm Mới · Happy New Year', W / 2, y - fs * .68);
  cx.restore();
}
function lantern(x, len, s, ph) {
  var sw = Math.sin(t * 1.3 + ph) * .08;
  cx.save(); cx.translate(x, 0); cx.rotate(sw);
  cx.strokeStyle = 'rgba(255,215,120,.7)'; cx.lineWidth = 1.2; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(0, len); cx.stroke();
  cx.translate(0, len + s * .6);
  var glow = cx.createRadialGradient(0, 0, 2, 0, 0, s * 2.2); glow.addColorStop(0, 'rgba(255,90,40,.45)'); glow.addColorStop(1, 'rgba(255,60,30,0)');
  cx.fillStyle = glow; cx.beginPath(); cx.arc(0, 0, s * 2.2, 0, 6.283); cx.fill();
  var body = cx.createRadialGradient(-s * .3, -s * .2, 2, 0, 0, s); body.addColorStop(0, '#ff7a45'); body.addColorStop(.6, '#e0201b'); body.addColorStop(1, '#8c0d0d');
  cx.fillStyle = body; cx.beginPath(); cx.ellipse(0, 0, s * .85, s * .62, 0, 0, 6.283); cx.fill();
  cx.strokeStyle = 'rgba(255,200,90,.6)'; cx.lineWidth = 1; for (var k = -2; k <= 2; k++) { cx.beginPath(); cx.ellipse(0, 0, Math.abs(k) * s * .2 + .5, s * .62, 0, 0, 6.283); cx.stroke(); }
  cx.fillStyle = '#ffc93c'; cx.fillRect(-s * .35, -s * .72, s * .7, s * .16); cx.fillRect(-s * .35, s * .56, s * .7, s * .16);
  cx.strokeStyle = '#ffc93c'; cx.beginPath(); for (var f = -2; f <= 2; f++) { cx.moveTo(f * s * .08, s * .72); cx.lineTo(f * s * .1, s * 1.15); } cx.stroke();
  cx.restore();
}
function branch(x0, y0, dir, mai) { // cành đào (hồng) hoặc mai (vàng)
  var col = mai ? ['#ffd23f', '#f6a609'] : ['#ffc2d6', '#ff6f9c'];
  cx.save(); cx.translate(x0, y0); cx.scale(dir, 1);
  cx.strokeStyle = '#3b2216'; cx.lineCap = 'round';
  var pts = [], seg = function (x, y, a, l, w, d) {
    if (d > 4 || l < 8) return; var x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    cx.lineWidth = w; cx.beginPath(); cx.moveTo(x, y); cx.quadraticCurveTo((x + x2) / 2 + 6, (y + y2) / 2 - 4, x2, y2); cx.stroke();
    pts.push([x2, y2], [(x + x2) / 2, (y + y2) / 2]);
    seg(x2, y2, a - .45 - d * .05, l * .72, w * .62, d + 1); seg(x2, y2, a + .35, l * .66, w * .6, d + 1);
  };
  var L = Math.min(W, H) * .2; seg(0, 0, -.75, L, 9, 0);
  pts.forEach(function (p, i) {
    var r = (mai ? 5 : 5.5) + Math.sin(t * 2 + i) * .4;
    for (var k = 0; k < 5; k++) { var a = k * 1.2566 + i; cx.fillStyle = col[0]; cx.beginPath(); cx.ellipse(p[0] + Math.cos(a) * r * .7, p[1] + Math.sin(a) * r * .7, r * .62, r * .42, a, 0, 6.283); cx.fill(); }
    cx.fillStyle = col[1]; cx.beginPath(); cx.arc(p[0], p[1], r * .32, 0, 6.283); cx.fill();
  });
  cx.restore();
}
function drawPetals() {
  petals.forEach(function (p, i) {
    p.x += p.vx + Math.sin(t + i) * .3; p.y += p.vy; p.a += p.va;
    if (p.y > H + 20 || p.x > W + 40) petals[i] = newPetal(false);
    cx.save(); cx.translate(p.x, p.y); cx.rotate(p.a); cx.fillStyle = p.mai ? 'rgba(255,210,63,.85)' : 'rgba(255,170,200,.85)';
    cx.beginPath(); cx.ellipse(0, 0, p.s, p.s * .55, 0, 0, 6.283); cx.fill(); cx.restore();
  });
}
function fireworks(dt) {
  if (t > nextFw) { launch(); if (Math.random() < .35) launch(); nextFw = t + rnd(.6, 1.8); }
  cx.globalCompositeOperation = 'lighter';
  for (var i = rockets.length - 1; i >= 0; i--) {
    var r = rockets[i]; r.x += r.vx; r.y += r.vy; r.vy *= .985;
    cx.fillStyle = 'hsla(' + r.h + ',100%,75%,.9)'; cx.beginPath(); cx.arc(r.x, r.y, 2, 0, 6.283); cx.fill();
    if (r.y <= r.ty || r.vy > -1) { burst(r); rockets.splice(i, 1); }
  }
  for (var j = sparks.length - 1; j >= 0; j--) {
    var s = sparks[j]; s.x += s.vx; s.y += s.vy; s.vx *= .975; s.vy = s.vy * .975 + .045; s.life -= 1;
    if (s.life <= 0) { sparks.splice(j, 1); continue; }
    var a = s.life / s.max; cx.fillStyle = 'hsla(' + s.h + ',100%,' + (55 + 30 * a) + '%,' + a + ')';
    cx.beginPath(); cx.arc(s.x, s.y, 1.1 + 1.4 * a, 0, 6.283); cx.fill();
  }
  cx.globalCompositeOperation = 'source-over';
}
function frame(now) {
  raf = requestAnimationFrame(frame);
  var dt = Math.min(.05, (now - last) / 1000 || .016); last = now; t += dt;
  sky(); fireworks(dt); title(); skyline();
  branch(-10, H + 10, 1, false); branch(W + 10, H + 10, -1, true);
  var n = W < 700 ? 2 : 4; for (var i = 0; i < n; i++) { var x = i < n / 2 ? 40 + i * 70 : W - 40 - (i - n / 2) * 70; lantern(x, 40 + (i % 2) * 34, W < 700 ? 16 : 22, i); }
  drawPetals();
}
var S = { on: false };
S.start = function () {
  if (!cv) { cv = document.createElement('canvas'); cv.className = 'tet-scene'; cv.setAttribute('aria-hidden', 'true'); document.body.prepend(cv); cx = cv.getContext('2d'); addEventListener('resize', function () { if (S.on) size(); }); }
  cv.style.display = ''; size(); S.on = true; last = performance.now();
  if (reduce) { t = 1; frame(last); cancelAnimationFrame(raf); raf = null; return; }
  if (!raf) raf = requestAnimationFrame(frame);
};
S.stop = function () { S.on = false; if (raf) cancelAnimationFrame(raf); raf = null; if (cv) cv.style.display = 'none'; };
document.addEventListener('visibilitychange', function () {
  if (!S.on || reduce) return;
  if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
});
window.TetScene = S;
})();
