/* Consistent vector icon strokes. No Unicode glyph-dependent controls. */
(() => {
  const paths = {
    check: 'M5 12.5l4.5 4L19 7',
    arrow: 'M6 18L18 6M6 6h12v12',
    clipboard: 'M9 5H6v16h13V5h-3M9 3h7v5H9z',
    blocks: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    turn: 'M4 4v10h14M13 9l5 5-5 5',
    next: 'M4 12h16M14 6l6 6-6 6',
  };
  window.UIIcon = name => `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
  window.polishIcons = () => {
  const put = (selector, name) => document.querySelectorAll(selector).forEach(el => {el.innerHTML = UIIcon(name);});
  put('.status-icon,.browser-bar>b,.excerpt-arrow,#source-link b', 'arrow');
  put('.node-check,#matched-status b,#ability-check,#sent-check', 'check');
  put('#system .payload-head>span', 'clipboard');
  put('#local .payload-head>span', 'blocks');
  put('.ipc-body i', 'next'); put('.process-body i', 'turn');
  const finalCheck = document.querySelector('#blocks>div:last-child>span');
  finalCheck.innerHTML = UIIcon('check');
  };
})();
