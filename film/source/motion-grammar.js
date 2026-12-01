/* OneTake choreography. The source, excerpt and endpoint each carry a boundary. */
(() => {
  const $ = id => document.getElementById(id), L = OM.lerp;
  const k = (t, a, b, curve = OM.ease.sineInOut) => OM.tween(t, a, b, curve);
  const set = (id, values) => Object.assign($(id).style, values);
  const rect = t => OM.morphRect(t, 9.10, 9.82,
    {x: 1128, y: 611, w: 210, h: 40, r: 9},
    {x: 410, y: 160, w: 1100, h: 662, r: 17}, {curve: OM.ease.expoInOut});
  const pose = t => ({
    ry: L(-25, -15, k(t, 9.38, 9.82)) + 23 * k(t, 9.96, 10.56) - 8 * k(t, 10.66, 10.96),
    rx: L(10, 5, k(t, 9.38, 9.82)) - 10 * k(t, 9.96, 10.56) + 5 * k(t, 10.66, 10.96),
    rz: L(-2.8, -1.4, k(t, 9.38, 9.82)) + 2.4 * k(t, 9.96, 10.56) - k(t, 10.66, 10.96),
  });
  const keys = [
    {t: 9.82, x: 910, y: 474, zoom: 1.05, rot: -.01},
    {t: 9.96, x: 910, y: 474, zoom: 1.05, rot: -.01},
    {t: 10.56, x: 1045, y: 496, zoom: 1.24, rot: .006, curve: OM.ease.sineInOut},
    {t: 10.66, x: 1045, y: 496, zoom: 1.24, rot: .006},
    {t: 11.18, x: 910, y: 988, zoom: 1.25, rot: 0, curve: OM.ease.expoInOut},
    {t: 11.40, x: 930, y: 988, zoom: 1.25, rot: 0, curve: OM.ease.sineInOut},
    {t: 11.82, x: 1030, y: 988, zoom: 1.25, rot: 0, curve: OM.ease.sineInOut},
    {t: 12.12, x: 1050, y: 988, zoom: 1.23, rot: 0, curve: OM.ease.sineInOut},
    {t: 12.72, x: 1010, y: 1451, zoom: 1.22, rot: 0, curve: OM.ease.expoInOut},
    {t: 13.34, x: 1010, y: 1451, zoom: 1.22},
    {t: 13.7, x: 1010, y: 1451, zoom: 1.22},
  ];
  function camera(t, originalKeys) {
    if (t < 9.10) return WorkspaceDetail.camera(t);
    if (t > 13.7) return OM.camera(t, (NativeSequence.keys || []).map(key => ({...key, x: key.x - 1690})));
    if (t < 9.82) {
      const r = rect(t);
      return {x: r.cx - L(233, 50, r.k), y: r.cy - L(91, 17, r.k),
        zoom: L(1.13, 1.05, r.k), rot: L(0, -.01, r.k)};
    }
    return OM.camera(t, keys);
  }
  function page(t) {
    const r = rect(t), p = pose(t), bank = k(t, 9.23, 9.48);
    set('case-page', {left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px',
      borderRadius: r.r + 'px', opacity: k(t, 9.08, 9.11),
      transform: `perspective(1800px) rotateZ(${p.rz * bank}deg) rotateY(${p.ry * bank}deg) rotateX(${p.rx * bank}deg)`});
    const bar = $('case-page').querySelector('.browser-bar');
    Object.assign(bar.style, {height: L(40, 46, r.k) + 'px', fontSize: L(12, 11, r.k) + 'px',
      background: r.k < .1 ? '#edf2fe' : '#fafbfc'});
    bar.querySelector('.dots').style.opacity = k(t, 9.37, 9.58);
    bar.querySelector('span:nth-child(2)').style.padding = `5px ${L(0, 42, r.k)}px`;
    set('page-viewport', {height: Math.max(0, r.h - 82) + 'px', opacity: k(t, 9.38, 9.62)});
    set('real-page', {width: r.w + 'px', transform: `translateY(${-k(t, 10.06, 10.57) * 40}px)`});
    $('case-page').querySelector('.page-foot').style.opacity = k(t, 9.58, 9.8);
    set('page-excerpt', {opacity: k(t, 10.26, 10.52), transform: `translateY(${(1 - k(t, 10.26, 10.52, OM.ease.expoOut)) * 22}px)`});
    set('source-link', {opacity: k(t, 8.76, 9) * (1 - k(t, 9.10, 9.12))});
  }
  function carryExcerpt(t, nodes) {
    const fly = k(t, 10.72, 11.18, OM.ease.expoInOut);
    const source = $('excerpt-code').getBoundingClientRect();
    const target = nodes[0].querySelector('code').getBoundingClientRect();
    const x = L(source.x, target.x, fly), y = L(source.y, target.y, fly);
    set('extracted-call', {left: x + 'px', top: y + 'px',
      fontSize: L(source.height / 1.5, target.height / 1.6, fly) + 'px',
      opacity: t >= 10.72 && t < 11.18 ? 1 : 0,
      background: `rgba(236,242,255,${1 - fly})`, padding: '0px'});
    $('excerpt-code').style.opacity = t < 10.72 ? 1 : 0;
    nodes[0].querySelector('code').style.opacity = t >= 11.18 ? 1 : 0;
  }
  function frame(t) {
    const opening = rect(t).k;
    set('bridge', {opacity: k(t, 10.81, 11.04) * (1 - k(t, 12.3, 12.74))});
    const nodes = [...document.querySelectorAll('.bridge-node')];
    nodes.forEach((el, i) => {
      const at = window.STUDY.nodes[i][3], p = k(t, at - .16, at + .12, OM.ease.expoOut);
      el.style.transform = `translateY(${(1 - p) * 30}px) perspective(1200px) rotateX(${(1 - p) * -10}deg)`;
      el.style.opacity = k(t, at - .25, at - .10);
      el.style.borderColor = t >= at ? '#d7deeb' : '#e8ebef';
    });
    set('signal', {opacity: 0});
    // A single endpoint grows into the actual formats, rather than introducing a new card.
    const endpoint = k(t, 12.12, 12.20), spread = k(t, 12.20, 12.72, OM.ease.expoInOut);
    nodes[3].style.opacity = k(t, 11.78, 11.92) * (1 - endpoint);
    const r = OM.morphRect(t, 12.20, 12.72,
      {x: 801, y: -303, w: 225, h: 165, r: 13},
      {x: 0, y: 66, w: 474, h: 287, r: 17}, {curve: OM.ease.expoInOut});
    set('system', {left: r.x + 'px', top: r.y + 'px', width: r.w + 'px', height: r.h + 'px',
      borderRadius: r.r + 'px', opacity: endpoint, background: '#17202d', borderColor: '#283349'});
    const head = $('system').querySelector('.payload-head');
    Object.assign(head.style, {background: '#17202d', color: '#edf2fa',
      fontSize: L(16, 17, spread) + 'px'});
    [...$('system').querySelectorAll('.code-row')].forEach((el, i) => {
      const reveal = k(t, 12.58 + i * .055, 12.83 + i * .055, OM.ease.expoOut);
      el.style.opacity = reveal; el.style.transform = `translateY(${(1 - reveal) * 16}px)`;
    });
    set('data-wire', {opacity: 0});
    set('evidence', {opacity: endpoint});
    $('evidence').querySelector('header').style.opacity = k(t, 12.5, 12.72);
    const local = k(t, 12.78, 13.04, OM.ease.expoOut);
    set('local', {left: '556px', width: '474px', opacity: local,
      transform: `translateX(${(1 - local) * 50}px) rotateY(${(1 - local) * -9}deg)`});
    set('copy-id', {left: L(288, 668, k(t, 12.98, 13.28, OM.ease.expoInOut)) + 'px'});
    set('id-wire', {opacity: 0});
    set('bridge-wire', {opacity: 0});
    carryExcerpt(t, nodes);
  }
  function motion(a, b) {
    const A = rect(a), B = rect(b), P = pose(a), Q = pose(b);
    return Math.max(
      Math.hypot(A.x - B.x, A.y - B.y) + Math.abs(A.w - B.w) + Math.abs(A.h - B.h),
      Math.hypot(P.rx - Q.rx, P.ry - Q.ry, P.rz - Q.rz) * 16,
      Math.abs(k(a, 10.72, 11.18, OM.ease.expoInOut) - k(b, 10.72, 11.18, OM.ease.expoInOut)) * 1100,
      Math.abs(k(a, 12.20, 12.72, OM.ease.expoInOut) - k(b, 12.20, 12.72, OM.ease.expoInOut)) * 1700,
      Math.abs(k(a, 12.78, 13.04, OM.ease.expoOut) - k(b, 12.78, 13.04, OM.ease.expoOut)) * 80);
  }
  window.MotionGrammar = {camera, page, frame, motion, pose};
})();
