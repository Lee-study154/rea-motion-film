/* OneTake motion study. Film components explain verified REA examples; they are not a product GUI. */
'use strict';
const $ = id => document.getElementById(id);
const S = window.STUDY, q = new URLSearchParams(location.search);
const clamp = OM.clamp, lerp = OM.lerp;
const tween = (t, a, b, curve = OM.ease.sineInOut) => OM.tween(t, a, b, curve);
const css = (el, values) => Object.assign(el.style, values);
const op = (el, value) => { el.style.opacity = clamp(value); };
const windowAt = (t, a, b) => tween(t, a, a + .12) * (1 - tween(t, b - .1, b));
const tasks = S.rows.map(([title, detail], i) => {
  const el = document.createElement('div'); el.className = 'task';
  el.innerHTML = '<span class="task-mark"></span><div><div class="task-title"></div><code class="task-detail"></code></div>';
  el.querySelector('.task-title').textContent = title;
  el.querySelector('.task-detail').textContent = detail;
  $('queue-list').append(el); return el;
});
const nodes = S.nodes.map(([index, label, code], i) => {
  const el = document.createElement('div'); el.className = 'bridge-node node-' + i;
  el.style.left = (i * 267) + 'px';
  el.innerHTML = '<span class="index"></span><span class="node-check">✓</span><div class="node-label"></div><code></code>';
  el.querySelector('.index').textContent = index;
  el.querySelector('.node-label').textContent = label;
  el.querySelector('code').textContent = code;
  const content = [
    '<div class="node-body api-body"><span>write</span><i>(</i><b>data</b><i>)</i></div>',
    '<div class="node-body ipc-body"><span>renderer</span><i>→</i><span>main</span></div>',
    '<div class="node-body process-body"><i>↳</i><span>clipboard.write</span></div>',
    '<div class="node-body format-body"><b>TEXT</b><b>HTML</b></div>',
  ][i];
  el.insertAdjacentHTML('beforeend', content);
  $('bridge-nodes').append(el); return el;
});
const blocks = [...$('blocks').children];
window.polishIcons();
WorkspaceDetail.init(tasks);
window.ChainDetail?.init();
const sourcePath = $('source-path'), dataPath = $('data-path');
const sourceLength = sourcePath.getTotalLength(), dataLength = dataPath.getTotalLength();
const promptText = 'How does Notion copy text and HTML?';
const sentTime = 179 / 30;

function cameraAt(t) { return MotionGrammar.camera(t, S.camera); }

function state(t) {
  const sent = tween(t, sentTime, 6.45, OM.ease.expoOut);
  const select = tween(t, 4.6, 4.9, OM.ease.expoInOut);
  const chip = OM.morphRect(t, 4.6, 4.9,
    {x: 30, y: 485, w: 446, h: 78, r: 9}, {x: 80, y: 344, w: 112, h: 44, r: 22},
    {curve: OM.ease.expoInOut});
  chip.x = lerp(chip.x, 18, sent); chip.y = lerp(chip.y, 522, sent);
  chip.w = lerp(chip.w, 90, sent); chip.h = lerp(chip.h, 32, sent);
  const id = OM.hop(t, 12.98, 13.28, {x: 268, y: 232}, {x: 687, y: 182},
    {height: 38, curve: OM.ease.expoInOut});
  return {sent, select, chip, id, scroll: tween(t, 7.4, 8.95) * 192,
    queue: tween(t, 6.2, 6.62, OM.ease.expoOut),
    pageShift: tween(t, 10.6, 10.95) * 74,
    signal: tween(t, 11.2, 12.05, OM.ease.linear) * 800,
    progress: tween(t, 6.62, 9.0, OM.ease.linear)};
}

function workspace(t, a) { WorkspaceDetail.frame(t, a, tasks); }

