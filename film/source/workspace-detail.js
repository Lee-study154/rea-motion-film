/* OneTake: a request becomes a working strip; the investigation grows above it. */
(() => {
  const $ = id => document.getElementById(id), L = OM.lerp, E = OM.ease;
  const k = (t, a, b, c = E.sineInOut) => OM.tween(t, a, b, c);
  const set = (id, props) => Object.assign($(id).style, props);
  const check = () => UIIcon('check');
  const labels = ['Electron', 'Page API', 'IPC', 'Handler', '2 formats', 'Source'];
  const completions = ['Located', 'Resolved', 'Traced', 'Matched', 'Read', 'Found'];
  const keys = [
    {t: 0, x: 960, y: 550, zoom: 1, rot: 0},
    {t: 3.78, x: 955, y: 551, zoom: 1.00, rot: -.008},
    {t: 4.25, x: 935, y: 551, zoom: 1.08, rot: -.012, curve: E.sineInOut},
    {t: 4.86, x: 935, y: 551, zoom: 1.08, rot: -.012},
    {t: 5.37, x: 987, y: 520, zoom: 1.17, rot: .006, curve: E.sineInOut},
    {t: 5.73, x: 987, y: 520, zoom: 1.17, rot: .006},
    {t: 6.42, x: 960, y: 480, zoom: 1.12, rot: 0, curve: E.sineInOut},
    {t: 6.8, x: 960, y: 480, zoom: 1.12, rot: 0},
    {t: 7.24, x: 960, y: 477, zoom: 1.26, rot: 0, curve: E.sineInOut},
    {t: 7.87, x: 960, y: 485, zoom: 1.26, rot: 0},
    {t: 8.53, x: 974, y: 530, zoom: 1.26, rot: 0, curve: E.sineInOut},
    {t: 9.10, x: 1000, y: 540, zoom: 1.13, rot: 0, curve: E.sineInOut},
  ];
  function init(tasks) {
    $('toolbar').querySelector('.add').innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>';
    $('toolbar').querySelector('.mode').innerHTML = '<span class="wd-agent-dot"></span>Agent<svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></svg>';
    $('send').innerHTML = '<svg viewBox="0 0 24 24"><path d="M12 18V5M6 11l6-6 6 6"/></svg>';
    $('composer').insertAdjacentHTML('beforeend', '<div id="wd-input-hint"><span>ASK YOUR SOFTWARE</span><kbd>↵</kbd></div><div id="wd-send-ring"></div>');
    $('queue').querySelector('header').querySelector('strong').textContent = 'Following the implementation';
    $('queue').querySelector('.queue-sub').firstElementChild.innerHTML = '<b class="wd-notion">N</b>Notion Desktop<span class="wd-version">7.6.1</span>';
    $('menu-shell').firstElementChild.innerHTML = 'AVAILABLE TO YOUR AGENT <span>↵ to select</span>';
    $('ability-icon').textContent = 'R';
    $('ability-detail').textContent = 'Binaries, applications & runtime behavior';
    $('queue').querySelector('footer').querySelector('.source-label').innerHTML = '<span id="wd-footer-status">Investigating</span><i id="wd-footer-dots"><b></b><b></b><b></b></i>';
    $('source-link').innerHTML = '<span>rea.tools / showcase / notion</span>' + UIIcon('arrow');
    tasks.forEach((el, i) => {
      el.querySelector('.task-mark').innerHTML = String(i + 1).padStart(2, '0');
      el.insertAdjacentHTML('beforeend', `<span class="wd-task-state">Waiting</span><div class="wd-row-progress"><i></i></div>`);
      el.querySelector('.task-detail').insertAdjacentHTML('beforeend', `<span class="wd-language">${labels[i]}</span>`);
    });
  }
  function frame(t, a, tasks) {
    const entry = OM.popIn(t, 3.78, {rise: 20, s0: .98, ds: .02});
    const read = k(t, 4.9, 5.55), square = k(t, 5.97, 6.5);
    const opening = k(t, 9.10, 9.82, E.expoInOut);
    set('workspace', {transformOrigin: '50% 56%', opacity: 1 - k(t, 9.12, 9.66),
      transform: `perspective(1900px) rotateY(${L(-12, 6, read) * (1 - square)}deg) rotateX(${L(5, -2, read) * (1 - square)}deg) rotateZ(${L(-1.2, .7, read) * (1 - square)}deg) translateY(${entry.dy - opening * 42}px) scale(${(1 - opening * .055) * entry.s})`});
    const y = L(218, 490, a.sent), h = L(194, 98, a.sent);
    set('composer', {top: y + 'px', height: h + 'px', borderRadius: L(22, 15, a.sent) + 'px',
      borderColor: t >= 5.97 && t < 6.22 ? '#a9bce9' : '#e0e6ef'});
    const typed = OM.typeOn(t, 4.94, 'How does Notion copy text and HTML?', {cps: 46});
    $('question-text').textContent = t < 4.94 ? 'REA' : typed.str;
    set('question', {left: L(30, 128, a.sent) + 'px', top: L(31, 30, a.sent) + 'px',
      fontSize: L(26, 17, a.sent) + 'px', letterSpacing: '-.5px'});
    set('caret', {opacity: typed.caret * (1 - a.sent)});
    set('toolbar', {opacity: 1 - a.sent, transform: `translateY(${a.sent * 10}px)`});
    set('wd-input-hint', {opacity: (1 - k(t, 4.02, 4.24)) * entry.op});
    set('sent-check', {opacity: a.sent});
    const press = OM.press(t, 179 / 30, {depth: .12, decay: 18, omega: 37});
    set('send', {transform: `scale(${press.s})`, background: t > 5.97 ? '#557bd9' : '#2452cc'});
    const ring = k(t, 5.97, 6.14, E.expoOut);
    set('wd-send-ring', {opacity: t >= 5.97 && t < 6.2 ? 1 - ring : 0,
      transform: `scale(${1 + ring * .7})`});
    const menu = OM.popIn(t, 4.06, {rise: 12, s0: .98, ds: .02});
    set('menu-shell', {opacity: menu.op * (1 - k(t, 4.6, 4.79)),
      transform: `translateY(${menu.dy}px) scale(${menu.s})`});
    set('ability', {left: a.chip.x + 'px', top: a.chip.y + 'px', width: a.chip.w + 'px',
      height: a.chip.h + 'px', borderRadius: a.chip.r + 'px', gap: L(13, 6, a.select) + 'px',
      padding: `0 ${L(14, 10, a.select)}px`, opacity: menu.op,
      background: L(0, 1, k(t, 4.42, 4.57)) > .5 ? '#edf3ff' : '#f6f8fd',
      borderColor: t >= 4.42 ? '#d4e0f7' : '#e3e9f4'});
    const icon = L(42, L(20, 16, a.sent), a.select);
    set('ability-icon', {width: icon + 'px', height: icon + 'px', fontSize: icon * .65 + 'px',
      lineHeight: icon + 'px', borderRadius: L(8, 4, a.select) + 'px'});
    $('ability').querySelector('strong').style.fontSize = L(17, 12, a.sent) + 'px';
    set('ability-detail', {height: (1 - a.select) * 14 + 'px', marginTop: (1 - a.select) * 6 + 'px', opacity: 1 - a.select});
    set('mcp-label', {fontSize: (1 - a.select) * 17 + 'px', opacity: 1 - a.select});
    set('ability-check', {opacity: k(t, 4.58, 4.65) * (1 - k(t, 4.7, 4.84))});
    const grow = k(t, 6.17, 6.6, E.expoOut);
    set('queue', {height: 450 * grow + 'px', opacity: Math.min(1, grow * 4),
      transform: `perspective(1800px) rotateX(${(1 - grow) * -8}deg)`});
    $('queue').querySelector('header').style.opacity = k(t, 6.2, 6.4);
    $('queue').querySelector('.queue-sub').style.opacity = k(t, 6.37, 6.52);
    const scroll = 78 * k(t, 7.36, 7.63) + 78 * k(t, 7.86, 8.14) + 36 * k(t, 8.48, 8.77);
    set('queue-list', {transform: `translateY(${-scroll}px)`});
    let completed = 0;
    tasks.forEach((el, i) => {
      const [, , start, end] = STUDY.rows[i], done = t >= end, active = t >= start && !done;
      if (done) completed++;
      el.className = 'task' + (done ? ' done' : active ? ' active' : '');
      const tick = OM.tick(t, end), mark = el.firstChild, reveal = k(t, 6.4 + i * .045, 6.58 + i * .045, E.expoOut);
      mark.innerHTML = done ? check() : active ? '<i class="wd-spinner"></i>' : String(i + 1).padStart(2, '0');
      mark.style.transform = `scale(${done ? tick.s : 1})`;
      const spinner = mark.querySelector('.wd-spinner');
      if (spinner) spinner.style.transform = `rotate(${(t - start) * 530}deg)`;
      el.style.opacity = reveal; el.style.transform = `translateY(${(1 - reveal) * 12}px)`;
      const status = el.querySelector('.wd-task-state');
      status.innerHTML = done ? check() + completions[i] : active ? 'Tracing…' : 'Waiting';
      status.style.transform = `translateY(${done ? (1 - k(t, end, end + .14, E.expoOut)) * 5 : 0}px)`;
      const progress = k(t, start, end, E.linear);
      el.querySelector('.wd-row-progress i').style.transform = `scaleX(${progress})`;
      el.querySelector('.wd-row-progress').style.opacity = active ? .8 : 0;
    });
    $('counter').textContent = completed + ' / 6';
    $('queue-phase').textContent = completed === 6 ? 'SOURCE FOUND' : 'INVESTIGATING';
    $('progress').style.transform = `scaleX(${k(t, 6.53, 9, E.linear)})`;
    $('wd-footer-status').textContent = completed === 6 ? 'Public source verified' : 'Following the call';
    const dots = [...$('wd-footer-dots').children];
    dots.forEach((dot, i) => {dot.style.opacity = completed === 6 ? 0 : .2 + .6 * (.5 + .5 * Math.sin((t - i * .12) * 7));});
    set('source-link', {opacity: k(t, 8.76, 9.0)});
  }
  function motion(a, b) {
    const track = (t, at, end, distance, ease = E.sineInOut) => k(t, at, end, ease) * distance;
    return Math.max(...[[3.78, 4.1, 40], [4.9, 5.55, 180], [5.97, 6.5, 180],
      [6.17, 6.6, 450], [7.36, 7.63, 78], [7.86, 8.14, 78], [8.48, 8.77, 36]].map(([at, end, d]) => Math.abs(track(a, at, end, d) - track(b, at, end, d))));
  }
  window.WorkspaceDetail = {init, frame, motion, camera: t => OM.camera(t, keys)};
})();
