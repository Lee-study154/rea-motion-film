/* Word-by-word opening hook, followed by the existing locked end burst. */
(() => {
  const $=id=>document.getElementById(id),k=OM.tween;
  const words=[[21,'TURN'],[650/30,'QUESTIONS'],[670/30,'INTO'],[689/30,'EVIDENCE']];
  const hookBeats=[.12,.44,.91,1.19];
  function frame(t) {
    const hook=$('hook'),intro=$('intro');
    hook.style.opacity=1-k(t,1.78,1.95);
    hook.style.transform=`translateY(${-k(t,1.78,1.95)*32}px)`;
    [...hook.querySelectorAll('.hook-word')].forEach((e,i)=>{
      const p=OM.wordRise(t,hookBeats[i],{dist:12,fade:1.35});
      e.style.opacity=p.op; e.style.transform=`translateY(${p.y}px) scale(${p.s})`;
    });
    const ip=OM.popIn(t,1.88,{rise:20}),out=k(t,3.65,3.87);
    intro.style.opacity=ip.op*(1-out);
    intro.style.transform=`translateY(${ip.dy-out*70}px) scale(${ip.s})`;
    const enter=OM.popIn(t,3.78,{rise:29});
    $('world').style.opacity=t<21?enter.op:0;
    $('stac').style.opacity=t>=21&&t<709/30?1:0;
    $('stac').textContent=OM.staccato(t,words).word;
    $('end').style.opacity=t>=709/30?1:0;
  }
  function motion(a,b) {
    const wordTravel=hookBeats.reduce((sum,at)=>sum+
      Math.abs(OM.wordRise(a,at,{dist:12,fade:1.35}).k-OM.wordRise(b,at,{dist:12,fade:1.35}).k)*100,0);
    return wordTravel+Math.abs(k(a,1.78,1.95)-k(b,1.78,1.95))*100+
      Math.abs(k(a,3.65,3.87)-k(b,3.65,3.87))*100;
  }
  window.Opening={frame,motion};
})();
