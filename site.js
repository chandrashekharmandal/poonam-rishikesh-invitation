const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const header=$('.header'),nav=$('#navigation'),menu=$('.menu'),lang=$('#lang'),music=$('#musicBox'),sound=$('#sound'),cinema=$('#cinema'),film=$('#cinema video'),count=$('#count');
let hi=false,wasPlaying=false;
const label=(el,en,hindi)=>el.setAttribute('aria-label',hi?hindi:en);
function menuState(open){nav.classList.toggle('open',open);header.classList.toggle('expanded',open);menu.setAttribute('aria-expanded',String(open));label(menu,open?'Close navigation':'Open navigation',open?'मेन्यू बंद करें':'मेन्यू खोलें')}
menu.onclick=()=>menuState(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('nav,.menu')||e.target.closest('nav a'))menuState(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menuState(false);menu.focus()}});
function tick(){
 const left=Math.max(0,Math.floor((Date.parse('2027-01-18T17:30:00+05:30')-Date.now())/1000));
 const val=[Math.floor(left/86400),Math.floor(left/3600)%24,Math.floor(left/60)%60,left%60];
 all('#count b').forEach((el,i)=>{const str=String(val[i]).padStart(2,'0');const next=hi?str.replace(/\d/g,d=>'०१२३४५६७८९'[d]):str;if(el.textContent===next)return;el.textContent=next;if(!matchMedia('(prefers-reduced-motion: reduce)').matches)el.animate([{transform:'translateY(-35%)',opacity:0},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})});
}
tick();setInterval(tick,1000);
// Three songs uploaded by the invitation owner. Pick a different
// track on every fresh entry (and on a replay); keep mute and film controls intact.
const weddingTracks = [
 {src:'wedding-song-20.mp3',title:'Wedding song 1'},
 {src:'wedding-song-22.mp3',title:'Wedding song 2'},
 {src:'wedding-song-23.mp3',title:'Wedding song 3'}
];
let previousTrack = null, currentTrack=null, playAttempt=0;
const musicNotice=$('#musicNotice');
try { previousTrack=localStorage.getItem('pr-last-wedding-track'); } catch {}
function assignWeddingTrack(track){
 music.pause();
 currentTrack=track;
 music.src=track.src;
 music.dataset.trackTitle=track.title;
 music.load();
 soundUI();
}
function chooseWeddingTrack(){
 const available=weddingTracks.filter(t=>t.src!==previousTrack);
 const selected=available[Math.floor(Math.random()*available.length)];
 previousTrack=selected.src;
 try{localStorage.setItem('pr-last-wedding-track',selected.src)}catch{}
 ++playAttempt;
 musicNotice.textContent='';
 assignWeddingTrack(selected);
 return selected;
}
window.chooseWeddingTrack=chooseWeddingTrack;
function soundUI(){sound.setAttribute('aria-pressed',String(!music.paused));label(sound,music.paused?'Play music':'Pause music',music.paused?'संगीत चलाएँ':'संगीत रोकें');sound.title=sound.getAttribute('aria-label')+(music.dataset.trackTitle?' · '+music.dataset.trackTitle:'')}
function reportMusicFailure(error,attempt){
 if(attempt!==playAttempt||error?.name==='AbortError')return;
 musicNotice.textContent=error?.name==='NotAllowedError'?(hi?'संगीत चलाने के लिए ♫ दबाएँ।':'Tap ♫ in the menu to start music.'):(hi?'संगीत लोड नहीं हुआ। ♫ दबाकर फिर प्रयास करें।':'Music could not load. Tap ♫ to try again.');
 soundUI();
}
function playWeddingMusic(){
 if(!currentTrack)chooseWeddingTrack();
 const attempt=++playAttempt;
 music.muted=false;
 musicNotice.textContent='';
 // This play call stays inside the actual tap/click handler for mobile browsers.
 function start(){
  try{return Promise.resolve(music.play());}catch(e){return Promise.reject(e);}
 }
 return start().catch(error=>{
  if(attempt!==playAttempt||error?.name==='AbortError')return;
  reportMusicFailure(error,attempt);
 });
}
window.playWeddingMusic=playWeddingMusic;
music.volume=.5;
music.onplay=()=>{musicNotice.textContent='';soundUI()};
music.onpause=soundUI;
soundUI();
sound.onclick=()=>{if(music.paused)playWeddingMusic();else{++playAttempt;music.pause();musicNotice.textContent=''}};
lang.onclick=()=>{
 hi=!hi;document.documentElement.lang=hi?'hi':'en';
 all('[data-hi]').forEach(el=>{if(!('en' in el.dataset))el.dataset.en=el.innerHTML;el.innerHTML=hi?el.dataset.hi:el.dataset.en});
 document.dispatchEvent(new Event('languagechange'));lang.textContent=hi?'EN':'हिन्दी';lang.lang=hi?'en':'hi';label(lang,'हिन्दी में पढ़ें','Read in English');label(cinema,'Wedding invitation film','विवाह निमंत्रण फ़िल्म');label($('#play'),'Play invitation film','निमंत्रण फ़िल्म चलाएँ');label($('#close'),'Close video','वीडियो बंद करें');label(count,'Time until the wedding','विवाह तक का समय');tick();soundUI();menuState(false);
};
let opener;
all('[data-video]').forEach(el=>el.onclick=()=>{opener=el;wasPlaying=!music.paused;music.pause();cinema.showModal();film.currentTime=0;film.play().catch(()=>{})});
$('#close').onclick=()=>cinema.close();cinema.onclick=e=>{if(e.target===cinema)cinema.close()};
cinema.onclose=()=>{film.pause();if(wasPlaying)playWeddingMusic();opener?.focus({preventScroll:true})};
if('IntersectionObserver' in window){
 document.documentElement.classList.add('js');
 const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{rootMargin:'0px 0px 20px 0px',threshold:.01});
 all('.reveal').forEach(el=>io.observe(el));
}
const navLinks=all('nav a'),dayLinks=all('.day-picker a');let scheduled=false;
function updateScroll(){
 scheduled=false;const y=Math.max(0,window.scrollY),max=document.documentElement.scrollHeight-innerHeight;
 $('.progress').style.width=(max>0?Math.min(100,y/max*100):0)+'%';header.classList.toggle('scrolled',y>12);
 function active(links){let i=-1;links.forEach((a,j)=>{const el=$(a.hash);if(el&&el.getBoundingClientRect().top<innerHeight*.44)i=j});links.forEach((a,j)=>{a.classList.toggle('active',i===j);if(i===j)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
 active(navLinks);active(dayLinks);
}
function onScroll(){if(!scheduled){scheduled=true;requestAnimationFrame(updateScroll)}}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});updateScroll();
for(let i=0;i<15;i++){const petal=document.createElement('i');petal.className='petal';petal.style.cssText='--x:'+((i%2===0?0:76)+Math.random()*22)+'%;--size:'+(5+Math.random()*6)+'px;--duration:'+(15+Math.random()*15)+'s;--delay:-'+Math.random()*29+'s';$('.petals').appendChild(petal)}
let timer;
$('#share').onclick=async()=>{const url=location.origin+location.pathname;const toast=$('#toast');try{await navigator.clipboard.writeText(url);toast.textContent=hi?'निमंत्रण का लिंक कॉपी हो गया':'Invitation link copied'}catch(e){toast.textContent=url}clearTimeout(timer);timer=setTimeout(()=>{toast.textContent=''},5000)};