function evidence(t, a) {
  MotionGrammar.page(t);

  sourcePath.style.strokeDasharray = sourceLength + ' ' + sourceLength;
  sourcePath.style.strokeDashoffset = sourceLength * (1 - tween(t, 9.0, 9.56));
  op($('source-wire'), 0);
  // The case-study page remains above the call chain throughout the downward camera move.
  op($('bridge'), tween(t, 10.8, 11.04));
  nodes.forEach((el, i) => {
    const at = S.nodes[i][3], progress = tween(t, at - .08, at + .1, OM.ease.expoOut);
    el.classList.toggle('active', t >= at);
    el.style.transform = `translateY(${(1 - progress) * 6}px)`;
    op(el.querySelector('.node-check'), tween(t, at + .05, at + .13));
    const body = el.querySelector('.node-body');
    const response = tween(t, at, at + .16, OM.ease.expoOut);
    body.style.opacity = .22 + response * .78;
    if (i === 0) body.querySelector('b').style.transform = `translateY(${(1 - response) * -9}px)`;
    if (i === 1) body.querySelector('i').style.transform = `translateX(${(1 - response) * -32}px)`;
    if (i === 2) body.querySelector('span').style.clipPath = `inset(0 ${(1 - response) * 100}% 0 0)`;
    if (i === 3) [...body.children].forEach((item, j) => {
      const open = tween(t, at + j * .045, at + .22 + j * .045, OM.ease.expoOut);
      item.style.transform = `translate(${(1 - open) * (j ? 12 : -12)}px,${(1 - open) * 7}px)`;
    });
  });
  css($('signal'), {left: (108 + a.signal) + 'px', opacity: windowAt(t, 11.15, 12.16)});
  dataPath.style.strokeDasharray = dataLength + ' ' + dataLength;
  dataPath.style.strokeDashoffset = dataLength * (1 - tween(t, 12.0, 12.45));
  op($('data-wire'), tween(t, 11.96, 12.12));
  op($('evidence'), tween(t, 12.12, 12.36));
  const restored = tween(t, 13.066667, 13.38, OM.ease.expoOut);
  blocks.forEach((el, i) => {
    const reveal = tween(t, 13.04 + i * .09, 13.24 + i * .09, OM.ease.expoOut);
    const rowY = i * 46;
    css(el, {transform: `translate(${(2 - i) * 8 * (1 - reveal)}px,${rowY + (1 - reveal) * 10}px)`,
      clipPath: `inset(0 0 ${(1 - reveal) * 100}% 0)`, opacity: reveal, zIndex: 3 - i});
  });
  $('local').style.height = (248 + 86 * restored) + 'px';
  op($('matched-status'), tween(t, 13.066667, 13.24));
  op($('local-id'), tween(t, 13.066667, 13.14));
  op($('id-wire'), tween(t, 12.84, 12.98));
  css($('copy-id'), {left: a.id.x + 'px', top: a.id.y + 'px',
    opacity: windowAt(t, 12.92, 13.32), transform: `scale(${1 + Math.sin(tween(t, 12.98, 13.28) * Math.PI) * .06})`});
}

function pointer(t) {
  if (t >= 13.5) {
    const p = window.NativeSequence?.pointer(t);
    op($('cursor'), p?.op || 0);
    if (p) $('cursor').style.transform = `translate(${p.x}px,${p.y}px) scale(${p.s || 1})`;
    return;
  }
  const target = t < 5 ? $('ability') : $('send'), r = target.getBoundingClientRect();
  const x = r.x + r.width * (t < 5 ? .52 : .5), y = r.y + r.height * .52;
  const arrival = tween(t, t < 5 ? 4.25 : 5.68, t < 5 ? 4.55 : 5.9, OM.ease.expoOut);
  const pos = OM.cursor(t, [{t: 0, x: lerp(1480, x, arrival), y: lerp(870, y, arrival)}], [4.6, sentTime]);
  op($('cursor'), windowAt(t, 4.25, 4.84) + windowAt(t, 5.68, 6.14));
  $('cursor').style.transform = `translate(${pos.x - 4}px,${pos.y - 3}px) scale(${pos.s})`;
}

