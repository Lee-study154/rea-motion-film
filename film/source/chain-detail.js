/* OneTake-driven explanatory components. These are not a REA application UI. */
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const k = (t, a, b, curve = OM.ease.expoOut) => OM.tween(t, a, b, curve);
  const set = (el, values) => Object.assign(el.style, values);
  const svg = (name, cls = '') => {
    const paths = {
      bracket: '<path d="m7 4-4 6 4 6m6-12 4 6-4 6"/>',
      bridge: '<path d="M3 7h14M3 13h14m-3-9 3 3-3 3M6 10l-3 3 3 3"/>',
      terminal: '<path d="m4 5 4 5-4 5m7 0h5"/>',
      clipboard: '<path d="M7 4H4v13h12V4h-3M7 3h6v4H7zM7 11h6M7 14h4"/>',
      document: '<path d="M5 2h7l4 4v12H5zM12 2v5h4M8 11h5M8 14h4"/>',
      check: '<path d="m4 10 4 4 8-9"/>',
      block: '<rect x="3" y="3" width="14" height="14" rx="3"/><path d="M7 7h6M7 10h6M7 13h3"/>',
    };
    return `<svg class="chain-icon ${cls}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
  };
  let nodes = [], bodies = [], ready = false;
  const templates = [
    `<div class="chain-arg-head"><span>ARGUMENT</span><span>Object</span></div><div class="chain-arg"><span class="chain-key">data</span><b>{</b><span class="chain-fields"><em>text</em><em>html</em></span><b>}</b></div>`,
    `<div class="chain-route"><span>renderer</span><i class="chain-track"><em></em></i><span>main</span></div><div class="chain-channel"><span>IPC</span><span class="chain-invoke">invoke<span> →</span></span><span class="chain-ack">received${svg('check')}</span></div>`,
    `<div class="chain-console"><span class="chain-log"><i>›</i><span>handle request</span><b>OK</b></span><span class="chain-log"><i>›</i><span>write payload</span><b>OK</b></span></div><div class="chain-execution"><em></em><em></em><em></em><em></em><em></em><span>done</span></div>`,
    `<b class="chain-format">${svg('document')}<span>TEXT</span><i>${svg('check')}</i></b><b class="chain-format">${svg('bracket')}<span>HTML</span><i>${svg('check')}</i></b>`,
  ];
  function init() {
    if (ready) return;
    nodes = [...document.querySelectorAll('.bridge-node')];
    if (nodes.length !== 4) throw new Error('ChainDetail requires the four source-trail nodes');
    const icons = ['bracket', 'bridge', 'terminal', 'clipboard'];
    nodes.forEach((node, i) => {
      node.classList.add('chain-detail');
      node.querySelector('.node-body').innerHTML = templates[i];
      node.querySelector('.index').insertAdjacentHTML('afterbegin', svg(icons[i]));
      bodies.push(node.querySelector('.node-body'));
    });
    $('system').classList.add('chain-system');
    $('local').classList.add('chain-local');
    $('system').querySelectorAll('.code-row label').forEach((label, i) => {
      label.innerHTML = svg(i ? 'bracket' : 'document') + label.textContent + '<span>available</span>';
    });
    $('local').querySelector('.local-type').textContent = 'STORED BY NOTION · NOT A CLIPBOARD FORMAT';
    $('local').querySelector('.local-id-row label').textContent = 'LOOKUP ID';
    [...$('blocks').children].forEach((row, i) => {
      row.insertAdjacentHTML('afterbegin', svg(i === 2 ? 'check' : 'block'));
      row.classList.add('chain-restored-row');
    });
    ready = true;
  }
  function bodyReveal(body, amount) {
    set(body, {opacity: amount, transform: `translateY(${(1 - amount) * 7}px)`});
  }
  function frame(t) {
    if (!ready) return;
    const api = k(t, 11.13, 11.36), ipc = k(t, 11.40, 11.65);
    const handle = k(t, 11.68, 11.85), write = k(t, 11.78, 12.01);
    bodies.forEach((body, i) => bodyReveal(body, k(t, 11.1 + i * .266667, 11.27 + i * .266667)));
    const arg = bodies[0].querySelector('.chain-arg');
    set(arg, {clipPath: `inset(0 ${(1 - api) * 100}% 0 0 round 5px)`});
    bodies[0].querySelectorAll('b').forEach(el => set(el, {transform: 'none'}));
    bodies[0].querySelectorAll('em').forEach((el, i) => {
      const p = k(t, 11.23 + i * .045, 11.39 + i * .045);
      set(el, {opacity: p, transform: `translateY(${(1 - p) * 8}px)`});
    });
    const track = bodies[1].querySelector('.chain-track');
    set(track, {transform: 'none'});
    set(track.firstElementChild, {left: `${ipc * 100}%`, opacity: Math.sin(Math.PI * ipc)});
    const ack = k(t, 11.60, 11.74);
    set(bodies[1].querySelector('.chain-invoke'), {opacity: 1 - ack});
    set(bodies[1].querySelector('.chain-ack'), {opacity: ack, transform: `translateY(${(1 - ack) * 6}px)`});
    const logs = [...bodies[2].querySelectorAll('.chain-log')];
    logs.forEach((el, i) => {
      const p = i ? write : handle;
      set(el, {clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`});
      set(el.querySelector('span'), {clipPath: 'none'});
      set(el.querySelector('b'), {opacity: k(t, i ? 11.92 : 11.8, i ? 12.05 : 11.9)});
    });
    bodies[2].querySelectorAll('.chain-execution>em').forEach((el, i) => {
      const p = k(t, 11.76 + i * .035, 11.85 + i * .035);
      set(el, {transform: `scaleX(${p})`, opacity: .25 + .75 * p});
    });
    set(bodies[2].querySelector('.chain-execution>span'), {opacity: k(t, 11.97, 12.06)});
    [...bodies[3].children].forEach((el, i) => {
      const p = k(t, 11.93 + i * .045, 12.08 + i * .045);
      set(el, {opacity: p, transform: `translateY(${(1 - p) * 11}px)`});
      set(el.querySelector('i'), {opacity: k(t, 12.03 + i * .03, 12.13 + i * .03)});
    });
    evidence(t);
  }
  function evidence(t) {
    const idIn = k(t, 12.91, 13.08), landed = k(t, 13.17, 13.31);
    const token = $('system').querySelector('.html-row b');
    set(token, {boxShadow: `0 0 0 ${4 * idIn * (1 - landed)}px #79a9ff20`, color: '#bcd5ff'});
    set($('local').querySelector('.id-slot'), {background: `rgba(226,236,255,${.35 + .65 * landed})`,
      borderColor: landed > .5 ? '#9db9f2' : '#cad7ef', borderStyle: 'solid'});
    $('local-id').style.opacity = landed;
    [...$('blocks').children].forEach((row, i) => {
      const p = k(t, 13.10 + i * .075, 13.27 + i * .075);
      set(row, {transform: `translate(${(1 - p) * 14}px,${i * 34}px)`,
        clipPath: `inset(0 ${(1 - p) * 100}% 0 0 round 6px)`, opacity: p});
      set(row.querySelector('span'), {opacity: k(t, 13.21 + i * .06, 13.31 + i * .06)});
    });
    const match = k(t, 13.28, 13.44);
    set($('matched-status'), {opacity: match, transform: `translateY(${(1 - match) * 4}px)`});
  }
  function motion(a, b) {
    const intervals = [[11.13, 11.36, 150], [11.40, 11.65, 100], [11.68, 12.05, 170],
      [11.93, 12.13, 35], [12.91, 13.31, 55], [13.10, 13.42, 90]];
    return Math.max(...intervals.map(([s, e, distance]) => Math.abs(k(a, s, e) - k(b, s, e)) * distance));
  }
  window.ChainDetail = {init, frame, motion};
})();
