// Entrance gate: use an original stationery animation, then return focus to the invitation.
(() => {
  const gate = document.getElementById('opening');
  const envelope = document.getElementById('openEnvelope');
  const enter = document.getElementById('enterInvitation');
  const quiet = document.getElementById('enterQuietly');
  const replay = document.getElementById('replayOpening');
  const music = document.getElementById('musicBox');
  const targets = [...document.querySelectorAll('body > .header, body > main, body > footer, body > .skip, body > #cinema')];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const actions = [envelope,enter,quiet];
  let opened = false, opening = false;
  const rand = (min,max) => min + Math.random() * (max-min);
  const later = (fn,ms) => window.setTimeout(fn,reduce.matches?0:ms);
  for(let i=0;i<20;i++){
    let dot=document.createElement('i');
    dot.className='entry-sparkle';
    dot.style.cssText='--left:'+rand(4,96)+'%;--top:'+rand(4,96)+'%;--size:'+rand(2,4)+'px;--period:'+rand(3.5,7)+'s;--delay:-'+rand(0,7)+'s';
    gate.querySelector('.entry-sparkles').append(dot);
  }
  const ambient = document.getElementById('ambientPetals');
  for(let i=0;i<16;i++){
    const p=document.createElement('i');
    p.className='ambient-petal';
    p.style.cssText='--left:'+((i%2?rand(72,97):rand(1,27)))+'%;--width:'+rand(4,8)+'px;--period:'+rand(17,31)+'s;--delay:-'+rand(0,31)+'s;--drift:'+rand(-4,7)+'vw;--petal-light:'+(i%3===0?'#f5aeb9':'#ffe1ad')+';--petal-dark:'+(i%3===0?'#a34c61':'#bd8b50');
    ambient.append(p);
  }
  document.body.classList.add('has-ambient');
  function showGate(fromReplay=false){
    opened=false;opening=false;
    gate.classList.remove('is-opening','monogram-stage','entry-exit');
    root.classList.remove('entry-revealing');
    root.classList.add('entry-locked');
    actions.forEach(el=>{el.disabled=false});
    targets.forEach(el=>{el.inert=true});
    gate.hidden=false;
    if(fromReplay){music.pause();window.scrollTo({top:0,behavior:'instant'});gate.focus({preventScroll:true})}
  }
  function release(){
    root.classList.remove('entry-locked','entry-revealing');
    targets.forEach(el=>{el.inert=false});
    gate.hidden=true;
    window.petalShower?.(26);
    opened=true;opening=false;
    const heading=document.querySelector('#invitation h1');
    heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});
  }
  function openInvitation(withMusic){
    if(opening||opened)return;
    opening=true;
    window.chooseWeddingTrack?.();
    if(withMusic){music.volume=.42;window.playWeddingMusic();}else music.pause();
    actions.forEach(el=>{el.disabled=true});
    gate.classList.add('is-opening');
    const box=envelope.getBoundingClientRect();
    later(()=>window.petalBurst?.(box.left+box.width/2,box.top+box.height*.6,34),260);
    later(()=>{gate.classList.add('monogram-stage');root.classList.add('entry-revealing');},1150);
    later(()=>{
      root.classList.add('entry-revealing');
      gate.classList.add('entry-exit');
      later(release,480);
    },2050);
  }
  envelope.addEventListener('click',()=>openInvitation(true));
  enter.addEventListener('click',()=>openInvitation(true));
  quiet.addEventListener('click',()=>openInvitation(false));
  replay.addEventListener('click',()=>showGate(true));
  gate.addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();openInvitation(false);return}
    if(e.key!=='Tab')return;
    if(opening){e.preventDefault();return}
    const first=actions[0],last=actions[actions.length-1];
    if(e.shiftKey&&(document.activeElement===first||!gate.contains(document.activeElement))){e.preventDefault();last.focus()}
    else if(!e.shiftKey&&(document.activeElement===last||!gate.contains(document.activeElement))){e.preventDefault();first.focus()}
  });
  // Main deep links deliberately bypass the entrance; every fresh root visit sees the envelope.
  if(!location.hash||location.hash==='#invitation'||location.hash.startsWith('#for=')){
    showGate();
    requestAnimationFrame(()=>{if(!gate.hidden&&!opening){gate.focus({preventScroll:true});}})
  }else opened=true;
  window.setTimeout(()=>root.classList.remove('entry-first'),850);
  // The guest tapped before this file had arrived.
  if(window.entryTap&&!opened)openInvitation(window.entryTap!=='enterQuietly');
})();
