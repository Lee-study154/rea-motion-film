/* OneTake: deterministic software controls, official Hopper pixels, and editorial evidence states. */
(() => {
  'use strict';
  const O = window.OM, E = O.ease, L = O.lerp, base = document.currentScript.src;
  const k = (t, a, b, ease = E.sineInOut) => O.tween(t, a, b, ease);
  const put = (el, values) => Object.assign(el.style, values);
  const icon = (name, size = 18) => {
    const paths = {calc: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8 7h8M8 11h1m3 0h1m3 0h0M8 15h1m3 0h1m3 0h0M8 18h1m3 0h4"/>',
      menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7v5l3 2"/>',
      file: '<path d="M13 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V10Z"/><path d="M13 3v7h7M8 14h8m-8 3h5"/>',
      check: '<path d="m5 12 4 4L19 6"/>', arrow: '<path d="M4 12h15m-5-5 5 5-5 5"/>',
      code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16"/>', close: '<path d="m7 7 10 10M7 17 17 7"/>',
      minimize: '<path d="M5 12h14"/>', maximize: '<rect x="5" y="5" width="14" height="14" rx="1"/>',
      backspace: '<path d="m9 5-7 7 7 7h12V5Z"/><path d="m11 9 6 6m-6 0 6-6"/>'};
    return `<svg class="ns-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.code}</svg>`;
  };
  const root = document.createElement('section'); root.id = 'native-plane'; root.className = 'ns-sequence';
  root.innerHTML = `<div class="ns-calc-group"><div class="ns-case-label"><i>02</i> NATIVE APPLICATION<span>Windows Calculator</span></div>
    <div class="ns-calculator"><header><span>${icon('calc', 15)}Calculator</span><div>${icon('minimize', 13)}${icon('maximize', 11)}${icon('close', 13)}</div></header>
    <div class="ns-mode">${icon('menu', 18)}<strong>Standard</strong>${icon('clock', 17)}</div>
    <div class="ns-history"></div><div class="ns-display" aria-label="Calculator value"></div>
    <div class="ns-memory"><span>MC</span><span>MR</span><span>M+</span><span>M−</span><span>MS</span><span>M⌄</span></div><div class="ns-keys"></div></div>
    <div class="ns-inspector"><header><span>PERCENT SEMANTICS</span>${icon('code', 16)}</header>
      <div class="ns-example-switch"><span>COMPARE</span><b class="ns-example-one">01 <i>+</i></b><b class="ns-example-two">02 <i>×</i></b><div class="ns-switch-thumb"></div></div>
      <div class="ns-rule ns-rule-add"><div class="ns-rule-kicker"><span>RELATIVE TO 200</span><i class="ns-rule-state">${icon('check', 12)}</i></div>
        <div class="ns-rule-expression">200 <b>+</b> 10<span>%</span><strong>220</strong></div><div class="ns-percent-track"><i></i></div>
        <div class="ns-rule-detail"><span>10% of 200</span><code>20</code>${icon('arrow', 14)}<b>200 + 20</b></div></div>
      <div class="ns-rule ns-rule-mul"><div class="ns-rule-kicker"><span>FRACTION OF ONE</span><i class="ns-rule-state">${icon('check', 12)}</i></div>
        <div class="ns-rule-expression">200 <b>×</b> 10<span>%</span><strong>20</strong></div><div class="ns-fraction"><span>10</span><i></i><span>100</span><b>=</b><code>0.1</code></div>
        <div class="ns-rule-detail"><span>10 ÷ 100</span>${icon('arrow', 14)}<b>200 × 0.1</b></div></div>
      <footer><i></i>Same key. Different operator.</footer></div></div>
    <div class="ns-hopper-group"><div class="ns-hopper-label"><i>03</i> NATIVE BINARY<span>Hopper · /usr/bin/true</span></div>
      <div class="ns-hopper"><div class="ns-hopper-viewport"><img class="ns-hopper-image" alt="Official REA Hopper screenshot, /usr/bin/true, aarch64">
        <div class="ns-real-focus ns-focus-file"></div><div class="ns-real-focus ns-focus-entry"></div></div>
        <div class="ns-context"><span class="ns-context-index">FILE METADATA</span><b class="ns-context-value">/usr/bin/true</b></div>
        <div class="ns-bezel ns-bezel-top"></div><div class="ns-bezel ns-bezel-right"></div><div class="ns-bezel ns-bezel-bottom"></div><div class="ns-bezel ns-bezel-left"></div>
        <div class="ns-stand-neck"></div><div class="ns-stand-foot"></div>
        <div class="ns-summary ns-summary-source"><header>${icon('file', 19)}<span>SOURCE</span><i>${icon('check', 12)}</i></header><strong>/usr/bin/true</strong>
          <div class="ns-source-fields"><span>FORMAT <b>Mach-O</b></span><span>CPU <b>aarch64</b></span></div></div>
        <div class="ns-summary ns-summary-observation"><header>${icon('code', 18)}<span>OBSERVATION</span></header><div class="ns-code-lines"><i>01</i><code></code></div>
          <div class="ns-register"><span>RETURN REGISTER</span><b>w0</b><i>→</i><strong>0</strong></div></div>
        <div class="ns-summary ns-summary-explanation"><div><span>INTERPRETATION</span><strong>Returns zero.</strong></div><span class="ns-return-result">${icon('arrow', 20)}<b>0</b></span><i class="ns-result-track"></i></div>
      </div></div>`;
  document.getElementById('world').append(root);
  const $ = cls => root.querySelector('.' + cls), all = cls => [...root.querySelectorAll('.' + cls)];
  const image = $('ns-hopper-image'); image.src = new URL('../../assets/screens/rea-hopper-official.png', base).href;
  const labels = ['%', 'CE', 'C', '⌫', '1/x', 'x²', '√x', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '+/−', '0', '.', '='];
  const keyElements = labels.map((label, i) => {
    const el = document.createElement('div'); el.className = 'ns-key' + (i === 23 ? ' ns-key-equals' : '') + (i < 8 || i % 4 === 3 ? ' ns-function' : '');
    el.innerHTML = label === '⌫' ? icon('backspace', 20) : label; el.dataset.key = label; $('ns-keys').append(el); return el;
  });
  const digitElements = Array.from({length: 3}, () => {
    const el = document.createElement('span'); el.className = 'ns-digit'; el.innerHTML = '<i></i><b></b>'; $('ns-display').append(el); return el;
  });
  // Nominal world coordinates: the parent applies the same -1690 translation to plane and keys.
  const keys = [
    {t: 13.7, x: 2700, y: 1451, zoom: 1.22},
    {t: 14.27, x: 2630, y: 2238, zoom: 1.11, curve: E.expoInOut},
    {t: 14.55, x: 2630, y: 2238, zoom: 1.11},
    {t: 14.96, x: 2570, y: 2220, zoom: 1.23, curve: E.sineInOut},
    {t: 15.18, x: 2570, y: 2220, zoom: 1.23},
    {t: 15.65, x: 2650, y: 2250, zoom: 1.16, curve: E.sineInOut},
    {t: 16.35, x: 2650, y: 2250, zoom: 1.16},
    {t: 16.91, x: 4050, y: 2230, zoom: 1.12, curve: E.expoInOut},
    {t: 17.16, x: 4100, y: 2220, zoom: 1.17, curve: E.sineInOut},
    {t: 17.51, x: 4070, y: 2240, zoom: 1.17, curve: E.sineInOut},
    {t: 18.22, x: 4030, y: 2230, zoom: 1.20, curve: E.sineInOut},
    {t: 18.87, x: 4150, y: 2250, zoom: .97, curve: E.sineInOut},
    {t: 19.5, x: 4220, y: 2250, zoom: .93, curve: E.sineInOut},
    {t: 20.25, x: 4220, y: 2250, zoom: .93},
    {t: 21, x: 4220, y: 2250, zoom: .93},
  ];
  const changes = [
    {at: 14.8, before: '10', value: '20', history: '200 +'},
    {at: 15.033333, before: '20', value: '220', history: '200 + 20 ='},
    {at: 15.466667, before: '220', value: '10', history: '200 ×'},
    {at: 15.733333, before: '10', value: '0.1', history: '200 ×'},
    {at: 16, before: '0.1', value: '20', history: '200 × 0.1 ='},
  ];
  const clicks = [[0, 14.8], [23, 15.033333], [11, 15.466667], [0, 15.733333], [23, 16]];
  const centers = i => ({x: 2140 + 16 + (i % 4) * 94 + 45, y: 1950 + 252 + Math.floor(i / 4) * 51 + 23.5});
  const pointerKnots = [{t: 14.58, x: 2350, y: 2290}, ...clicks.flatMap(([index, at]) => {
    const p = centers(index); return [{t: at - .035, ...p}, {t: at, ...p}, {t: at + .055, ...p}];
  }), {t: 16.19, x: 2515, y: 2490}];
  function calculator(t) {
    const back = k(t, 16.35, 16.9, E.expoOut);
    put($('ns-calc-group'), {transform: `translate(${-back * 70}px,${back * 25}px) perspective(1800px) rotateY(${-back * 10}deg) scale(${1 - back * .13})`, opacity: 1 - back * .68});
    let entry = {at: -10, before: '10', value: '10', history: '200 +'};
    for (const item of changes) if (t >= item.at) entry = item;
    $('ns-history').textContent = entry.history;
    $('ns-display').setAttribute('aria-label', entry.value);
    digitElements.forEach((el, i) => {
      const step = k(t, entry.at + i * .013, entry.at + .12 + i * .013, E.expoOut);
      el.firstChild.textContent = entry.before.padStart(3)[i]; el.lastChild.textContent = entry.value.padStart(3)[i];
      put(el.firstChild, {transform: `translateY(${-step * 78}px)`, opacity: 1 - step});
      put(el.lastChild, {transform: `translateY(${(1 - step) * 78}px)`, opacity: 1});
    });
    keyElements.forEach((el, i) => {
      let scale = 1, active = false;
      clicks.forEach(([index, at]) => {
        if (i !== index) return;
        const p = O.press(t, at, {depth: .11, decay: 19, omega: 35, flash: .15});
        if (t >= at && t < at + .28) scale *= p.s; active ||= p.active;
      });
      put(el, {transform: `scale(${scale})`}); el.classList.toggle('ns-key-active', active);
    });
    const second = k(t, 15.38, 15.55, E.expoInOut);
    $('ns-switch-thumb').style.transform = `translateX(${second * 104}px)`;
    $('ns-example-one').classList.toggle('ns-selected', t < 15.466667);
    $('ns-example-two').classList.toggle('ns-selected', t >= 15.466667);
    [['add', 14.8, 15.033333], ['mul', 15.466667, 16]].forEach(([name, at, result]) => {
      const panel = $('ns-rule-' + name), open = k(t, at, at + .24, E.expoOut), done = k(t, result, result + .18, E.expoOut);
      put(panel, {height: L(name === 'add' ? 80 : 0, name === 'add' ? 138 : 147, open) + 'px',
        opacity: name === 'add' || t >= at ? 1 : 0});
      const expression = panel.querySelector('strong');
      put(expression, {transform: `translateY(${(1 - done) * 24}px)`, opacity: done});
      put(panel.querySelector('.ns-rule-state'), {transform: `scale(${done})`, opacity: done});
      put(panel.querySelector('.ns-rule-detail'), {clipPath: `inset(0 ${(1 - open) * 100}% 0 0)`, transform: `translateY(${(1 - open) * 11}px)`});
      if (name === 'add') panel.querySelector('.ns-percent-track i').style.transform = `scaleX(${open})`;
      else {
        panel.querySelector('.ns-fraction i').style.transform = `scaleX(${open})`;
        put(panel.querySelector('.ns-fraction code'), {transform: `translateX(${(1 - k(t, 15.733333, 15.91)) * -24}px)`, opacity: k(t, 15.733333, 15.91)});
      }
    });
    $('ns-inspector footer i').style.transform = `scale(${k(t, 16, 16.2, E.expoOut)})`;
  }
  function crop(t) {
    const enter = k(t, 16.35, 16.91, E.expoOut), inspect = k(t, 16.92, 17.22), code = k(t, 17.47, 17.89, E.expoInOut), leave = k(t, 18.22, 18.7);
    return {enter, scale: L(1 + inspect * 1.12, 1, leave),
      x: L(L(-1195 * inspect, 52, code), 0, leave), y: L(L(-52 * inspect, -355, code), 0, leave)};
  }
  function hopper(t) {
    const c = crop(t), alpha = k(t, 16.35, 16.48, E.expoOut);
    put($('ns-hopper-group'), {opacity: alpha, transform: `translateX(${(1 - c.enter) * 130}px) perspective(2200px) rotateY(${(1 - c.enter) * -8}deg)`});
    put(image, {transform: `translate(${c.x}px,${c.y}px) scale(${c.scale})`});
    const metaFocus = k(t, 17.08, 17.25) * (1 - k(t, 17.48, 17.64)), entryFocus = k(t, 17.82, 18.02) * (1 - k(t, 18.22, 18.44));
    put($('ns-focus-file'), {left: (842 * c.scale + c.x) + 'px', top: (43 * c.scale + c.y) + 'px', width: 226 * c.scale + 'px', height: 121 * c.scale + 'px', opacity: metaFocus});
    put($('ns-focus-entry'), {left: (178 * c.scale + c.x) + 'px', top: (289 * c.scale + c.y) + 'px', width: 202 * c.scale + 'px', height: 46 * c.scale + 'px', opacity: entryFocus});
    $('ns-hopper-label').style.opacity = 1 - k(t, 16.93, 17.16);
    put($('ns-context'), {opacity: k(t, 17.03, 17.19) * (1 - k(t, 18.25, 18.44))});
    $('ns-context-index').textContent = t < 17.78 ? 'FILE METADATA' : 'ENTRYPOINT';
    $('ns-context-value').textContent = t < 17.78 ? '/usr/bin/true · aarch64' : 'mov w0, #0 → ret';
    ['top', 'right', 'bottom', 'left'].forEach((side, i) => {
      const p = k(t, 18.3 + i * .105, 18.52 + i * .105, E.expoOut);
      $('ns-bezel-' + side).style.transform = `${i % 2 ? 'scaleY' : 'scaleX'}(${p})`;
    });
    $('ns-stand-neck').style.transform = `scaleY(${k(t, 18.6, 18.88, E.expoOut)})`;
    $('ns-stand-foot').style.transform = `scaleX(${k(t, 18.76, 19.04, E.expoOut)})`;
    summary(t);
  }
  function summary(t) {
    const stages = [['source', 18.98, 0, 110], ['observation', 19.12, -215, 0], ['explanation', 19.4, 0, -108]];
    stages.forEach(([name, at, x, y]) => {
      const p = k(t, at, at + .4, E.expoOut);
      put($('ns-summary-' + name), {transform: `translate(${x * (1 - p)}px,${y * (1 - p)}px)`,
        opacity: t < at ? 0 : 1, clipPath: `inset(${name === 'source' ? (1 - p) * 100 : 0}% ${name === 'observation' ? (1 - p) * 100 : 0}% ${name === 'explanation' ? (1 - p) * 100 : 0}% 0)`});
    });
    all('ns-source-fields span').forEach((el, i) => {
      const p = k(t, 19.15 + i * .11, 19.38 + i * .11, E.expoOut);
      put(el, {clipPath: `inset(0 ${(1 - p) * 100}% 0 0)`, transform: `translateY(${(1 - p) * 7}px)`});
    });
    $('ns-summary-source header i').style.transform = `scale(${k(t, 19.37, 19.55, E.expoOut)})`;
    const typed = O.typeOn(t, 19.26, 'mov w0, #0\nret', {cps: 34});
    $('ns-code-lines code').textContent = typed.str;
    $('ns-code-lines i').textContent = t < 19.57 ? '01' : '01\n02';
    const register = k(t, 19.58, 19.84, E.expoOut);
    put($('ns-register'), {transform: `translateY(${(1 - register) * 21}px)`, clipPath: `inset(0 0 ${(1 - register) * 100}% 0)`});
    put($('ns-register strong'), {transform: `translateY(${(1 - register) * 24}px)`, opacity: register});
    const meaning = k(t, 19.78, 20.12, E.expoOut);
    put($('ns-summary-explanation strong'), {transform: `translateY(${(1 - meaning) * 28}px)`, opacity: meaning});
    put($('ns-return-result'), {transform: `translateX(${(1 - meaning) * -34}px)`, opacity: meaning});
    $('ns-result-track').style.transform = `scaleX(${k(t, 19.85, 20.25, E.expoOut)})`;
  }
  function seek(t) { root.style.opacity = k(t, 13.7, 13.85, E.expoOut); calculator(t); hopper(t); }
  function pointerWorld(t) {
    if (t < 14.58 || t >= 16.2) return null;
    const p = O.cursor(t, pointerKnots, clicks.map(([, at]) => at));
    return {...p, op: k(t, 14.58, 14.67) * (1 - k(t, 16.09, 16.2))};
  }
  function pointer(t) {
    const p = pointerWorld(t); if (!p) return null;
    const world = document.getElementById('world'), m = new DOMMatrix(getComputedStyle(world).transform);
    const plane = new DOMMatrix(getComputedStyle(root).transform), local = new DOMPoint(p.x, p.y).matrixTransform(plane).matrixTransform(m);
    return {x: local.x, y: local.y, s: p.s, op: p.op};
  }
  function motion(a, b) {
    const A = crop(a), B = crop(b), pa = pointerWorld(a), pb = pointerWorld(b);
    return Math.max(Math.hypot(A.x - B.x, A.y - B.y) + Math.abs(A.scale - B.scale) * 1080,
      ...changes.map(({at}) => Math.abs(k(a, at, at + .16, E.expoOut) - k(b, at, at + .16, E.expoOut)) * 85),
      ...[18.3, 18.405, 18.51, 18.615, 18.98, 19.12, 19.4].map(at => Math.abs(k(a, at, at + .4, E.expoOut) - k(b, at, at + .4, E.expoOut)) * 1100),
      pa && pb ? Math.hypot(pa.x - pb.x, pa.y - pb.y) : 0) * 1.24;
  }
  window.NativeSequence = {keys, seek, motion, pointer, pointerWorld};
  seek(0);
})();
