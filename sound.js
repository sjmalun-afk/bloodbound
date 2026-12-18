// Bloodbound | Procedural score and sound design. No streamed audio.
const opts={sound:true,music:55,effects:78,less:matchMedia('(prefers-reduced-motion: reduce)').matches,guide:true};
try{Object.assign(opts,JSON.parse(localStorage.getItem('bb-audio2')||'{}'))}catch(_){}
const audio=(()=>{
 let ctx,master,fx,score,verb,wind,noise,sheet,wet,next=0,step=0,dropAt=0,pulse=0,
     chase=false,foot=0,oldLamp=null,amb,stir=0,drip=0,mutetimer;
 const gain=(bus,value)=>{const a=ctx.createGain();a.gain.value=value;a.connect(bus);return a};
 const fade=(node,value,dt=.045)=>node.gain.setTargetAtTime(value,ctx.currentTime,dt);
 function set(){
  document.body.classList.toggle('silent',!opts.sound);
  document.querySelectorAll('[data-sound]').forEach(b=>{
   b.setAttribute('aria-label',opts.sound?'Slökkva á hljóði':'Kveikja á hljóði');
   b.setAttribute('aria-pressed',String(opts.sound))});
  try{localStorage.setItem('bb-audio2',JSON.stringify(opts))}catch(_){}
  if(!ctx)return;
  fade(master,opts.sound?.8:0);fade(score,opts.music/100);fade(fx,opts.effects/100);
  clearTimeout(mutetimer);
  if(!opts.sound)mutetimer=setTimeout(()=>ctx.suspend().catch(()=>{}),300);
 }
 function buffer(sec,n=1,tail=0){
  const buf=ctx.createBuffer(n,Math.round(ctx.sampleRate*sec),ctx.sampleRate);
  for(let h=0;h<n;h++){
   const data=buf.getChannelData(h);
   for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*(tail?Math.pow(1-i/data.length,tail):1);
  }return buf
 }
 function init(){
  if(!opts.sound)return;
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-16;
    limiter.ratio.value=5;limiter.attack.value=.006;limiter.release.value=.25;limiter.connect(ctx.destination);
    master=gain(limiter,.78);fx=gain(master,.75);score=gain(master,.5);
    verb=ctx.createConvolver();verb.buffer=buffer(2.6,2,3.8);wet=gain(master,.32);verb.connect(wet);
    noise=buffer(3.3,2);sheet=gain(fx,0);wind=gain(fx,0);
    for(const [dest,hz,q] of [[wind,250,.55],[sheet,3600,.5]]){
     const s=ctx.createBufferSource(),f=ctx.createBiquadFilter();f.type='bandpass';f.frequency.value=hz;f.Q.value=q;
     s.buffer=noise;s.loop=true;s.connect(f);f.connect(dest);s.start()
    }
    const reverbSend=gain(verb,.46);score.connect(reverbSend);fx.connect(gain(verb,.21));set();
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>{});
  }catch(_){ctx=null}
 }
 function voice(src,bus,vol,t,d,attack,pan){
  let out=bus;
  if(pan&&ctx.createStereoPanner){out=ctx.createStereoPanner();out.pan.value=Math.max(-1,Math.min(1,pan));out.connect(bus)}
  const a=gain(out,0);a.gain.setValueAtTime(0,t);
  a.gain.linearRampToValueAtTime(vol,t+attack);a.gain.exponentialRampToValueAtTime(.00005,t+d);
  src.connect(a);
 }
 function note(f,d,amp,type='sine',end=f,delay=0,atk=.009,pan=0,bus=fx){
  const t=ctx.currentTime+delay,s=ctx.createOscillator();s.type=type;
  s.frequency.setValueAtTime(f,t);s.frequency.exponentialRampToValueAtTime(Math.max(1,end),t+d*.87);
  voice(s,bus,amp,t,d,atk,pan);s.start(t);s.stop(t+d+.01)
 }
 function air(f,end,d,amp,delay=0,pan=0,q=.9,atk=.005){
  const t=ctx.currentTime+delay,s=ctx.createBufferSource(),b=ctx.createBiquadFilter();
  s.buffer=noise;s.loop=true;b.type='bandpass';b.Q.value=q;
  b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(end,t+d*.85);
  s.connect(b);voice(b,fx,amp,t,d,atk,pan);s.start(t,Math.random());s.stop(t+d+.02)
 }
 function bell(f,d,v,delay=0,pan=0,bus=fx){
  for(const [m,w,l] of [[1,1,1],[2.003,.31,.65],[3.01,.14,.3],[4.17,.055,.19]]){
   note(f*m,d*l,v*w,'sine',f*m*.998,delay,.008,pan,bus)
  }
 }
 function thud(v=.25,delay=0){note(120,.36,v,'sine',33,delay);air(360,54,.34,v*.62,delay)}
 function cue(name,x=0){
  if(!ctx||!opts.sound)return;
  const pan=x?Math.max(-.85,Math.min(.85,(x-P.x)/240)):0;
  switch(name){
   case 'start':step=0;next=ctx.currentTime+.12;dropAt=next+1;pulse=next;oldLamp=null;chase=false;foot=0;
    thud(.31);bell(146.83,3,.18);air(240,2100,1.8,.085,0,0,1,.42);break;
   case 'bite':air(5700,650,.17,.3,0,pan);thud(.19,.045);air(1100,240,.28,.22,.063,pan,2);
    note(220,.18,.09,'sine',74,.05);break;
   case 'gulp':air(600,190,.24,.1,0,pan,4);note(142,.2,.13,'sine',83);break;
   case 'move':air(400,1700,.32,.13,0,pan,1,.06);break;
   case 'step':air(1300,270,.11,.085,0,pan);note(108,.105,.062,'sine',45);break;
   case 'claw':air(5000,1100,.18,.058,0,pan,2);break;
   case 'land':air(1300,210,.27,.14);thud(.125);break;
   case 'dash':air(220,5100,.24,.22,0,-pan,.6,.065);air(3000,105,.4,.29,.06,pan);
    note(149,.3,.17,'triangle',32);break;
   case 'hurt':thud(.35);air(3300,300,.28,.23);note(196,.37,.13,'triangle',61);break;
   case 'growl':for(let i=0;i<3;i++)air(224+i*76,90,.62,.19,.05*i,pan,4,.08);
    note(103,.52,.07,'triangle',56,.04,.06,pan);break;
   case 'spray':air(5500,2400,1.35,.13,0,pan,.6,.18);break;
   case 'shock':air(7000,150,.2,.21);note(170,.26,.055,'sawtooth',58);break;
   case 'alert':for(const d of [0,.16])note(660,.185,.062,'triangle',805,d,.01,pan);break;
   case 'uv':air(550,5700,1.2,.13,.01,pan,4,.115);note(90,.75,.09,'triangle',185,0,.11,pan);break;
   case 'off':air(6000,180,.26,.2,0,pan,1);bell(440,.65,.08,0,pan);bell(330,.7,.07,.09,pan);break;
   case 'memory':[293.66,369.99,440,587.33].forEach((f,i)=>bell(f,2.7,.09,i*.21,i%2?.4:-.4));break;
   case 'collect':bell(493.88,1.4,.105);bell(739.99,1,.062,.09);break;
   case 'hide':air(960,120,.23,.18);bell(143,.4,.08);break;
   case 'evolve':case 'won':
    air(140,3100,1.9,.13,0,0,.8,.45);thud(.32,.24);
    (name==='won'?[146.83,220,293.66,349.23,440,587.33]:[110,164.81,220,261.63,329.63]).forEach((f,i)=>bell(f,3.5,.118,i*.147,i%2?.35:-.35));break;
   case 'death':thud(.32);note(147,2.4,.24,'triangle',41);bell(73.42,3.9,.19,.15);break;
   case 'smash':thud(.42);air(2600,110,.55,.36,0,pan,.7);air(700,55,.8,.26,.06,pan,1.5);note(80,.5,.12,'sawtooth',30);break;
   case 'mesmer':[880,659.25,523.25,440].forEach((f,i)=>bell(f,1.8,.06,i*.09,pan));air(300,1800,.9,.1,0,pan,2,.2);break;
   case 'flap':air(420,160,.16,.09,0,pan,1.2,.02);break;
   case 'dawn':bell(196,3,.135);bell(196,3,.14,.75);break;
   default:bell(293.66,.75,.08);break;
  }
 }
 // A four-bar ostinato with a different mode and countervoice each night.
 const motifs=[
  [12,null,19,null,15,14,null,null,7,null,14,null,12,null,null,null],
  [12,19,22,null,19,null,15,14,10,null,17,19,15,null,14,null],
  [12,null,13,null,19,null,13,12,null,7,null,10,null,6,7,null],
  [12,15,19,24,22,19,15,14,10,14,17,22,20,17,14,12],
  [12,19,24,19,22,19,15,17,12,15,19,22,24,22,19,15],
  [12,null,13,12,null,19,18,null,12,null,13,15,null,13,12,null],
  [12,null,15,19,null,24,23,null,20,null,19,15,null,14,12,null],
  [12,19,24,null,27,null,24,19,17,null,22,26,null,24,22,null],
  [12,null,null,11,12,null,15,null,13,null,null,12,8,null,7,null],
  [12,16,19,24,null,19,16,null,17,21,24,null,19,null,16,null]];
 function music(){
  let i=step%16,bar=Math.floor(step/16)%4;
  const root=[73.416,82.407,65.406,73.416,77.782,61.735,69.296,65.406,55,73.416][night],f=n=>root*2**(n/12),n=motifs[night][i];
  const bass=f([0,-4,-2,-5][bar]);
  if(i%8===0){
   for(const [s,p] of [[1,-.44],[1.007,.44],[1.5,-.15],[2,.28]]){
    note(bass*s,5.6,.069/s,'sine',bass*s*.997,0,.75,p,score)
   }
   note(bass*3,3.2,.025,'triangle',bass*3.004,.15,.7,-.3,score)
  }
  if(n!==null){const pitch=f(n+(bar===2?5:0))*2;
   bell(pitch,2.3,i%4?.025:.057,0,Math.sin(step)*.56,score)
  }
  if(chase||blood<25||lv.dur-time<30){
   note(bass*2,.27,.095,'triangle',bass*.96,0,.017,i%2?.24:-.24,score);
   if(i%4===0)note(122,.45,.16,'sine',43,.02,.006,0,score)
  }
  step++;next=ctx.currentTime+(chase?.296:[.43,.385,.385,.31,.29,.34,.36,.3,.46,.4][night])
 }
 function update(){
  if(!ctx||!opts.sound)return;
  const now=ctx.currentTime;if(mode!=='run')return;
  const under=night===0&&P.y>218,inside=night===2&&P.x>240||night===5&&P.x>288&&P.x<2664||night===6&&P.x>360&&P.x<3000||night===8;
  const danger=ents.find(e=>!e.dead&&Math.abs(P.x-e.x)<175&&Math.abs(P.y-e.y)<60&&
    ((e.chaseT>0&&(e.k==='cop'||e.k==='beast'&&stage<=e.until))||e.k==='hunter'));
  if(!chase&&danger&&danger.k==='beast')cue('growl',danger.x);
  chase=!!danger;
  if(now>stir){
   fade(wind,inside?.024:under?.09:.16,.3);fade(sheet,inside?.002:under?.013:.046,.35);
   fade(wet,under?.56:.28,.4);stir=now+.28
  }
  if(now>next)music();
  if(now>dropAt){
   if(under){const f=440+Math.random()*370;
    note(f,.195,.054,'sine',f*2.7,0,.012,Math.random()*1.8-.9);
    air(2111,650,.3,.07)
   }else if(inside){note(860,.18,.034,'sine',860,0,.014,-.68)}
   else if(Math.random()>.54){air(118,65,3,.34,0,.55,2,.35);air(360,80,2.4,.19,.2,-.42,2,.5)}
   dropAt=now+(inside?1.43:under?1+Math.random()*2:4+Math.random()*4)
  }
  if((blood<31||P.feed||chase)&&now>pulse){
   thud(blood<20?.23:.135);thud(.115,.145);pulse=now+(blood<18?.57:chase?.72:.98)
  }
  if(P.feed&&now>drip){cue('gulp');drip=now+.38}
  if(now>foot&&!P.hidden&&!P.feed&&(P.climb||P.ground&&Math.abs(P.vx)>20||P.ladder&&P.vy)){
   cue(P.climb||stage<3?'claw':'step');foot=now+(stage<3?.155:.254)
  }
  const h=ents.find(e=>e.k==='hunter'&&!e.dead&&Math.abs(P.x-e.x)<330);
  if(h){let on=lampOn(h);if(on!==oldLamp)cue(on?'uv':'off',h.x);oldLamp=on}
 }
 function quiet(){if(ctx){fade(sheet,0);fade(wind,0);stir=0}}
 return {set,init,update,cue,quiet}
})();
const cue=audio.cue;
