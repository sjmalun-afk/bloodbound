// Menus, saved nights, keyboard and touch input.
function store(){
 try{if(save)localStorage.setItem('bloodbound-v1',JSON.stringify(save))}catch(_){}
}
function loadStore(){
 try{
  const s=JSON.parse(localStorage.getItem('bloodbound-v1'));
  if(s&&Number.isInteger(s.night)&&NIGHTS[s.night]&&ST[s.stage]&&s.tot&&Number.isFinite(s.blood))return s
 }catch(_){}
 return null
}
function fromSave(s){
 stage=s.stage;heat=s.heat;blood=s.blood;tot={...s.tot};loadNight(s.night,1)
}
const icon=name=>`<svg aria-hidden="true"><use href="#${name}"/></svg>`;
function release(){
 held={};pressed={};
 for(const b of document.querySelectorAll('nav button'))b.classList.remove('pressed')
}
function panel(h,hero=false){
 release();audio.quiet();
 $('panel').classList.toggle('hero',hero);$('panel').hidden=false;
 $('card').innerHTML=h;$('panel').scrollTop=0;
 audio.set();
}
const SITE='https://sjmalun-afk.github.io/bloodbound/';
function iosTip(){
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
 const app=navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
 let framed=true;try{framed=self!==top}catch(e){}
 document.body.classList.toggle('ios',ios);
 if(!ios||app)return '';
 const share='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 12v8h14v-8"/></svg>';
 return framed?`<a class="ios-tip" href="${SITE}" target="_blank" rel="noopener">${share}<span><b>iPhone:</b> fyrir fullan skjá, opnaðu <u>sjmalun-afk.github.io/bloodbound</u> í Safari og veldu Deila → Bæta á heimaskjá</span></a>`
  :`<span class="ios-tip">${share}<span><b>iPhone:</b> Deila → „Bæta á heimaskjá“ fyrir fullan skjá</span></span>`}