function copyToken(t) {
  // Measure both authored slots after layout; do not fly from a guessed coordinate.
  const token = $('copy-id'), source = $('system').querySelector('.html-row b').getBoundingClientRect();
  const target = $('local').querySelector('.id-slot').getBoundingClientRect();
  const inverse = new DOMMatrix(getComputedStyle($('world')).transform).inverse();
  const from = new DOMPoint(source.x, source.y).matrixTransform(inverse);
  const to = new DOMPoint(target.x, target.y).matrixTransform(inverse);
  const p = tween(t, 12.98, 13.28, OM.ease.expoInOut), zoom = cameraAt(t).zoom;
  const hop = OM.hop(t, 12.98, 13.28, from, to, {height: 38, curve: OM.ease.expoInOut});
  const height = lerp(source.height, target.height, p) / zoom;
  css(token, {left: (hop.x - 490) + 'px', top: (hop.y - 1240) + 'px',
    width: lerp(source.width, target.width, p) / zoom + 'px', height: height + 'px',
    lineHeight: (height - 2) + 'px', padding: '0', textAlign: 'center', transform: 'none',
    opacity: t >= 12.98 && t < 13.28 ? 1 : 0});
  $('local-id').style.opacity = tween(t, 13.26, 13.31);
}

function seek(local) {
  const t = clamp(Number(local), 0, S.duration) + S.offset, a = state(t);
  $('world').style.transform = `matrix(${OM.view(cameraAt(t)).join(',')})`;
  workspace(t, a); evidence(t, a); MotionGrammar.frame(t);
  window.ChainDetail?.frame(t);
  copyToken(t);
  window.NativeSequence?.seek(t); Opening.frame(t); pointer(t); return true;
}

window.__meta = {width: 1920, height: 1080, w: 1920, h: 1080, dur: S.duration, fps: 30,
  stage: 'onetake-full-film-refinement', sourceOffset: S.offset, inFrame: {stage: [0, S.duration, 'whole']}};
window.__seek = async local => seek(local);
window.__motion = (a, b) => {
  const t0 = a + S.offset, t1 = b + S.offset, p = state(t0), r = state(t1);
  const camera = OM.screenTravel(cameraAt(t0), cameraAt(t1), cameraAt((t0 + t1) / 2));
  const changes = [Math.abs(p.sent - r.sent) * 350, Math.abs(p.select - r.select) * 500,
    Math.abs(p.scroll - r.scroll), Math.abs(p.pageShift - r.pageShift), Math.abs(p.queue - r.queue) * 450,
    Math.hypot(p.id.x - r.id.x, p.id.y - r.id.y), Math.abs(p.signal - r.signal),
    Math.abs(tween(t0, 13.066667, 13.38) - tween(t1, 13.066667, 13.38)) * 100,
    Math.abs(tween(t0, 9.25, 9.85) - tween(t1, 9.25, 9.85)) * 65,
    Math.abs(tween(t0, 4.25, 4.55, OM.ease.expoOut) - tween(t1, 4.25, 4.55, OM.ease.expoOut)) * 1000,
    Math.abs(tween(t0, 5.68, 5.9, OM.ease.expoOut) - tween(t1, 5.68, 5.9, OM.ease.expoOut)) * 900];
  return camera + Math.max(...changes, MotionGrammar.motion(t0, t1),
    window.NativeSequence?.motion(t0, t1) || 0, WorkspaceDetail.motion(t0, t1),
    window.ChainDetail?.motion(t0, t1) || 0, Opening.motion(t0, t1)) * Math.max(cameraAt(t0).zoom, cameraAt(t1).zoom);
};
window.__shutter = () => 1;
window.__track = local => {
  seek(local); const ids = ['composer', 'question', 'ability', 'queue', 'source-link', 'case-page', 'bridge', 'evidence', 'copy-id', 'cursor'];
  return Object.fromEntries(ids.map(id => {
    const el = $(id), r = el.getBoundingClientRect();
    return [id, {x: r.x, y: r.y, w: r.width, h: r.height, op: Number(getComputedStyle(el).opacity)}];
  }));
};
window.__ready = Promise.all([document.fonts.ready, ...[...document.images].map(img => img.decode())])
  .then(() => seek(q.has('t') ? Number(q.get('t')) : 0));
if (q.has('play')) __ready.then(() => {
  const started = performance.now();
  (function loop() {seek((performance.now() - started) / 1000 % S.duration); requestAnimationFrame(loop);})();
});
