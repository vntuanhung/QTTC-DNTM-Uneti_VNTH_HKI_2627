/* Chủ đề Năm mới 2027 & Tết: bật/tắt nền động + nhạc giao hưởng (góc dưới phải) – v26.07 */
(function () {
'use strict';
var base = (document.currentScript && document.currentScript.src || '').replace(/[^\/]*$/, '');
function load(src, cb) { var s = document.createElement('script'); s.src = base + src; s.onload = cb; document.head.appendChild(s); }
function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }

document.documentElement.classList.remove('xmas');
var css = document.createElement('style');
css.textContent =
  'html.tet,html.tet body{background:transparent!important}' +
  '.tet-scene{position:fixed;inset:0;z-index:-1;pointer-events:none}' +
  'html.tet main>h1,html.tet main>p,html.tet main .o150>h1,html.tet main .o150>p,html.tet main>.o150>h1{color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.55)}' +
  'html.tet .card{background:rgba(255,255,255,.9)}' +
  '@media (prefers-color-scheme: dark){html.tet .card{background:rgba(22,24,40,.88)}}' +
  'html.tet #foot{color:#fbe7c6}' +
  '.tet-dock{position:fixed;right:14px;bottom:14px;z-index:50;display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:99px;background:rgba(40,10,18,.62);color:#fff3d6;border:1px solid rgba(255,201,60,.35);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 8px 24px rgba(0,0,0,.3);font-size:12.5px;max-width:calc(100vw - 28px)}' +
  '.tet-dock button{border:0;background:rgba(255,255,255,.12);color:inherit;border-radius:99px;height:30px;min-width:30px;padding:0 10px;cursor:pointer;font-size:13px;font-weight:600}' +
  '.tet-dock button:hover{background:rgba(255,255,255,.22)}.tet-dock .sw{display:flex;align-items:center;gap:6px}' +
  '.tet-dock .sw i{width:30px;height:17px;border-radius:99px;background:rgba(255,255,255,.25);position:relative;transition:.2s}' +
  '.tet-dock .sw i:after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#fff;transition:.2s}' +
  '.tet-dock .sw.on i{background:#e0201b}.tet-dock .sw.on i:after{left:15px}' +
  '.tet-dock .tt{max-width:190px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;opacity:.9}.tet-dock input{width:70px;accent-color:#ffc93c}' +
  '.tet-dock .mu{display:flex;align-items:center;gap:6px}html:not(.tet) .tet-dock .mu{display:none}' +
  '@media(max-width:620px){.tet-dock .tt,.tet-dock input{display:none}}';
document.head.appendChild(css);

var dock = document.createElement('div'); dock.className = 'tet-dock';
dock.innerHTML = '<button class="sw" id="tet_bg" title="Bật/tắt nền Tết"><span>🧧 Nền Tết 2027</span><i></i></button>' +
  '<span class="mu"><button id="tet_pp" title="Phát/tạm dừng nhạc">▶</button><button id="tet_nx" title="Bài tiếp theo">⏭</button><span class="tt" id="tet_tt">Nhạc giao hưởng năm mới</span>' +
  '<input type="range" id="tet_vol" min="0" max="1" step="0.05" title="Âm lượng"></span>';
document.body.appendChild(dock);
var on = get('qttc_tet', '1') === '1', vol = +get('qttc_tet_vol', '0.6');
var $ = function (id) { return document.getElementById(id); };
$('tet_vol').value = vol;

function M() { return window.TetMusic; }
function ui() {
  $('tet_bg').classList.toggle('on', on);
  var m = M(); $('tet_pp').textContent = m && m.playing ? '❚❚' : '▶'; if (m) $('tet_tt').textContent = m.title();
}
function apply() {
  document.documentElement.classList.toggle('tet', on);
  if (window.TetScene) on ? window.TetScene.start() : window.TetScene.stop();
  if (!on && M()) M().pause();
  ui();
}
$('tet_bg').onclick = function () { on = !on; set('qttc_tet', on ? '1' : '0'); apply(); };
$('tet_pp').onclick = function () { var m = M(); if (!m) return; m.setVolume(vol); m.toggle(); };
$('tet_nx').onclick = function () { if (M()) M().next(); };
$('tet_vol').oninput = function () { vol = +this.value; set('qttc_tet_vol', vol); if (M()) M().setVolume(vol); };

document.documentElement.classList.toggle('tet', on);
load('tet-scene.js', function () { if (on) window.TetScene.start(); });
load('tet-music.js', function () { M().onchange = ui; ui(); });
ui();
})();