function intro(){
 mode='intro';document.body.classList.add('home');
 const cont=save&&save.night>0;
 panel(`<div class="tools"><button data-act="sound" data-sound>${icon('sound')}</button>
 <button data-act="settings" aria-label="Stillingar">${icon('config')}</button>
 ${document.fullscreenEnabled?'<button data-act="full" aria-label="Fylla skjá">'+icon('full')+'</button>':''}</div>
 <div class="brand">
 <svg class="crest" viewBox="0 0 246 49" aria-hidden="true">
 <g id="half"><path d="M1 16h44l10 4h30l13 4-10 5 20 6-20-2-9-7H56l-11-6H26zM31 25h13l10 6h21l13 8-20-5H50Z" fill="#d1ab73" stroke="none"/>
 <path d="M78 12q19 2 25 10M113 4q-23 17-3 36M103 4l-10 6M63 12h8M115 14l-5 10 6 11"/></g>
 <use href="#half" transform="translate(246 0) scale(-1 1)"/>
 <path d="m123 2 9 22-9 22-9-22Z" fill="#8b0d22" stroke="#ffd9a0"/><path d="m123 7-5 17 5 11Z" fill="#ff6047" stroke="none"/>
 </svg>
 <h1>BLOODBOUND</h1><div class="subtitle">THE CURSE OF DAYLIGHT</div>
 <p class="story">Þú varst einu sinni manneskja.<br>Hvað myndirðu gera til að verða það aftur?</p>
 <div class="buttons">
 <button class="go" data-act="${cont?'cont':'new'}">${cont?'Halda áfram · Nótt '+roman[save.night]:'Hefja leik'} </button>
 ${cont?'<button data-act="confirm">Nýr leikur</button>':''}
 <button data-act="pick" class="guide">${icon('crescent')} Velja nótt</button>
 <button data-act="help" class="guide">${icon('book')} Leiðbeiningar</button></div>
 <p class="devhint">${iosTip()}<span class="rot"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/></svg> <b>Sími:</b> snúðu honum á hlið (landscape)</span><span class="pc"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/></svg> <b>Tölva:</b> líka spilanlegur með lyklaborði</span></p>
 </div><div class="footline">Öll sagan &nbsp; ◆ &nbsp; ${['','Ein','Tvær','Þrjár','Fjórar','Fimm','Sex','Sjö','Átta','Níu','Tíu'][NIGHTS.length]} nætur</div>`,true)
}
function options(){
 panel(`<div class="cap">Bloodbound</div><h2>Stillingar</h2>
 ${[['sound','Hljóð'],['music','Tónlist'],['effects','Umhverfi og hljóðbrellur'],['guide','Leiðarvísir'],['less','Minni hreyfing og ljósblossar']].map(([key,label])=>{
 const slider=typeof opts[key]==='number';
 return `<label class="setting">${label}<input data-pref="${key}" type="${slider?'range':'checkbox'}" ${slider?'min="0" max="100" value="'+opts[key]+'"':opts[key]?'checked':''}></label>`
 }).join('')}
 <p class="keys">Stillingar og byrjun hverrar nætur vistast ef vafrinn leyfir.</p>
 <div class="row"><button data-act="back" class="go">Til baka</button>
 ${document.fullscreenEnabled?'<button data-act="full">Skjástærð '+icon('full')+'</button>':''}</div>`)
}
function help(){
 panel(`<div class="cap">Leiðbeiningar</div><h2>Fyrstu skrefin</h2>
 <p>Þú vaknar eftir vampírubit í holræsi undir borginni. Fyrst ertu lítil hvít rotta með rauð augu. Finndu þrjár gráar rottur og drekktu blóð til að umbreytast.</p>
 <div class="helps">
 <b>← →</b><span>Hreyfðu þig með örvunum eða A og D. Gyllta merkið vísar á næsta markmið.</span>
 <b>E · Bíta</b><span>Haltu inni á leið að bráð. Þegar þú drekkur úr fólki ræðurðu hvenær þú sleppir. Ef mælir þess tæmist deyr það.</span>
 <b>↑ · Stökk</b><span>Frá stigi II geturðu stokkið og klifrað. Farðu upp að vegg og haltu ↑ eða bilslá inni. Ýttu líka í átt að veggnum.</span>
 <b>↓ · Fela</b><span>Haltu niðri við gám til að fela þig. Notaðu ↑ og ↓ á stigum.</span>
 <b>Shift</b><span>Frá stigi III geturðu þotið áfram, líka í lofti. Það kostar 4% blóð.</span>
 <b>↑ · Flug</b><span>Frá stigi VIII geturðu haldið ↑ inni í loftinu til að fljúga. Flugið kostar blóð.</span>
 <b>Endurnýjun</b><span>Frá stigi IX gróa sár þín ef þú forðast skaða í smástund. Ef blóðið klárast rísðu upp aftur einu sinni á nóttu.</span>
 <b>Q · Dáleiða</b><span>Frá stigi VII geturðu dáleitt manneskju sem þú snýrð að. Hún gleymir þér í 10 sekúndur. Kostar 5% blóð.</span>
 <b>P · Hlé</b><span>Skoðaðu verkefni, stilltu hljóðið eða byrjaðu nóttina aftur.</span></div>
 <p class="fine">Finndu bláu minningabrotin til að endurheimta fyrra líf í huganum. Það leynist eitt á hverri nóttu.</p><p class="fine">Í síma geturðu haldið tveimur hnöppum inni samtímis. Prófaðu að snúa símanum á hlið.</p>
 <p class="fine">Þegar blóðforðinn fer undir 20% missirðu stjórn á þorstanum. Við 0% deyrðu. Náðu í skjól fyrir kl. 06:00. Vitni, myndavélar og mannslát auka árvekni borgarinnar.</p>
 <div class="row"><button class="go" data-act="back">Til baka</button></div>`)
}
function paused(){
 panel(`<div class="cap">Nótt ${roman[night]} · ${lv.title}</div><h2>Hlé</h2>
 <p>${lv.story}</p><div class="cap">Næsta markmið</div><p>${taskText()}</p>
 <div class="keys">Blóð ${Math.ceil(blood)}% · ${blood<20?'Blóðæði':blood<40?'Veikburða':hum().n} · Árvekni ${Math.round(heat)}% · Minningar ${(tot.memory||0)+(S.memory||0)}/${NIGHTS.length}</div>
 <div class="row"><button class="go" data-act="resume">Halda áfram</button>
 <button data-act="help">Leiðbeiningar</button><button data-act="settings">Stillingar</button>
 <button data-act="retry">Endurræsa nótt</button><button data-act="menu">Aðalvalmynd</button></div>`)
}
function pause(){
 if(mode==='run'){mode='pause';paused()}
 else if(mode==='pause')run(true)
}
function run(resume=false){
 $('panel').hidden=true;document.body.classList.remove('home');
 mode='run';release();resize();frameCamera(0,true);ui(true);
 if(!resume)cue('start');last=stamp=performance.now();dirty=true;slow=0
}
function mute(){opts.sound=!opts.sound;audio.init();audio.set();if(opts.sound)cue('menu')}
$('card').addEventListener('input',e=>{
 const k=e.target.dataset.pref;if(!k)return;
 opts[k]=e.target.type==='checkbox'?e.target.checked:+e.target.value;
 audio.init();audio.set()
});
$('card').addEventListener('change',e=>{if(e.target.dataset.pref)cue('menu')});
$('card').addEventListener('click',e=>{
 const btn=e.target.closest('button'),a=btn?.dataset.act;if(!a)return;
 if(a==='sound'){mute();return}
 if(a==='full'){if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});else document.documentElement.requestFullscreen().catch(()=>{});return}
 audio.init();
 if((a==='share'||a==='refuse')&&mode==='choice'){S.choice=a;mode='run';nightDone();return}
 if(a==='new'){stage=1;heat=0;blood=65;tot={kills:0,spared:0,wit:0,cams:0};loadNight(0);run()}
 else if(['next','retry','cont'].includes(a)&&save){fromSave(save);run()}
 else if(a==='resume')run(true);
 else if(a==='pick')panel(`<div class="cap">Prófun</div><h2>Velja nótt</h2><p>Byrjaðu beint á hvaða nótt sem er, með stigi og blóðforða þeirrar nætur. Árvekni og tölur byrja á núlli.</p><div class="row">${NIGHTS.map((n,i)=>`<button data-act="night" data-n="${i}">${roman[i]} · ${n.title}</button>`).join('')}</div><div class="row"><button class="go" data-act="back">Til baka</button></div>`);
 else if(a==='night'){const n=+btn.dataset.n;stage=NIGHTS[n].stage;heat=0;blood=NIGHTS[n].blood;tot={kills:0,spared:0,wit:0,cams:0};loadNight(n);run()}
 else if(a==='settings')options();
 else if(a==='help')help();
 else if(a==='confirm')panel('<div class="cap">Nýr leikur</div><h2>Byrja aftur?</h2><p>Vistaða nóttin þín verður yfirskrifuð.</p><div class="row"><button data-act="back" class="go">Til baka</button><button data-act="new">Byrja aftur</button></div>');
 else if(a==='back'&&mode==='pause')paused();
 else intro()
});
$('pause').onclick=pause;
document.querySelector('#hud [data-sound]').onclick=mute;
const KEYS={ArrowLeft:'L',KeyA:'L',ArrowRight:'R',KeyD:'R',ArrowUp:'U',KeyW:'U',Space:'U',ArrowDown:'D',KeyS:'D',KeyE:'B',KeyJ:'B',ShiftLeft:'S',ShiftRight:'S',KeyK:'S',KeyQ:'M',KeyL:'M'};
function key(k,isDown){
 if(isDown&&mode!=='run')return;
 if(isDown&&!held[k])pressed[k]=true;held[k]=isDown;$(k).classList.toggle('pressed',isDown)
}
addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.code==='KeyP'||e.code==='Escape'){
  if(e.repeat)return;
  if($('card').querySelector('[data-act=back]')&&!$('panel').hidden){$('card').querySelector('[data-act=back]').click();return}
  e.preventDefault();pause();return
 }
 if(e.code==='KeyM'&&mode==='run'&&!e.repeat){mute();return}
 if(mode!=='run'){
  if(!e.repeat&&e.code==='Enter'&&!e.target.closest('button,input,summary'))$('card').querySelector('.go')?.click();
  return
 }
 const k=KEYS[e.code];if(!k)return;e.preventDefault();if(!e.repeat)key(k,true)
});
addEventListener('keyup',e=>{const k=KEYS[e.code];if(k)key(k,false)});
addEventListener('blur',()=>{if(mode==='run')pause()});
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&mode==='run')pause()
});
for(const k of ['L','R','D','U','B','S','M']){
 const b=$(k);
 b.addEventListener('pointerdown',e=>{
  e.preventDefault();audio.init();try{b.setPointerCapture(e.pointerId)}catch(_){}key(k,true)
 });
 const up=()=>key(k,false);
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(evt,up);
 b.addEventListener('contextmenu',e=>e.preventDefault())
}
// iOS: no pinch / double-tap zoom while playing; undo any zoom that slips through
for(const g of ['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(e.touches.length>1||e.scale&&e.scale!==1)e.preventDefault()},{passive:false});
let lastTap=0;
document.addEventListener('touchend',e=>{
 const now=Date.now(),t=e.target.closest?e.target:document.body,inMenu=!t.closest('#play')||t.closest('aside');
 if(!inMenu&&now-lastTap<350)e.preventDefault();lastTap=now
},{passive:false});
document.addEventListener('dblclick',e=>e.preventDefault(),{passive:false});
function unzoom(){
 const vv=window.visualViewport;if(!vv||vv.scale<=1.01)return;
 const m=document.querySelector('meta[name=viewport]'),c=m.content;
 m.content=c.replace('maximum-scale=1','maximum-scale=1.01');
 requestAnimationFrame(()=>{m.content=c;scrollTo(0,0)})
}
if(window.visualViewport)visualViewport.addEventListener('resize',unzoom);
addEventListener('orientationchange',()=>setTimeout(unzoom,300));
function blocked(e){
 const y1=P.y-P.h*.5,y2=e.y-e.h*.5;
 const n=Math.ceil(Math.hypot(P.x-e.x,y1-y2)/6);
 for(let i=1;i<n;i++)if(solid(P.x+(e.x-P.x)*i/n,y1+(y2-y1)*i/n))return true;
 return false
}
function canBite(e){
 if(e.dead||e.state==='faint'||!touch(e,18)||blocked(e))return false;
 if(e.k==='hunter')return !(e.stun>.47)&&(!lampOn(e)||(P.x-e.x)*e.face<0);
 if(e.human)return hum().people&&!(e.k==='door'&&!e.opened)&&!(e.k==='cop'&&e.chaseT>0&&Math.sign(P.x-e.x)===e.face);
 return e.k==='small'||e.k==='bag'||e.k==='spot'||e.k==='gen'&&stage>=6||e.k==='beast'&&stage>e.until
}
function taskText(){
 return lv.goals.find((q,i)=>!goalsDone[i])?.t()||lv.final
}
function objective(){
 const find=k=>ents.find(e=>e.k===k);
 const near=k=>ents.filter(e=>e.k===k&&!e.dead).sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];
 if(goalsDone.every(Boolean)){
  if(night===9)return find('zero');
  if(!night&&P.y>216&&P.x<1296)return {x:1283,y:384,h:17};
  if(night===6&&P.y<=264)return {x:118.5*T,y:P.y,h:0};
  if(night===5&&P.y<=264&&P.x<2640)return P.y<=144?{x:1224,y:144,h:0}:{x:2304,y:264,h:0};
  if(night===2&&P.y<=144&&P.x>=1392)return {x:1368,y:144,h:0};
  if(night===2&&P.y<=264&&P.y>144)return {x:2088,y:264,h:0};
  return find('exit')
 }
 if(night===0)return goalsDone[0]?{x:1282,y:384,h:12}:near('small');
 if(night===1)return goalsDone[0]?find('sleeper'):near('small');
 if(night===2){
  let floor=P.y>264?384:P.y>144?264:144;
  const available=ents.filter(e=>e.k==='bag'&&!e.dead&&e.y===floor);
  if(floor===384&&P.x<720&&available.some(e=>e.x<720))return available.find(e=>e.x<720);
  if(floor===384&&available.length<4-S.bags&&ents.some(e=>e.k==='bag'&&!e.dead&&e.y<384)&&P.x<1100)return {x:732,y:384,h:30};
  if(floor===264&&P.x<1776&&!available.some(e=>e.x<1692)&&S.bags<3&&ents.some(e=>e.k==='bag'&&!e.dead&&e.y===144))return {x:1692,y:264,h:28};
  if(available.length)return available.sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x))[0];
  if(floor===384)return {x:732,y:384,h:25};
  if(floor===264)return ents.some(e=>e.k==='bag'&&!e.dead&&e.y===144)?{x:1692,y:264,h:25}:{x:2088,y:264,h:1};
  return {x:1368,y:144,h:0}
 }
 if(night===9)return !goalsDone[0]?{x:121*T,y:384,h:0}:find('zero');
 if(night===8)return !goalsDone[0]?near('page'):ents.find(e=>e.c==='U'&&!e.dead);
 if(night===7)return !goalsDone[0]?near('spot'):find('zero');
 if(night===6){
  const fl=y=>y>264?0:y>144?1:2,pf=fl(P.y);
  const tgt=ents.filter(e=>e.k==='door'&&!e.opened).sort((a,b)=>b.y-a.y)[0]||find('zero');
  if(!tgt)return null;const tf=fl(tgt.y);
  if(tf>pf)return pf===0?{x:55.5*T,y:384,h:30}:{x:90.5*T,y:264,h:30};
  if(tf<pf)return pf===2?(P.x>105*T?{x:118.5*T,y:144,h:0}:{x:90.5*T,y:144,h:0}):(P.x>75*T?{x:118.5*T,y:264,h:0}:{x:55.5*T,y:264,h:0});
  return tgt
 }
 if(night===5){
  const fl=y=>y>264?0:y>144?1:2,pf=fl(P.y),tgt=!goalsDone[0]?near('gen'):find('file');
  if(!tgt)return null;const tf=fl(tgt.y);
  if(tf>pf)return pf===0?{x:732,y:384,h:30}:{x:1932,y:264,h:30};
  if(tf<pf)return pf===2?{x:1224,y:144,h:0}:{x:2304,y:264,h:0};
  return tgt
 }
 if(night===4&&!goalsDone[0]){const p=ents.filter(e=>e.k==='ped'&&!e.poison&&!e.dead&&e.state==='walk').sort((a,b)=>Math.hypot(a.x-P.x,a.y-P.y)-Math.hypot(b.x-P.x,b.y-P.y))[0];if(p)return p}
 if(night===4)return near('hunter');
 return find('hunter')
}
function ui(force=false){
 if(!lv)return;
 const mins=1260+Math.floor(Math.min(1,time/lv.dur)*540),left=Math.max(0,Math.ceil(lv.dur-time));
 const near=ents.some(canBite),lad=P.ladder||night===2&&((Math.abs(P.x-732)<22&&P.y>=264)||(Math.abs(P.x-1692)<22&&P.y<=264));
 const wall=stage>1&&P.x>38&&P.x<W*T-38&&[1,-1].some(dir=>solid(P.x+dir*(P.w/2+1),P.y-6));
 const hide=ents.some(e=>e.k==='hide'&&Math.abs(e.x-P.x)<20&&Math.abs(e.y-P.y)<4);
 let hint=msgT>0?msg:'';
 if(P.feed)hint=P.lock?'Blóðæði · þú getur ekki sleppt!':'Slepptu áður en mælirinn tæmist til að þyrma lífi.';
 else if(P.hidden)hint='Í felum · slepptu ↓ til að fara út';
 else if(P.burn>0)hint=time>=lv.dur?'Sólin er risin!':night===8&&ents.some(e=>e.k==='fire'&&fireOn(e)&&Math.abs(P.x-e.x)<16)?'Helgur eldur · forðastu logann!':'Útfjólublátt ljós · komdu þér í skjól!';
 else if(near&&(msgT<=0||time<5||msgT<1||stage===1||night>=3))hint=night>=3&&night<6&&!S.hunter&&!(night===4&&goalsDone[1])?'Bíttu núna!':stage===1?'Haltu inni á BÍTA eða E':'Bíta · E';
 else if(hum().mesmer&&!P.hidden&&mesmerTarget()&&(msgT<=0||msgT<1))hint=mesmerTarget().k==='door'?'Dyravörður · dáleiddu hann með Q':'Dáleiða · Q';
 else if(night===6&&[1,-1].some(d=>bars.has(Math.floor((P.x+d*(P.w/2+10))/T)+','+Math.floor((P.y-10)/T))))hint='Læst hlið · dáleiddu dyravörðinn (Q)';
 else if(stage>=6&&[1,-1].some(d=>isBrk(P.x+d*(P.w/2+10),P.y-10)))hint='Sprunginn veggur · þjóttu á hann með Shift / Þjóta';
 else if(lad)hint='Stigi · haltu ↑ eða ↓ inni';
 else if(night===2&&P.y===384&&Math.abs(P.x-732)<96&&S.bags===1)hint='Farðu upp gula stigann með ↑';
 else if(night===2&&P.y===264&&Math.abs(P.x-1692)<88&&S.bags===2)hint='Farðu upp á efstu hæð með ↑';
 else if(wall&&night!==2&&P.ground&&!P.hidden)hint='Haltu ↑ inni við vegg til að klifra';
 else if(night===2&&P.y===144&&P.x>1392&&goalsDone[0])hint='Farðu til vinstri og niður um opið í gólfinu.';
 else if(!hint&&blood<20)hint='Blóðæði · finndu bráð!';
 const put=(id,t)=>{if($(id).textContent!==t)$(id).textContent=t};
 put('night','Nótt '+roman[night]+'  /  '+lv.title);
 put('stage',roman[stage-1]+' · '+hum().n);put('bstate',Math.max(0,Math.ceil(blood))+'%');
 $('fill').style.width=cl(blood,0,100)+'%';
 {const w=$('wound'),wv=Math.min(S&&S.wound||0,100-cl(blood,0,100));w.style.left=cl(blood,0,100)+'%';w.style.width=Math.max(0,wv)+'%'}
 put('clock',String(Math.floor(mins/60)%24).padStart(2,'0')+':'+String(mins%60).padStart(2,'0'));
 put('left',hum().day&&left<=0?'Dagur':Math.floor(left/60)+':'+String(left%60).padStart(2,'0')+' í dögun');
 $('clock').style.color=left<30?'#ff785a':'';
 put('task',taskText());put('feedback',hint);
 for(let k of ['B','bitekey'])$(k).classList.toggle('ready',!!(near||P.feed));
 for(let k of ['U','jumpkey'])$(k).classList.toggle('locked',stage===1);
 for(let k of ['S','dashkey'])$(k).classList.toggle('locked',!hum().dash||P.dcd>0);
 {const jk=$('jumpkey').lastChild,jt=hum().fly?' Stökkva / fljúga':' Stökkva / klifra';if(jk.textContent!==jt)jk.textContent=jt}
 for(let k of ['M','mesmkey'])$(k).classList.toggle('gone',!hum().mesmer);
 $('M').classList.toggle('ready',!!(hum().mesmer&&!P.hidden&&mesmerTarget()));
 $('D').classList.toggle('ready',hide||!!lad);
 for(let [id,value] of [['D',lad?'Niður':'Fela'],['U',lad?'Upp':wall||P.climb?'Klifra':hum().fly&&!P.ground?'Fljúga':'Stökk'],['B',P.feed?'Sleppa':'Bíta'],['S',hum().sprint?'Ofurhraði':'Þjóta']]){
  let n=$(id).querySelector('small');if(n.textContent!==value)n.textContent=value
 }
 const a=$('announce');a.hidden=!banner;
 if(banner){
  if(a.children[1].textContent!==banner.b||force){
   a.children[0].textContent=banner.a;a.children[1].textContent=banner.b;a.children[2].textContent=banner.c||''
  }a.style.opacity=Math.min(1,banner.t*2.8)
 }
}
// Simulation runs independently of presentation, including on slow canvases.
let stamp=0,slow=0,dirty=false;
function advance(n){
 if(mode!=='run'||n<=last)return;
 let dt=Math.min(.18,(n-last)*.001);last=n;
 if(mode==='run'){
  impact=Math.max(0,impact-dt);
  let d=impact>0&&!opts.less?dt*.46:dt;
  while(d>0&&mode==='run'){const s=Math.min(1/120,d);tick(s);pressed={};d-=s}
  if(mode==='run'){audio.update();frameCamera(dt);dirty=true}
 }
}
function frame(){
 const n=performance.now();
 if(mode==='run'){
  advance(n);
  const diff=n-stamp;
  if(diff>40)slow++;else slow=Math.max(0,slow-1);
  if(slow>7&&cv.width*cv.height>460000){
   pixelBudget=Math.max(440000,Math.floor(cv.width*cv.height*.63));
   resize();frameCamera(0);slow=0
  }
  if(dirty){ui();draw();dirty=false}
 }
 stamp=n;requestAnimationFrame(frame)
}
function boot(){
 save=loadStore();intro();audio.set();
 setInterval(()=>{
  if(mode==='run'&&performance.now()-last>24)advance(performance.now())
 },25);
 for(let i=0;i<42;i++){
  const a=document.createElement('i'),w=.8+Math.random()*2;
  a.style.cssText=`width:${w}px;height:${w}px;bottom:${Math.random()*66}%;left:${Math.random()*99}%;animation-delay:-${Math.random()*8}s;animation-duration:${4+Math.random()*8}s`;
  $('flakes').appendChild(a)
 }
 addEventListener('resize',()=>{if(lv){resize();frameCamera(0,true);draw()}});
 if(window.ResizeObserver)new ResizeObserver(()=>{if(lv&&mode!=='intro'){resize();frameCamera(0,true);draw()}}).observe($('view'));
 requestAnimationFrame(frame)
}
boot()
