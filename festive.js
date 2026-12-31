// The festive layer: everything here is drawn in code, so it adds almost nothing to the download.
(async()=>{
 const calm=matchMedia('(prefers-reduced-motion: reduce)');
 const rand=(a,b)=>a+Math.random()*(b-a);
 const isHindi=()=>document.documentElement.lang==='hi';
 const base=()=>location.origin+location.pathname;
 const whatsapp=(text,number='')=>'https://wa.me/'+number.replace(/\D/g,'')+'?text='+encodeURIComponent(text);

 // Draw in small pieces, so the envelope stays smooth while the page is built behind it.
 // Links that skip the envelope get everything at once.
 const behindEnvelope=document.documentElement.classList.contains('entry-locked');
 const breathe=(ms=24)=>behindEnvelope?new Promise(r=>setTimeout(r,ms)):null;

 // Pause decoration that is off screen, to save phone batteries.
 const near=(el,fn,margin='0px')=>new IntersectionObserver(es=>es.forEach(e=>fn(e.isIntersecting)),{rootMargin:margin}).observe(el);

 /* ---------- petals ---------- */
 const tones={rose:['#d8345f','#f27d93','#a81f45','#ffd1c4'],marigold:['#f7941d','#ffc22e','#e8640c','#fff0b8']};
 function petal(palette){
  const p=document.createElement('i'),w=rand(8,17);
  p.className='confetti';
  p.style.cssText=`width:${w}px;height:${w*1.4}px;background:${palette[Math.floor(Math.random()*palette.length)]}`;
  document.body.append(p);return p;
 }
 const drop=(p,frames,o)=>{p.animate(frames,{fill:'both',...o}).onfinish=()=>p.remove()};
 window.petalBurst=(x,y,n=30,tone='rose')=>{
  if(calm.matches)return;
  for(let i=0;i<n;i++){
   const a=rand(0,Math.PI*2),d=rand(70,300),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d-70;
   drop(petal(tones[tone]),[
    {transform:`translate(${x}px,${y}px) scale(.2)`,opacity:1,easing:'cubic-bezier(.1,.7,.3,1)'},
    {transform:`translate(${px}px,${py}px) rotate(${rand(-200,200)}deg)`,opacity:1,offset:.35,easing:'ease-in'},
    {transform:`translate(${px+rand(-50,50)}px,${py+rand(200,420)}px) rotate(${rand(-500,500)}deg)`,opacity:0}],{duration:rand(1700,2900)});
  }
 };
 window.petalShower=(n=40,tone='rose')=>{
  if(calm.matches)return;
  for(let i=0;i<n;i++){
   const x=rand(0,innerWidth);
   drop(petal(tones[tone]),[
    {transform:`translate(${x}px,-30px)`,opacity:1},
    {transform:`translate(${x+rand(-70,70)}px,${innerHeight*.5}px) rotate(${rand(-240,240)}deg)`,opacity:1,offset:.5},
    {transform:`translate(${x+rand(-90,90)}px,${innerHeight+30}px) rotate(${rand(-500,500)}deg)`,opacity:.7}],{duration:rand(2400,4800),delay:rand(0,1300)});
  }
 };

 await breathe(900);
 /* ---------- mandalas ---------- */
 const at=(r,a)=>`${(r*Math.cos(a)).toFixed(1)} ${(r*Math.sin(a)).toFixed(1)}`;
 function mandala(){
  let out='';const T=Math.PI*2;
  const ring=(r,i,w=1.2)=>out+=`<circle pathLength="1" style="--r:${i}" r="${r}" stroke-width="${w}"/>`;
  const petals=(n,r1,r2,spread,i,shift=0,w=1.3)=>{for(let k=0;k<n;k++){
   const a=(k+shift)*T/n,s=spread*T/n,d=r2-r1;
   out+=`<path pathLength="1" style="--r:${i}" stroke-width="${w}" d="M${at(r1,a)}C${at(r1+d*.3,a-s)} ${at(r1+d*.68,a-s*.62)} ${at(r2,a)}C${at(r1+d*.68,a+s*.62)} ${at(r1+d*.3,a+s)} ${at(r1,a)}"/>`}};
  const dots=(n,r,size,i,shift=0)=>{for(let k=0;k<n;k++){const [x,y]=at(r,(k+shift)*T/n).split(' ');out+=`<circle class="dot" style="--r:${i}" cx="${x}" cy="${y}" r="${size}"/>`}};
  ring(14,0);dots(8,22,2,0);petals(8,28,72,.62,1);petals(8,34,56,.36,1);
  ring(78,2);ring(84,2);dots(32,91,1.8,2);
  petals(16,98,142,.6,3);petals(16,104,126,.32,3);dots(16,146,2.4,3,.5);
  ring(156,4);petals(32,156,176,.5,4);ring(180,4);
  petals(12,186,262,.62,5);petals(12,192,244,.42,5);petals(12,198,222,.22,5);dots(12,250,3.4,5,.5);petals(12,212,240,.18,5,.5);
  ring(272,6);dots(60,279,2,6);ring(286,6);
  petals(24,290,340,.58,7);petals(24,296,322,.3,7);dots(24,346,2.6,7,.5);
  petals(48,350,372,.5,8);dots(24,384,3,8);
  return `<svg viewBox="-400 -400 800 800">${out}</svg>`;
 }
 for(const el of document.querySelectorAll('[data-mandala]')){
  await breathe();
  el.innerHTML=mandala();
  if(el.dataset.mandala==='henna')new IntersectionObserver((es,io)=>es.forEach(e=>{if(e.isIntersecting){el.classList.add('drawn');io.disconnect()}}),{threshold:.15}).observe(el);
  else near(el,on=>el.firstChild.style.animationPlayState=on?'running':'paused');
 }

 await breathe();
 /* ---------- marigold toran ---------- */
 const frill=(r,n)=>{let d='';for(let k=0;k<=n;k++)d+=(k?`A${r*.24} ${r*.24} 0 0 1 `:'M')+at(r,k*Math.PI*2/n);return d+'Z'};
 const flower=(id,a,b,c)=>`<symbol id="${id}" viewBox="-13 -13 26 26" overflow="visible"><path fill="${a}" d="${frill(10.5,12)}"/><path fill="${b}" d="${frill(7.4,10)}"/><path fill="${c}" d="${frill(4,8)}"/></symbol>`;
 const toran=document.querySelector('[data-toran]');
 function drawToran(){
  const step=innerWidth<700?150:210,n=2*Math.ceil(innerWidth/step/2)+2,W=n*step,sag=58;let leaves='',beads='',strands='';
  const use=(id,x,y,s)=>`<use href="#${id}" x="${(x-s/2).toFixed(1)}" y="${(y-s/2).toFixed(1)}" width="${s}" height="${s}"/>`;
  for(let k=0;k<n;k++){
   const x0=k*step,count=Math.round(step/16);
   for(let j=1;j<count;j++){const t=j/count,x=x0+t*step,y=10+sag*4*t*(1-t);
    if(j%2)leaves+=`<path d="M${x} ${y}q-11 22 0 44q11-22 0-44" fill="${j%4===1?'#2f6b35':'#45853c'}"/>`;
    beads+=use(j%3?'mg-o':'mg-y',x,y,25)}
   let s='';for(let j=0;j<6;j++)s+=use(j%2?'mg-y':'mg-o',x0,14+j*18,j===5?29:24);
   strands+=`<g class="strand" style="animation-delay:-${(k*1.3%4.6).toFixed(1)}s">${s}<path d="M${x0-6} 121h12l3 13h-18z" fill="#c23a16"/></g>`;
  }
  toran.innerHTML=`<svg width="${W}" height="170" viewBox="0 0 ${W} 170"><defs>${flower('mg-o','#d9480f','#f26a14','#ff9a2e')}${flower('mg-y','#e8890c','#ffb51f','#ffe07a')}</defs>${leaves}${beads}${strands}</svg>`;
 }
 let lastWidth=0;const fitToran=()=>{if(Math.abs(innerWidth-lastWidth)>40){lastWidth=innerWidth;drawToran()}};
 fitToran();addEventListener('resize',fitToran,{passive:true});

 /* ---------- embers ---------- */
 const embers=document.querySelector('[data-embers]');
 for(let i=0;i<26;i++){const e=document.createElement('i');e.style.cssText=`--x:${rand(2,innerWidth<700?98:52)}%;--s:${rand(2,5)}px;--t:${rand(5,11)}s;--d:-${rand(0,11)}s;--dx:${rand(-60,90)}px`;embers.append(e)}

 /* ---------- music and marigold buttons ---------- */
 const music=document.getElementById('musicBox');
 const mBtn=document.querySelector('[data-music]');
 const musicLabel=()=>{
  const playing=!music.paused;
  mBtn.dataset.en=playing?'Pause the music':'Play the music';mBtn.dataset.hi=playing?'संगीत रोकें':'संगीत चलाएँ';
  mBtn.textContent=isHindi()?mBtn.dataset.hi:mBtn.dataset.en;
 };
 mBtn.onclick=()=>document.getElementById('sound').click();
 music.addEventListener('play',musicLabel);music.addEventListener('pause',musicLabel);musicLabel();
 document.querySelector('[data-shower]').onclick=()=>window.petalShower(70,'marigold');

 await breathe();
 /* ---------- seven pheras ---------- */
 const NS='http://www.w3.org/2000/svg',make=html=>{const g=document.createElementNS(NS,'g');g.innerHTML=html;return g};
 const stage=document.getElementById('phereStage'),vows=document.getElementById('vows'),beads=document.getElementById('beads'),next=document.getElementById('phereNext');
 // Centre of the fire, the path walked around it, and the arc of diyas in front.
 const C={x:350,y:424},O={x:226,y:66},R={x:300,y:136};
 const spot=(a,r)=>[C.x+r.x*Math.sin(a),C.y-r.y*Math.cos(a)];
 const flame=(x,y,h,w)=>`<path d="M${x} ${y}c${-w} ${-h*.12} ${-w*.9} ${-h*.5} 0 ${-h}c${w*.9} ${h*.5} ${w} ${h*.88} 0 ${h}z" fill="url(#flame)"/>`;
 const bloom=(x,y,s,id)=>`<use href="#${id}" x="${(x-s/2).toFixed(1)}" y="${(y-s/2).toFixed(1)}" width="${s}" height="${s}"/>`;
 const diya=`<ellipse cy="15" rx="30" ry="6" fill="#0005"/><g class="fire"><circle cy="-10" r="50" fill="url(#glow)"/><g class="flick">${flame(0,2,32,10)}</g></g><path d="M-27 0Q0 9 27 0Q22 17 0 18Q-22 17-27 0Z" fill="#b4552c"/><ellipse rx="27" ry="6" fill="#7c3218"/><path d="M-25 1Q0 9 25 1" fill="none" stroke="#f0bd7d" stroke-width="1.6"/>`;
 let diyas='';
 for(let i=0;i<7;i++){const [x,y]=spot((1.32-i*.64/6)*Math.PI,R);diyas+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.92)"><g class="diya">${diya}</g></g>`}
 // A carved pillar wound with marigolds.
 const pillar=(x,top,bot,w,near)=>{
  let f='';const n=Math.round((bot-top-70)/(w*.62));
  for(let i=0;i<n;i++){const t=i/n;f+=bloom(x+Math.sin(i*.95)*w*.42,top+44+t*(bot-top-84),w*.62,i%3?'pf-o':'pf-y')}
  return `<g><rect x="${x-w*.36}" y="${top+24}" width="${w*.72}" height="${bot-top-44}" fill="url(#stone${near?'':'-far'})"/>
  <path d="M${x-w*.75} ${top}h${w*1.5}l${-w*.28} 26h${-w*.94}z" fill="url(#stone${near?'':'-far'})"/><path d="M${x-w*.75} ${top+1}h${w*1.5}M${x-w*.47} ${top+27}h${w*.94}" stroke="#b88647" stroke-width="2.4"/>${f}
  <path d="M${x-w*.5} ${bot-32}h${w}l${w*.24} 32h${-w*1.48}z" fill="url(#stone${near?'':'-far'})"/><path d="M${x-w*.5} ${bot-32}h${w}M${x-w*.66} ${bot-10}h${w*1.32}" stroke="#b88647" stroke-width="2"/></g>`};
 // Strings of jasmine ending in a rose.
 let strands='';
 for(let i=0;i<11;i++){const x=130+i*44,len=[70,46,58,34,46,26,46,34,58,46,70][i];let s='';for(let y=0;y<len;y+=9)s+=`<ellipse cx="${x}" cy="${104+y}" rx="3.6" ry="4.6" fill="${y%2?'#fff8e6':'#f3e3bd'}"/>`;
  strands+=`<g class="strand" style="animation-delay:-${(i*.7%4).toFixed(1)}s">${s}<circle cx="${x}" cy="${108+len}" r="7" fill="#c21f3f"/><path d="M${x-4} ${107+len}q4-5 8 0q-2 5-6 3" fill="none" stroke="#7d0f27" stroke-width="1.4"/></g>`}
 let valance='';for(let i=0;i<13;i++)valance+=`<path d="M${38+i*48} 84h48q-2 28-24 30q-22-2-24-30z" fill="${i%2?'#c23049':'#8f1531'}" stroke="#f0c06b" stroke-width="2"/><circle cx="${62+i*48}" cy="119" r="3.4" fill="#f0c06b"/>`;
 let lights='';for(let i=0;i<24;i++){const t=i/23;lights+=`<circle class="bulb" style="animation-delay:-${(i*.37%3).toFixed(2)}s" cx="${100+t*500}" cy="${(205+Math.abs(Math.sin(t*Math.PI*3))*30).toFixed(1)}" r="2.8" fill="#ffdc8a"/>`}
 let bricks='';for(let i=0;i<7;i++)bricks+=`<path d="M${304+i*15.4} 432l6.5-7 6.5 7-6.5 7z" fill="#f6cf80"/>`;
 let ringFlowers='';for(let i=0;i<22;i++){const [x,y]=spot(i*Math.PI/11,{x:98,y:34});ringFlowers+=bloom(x,y+14,17,i%2?'pf-o':'pf-y')}

 // The couple, drawn facing right with their feet at 0,0.
 const buti=(pts,c='#f6c667')=>pts.map(([x,y,s=1])=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-3.6q3 3.6 0 7.2q-3-3.6 0-7.2M-4 1q4-1 8 0" fill="${c}" stroke="${c}" stroke-width=".7"/>`).join('');
 const face=(x,y,brow)=>`<path d="M${x-7} ${y-5}q3.500-2.600 6.500-.6M${x+4} ${y-5.6}q3-1.800 5.600.4" fill="none" stroke="#2a1410" stroke-width="${brow}" stroke-linecap="round"/><path d="M${x-6.500} ${y}q3 2.800 6 0M${x+4} ${y}q2.600 2.600 5 0" fill="none" stroke="#2a1410" stroke-width="1.5" stroke-linecap="round"/><path d="M${x+2.200} ${y+1}q2.600 4-.6 5" fill="none" stroke="#a8643f" stroke-width="1.1" stroke-linecap="round"/><circle cx="${x-6}" cy="${y+6}" r="3" fill="#e0705c" opacity=".28"/>`;
 const bride=make(`<ellipse rx="54" ry="9" cy="2" fill="#0006"/>
  <g class="sway"><path d="M-4-182C-30-176-32-140-36-112C-42-76-60-40-66-8Q-46 4-22-2L-6-110Z" fill="url(#veil)"/><path d="M-4-182C-30-176-32-140-36-112C-42-76-60-40-66-8" fill="none" stroke="#f3c468" stroke-width="3"/><path d="M-66-8Q-46 4-22-2" fill="none" stroke="#f3c468" stroke-width="5"/>${buti([[-30,-120],[-34,-92],[-42,-64],[-50,-36],[-32,-46],[-26,-76],[-36,-20]])}</g>
  <path d="M-15-96C-24-66-44-28-50-4Q2 12 52-4C46-28 26-66 17-96Z" fill="url(#lehenga)"/>
  <path d="M-8-94C-14-60-24-26-27 2M1-94C1-60 1-26 1 5M10-94C16-60 26-26 29 2" fill="none" stroke="#7d0c25" stroke-width="1.6" opacity=".7"/>
  <path d="M-50-4Q2 12 52-4L48-19Q2-4-45-19Z" fill="#f0bd5c"/><path d="M-47-12Q2 4 50-12" fill="none" stroke="#a3162f" stroke-width="2" stroke-dasharray="3 4"/><path d="M-43-25Q2-10 46-25" fill="none" stroke="#f0bd5c" stroke-width="1.8"/>
  ${buti([[-20,-42],[-9,-58],[11,-58],[22,-42],[1,-36],[-34,-32],[37,-32],[1,-74],[-14,-30],[16,-30]],'#ffd987')}
  <path d="M-15-96Q1-91 17-96L16-103Q1-98-14-103Z" fill="#f0bd5c"/>
  <path d="M-13-103Q1-98 15-103L16-124Q15-135 7-137H-5Q-15-135-15-124Z" fill="#9c1330"/><path d="M-13-106Q1-101 15-106" fill="none" stroke="#f3c468" stroke-width="2"/>
  <path d="M-4-147h11v11q-5 6-11 0z" fill="#c98658"/><path d="M-9-136Q1-120 12-136" fill="none" stroke="#f6c667" stroke-width="4"/><path d="M-8-132Q1-104 11-132" fill="none" stroke="#f6c667" stroke-width="1.6"/><circle cx="1.500" cy="-117" r="3.600" fill="#f6c667"/><circle cx="1.500" cy="-117" r="1.500" fill="#1f7a55"/>
  <path d="M-12-126Q-20-108-8-103" fill="none" stroke="#9c1330" stroke-width="11" stroke-linecap="round"/><path d="M-6-103Q8-98 20-108" fill="none" stroke="#dc9f70" stroke-width="7.500" stroke-linecap="round"/><path d="M13-126Q24-116 21-108" fill="none" stroke="#9c1330" stroke-width="10" stroke-linecap="round"/>
  <path d="M4-105l3 7M8-106l3 7M12-107l3 7" stroke="#f6c667" stroke-width="2.200"/><path d="M19-112q7-4 9-10q3 6-1 13q-4 5-9 3z" fill="#dc9f70"/><circle cx="23" cy="-112" r="2" fill="#8a2c18"/>
  <path d="M-10-150Q-15-184 5-185Q24-184 22-160Q21-150 17-144Q-2-142-10-150Z" fill="#23110f"/>
  <path d="M-7-160Q-7-176 6-177Q20-176 20-160Q20-144 8-139Q-6-143-7-160Z" fill="#dc9f70"/><path d="M-8-158Q-8-178 7-179Q0-172-3-165Q-5-160-8-158ZM21-158Q21-178 7-179Q15-172 17-165Q18-160 21-158Z" fill="#23110f"/>
  ${face(7,-159,1.5)}<path d="M4-148.500q4 3.400 7.500 0q-3.600-1.800-7.500 0z" fill="#b01c34"/><circle cx="7.500" cy="-167" r="1.700" fill="#c0132f"/><path d="M7-179v6" stroke="#f6c667" stroke-width="1.500"/><circle cx="7" cy="-172" r="2.300" fill="#f6c667"/><circle cx="12.500" cy="-151" r="2.600" fill="none" stroke="#f6c667" stroke-width="1"/>
  <path d="M-8-153l-3 8h6z" fill="#f6c667"/><circle cx="-8" cy="-154" r="2.400" fill="#f6c667"/><circle cx="-8" cy="-143" r="1.300" fill="#fff4d0"/>
  <path d="M-12-126C-20-146-22-192 7-192Q24-191 25-168Q20-183 7-184C-8-184-10-166-9-152C-9-142-10-134-4-126C-10-120-14-118-18-112Z" fill="url(#veil)"/><path d="M25-168Q20-183 7-184C-8-184-10-166-9-152C-9-142-10-134-4-126" fill="none" stroke="#f6c667" stroke-width="2.600"/>`);
 const groom=make(`<ellipse rx="42" ry="8" cy="2" fill="#0006"/>
  <g class="leg"><path d="M-14-46h13l-1 42h-11z" fill="#e9d7b4"/><path d="M-14-6h12q9 2 11 7q-12 3-23 0z" fill="#a51d35"/></g><g class="leg two"><path d="M4-46h13l-2 42H5z" fill="#f4e6c9"/><path d="M4-6h12q9 2 11 7q-12 3-23 0z" fill="#c22a43"/><path d="M5-3h14" stroke="#f3c468" stroke-width="1.600"/></g>
  <path d="M-20-138Q2-146 23-138C27-104 29-70 33-32Q4-20-29-32C-25-70-24-104-20-138Z" fill="url(#ivory)"/>
  <path d="M-29-32Q4-20 33-32L32-42Q4-30-28-42Z" fill="#dda94f"/><path d="M-28-37Q4-25 32-37" fill="none" stroke="#a5202f" stroke-width="1.600" stroke-dasharray="2 4"/>
  <path d="M7-142C9-104 9-70 9-28" fill="none" stroke="#dda94f" stroke-width="4"/>${[-128,-116,-104,-92,-80].map(y=>`<circle cx="8.500" cy="${y}" r="1.900" fill="#a5202f"/>`).join('')}
  ${buti([[-12,-112],[-14,-88],[-17,-62],[-6,-74],[-7,-100],[20,-112],[21,-86],[24,-60],[-8,-50],[18,-48]],'#d3a45a')}
  <path d="M-3-152h13v12q-6 7-13 0z" fill="#c3855a"/><path d="M-5-144Q4-136 13-144L12-137Q4-130-4-137Z" fill="#dda94f"/>
  <path d="M-9-139Q4-104 18-139" fill="none" stroke="#fffaf0" stroke-width="3" stroke-dasharray=".1 4.200" stroke-linecap="round"/><path d="M-6-139Q4-116 15-139" fill="none" stroke="#fffaf0" stroke-width="3" stroke-dasharray=".1 4.200" stroke-linecap="round"/>
  <path d="M17-132Q30-116 26-100" fill="none" stroke="#f1e1c0" stroke-width="12" stroke-linecap="round"/><path d="M26-100Q22-92 14-93" fill="none" stroke="#f8ecd3" stroke-width="10" stroke-linecap="round"/><circle cx="10" cy="-94" r="5.500" fill="#d59a6d"/><path d="M17-98v10" stroke="#dda94f" stroke-width="2.600"/>
  <path d="M-21-137Q-13-144-3-143C-2-112-6-84-10-46L-31-50C-27-84-25-112-21-137Z" fill="url(#stole)"/><path d="M-10-46L-31-50M-11-54L-30-58" stroke="#f3c468" stroke-width="3"/><path d="M-3-143C-2-112-6-84-10-46M-21-137C-25-112-27-84-31-50" fill="none" stroke="#f3c468" stroke-width="1.800"/>${buti([[-14,-122],[-16,-102],[-18,-82],[-20,-66]])}
  <path d="M-20-128Q-28-108-20-96" fill="none" stroke="#e4d1a9" stroke-width="11" stroke-linecap="round"/>
  <path d="M-8-166Q-8-184 6-184Q21-184 21-166Q21-147 8-143Q-7-147-8-166Z" fill="#d59a6d"/><path d="M-9-168q3 4 2 14l-3-3zM-7-160Q-5-147 7-143Q20-147 21-160Q18-150 8-149Q-3-150-7-160Z" fill="#2a1712"/><ellipse cx="-8" cy="-163" rx="2.800" ry="4" fill="#c08056"/>
  ${face(8,-166,2.100)}<path d="M3-156.500q5-2.600 11 0" fill="none" stroke="#2a1712" stroke-width="2.200" stroke-linecap="round"/><path d="M6-153q3 2 6 0" fill="none" stroke="#9c4a35" stroke-width="1.600" stroke-linecap="round"/><path d="M8.500-178v6" stroke="#c0132f" stroke-width="2"/>
  <path d="M-12-172Q-20-206 6-209Q31-207 25-173Q7-185-12-172Z" fill="url(#turban)"/><path d="M-13-177Q2-206 27-190M-14-186Q-2-206 18-206M-11-172Q8-194 26-179" fill="none" stroke="#f3c468" stroke-width="1.700"/>
  <path d="M-12-184q-13 6-12 30q4 8 8 0q-2-14 6-22z" fill="url(#stole)"/><path d="M-24-156q4 9 8 1" fill="none" stroke="#f3c468" stroke-width="2"/>
  <path d="M15-196q-1-17 11-25q3 14-6 26z" fill="#fff6df"/><path d="M17-197q1-11 8-20" fill="none" stroke="#dda94f" stroke-width="1.200"/><circle cx="16.500" cy="-193" r="4.600" fill="#f3c468"/><circle cx="16.500" cy="-193" r="2.200" fill="#1f7a55"/>`);
 await breathe();
 const grad=(id,stops,v=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${stops.map((c,i)=>`<stop offset="${i/(stops.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`;
 await breathe();
 stage.innerHTML=`<svg viewBox="0 0 700 590"><defs>${flower('pf-o','#d9480f','#f26a14','#ff9a2e')}${flower('pf-y','#e8890c','#ffb51f','#ffe07a')}
  ${grad('stone',['#caa06a','#fbe6bf','#b88a55'],0)}${grad('stone-far',['#8d6350','#c79a78','#7a5146'],0)}${grad('veil',['#d32a45','#a01232'])}${grad('lehenga',['#e03a4e','#b01733'])}${grad('ivory',['#fffaf0','#ecd9b4'])}${grad('stole',['#cf2d47','#8f1230'])}${grad('turban',['#e0405a','#a31836'])}${grad('drape',['#a81c3a','#6d0f29'])}${grad('cream-drape',['#fff0d0','#e0bd86'])}</defs>
  <ellipse cx="350" cy="350" rx="330" ry="230" fill="url(#glow)" opacity=".28"/>
  <path d="M100 205${Array.from({length:3},()=>'q83 60 167 0').join('')}" fill="none" stroke="#f0bd7d" stroke-opacity=".35"/>${lights}
  ${pillar(168,112,372,26)}${pillar(532,112,372,26)}
  <ellipse cx="350" cy="446" rx="338" ry="128" fill="#3b0b1b"/><ellipse cx="350" cy="436" rx="338" ry="128" fill="#8d1a33"/><ellipse cx="350" cy="436" rx="324" ry="121" fill="none" stroke="#f0bd7d" stroke-width="3"/><ellipse cx="350" cy="436" rx="314" ry="116" fill="none" stroke="#f0bd7d" stroke-width="1.500" stroke-dasharray="2 7"/>
  <g class="mandala rangoli" transform="translate(350 436) scale(.72 .265)" fill="none" stroke="#f7cd8a">${mandala().replace(/<\/?svg[^>]*>/g,'')}</g>
  <g id="behind"></g>
  <g>${ringFlowers}<path d="M288 420h124l-14 40h-96z" fill="#a34f2a"/><path d="M280 410h140v14H280z" fill="#c9713c"/><path d="M280 411h140M288 424h124M300 456h100" stroke="#f3c468" stroke-width="2"/>${bricks}<ellipse cx="350" cy="410" rx="62" ry="10" fill="#3d120c"/><path d="M312 410l70-16M388 410l-70-16M330 412l44-22" stroke="#6b3a20" stroke-width="8" stroke-linecap="round"/>
  <circle cx="350" cy="350" r="170" fill="url(#glow)" opacity=".8"/><g class="flick">${flame(350,412,150,40)}</g><g class="flick">${flame(320,412,88,25)}</g><g class="flick">${flame(381,412,98,26)}</g></g>
  <g id="front"></g>
  ${pillar(48,100,506,34,1)}${pillar(652,100,506,34,1)}
  <path d="M350 92C250 100 130 150 66 300Q58 330 40 334L34 92Z" fill="url(#drape)"/><path d="M350 92C240 96 150 110 70 214Q58 236 40 240L34 92Z" fill="url(#cream-drape)"/><path d="M350 92C450 100 570 150 634 300Q642 330 660 334L666 92Z" fill="url(#drape)"/><path d="M350 92C460 96 550 110 630 214Q642 236 660 240L666 92Z" fill="url(#cream-drape)"/>
  <path d="M300 95C220 104 150 130 92 190M250 95C190 104 130 124 76 172M400 95C480 104 550 130 608 190M450 95C510 104 570 124 624 172" fill="none" stroke="#c99a5c" stroke-width="1.500" opacity=".7"/>
  ${strands}
  <path d="M24 60Q350-20 676 60V90H24Z" fill="#6d0f29"/><path d="M24 60Q350-20 676 60" fill="none" stroke="#f0c06b" stroke-width="4"/><path d="M52 68Q350-4 648 68" fill="none" stroke="#f0c06b" stroke-width="1.500" stroke-dasharray="1 8" stroke-linecap="round"/>${valance}<path d="M24 86h652" stroke="#f0c06b" stroke-width="5"/>
  ${Array.from({length:27},(_,i)=>bloom(26+i*25,86,25,i%3?'pf-o':'pf-y')).join('')}
  <path d="M336 22h28l-5-13q12-11 0-22q-9-6-9-16q0 10-9 16q-12 11 0 22z" fill="#f0c06b"/>
  <g>${diyas}</g></svg>`;
 await breathe();
 const cloth=make('<path fill="none" stroke="#f3c468" stroke-width="11" stroke-linecap="round"/><path fill="none" stroke="#c22a43" stroke-width="7" stroke-linecap="round"/><g><path d="M-3 4l-9 22 8-3 3 7 4-22zM3 4l9 20-8-2-2 8-3-20z" fill="#c22a43" stroke="#f3c468" stroke-width="1.500"/><circle r="7" fill="#dd4560" stroke="#f3c468" stroke-width="2"/></g>');
 const behind=stage.querySelector('#behind'),front=stage.querySelector('#front'),lamps=[...stage.querySelectorAll('.diya')],steps=[...next.children];
 const legs=[...groom.querySelectorAll('.leg')],START=Math.PI*1.215,GAP=Math.PI*.2;
 function place(turn){
  const stride=Math.sin(turn*11),moving=turn%(Math.PI*2)>.001;
  const pos=[[groom,START+turn+GAP/2,0],[bride,START+turn-GAP/2,1.4]].map(([el,a,lag])=>{
   const [x,y]=spot(a,O),s=1.06+(y-C.y)/O.y*.15,dir=Math.cos(a)*3.2,flip=Math.sign(dir||1)*Math.min(1,Math.max(.3,Math.abs(dir)));
   const hop=moving?Math.abs(Math.sin(turn*11+lag))*4:0,tilt=moving?Math.sin(turn*11+lag)*1.6:0;
   el.setAttribute('transform',`translate(${x.toFixed(1)} ${(y+30-hop).toFixed(1)}) rotate(${tilt.toFixed(2)}) scale(${(s*flip).toFixed(3)} ${s.toFixed(3)})`);return{el,x,y:y+30,s,flip}});
  legs[0].setAttribute('transform',`translate(${moving?stride*6:0} 0)`);legs[1].setAttribute('transform',`translate(${moving?-stride*6:0} 0)`);
  const [g,b]=pos,x1=g.x-20*g.s*g.flip,y1=g.y-72*g.s,x2=b.x+12*b.s*b.flip,y2=b.y-98*b.s,mx=(x1+x2)/2,my=Math.max(y1,y2)+22;
  const d=`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}`;cloth.children[0].setAttribute('d',d);cloth.children[1].setAttribute('d',d);
  cloth.children[2].setAttribute('transform',`translate(${mx} ${(y1+y2)/4+my/2})`);
  const layer=(g.y+b.y)/2-30<C.y?behind:front,order=[...pos.sort((p,q)=>p.y-q.y).map(p=>p.el),cloth];
  if(cloth.parentNode!==layer||layer.firstChild!==order[0])layer.append(...order);
 }

 // One painted emblem for each promise.
 const leaf=(x,y,r,s=1)=>`<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0q-9-12 0-26q9 14 0 26z" fill="#3f7f45" stroke="#285a31"/>`;
 const lotusPetal=(r,s,c)=>`<path transform="translate(50 72) rotate(${r}) scale(${s})" d="M0 0C-15-14-13-34 0-48C13-34 15-14 0 0Z" fill="${c}" stroke="#a31d45" stroke-width="1.200"/>`;
 const bird=c=>`<path d="M-2 8C-20 6-24-14-8-22Q2-26 6-17L13-14L6-11Q8 4-2 8Z" fill="${c}"/><path d="M-6 6L-24 26L-15 24L-10 30L0 6Z" fill="${c}"/><path d="M-12-4Q-2-8 0 4Q-10 6-12-4Z" fill="#f3c468"/><circle cx="0" cy="-16" r="1.800" fill="#23110f"/><path d="M6-17L14-14L6-11Z" fill="#e8640c"/>`;
 const art=[
  `<ellipse cx="50" cy="60" rx="32" ry="9" fill="#5a1d10"/>${flame(50,60,46,14)}${flame(37,60,28,9)}${flame(64,60,30,9)}<path d="M18 60h64l-9 22H27z" fill="#b4552c"/><path d="M18 61h64M24 74h52" stroke="#f3c468" stroke-width="2.500"/>`,
  `${[[-26,30],[-10,20],[10,20],[26,30]].map(([dx,t])=>`<path d="M50 62Q${50+dx*.4} 44 ${50+dx} ${t}" fill="none" stroke="#b07a1e" stroke-width="2"/>${[0,1,2,3].map(k=>`<ellipse cx="${50+dx*(1-k*.17)-3}" cy="${t+k*7}" rx="2.800" ry="5" fill="#f0a92c"/><ellipse cx="${50+dx*(1-k*.17)+3}" cy="${t+k*7+2}" rx="2.800" ry="5" fill="#d98a17"/>`).join('')}`).join('')}<path d="M24 58q26-20 52 0z" fill="#fff8e6" stroke="#d9c08d"/><path d="M18 58h64q-3 26-32 28q-29-2-32-28z" fill="#c98a35"/><path d="M19 63h62M28 78h44" stroke="#8a5516" stroke-width="2"/>`,
  `<circle cx="50" cy="36" r="17" fill="#f7941d"/>${Array.from({length:9},(_,i)=>`<path transform="rotate(${-88+i*22} 50 36)" d="M50 14v-8" stroke="#f7941d" stroke-width="3" stroke-linecap="round"/>`).join('')}<path d="M8 82L36 36L52 60L64 44L92 82Z" fill="#8f1531"/><path d="M36 36L45 50L37 54L31 48L27 51ZM64 44L73 56L65 59L58 53Z" fill="#fff4de"/><path d="M8 82H92" stroke="#c98a35" stroke-width="4" stroke-linecap="round"/>`,
  `${leaf(50,42,-62)}${leaf(50,42,62)}${leaf(50,42,-32,1.100)}${leaf(50,42,32,1.100)}<path d="M50 8q13 10 11 24q-4 8-11 8q-7 0-11-8q-2-14 11-24z" fill="#8a5a2c"/><path d="M50 10v28M44 18q-3 9-1 18M56 18q3 9 1 18" fill="none" stroke="#5f3a18" stroke-width="1.200"/><path d="M36 42h28v7q20 8 18 22q-2 17-32 17T18 71q-2-14 18-22z" fill="#d99a37"/><path d="M36 43h28M34 51h32" stroke="#8a5516" stroke-width="2.500"/><path d="M50 60v18M41 69h18M43.500 62.500l13 13M56.500 62.500l-13 13" stroke="#a51d35" stroke-width="2.600" stroke-linecap="round"/>`,
  `<path d="M22 56Q50 98 78 56" fill="none" stroke="#c98a35" stroke-width="3"/>${[[22,57],[31,69],[43,76],[57,76],[69,69],[78,57]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="6.500" fill="${i%2?'#f7941d':'#d9480f'}"/><circle cx="${x}" cy="${y}" r="2.600" fill="#ffd76e"/>`).join('')}<ellipse cx="50" cy="38" rx="27" ry="15" fill="#c2622a" transform="rotate(-10 50 38)"/><path d="M27 32Q30 58 40 57L66 51Q76 46 74 26" fill="#a34f2a"/><ellipse cx="50" cy="30" rx="25" ry="11" fill="#fbe6bf" stroke="#8a4a1e" stroke-width="3" transform="rotate(-9 50 30)"/><ellipse cx="50" cy="30" rx="9" ry="4" fill="#3d1a10" transform="rotate(-9 50 30)"/><path d="M84 12v14M84 12l8 3M14 22v12M14 22l7 3" stroke="#a51d35" stroke-width="2.500" fill="none" stroke-linecap="round"/><circle cx="81" cy="27" r="3.500" fill="#a51d35"/><circle cx="11" cy="35" r="3.500" fill="#a51d35"/>`,
  `<path d="M46 86Q50 62 48 46h6Q54 64 58 86Z" fill="#7a4a24"/><path d="M50 62Q36 54 30 46M52 60Q66 52 71 44" fill="none" stroke="#7a4a24" stroke-width="3.500"/>${[[30,38,16],[70,37,16],[50,24,18],[39,28,13],[62,28,13]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#3f7f45"/>`).join('')}${[[26,36],[36,28],[50,18],[62,24],[74,36],[48,34],[64,42],[34,44]].map(([x,y],i)=>`<path transform="translate(${x} ${y})" d="M0 5C-7 0-5-5 0-2C5-5 7 0 0 5Z" fill="${i%2?'#f7941d':'#e23c5c'}"/>`).join('')}<path d="M28 87h44" stroke="#c98a35" stroke-width="4" stroke-linecap="round"/>`,
  `<circle cx="50" cy="42" r="30" fill="#ffe4a6"/>${lotusPetal(-72,.85,'#e2557d')}${lotusPetal(72,.85,'#e2557d')}${lotusPetal(-46,1,'#ec7596')}${lotusPetal(46,1,'#ec7596')}${lotusPetal(-22,1.100,'#f49ab2')}${lotusPetal(22,1.100,'#f49ab2')}${lotusPetal(0,1.150,'#fbc3d0')}<path d="M14 80q9-5 18 0t18 0t18 0t18 0" fill="none" stroke="#3b8291" stroke-width="3" stroke-linecap="round"/>`,
  `<path d="M8 74Q50 60 92 74" fill="none" stroke="#7a4a24" stroke-width="3.500" stroke-linecap="round"/>${leaf(16,72,-30,.7)}${leaf(84,72,30,.7)}${leaf(50,67,180,.6)}<g transform="translate(32 58)">${bird('#2c8a5b')}</g><g transform="translate(68 58) scale(-1 1)">${bird('#c22a43')}</g><path d="M50 30C38 22 42 12 50 18C58 12 62 22 50 30Z" fill="#e23c5c"/>`,
  `<circle cx="38" cy="54" r="22" fill="none" stroke="#d99a37" stroke-width="7"/><circle cx="62" cy="54" r="22" fill="none" stroke="#b8741c" stroke-width="7"/><path d="M52 37A22 22 0 0 1 60 54" fill="none" stroke="#d99a37" stroke-width="7"/><path d="M50 26C36 16 41 4 50 11C59 4 64 16 50 26Z" fill="#c22a43"/>`];
 await breathe();
 const emblem=i=>`<svg viewBox="0 0 100 100" aria-hidden="true">${art[i]}</svg>`;
 const items=[...vows.children];
 items.forEach((li,i)=>li.insertAdjacentHTML('afterbegin',`<div class="emblem">${emblem(i)}</div>`));
 for(let i=1;i<8;i++){const b=document.createElement('button');b.type='button';b.className='bead';b.innerHTML=emblem(i);b.onclick=()=>{if(!walking)show(i)};beads.append(b)}
 let step=0,walking=false,view=0;
 function show(v=step){
  view=v;
  lamps.forEach((d,i)=>d.classList.toggle('lit',i<step));
  items.forEach((li,i)=>li.classList.toggle('now',i===view));
  [...beads.children].forEach((b,i)=>{b.disabled=i>=step;b.classList.toggle('on',i===view-1);b.setAttribute('aria-label',items[i+1].querySelector('b').textContent)});
  const key=step===0?'start':step===7?'last':step===8?'again':'next';
  steps.forEach(s=>s.hidden=s.dataset.step!==key);
 }
 await breathe();
 vows.classList.add('live');next.hidden=false;place(0);show();
 next.onclick=()=>{
  if(walking)return;
  if(step===8){step=0;show();return}
  if(step===7){step=8;show();const b=stage.getBoundingClientRect();window.petalBurst(b.left+b.width/2,b.top+b.height*.45,60);window.petalShower(40);return}
  if(calm.matches){step++;show();return}
  // On a phone the button sits below the mandap, so bring the walk into view.
  if(stage.getBoundingClientRect().top<60)stage.scrollIntoView({block:'start',behavior:'smooth'});
  walking=true;next.setAttribute('aria-disabled','true');const t0=performance.now(),D=3200;
  const walk=now=>{const t=Math.min(1,(now-t0)/D),e=t<.5?2*t*t:1-(-2*t+2)**2/2;place(t<1?e*Math.PI*2:0);
   if(t<1)requestAnimationFrame(walk);else{walking=false;next.removeAttribute('aria-disabled');step++;show();next.scrollIntoView({block:'nearest',behavior:'smooth'})}};
  requestAnimationFrame(walk);
 };
 near(stage,on=>stage.classList.toggle('rest',!on));

 await breathe();
 /* ---------- palace doors ---------- */
 if(!calm.matches){
  const doors=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('open');doors.unobserve(e.target)}}),{threshold:.35});
  document.querySelectorAll('.world .jharokha').forEach(el=>{el.classList.add('has-doors');doors.observe(el)});
 }

 await breathe();
 /* ---------- the evening: arch, full moon, lanterns, fireworks ---------- */
 {
  const section=document.getElementById('evening'),stageEl=section.firstElementChild,cv=document.getElementById('sky'),g=cv.getContext('2d');
  const archPath=document.querySelector('#arch path').getAttribute('d');
  let W=0,H=0,p=calm.matches?1:0,visible=false,raf=0,last=0,gate,wall;
  const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),smooth=t=>t*t*(3-2*t);
  if(!calm.matches){
   gate=document.createElementNS(NS,'svg');gate.setAttribute('class','gate');gate.setAttribute('aria-hidden','true');
   gate.innerHTML=`<g><path class="wall" fill-rule="evenodd" d="M-30-30H31V31H-30Z${archPath}"/><path class="rim" d="${archPath}"/></g>`;
   wall=gate.firstChild;stageEl.append(gate);
  }
  // Glows are painted once and stamped, which keeps phones cool.
  const sprite=(w,h,paint)=>{const c=document.createElement('canvas');c.width=w;c.height=h;paint(c.getContext('2d'));return c};
  const glow=color=>sprite(64,64,x=>{const r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.16,color);r.addColorStop(1,color+'00');x.fillStyle=r;x.fillRect(0,0,64,64)});
  const sparks=['#ffc24d','#ff7a9a','#ff9a3d','#ffe9b0','#f2589b'].map(glow),fly=glow('#ffe27a');
  const lantern=sprite(160,200,x=>{
   let r=x.createRadialGradient(80,105,10,80,105,80);r.addColorStop(0,'#ffb54dcc');r.addColorStop(1,'#ffb54d00');x.fillStyle=r;x.fillRect(0,0,160,200);
   x.beginPath();x.moveTo(52,140);x.quadraticCurveTo(40,88,52,68);x.quadraticCurveTo(80,46,108,68);x.quadraticCurveTo(120,88,108,140);x.closePath();
   r=x.createRadialGradient(80,136,4,80,112,66);r.addColorStop(0,'#fffbe0');r.addColorStop(.35,'#ffd06b');r.addColorStop(1,'#e8662c');x.fillStyle=r;x.fill();
   x.strokeStyle='#a8401f66';x.lineWidth=1.5;for(const q of [66,94]){x.beginPath();x.moveTo(q,140);x.quadraticCurveTo(q<80?60:100,90,q<80?70:90,58);x.stroke()}
   x.fillStyle='#8f3517';x.fillRect(52,138,56,4)});
  const moon=sprite(400,400,x=>{
   let r=x.createRadialGradient(200,200,60,200,200,200);r.addColorStop(0,'#fff0c8aa');r.addColorStop(.4,'#ffdca044');r.addColorStop(1,'#ffdca000');x.fillStyle=r;x.fillRect(0,0,400,400);
   r=x.createRadialGradient(178,176,10,200,200,84);r.addColorStop(0,'#fffdf2');r.addColorStop(.75,'#fff0cb');r.addColorStop(1,'#f3d49c');x.fillStyle=r;x.beginPath();x.arc(200,200,82,0,7);x.fill();
   x.save();x.clip();x.fillStyle='#d9b67d2e';for(const [a,b,s] of [[172,172,20],[222,158,14],[232,206,24],[186,226,16],[206,186,9],[160,208,9],[214,246,11]]){x.beginPath();x.arc(a,b,s,0,7);x.fill()}x.restore()});
  const stars=Array.from({length:90},()=>({x:Math.random(),y:Math.random()**1.4*.55,s:rand(.5,1.7),t:rand(0,6),v:rand(.6,2)}));
  const flies=Array.from({length:22},()=>({x:Math.random(),y:rand(.66,.97),t:rand(0,9),v:rand(.3,.8)}));
  const newLantern=(any)=>({x:Math.random(),y:any?rand(.05,.72):.76,s:rand(.16,.52),v:rand(.022,.042),t:rand(0,6),a:any?1:0});
  let lanterns=Array.from({length:14},()=>newLantern(true)),bits=[],rockets=[],nextShow=0;
  const launch=(x=rand(.1,.9),y=rand(.1,.34))=>rockets.push({x:x*W,y:H*.74,ty:y*H,tone:Math.floor(rand(0,5)),v:H*rand(.75,.95)});
  function burst(r){
   const n=W<700?44:64,power=Math.min(W,H)*rand(.24,.38),ring=Math.random()<.4;
   for(let i=0;i<n;i++){const a=i/n*Math.PI*2+rand(-.05,.05),v=power*(ring?(i%2?1:.55):Math.sqrt(Math.random()));
    bits.push({x:r.x,y:r.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,d:rand(.45,.75),tone:i%4?r.tone:3,s:rand(5,11)})}
  }
  function paint(now){
   const dt=Math.min(.05,(now-last)/1000||0),t=now/1000;last=now;
   g.clearRect(0,0,W,H);g.globalCompositeOperation='source-over';
   g.fillStyle='#fff3d6';
   for(const s of stars){g.globalAlpha=.25+.65*Math.abs(Math.sin(t*s.v+s.t));g.beginPath();g.arc(s.x*W,s.y*H,s.s,0,7);g.fill()}
   const rise=smooth(clamp((p-.25)/.5)),size=clamp(Math.min(W,H)*.42,190,340);
   g.globalAlpha=clamp(rise*5);g.drawImage(moon,W/2-size/2,H*(.62-.42*rise)-size/2,size,size);
   for(const l of lanterns){
    l.y-=l.v*dt*(1+l.s);l.a=Math.min(1,l.a+dt*.7);
    if(l.y<-.12)Object.assign(l,l.guest?{gone:true}:newLantern(false));
    const w=160*l.s,x=l.x*W+Math.sin(t*.5+l.t)*16*(1+l.s);
    g.globalAlpha=l.a*(.86+.14*Math.sin(t*5+l.t));
    g.save();g.translate(x,l.y*H);g.rotate(Math.sin(t*.8+l.t)*.06);g.drawImage(lantern,-w/2,-w*.62,w,w*1.25);g.restore();
   }
   lanterns=lanterns.filter(l=>!l.gone);
   g.globalCompositeOperation='lighter';
   for(const f of flies){g.globalAlpha=Math.max(0,Math.sin(t*f.v*2+f.t))*.9;g.drawImage(fly,(f.x+Math.sin(t*f.v+f.t)*.02)*W-6,(f.y+Math.cos(t*f.v*1.3+f.t)*.014)*H-6,12,12)}
   if(p>.72&&t>nextShow){launch();nextShow=t+rand(1.3,2.7)}
   for(const r of rockets){r.y-=r.v*dt*clamp((r.y-r.ty)/(H*.25),.25,1);g.globalAlpha=1;for(let k=0;k<5;k++){g.globalAlpha=1-k*.2;const z=9-k;g.drawImage(sparks[3],r.x-z/2,r.y+k*7-z/2,z,z)}if(r.y<=r.ty+4){r.done=true;burst(r)}}
   rockets=rockets.filter(r=>!r.done);
   const drag=Math.pow(.28,dt);
   for(const b of bits){b.vx*=drag;b.vy=b.vy*drag+H*.075*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=b.d*dt;
    if(b.l<=0)continue;const z=b.s*(.5+b.l);
    g.globalAlpha=b.l*(b.l<.4?rand(.4,1):1);g.drawImage(sparks[b.tone],b.x-z/2,b.y-z/2,z,z);
    g.globalAlpha*=.4;g.drawImage(sparks[b.tone],b.x-b.vx*.045-z/2,b.y-b.vy*.045-z/2,z,z)}
   bits=bits.filter(b=>b.l>0);
   if(visible&&!calm.matches)raf=requestAnimationFrame(paint);
  }
  function follow(){
   if(calm.matches)return;
   const r=section.getBoundingClientRect(),h=stageEl.clientHeight;
   p=clamp(-r.top/(r.height-h));
   const z=smooth(clamp((p-.04)/.56)),s=Math.exp(Math.log(6)*z),ah=Math.min(H*.68,W*.84*1.25),aw=ah*.8;
   gate.style.display=z>=1?'none':'';
   wall.setAttribute('transform',`translate(${W/2} ${H*.62}) scale(${aw*s} ${ah*s}) translate(-.5 -.6)`);
   stageEl.style.setProperty('--show',smooth(clamp((p-.55)/.2)).toFixed(3));
   stageEl.querySelector('.evening-text').style.visibility=p>.55?'visible':'hidden';
  }
  function size(){
   const d=Math.min(devicePixelRatio||1,W<700?2:1.5);W=stageEl.clientWidth;H=stageEl.clientHeight;
   cv.width=W*d;cv.height=H*d;g.setTransform(d,0,0,d,0,0);follow();if(calm.matches)paint(0);
  }
  size();new ResizeObserver(size).observe(stageEl);
  addEventListener('scroll',()=>{if(visible)follow()},{passive:true});
  near(section,on=>{visible=on;cancelAnimationFrame(raf);if(on){follow();last=performance.now();if(!calm.matches)raf=requestAnimationFrame(paint)}},'10%');
  cv.onclick=e=>{const b=cv.getBoundingClientRect();if(lanterns.length<40)lanterns.push({...newLantern(false),x:(e.clientX-b.left)/b.width,y:Math.min(.8,(e.clientY-b.top)/b.height),s:rand(.4,.62),guest:true})};
  document.getElementById('lightSky').onclick=()=>{
   if(calm.matches)return;
   for(let i=0;i<9;i++)setTimeout(()=>launch((i%5+.7)/5.4,rand(.08,.34)),i*190);
   for(let i=0;i<8&&lanterns.length<40;i++)lanterns.push({...newLantern(false),guest:true});
  };
 }

 await breathe();
 /* ---------- share ---------- */
 const share=document.getElementById('shareWhatsApp');
 const shareText=()=>{share.href=whatsapp((isHindi()?'पूनम और ऋषिकेश के शुभ विवाह में आप सादर आमंत्रित हैं। १८ जनवरी २०२७, शाम ५:३० बजे।':'You are invited to the wedding of Poonam & Rishikesh, 18 January 2027, 5:30 PM.')+'\n'+base())};
 shareText();
 document.addEventListener('languagechange',()=>{musicLabel();shareText();show(view)});
})();
