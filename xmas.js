/* xmas.js – Giao diện Giáng sinh v26.06: nền động 3D (xmas-scene.js) + dây đèn nháy + bảng điều khiển cố định ở góc dưới bên phải
   (bật/tắt nền, nhạc Jazz Giáng sinh). Gắn vào index.html: <script src="xmas.js"></script> (sau app.js).
   Muốn gỡ sau mùa Giáng sinh: xóa dòng đó khỏi index.html. */
(function () {
  'use strict';
  var KEY = 'qttc_xmas', KEYV = 'qttc_xmas_vol';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { } return null; }

  /* nạp bộ nhạc (file riêng) */
  var ss = document.createElement('script'); ss.src = 'xmas-scene.js'; ss.onload = function () { if (on && window.XmasScene) window.XmasScene.start(); }; document.head.appendChild(ss);
  var sc = document.createElement('script'); sc.src = 'xmas-music.js'; sc.onload = function () { syncMusic(); if (window.XmasJazz) window.XmasJazz.onchange = syncMusic; }; document.head.appendChild(sc);

  /* ---------- CSS ---------- */
  var glass = 'background:rgba(255,255,255,.7);-webkit-backdrop-filter:saturate(180%) blur(20px);backdrop-filter:saturate(180%) blur(20px);border:1px solid rgba(255,255,255,.85);box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 12px 30px rgba(10,20,60,.28);';
  var css = '' +
    /* bảng điều khiển góc dưới phải */
    '.xm-dock{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:6px;padding:6px;border-radius:99px;' + glass + 'font:600 13px/1 "Inter",system-ui,sans-serif;color:#152033;max-width:calc(100vw - 32px)}' +
    '@media(prefers-color-scheme:dark){.xm-dock{background:rgba(30,40,68,.72);border-color:rgba(255,255,255,.16);color:#eaf0ff}}' +
    '.xm-dock button{font:inherit;color:inherit;border:0;background:transparent;cursor:pointer;border-radius:99px;display:inline-flex;align-items:center;gap:7px;padding:7px 10px;white-space:nowrap}' +
    '.xm-dock button:hover{background:rgba(72,110,255,.12)}.xm-dock button:focus-visible{outline:3px solid rgba(90,124,255,.6);outline-offset:1px}' +
    '.xm-sw{position:relative;width:34px;height:20px;border-radius:99px;background:rgba(30,50,110,.22);transition:background .25s;flex:none}' +
    '.xm-sw::after{content:"";position:absolute;top:3px;left:3px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .25s}' +
    '[aria-pressed="true"]>.xm-sw{background:linear-gradient(135deg,#c81d3a,#e8a33d)}[aria-pressed="true"]>.xm-sw::after{transform:translateX(14px)}' +
    '.xm-sep{width:1px;height:22px;background:rgba(30,50,110,.18)}' +
    '.xm-ico{width:30px;height:30px;padding:0!important;justify-content:center;font-size:14px}' +
    '.xm-play{background:linear-gradient(135deg,#c81d3a,#e8a33d)!important;color:#fff!important;box-shadow:0 4px 12px rgba(200,29,58,.35)}' +
    '.xm-song{max-width:170px;overflow:hidden;text-overflow:ellipsis;font-weight:500;opacity:.85}' +
    '.xm-vol{width:70px;accent-color:#c81d3a}' +
    '@media(max-width:700px){.xm-lb,.xm-song,.xm-vol{display:none}.xm-dock{right:10px;bottom:10px}}' +
    'html:not(.xmas) .xm-mus{display:none!important}' +
    /* nền Giáng sinh */
    'html.xmas{background:#0b1733}' +
    'html.xmas body::before{background:radial-gradient(40% 34% at 12% 14%,rgba(200,30,60,.40),transparent 70%),radial-gradient(36% 30% at 88% 10%,rgba(232,163,61,.30),transparent 70%),' +
    'radial-gradient(44% 38% at 80% 88%,rgba(20,150,90,.36),transparent 70%),radial-gradient(36% 32% at 10% 90%,rgba(70,120,255,.34),transparent 70%),linear-gradient(180deg,#0b1733,#132a52 60%,#1b3a66)!important;opacity:1!important}' +
    'html.xmas main,html.xmas .foot{position:relative;z-index:2}html.xmas .top{z-index:7}' +
    '@media not all and (prefers-color-scheme:dark){html.xmas .top,html.xmas .card,html.xmas .wk,html.xmas .q,html.xmas .stat,html.xmas .timer,html.xmas .foot{background:rgba(255,255,255,.86)!important}}' +
    'html.xmas main>h1,html.xmas main>h2,html.xmas main>p,html.xmas main>p b{color:#fff!important;text-shadow:0 2px 12px rgba(0,0,0,.45)}html.xmas main>p.mut{color:rgba(255,255,255,.88)!important}' +
    'html.xmas main{padding-bottom:130px}' +
    '.xm-scene{position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;display:none}html:not(.xmas) .xm-scene{display:none!important}' +
    '.xm-layer{position:fixed;inset:0;z-index:1;pointer-events:none;display:none;overflow:hidden}html.xmas .xm-layer{display:block}' +
    '.xm-snow{position:absolute;inset:0;width:100%;height:100%}' +
    '.xm-lights{position:absolute;left:0;right:0;top:0;width:100%;height:56px}' +
    '.xm-bulb{animation:xmtw 2.4s ease-in-out infinite}.xm-bulb:nth-child(3n){animation-delay:.8s}.xm-bulb:nth-child(3n+1){animation-delay:1.6s}@keyframes xmtw{0%,100%{opacity:1}50%{opacity:.25}}' +
    '.xm-hills{position:absolute;left:0;right:0;bottom:0;width:100%;height:150px}' +
    '.xm-snowman{position:absolute;bottom:22px;width:92px;height:120px}.xm-arm{transform-origin:62px 62px;animation:xmwave 2.6s ease-in-out infinite}@keyframes xmwave{0%,100%{transform:rotate(0)}50%{transform:rotate(-18deg)}}' +
    '.xm-blink{animation:xmbl 5s infinite}@keyframes xmbl{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}' +
    '.xm-sleigh{position:absolute;left:0;top:0;width:260px;height:90px;will-change:transform;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35))}' +
    '.xm-sleigh .bob{animation:xmbob 1.1s ease-in-out infinite alternate}@keyframes xmbob{to{transform:translateY(7px)}}' +
    '.xm-sleigh .leg{transform-box:fill-box;transform-origin:top;animation:xmleg .45s ease-in-out infinite alternate}@keyframes xmleg{to{transform:rotate(28deg)}}' +
    '@media(prefers-reduced-motion:reduce){.xm-bulb,.xm-arm,.xm-blink,.xm-sleigh .bob,.xm-sleigh .leg{animation:none}}' +
    '@media print{.xm-layer,.xm-dock{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- Lớp trang trí ---------- */
  var layer = document.createElement('div'); layer.className = 'xm-layer'; layer.setAttribute('aria-hidden', 'true');
  var cols = ['#ff4d5e', '#ffd166', '#3ddc97', '#6ea8ff', '#ff9f43'], bulbs = '', n = 26, yAt = function (x) { return 20 + Math.sin((x / 1000) * Math.PI * 6) * 8; };
  for (var i = 0; i < n; i++) { var x = (i + 0.5) * (1000 / n), y = yAt(x) + 6; bulbs += '<g class="xm-bulb"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="11" fill="' + cols[i % 5] + '" opacity=".22"/><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + cols[i % 5] + '"/></g>'; }
  var wire = 'M0,' + yAt(0); for (var k = 1; k <= 60; k++) { var xx = k * (1000 / 60); wire += ' L' + xx.toFixed(1) + ',' + yAt(xx).toFixed(1); }
  layer.innerHTML = '<svg class="xm-lights" viewBox="0 0 1000 56" preserveAspectRatio="none"><path d="' + wire + '" stroke="#1e2b44" stroke-width="2" fill="none"/>' + bulbs + '</svg>';
  document.body.insertBefore(layer, document.body.firstChild);
  /* ---------- Bảng điều khiển ---------- */
  var on = store(KEY) !== '0';
  var dock = document.createElement('div'); dock.className = 'xm-dock'; dock.setAttribute('role', 'group'); dock.setAttribute('aria-label', 'Giao diện Giáng sinh');
  dock.innerHTML = '<button type="button" class="xm-bg" title="Bật/tắt nền Giáng sinh">🎄<span class="xm-lb">Nền Giáng sinh</span><span class="xm-sw"></span></button>' +
    '<span class="xm-sep xm-mus"></span><button type="button" class="xm-ico xm-play xm-mus" title="Phát nhạc Jazz Giáng sinh" aria-label="Phát nhạc">▶</button>' +
    '<button type="button" class="xm-ico xm-mus xm-next" title="Bài tiếp theo" aria-label="Bài tiếp theo">⏭</button>' +
    '<span class="xm-song xm-mus">Nhạc Jazz Giáng sinh</span><input class="xm-vol xm-mus" type="range" min="0" max="1" step="0.05" aria-label="Âm lượng">';
  document.body.appendChild(dock);
  var bBg = dock.querySelector('.xm-bg'), bPlay = dock.querySelector('.xm-play'), bNext = dock.querySelector('.xm-next'), song = dock.querySelector('.xm-song'), volEl = dock.querySelector('.xm-vol');
  var v0 = parseFloat(store(KEYV)); volEl.value = isNaN(v0) ? 0.55 : v0;
  bBg.addEventListener('click', function () { apply(!on); store(KEY, on ? '1' : '0'); });
  bPlay.addEventListener('click', function () { if (window.XmasJazz) { window.XmasJazz.setVolume(Number(volEl.value)); window.XmasJazz.toggle(); syncMusic(); } });
  bNext.addEventListener('click', function () { if (window.XmasJazz) { window.XmasJazz.next(); syncMusic(); } });
  volEl.addEventListener('input', function () { store(KEYV, volEl.value); if (window.XmasJazz) window.XmasJazz.setVolume(Number(volEl.value)); });
  function syncMusic() {
    var J = window.XmasJazz; if (!J) return;
    bPlay.textContent = J.playing ? '❚❚' : '▶'; bPlay.setAttribute('aria-label', J.playing ? 'Tạm dừng nhạc' : 'Phát nhạc'); bPlay.title = J.playing ? 'Tạm dừng' : 'Phát nhạc Jazz Giáng sinh';
    song.textContent = J.playing ? '♪ ' + J.title() : 'Nhạc Jazz Giáng sinh';
  }
  function apply(v) {
    on = v; document.documentElement.classList.toggle('xmas', on); bBg.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (on) { if (window.XmasScene) window.XmasScene.start(); } else { if (window.XmasScene) window.XmasScene.stop(); if (window.XmasJazz && window.XmasJazz.playing) { window.XmasJazz.pause(); syncMusic(); } }
  }
  apply(on);
})();
