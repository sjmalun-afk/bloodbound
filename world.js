// World units are shared by the simulation, camera and vector animation.
const atlas=$('atlas'),TAU=Math.PI*2;
let pixelBudget=1690000;
let sxScale=1,syScale=1,widePhone=false,zoomH=0;
function resize(){
 const w=$('view').clientWidth||800,h=$('view').clientHeight||400;
 widePhone=innerHeight<=560&&innerWidth>innerHeight;
 const d=Math.min(2.5,window.devicePixelRatio||1,Math.sqrt(pixelBudget/(w*h)));
 cv.width=Math.round(w*d);cv.height=Math.round(h*d);
 sxScale=w/h
}
function frameCamera(dt,snap=false){
 const base=stage===1?218:stage===2?259:285;
 let height=cl(base,310/sxScale,830/sxScale);
 if(widePhone)height=cl(height*.85,200,250);
 zoomH=snap?height:zoomH+(height-zoomH)*(1-Math.exp(-3*dt));
 VH=zoomH;VW=VH*sxScale;scale=cv.width/VW;syScale=cv.height/VH;
 const look=cl(VW*.126,26,74)*P.face;
 const tx=cl(P.x+look-VW*.5,0,Math.max(0,W*T-VW));
 const ty=cl(P.y-(widePhone?.70:VH>420?.74:.71)*VH-(P.climb?18:0),-VH*.36,Math.max(0,490-VH));
 const a=snap?1:1-Math.exp(-dt*8);
 cam+=a*(tx-cam);cy+=(ty-cy)*(snap?1:1-Math.exp(-dt*(P.climb?10:6)));
 cam=cl(cam,0,Math.max(0,W*T-VW))
}
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
function oval(x,y,w,h,c,a=0){g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()}
function line(x,y,a,b,col,w=1){
 g.lineWidth=w;g.strokeStyle=col;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
}
function poly(col,...p){
 g.fillStyle=col;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()
}
function arc(x,y,a,b,j,k,col,w=1){
 g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(a,b,j,k);g.stroke()
}
function grad(x,y,x1,y1,...colors){
 let q=g.createLinearGradient(x,y,x1,y1);
 colors.forEach((c,i)=>q.addColorStop(i/(colors.length-1),c));return q
}
function light(x,y,r,col){
 const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,col);d.addColorStop(1,col.slice(0,7)+'00');
 R(x-r,y-r,r*2,r*2,d)
}
function txt(x,y,s,col='#ffedbf',sz=10,align='center'){
 g.font='700 '+sz+'px Inter, sans-serif';g.textAlign=align;g.fillStyle=col;g.fillText(s,x,y)
}
const hash=n=>{let a=Math.sin(n*127.8+37.77)*43758;return a-Math.floor(a)};
const clock=()=>opts.less?0:time;
function skyline(){
 const t=clock();
 const h=night===0?266:night>=3?387:371;
 let w=Math.max(VW+65,h*2.04),start=cam-(w-VW)*(.1+.82*cam/(W*T));
 let top=night===1?cy*.69-35:cy*.18+(night===0?-45:night>=3?-102:-52);
 if(cy<0)top=cy-2;
 if(atlas.complete&&atlas.naturalWidth){
  g.drawImage(atlas,0,0,atlas.naturalWidth,atlas.naturalHeight/2-3,start,top,w,h);
  if(night===4)R(start,top,w,h,'#5a0a2238');
 }
 R(cam,cy,VW,VH,grad(0,top,0,top+h,'#0313210b','#08203333','#0710197d'));
 const horizon=night===0?188:night===1?364:317;
 // Further roofs and mist move more slowly than the playable platforms.
 for(let i=Math.floor(cam*.42/66)-1;i<Math.floor(cam*.42/66)+VW/66+2;i++){
  let x=i*66+cam*.58,y=horizon-65*hash(i+21);
  R(x,y,67,400,'#0b1b25db');
  poly('#0d1e28',x-2,y,x+9,y-11,x+53,y-11,x+68,y);
  R(x+36,y-18,6,12,'#0c1924');
  for(let j=0;j<12;j++){
   let a=x+7+j%4*15,b=y+8+Math.floor(j/4)*24;
   R(a,b,6,13,hash(18*i+j)>.78?'#f6ad5e98':'#143445');
   R(a,b+4,6,1,'#091829');
  }
  if(i%3===1)arc(x,y-17,x-38,y+24,x-100,y-10,'#081720',.9)
 }
 if(night===1||night>=3){
  if(night===1){
   for(let i=Math.floor(cam*.64/189)-1;i<Math.floor(cam*.64/189)+VW/189+2;i++){
    const x=i*189+cam*.36;
    arc(x,274,x+88,329,x+189,274,'#081621',1);
    line(x,274,x,384,'#10212c',3);line(x,273,x+24,273,'#12232c',2);
    line(x+11,274,x+11,287,'#13232d',2);
    R(x+5,287,13,3,'#e9c485');light(x+12,289,48,'#ffab5352');
    poly(grad(0,289,0,385,'#ffe2954f','#fbad5a16'),x+5,289,x+17,289,x+60,384,x-40,384)
   }
  }
  let y=horizon-33;
  for(let i=0;i<4;i++)oval(cam+((i*173+12*t)%950)-90,y+9*i,135,18,'#9cc6d20a');
  for(let i=0;i<4;i++){
   let x=cam+((VW+60)*hash(i+120)+t*25)%(VW+60)-30;
   const by=top+h*.27+4*Math.sin(i+t*2)+i*4,wing=Math.cos(t*10+i)*4;
   poly('#081520',x-7,by+wing,x-2,by-2,x,by,x+3,by-2,x+7,by+wing,x+2,by+1,x,by+3,x-2,by+1)
  }
 }
}
function sewer(){
 const t=clock(),w=381,y=209;
 R(cam,216,VW,180,'#0c272b');
 for(let i=Math.floor(cam*.63/w);i<=Math.floor((cam*.63+VW)/w);i++){
  let x=i*w+cam*.37;
  if(atlas.complete&&atlas.naturalWidth)g.drawImage(atlas,0,atlas.naturalHeight/2+3,atlas.naturalWidth,atlas.naturalHeight/2-3,x,y,w+.25,191);
  for(let j=0;j<4;j++){
   const xx=x+49+j*95;
   light(xx,249,41+Math.cos(t*7+j)*2,'#ffac432b');
   const dr=(t*1.1+hash(j+i*4))%1;
   line(xx-14,256+dr*dr*125,xx-14,259+dr*dr*125,'#b4e7f497',.6)
  }
 }
 R(cam,216,VW,168,grad(0,216,0,384,'#010c14b8','#0620302a','#06212e57','#06151b30'));
 for(let i=0;i<4;i++){
  let x=cam+(t*13+i*161)%(VW+220)-110;
  light(x,378,95,'#92cbb818')
 }
}
function clinic(){
 const t=clock();
 for(const [y,code] of [[48,'03'],[168,'02'],[288,'01']]){
  const flick=opts.less?false:(t*1.5+y)%9<.13;
  for(let i=Math.max(0,Math.floor((cam-264)/144));i<=Math.min(14,Math.floor((cam+VW-264)/144));i++){
   const x=264+i*144;
   R(x,y,145,96,grad(0,y,0,y+96,'#0e1a26','#3a5961','#4b6568','#192f3a'));
   R(x,y+59,145,36,'#243c47');R(x,y+58,145,2,'#94aca48c');
   for(let k=1;k<=12;k++)R(x+k*12,y+61,1,34,'#1a2933');
   R(x,y+90,144,6,'#0b1722');R(x+2,y+10,3,79,'#152e37');
   // Painted double doors with glass panels.
   R(x+10,y+27,41,69,'#13282e');R(x+12,y+29,37,66,'#285057');
   R(x+30,y+29,1,66,'#142c39');
   for(let j of [15,34]){
    R(x+j,y+35,12,20,'#0d212a');R(x+j,y+36,12,3,'#5d8487');R(x+j,y+80,11,8,'#45626a')
   }
   R(x+24,y+65,13,1.5,'#9bb1aa');R(x+17,y+17,27,8,'#152832');
   txt(x+30,y+23,code+' / '+String(i+1).padStart(2,'0'),'#c2dad1',5.4);
   R(x+62,y+20,67,33,'#152732');R(x+65,y+22,61,28,'#203f4e');
   for(let j=0;j<7;j++)R(x+65,y+23+j*3,61,1.2,'#415c65');
   R(x+94,y+22,2,28,'#0f2231');
   if(i%3!==1){
    for(let z of [68,114]){line(x+z,y+74,x+z,y+91,'#859697',2);C(x+z,y+92,3,'#0a1420')}
    R(x+62,y+73,58,4,'#17292f');R(x+64,y+69,55,4,'#adc1c0');
    poly('#6f9395',x+71,y+70,x+82,y+63,x+109,y+64,x+118,y+70,x+117,y+80,x+82,y+76);
    line(x+62,y+73,x+62,y+63,'#8a9d9f',2);
    line(x+123,y+90,x+123,y+42,'#89acb0',1.6);R(x+118,y+45,11,2,'#90a8ac');R(x+124,y+47,5,9,'#e8edcb88');
   }else{
    R(x+82,y+63,31,28,'#1c3442');R(x+84,y+65,27,22,'#516769');
    for(let j=0;j<3;j++)R(x+86,y+69+j*7,23,1,'#263941');
    R(x+81,y+53,13,9,'#091620');line(x+84,y+57,x+91,y+57,'#43ffd5',.7)
   }
   R(x+56,y+4,50,3,'#0a171b');
   if(!flick||i%3){
    R(x+57,y+7,48,2,'#d8fff3');light(x+81,y+8,51,'#abece56a');
    poly(grad(0,y,0,y+90,'#95ffea40','#afedfa08'),x+57,y+8,x+105,y+8,x+138,y+96,x+18,y+96)
   }
   if(i%4===0){C(x+7,y+22,2.8,'#ff644e');light(x+7,y+22,26,'#fa463780')}
  }
 }
}
function hq(){
 const x0=12*T,x1=111*T,dark=(S&&S.gens||0)>=3;
 for(const y of [48,168,288]){
  for(let i=Math.max(0,Math.floor((cam-x0)/144));;i++){
   const x=x0+i*144;if(x>cam+VW||x>=x1)break;const w=Math.min(144,x1-x);
   R(x,y,w,96,grad(0,y,0,y+96,'#0b1218','#1d2a30','#222e33','#0d161c'));
   R(x,y+62,w,34,'#141d22');R(x,y+61,w,2,'#5c6a6a80');
   for(let k=1;k<12&&k*12<w;k++)R(x+k*12,y+64,1,30,'#0c1418');
   if(i%3===0){
    for(let k=0;k<4;k++){const lx=x+12+k*14;R(lx,y+30,12,64,'#2a3a40');R(lx,y+30,12,1,'#7f9693');R(lx+3,y+36,6,1,'#0c1418');R(lx+3,y+40,6,1,'#0c1418');C(lx+9,y+60,1,'#b9c7c2')}
    R(x+80,y+40,40,3,'#3a2b22');for(let k=0;k<3;k++){R(x+84+k*12,y+22,3,18,'#4a4f55');R(x+84+k*12,y+20,3,3,'#8c949b')}
   }else if(i%3===1){
    R(x+16,y+16,62,42,'#3b2e22');R(x+18,y+18,58,38,'#c9b48a');
    for(let k=0;k<3;k++){const px=x+22+k*18;R(px,y+22,14,18,'#e8dcc0');C(px+7,y+28,4,'#2b2224');R(px+3,y+33,8,7,'#2b2224');C(px+5,y+27,.8,'#c3122f');C(px+9,y+27,.8,'#c3122f');line(px,y+22,px+14,y+40,'#a3102c',1)}
    txt(x+47,y+52,'LÝST EFTIR','#6b1020',6);
    R(x+100,y+18,4,28,'#a98b5c');R(x+94,y+25,16,4,'#a98b5c');
   }else{
    R(x+20,y+70,70,4,'#3a2b22');line(x+26,y+74,x+26,y+94,'#2a1f19',2);line(x+84,y+74,x+84,y+94,'#2a1f19',2);
    R(x+28,y+64,30,6,'#c8b98f');line(x+30,y+66,x+52,y+68,'#a3102c',.8);
    for(let k=0;k<4;k++)C(x+66+k*4,y+22+k*5,3,'#e9e2cc');line(x+66,y+16,x+80,y+40,'#6e5b3a',.8);
    R(x+100,y+26,26,34,'#0c1d2c');R(x+102,y+28,22,30,'#14324a');R(x+113,y+28,1,30,'#0c1d2c');R(x+102,y+42,22,1,'#0c1d2c')
   }
   R(x+40,y+4,60,3,'#2a2f3a');
   if(!dark){R(x+42,y+7,56,2,'#c9a6ff');light(x+70,y+9,46,'#a070ff40')}else R(x+42,y+7,56,2,'#3a3448')
  }
 }
}
function opera(){
 const x0=16*T,x1=125*T,t=clock();
 for(const [y,f] of [[48,2],[168,1],[288,0]]){
  for(let i=Math.max(0,Math.floor((cam-x0)/96));;i++){
   const x=x0+i*96;if(x>cam+VW||x>=x1)break;const w=Math.min(96,x1-x);
   R(x,y,w,96,grad(0,y,0,y+96,'#1a070c','#3a0f1a','#2c0b14','#12050a'));
   for(let k=0;k<6;k++)for(let m=0;m<4;m++)if((k+m)%2===0&&x+8+k*16<x1)poly('#4a1622',x+8+k*16,y+14+m*18,x+12+k*16,y+19+m*18,x+8+k*16,y+24+m*18,x+4+k*16,y+19+m*18);
   R(x,y+66,w,30,'#1c070c');R(x,y+65,w,2,'#c9a04a');R(x,y+70,w,1,'#7a5a28');
   R(x,y,6,96,'#3a2a12');R(x+1,y,2,96,'#e2c070');R(x-3,y+2,12,5,'#c9a04a');R(x-3,y+86,12,4,'#c9a04a');
   if(i%2===1&&x+48<x1){R(x+46,y+26,4,10,'#c9a04a');C(x+48,y+24,3,'#ffd98a');light(x+48,y+26,40,'#ffb85a40')}
   if(f===1&&i%3===0){R(x+12,y+40,72,4,'#c9a04a');for(let k=0;k<9;k++)R(x+14+k*8,y+44,3,22,'#8a6a2a')}
  }
 }
 // lobby chandelier and doors
 if(cam<45*T){const cx=28*T,cyy=290;line(cx,288,cx,300,'#8a6a2a',1.5);poly('#c9a04a',cx-20,cyy+10,cx+20,cyy+10,cx+12,cyy+20,cx-12,cyy+20);
  for(let k=-2;k<=2;k++){C(cx+k*9,cyy+8+Math.abs(k)*2,1.8,'#fff3c4');light(cx+k*9,cyy+8,14,'#ffd68a55')}light(cx,cyy+20,90,'#ffcf7a22')}
 // seat backs in the stalls and on the balcony
 for(const [a,b,y] of [[58,79,368],[77,88,248]])for(let c=a;c<=b;c++){const x=c*T;if(x<cam-30||x>cam+VW)continue;R(x+2,y,20,16,'#5a0f1e');R(x+2,y,20,3,'#8a1f30');R(x+4,y+16,2,4,'#2a0a10');R(x+18,y+16,2,4,'#2a0a10')}
 // the stage
 const s0=95*T,s1=117*T;if(cam+VW>s0&&cam<s1+40){
  R(s0,354,s1-s0,30,'#2a1a10');R(s0,354,s1-s0,3,'#c9a04a');for(let k=0;k<22;k++)R(s0+k*24,357,1,27,'#1a0f08');
  R(s0,288,s1-s0,66,grad(0,288,0,354,'#0a0306','#1b0a10'));
  const open=6+Math.sin(t*.4)*3;
  for(const [a,d] of [[s0,1],[s1,-1]])for(let k=0;k<5;k++){const xx=a+d*(k*14+open);R(Math.min(xx,xx+d*14),288,14,66,k%2?'#7a0f22':'#9a1a2e');R(Math.min(xx,xx+d*14)+6,288,2,66,'#5a0a18')}
  poly('#b3162e',s0,288,s1,288,s1,300,(s0+s1)/2,306,s0,300);R(s0,288,s1-s0,3,'#e2c070');
  const sx=(s0+s1)/2+Math.sin(t*.6)*40;poly(grad(0,290,0,354,'#fff3c450','#fff3c408'),sx-6,290,sx+6,290,sx+34,354,sx-34,354);oval(sx,354,34,3,'#fff3c430');
  for(let k=0;k<3;k++){const nx=(s0+s1)/2-40+k*40,ny=320-((t*14+k*20)%40);txt(nx+Math.sin(t*2+k)*6,ny,'♪','#ffe2a088',10)}
 }
 // the royal box on the top floor
 const bx=110*T;if(cam+VW>bx-20&&cam<bx+200){R(bx,52,7*T,6,'#c9a04a');for(const k of [0,7*T-8])R(bx+k,52,8,92,'#7a0f22');poly('#c9a04a',bx+3.5*T-8,48,bx+3.5*T,40,bx+3.5*T+8,48);C(bx+3.5*T,44,2,'#ff3b55');R(bx+12,122,7*T-24,4,'#c9a04a');for(let k=0;k<12;k++)R(bx+14+k*12,126,3,18,'#8a6a2a')}
}
function crypt(){
 const t=clock(),a=Math.max(0,Math.floor(cam/192)-1);
 R(cam-10,cy-10,VW+20,VH+20,grad(0,0,0,432,'#0d0a0c','#1a1416','#120e10'));
 for(let i=a;;i++){const x=i*192;if(x>cam+VW+10)break;
  for(let r=0;r<16;r++)for(let c=0;c<8;c++){const z=hash(i*97+r*13+c);R(x+c*24+(r%2)*12,48+r*22,23,21,z>.5?'#1c1719':'#18131560')}
  for(const yy of [96,250]){if(i>=60/8&&i<=80/8&&yy===250)continue;
   poly('#0a0708',x+40,yy+70,x+40,yy+20,x+96,yy-14,x+152,yy+20,x+152,yy+70);R(x+44,yy+70,104,4,'#2a2224');
   for(let k=0;k<3;k++){const sx=x+64+k*32,sy=yy+56;C(sx,sy,7,'#cfc6b4');R(sx-5,sy+3,10,5,'#cfc6b4');C(sx-2.5,sy-1,1.8,'#0a0708');C(sx+2.5,sy-1,1.8,'#0a0708');R(sx-1,sy+3,2,2,'#0a0708')}
   const cx=x+96,fl=Math.sin(t*9+i)*1.2;R(cx-2,yy+8,4,10,'#e9dcc0');poly('#ffd27a',cx-2.5,yy+8,cx+fl,yy-2,cx+2.5,yy+8);light(cx,yy+4,48,'#ffb35a44')}
  line(x+180,48,x+180,90+hash(i)*40,'#3a3034',1.5)
 }
 if(cam+VW>60*T&&cam<81*T){R(61*T,384,20*T,48,grad(0,384,0,432,'#020104','#000'));for(let k=0;k<20;k++)R(61*T+k*24+Math.sin(t*2+k)*4,410+hash(k)*14,14,.8,'#5a2a3a55')}
}
function clockFace(){
 const x=145.5*T+12,y=6*T,t=clock();if(cam+VW<x-80||cam>x+80)return;
 R(142*T,3*T-4,8*T,4,'#5a4a38');poly('#1a2430',142*T-6,3*T-4,146*T,-60,150*T+6,3*T-4);line(146*T,-60,146*T,-90,'#5a4a38',2);
 C(x,y,40,'#2a2218');C(x,y,36,'#e8dcb8');light(x,y,70,'#ffe6a033');
 for(let k=0;k<12;k++){const a=k/12*TAU;R(x+Math.cos(a)*30-1.5,y+Math.sin(a)*30-1.5,3,3,'#2a2218')}
 const h=-Math.PI/2+(.5+t*.002)%1*TAU,m=-Math.PI/2+(t*.03)%1*TAU;
 line(x,y,x+Math.cos(h)*17,y+Math.sin(h)*17,'#1a1410',3);line(x,y,x+Math.cos(m)*27,y+Math.sin(m)*27,'#1a1410',2);C(x,y,2.5,'#1a1410');
 for(const yy of [10*T,13*T])for(const xx of [143.5*T,147.5*T]){R(xx-6,yy-10,12,20,'#0a0f16');poly('#0a0f16',xx-6,yy-10,xx,yy-17,xx+6,yy-10);R(xx-4,yy-8,8,16,'#ffcf7a55')}
}
function windowPane(x,y,lit){
 R(x-1,y+1,14,19,'#0e151b');R(x,y+4,12,14,lit?'#8f5738':'#102635');
 if(lit){R(x,y+5,12,11,grad(x,y+4,x,y+17,'#f5c989','#995639'));light(x+6,y+10,22,'#ff904725')}
 R(x+5,y+2,1.7,15,'#0d1c26');R(x,y+9,12,1.3,'#0b1924');
 R(x-2,y+18,16,1.5,'#304553')
}
function tiles(){
 const a=Math.max(0,Math.floor(cam/T)),b=Math.min(W-1,Math.floor((cam+VW)/T));
 const t=clock();
 for(let j=Math.max(0,Math.floor(cy/T));j<=Math.min(17,Math.floor((cy+VH)/T));j++){
  const y=j*T;
  for(let i=a;i<=b;i++){
   const type=map[j][i],x=i*T;
   if(type==='#'){
    if(brk.has(i+','+j)){
     R(x,y,24,24.2,'#2c2422');for(let v=0;v<4;v++)for(let u=0;u<2;u++)R(x+1+u*12-(v%2)*6,y+1+v*6,11,5,v%2?'#4a3a33':'#3f322c');
     line(x+5,y+2,x+11,y+10,'#ff6a3a',1.1);line(x+11,y+10,x+8,y+16,'#ff6a3a',1.1);line(x+8,y+16,x+15,y+23,'#ff6a3a',1.1);line(x+11,y+10,x+19,y+8,'#ff8a5a',.7);
     if(stage>=6)light(x+11,y+12,16,'#ff5a2a30');
     if(!brk.has(i+','+(j-1))&&stage>=6&&Math.abs(P.x-x-12)<90&&Math.abs(P.y-y)<110)label(x+12,y-8,'⚡ BRJÓTA','#ffb38a',8);
     continue
    }
    if(bars.has(i+','+j)){
     for(let k=2;k<24;k+=6){R(x+k,y,2.5,24.2,'#2a2a30');R(x+k,y,1,24.2,'#c9a04a')}
     R(x,y+4,24,2,'#c9a04a');R(x,y+18,24,2,'#8a6a2a');
     if(!bars.has(i+','+(j-1))){R(x,y,24,3,'#c9a04a');for(let k=3;k<24;k+=6)poly('#e2c070',x+k-2,y,x+k+.5,y-5,x+k+3,y)}
     if(bars.has(i+','+(j-1))&&!bars.has(i+','+(j-2))){R(x+8,y+8,8,8,'#e2c070');C(x+12,y+11,1.4,'#2a1a10');R(x+11.5,y+11,1,3,'#2a1a10')}
     continue
    }
    if(night===9&&j===16&&i>=118){R(x,y,24.2,8,'#5a3e2a');R(x,y,24.2,1.5,'#a37a52');R(x+11,y+1,1,7,'#3a281a');R(x,y+8,24.2,2,'#2a1c12');if(i%3===0){R(x+9,y+10,6,40,'#3a281a');R(x+9,y+10,2,40,'#5a3e2a')}continue}
    const top=j>0&&map[j-1][i]!=='#',under=!night&&j>=8,med=night===2&&i>9||night===5&&i>11&&i<111||night===6&&i>14&&i<126||night===8,road=j>=16;
    const left=tileT(i-1,j)!=='#',right=tileT(i+1,j)!=='#';
    const z=hash(i*61+j);
    R(x-.2,y-.2,24.5,24.5,med?'#101d28':under?'#09181c':road?'#091421':'#0a1019');
    if(!road&&!med){
     for(let v=0;v<4;v++){
      const row=y+v*6,cut=v%2===1?9:18;
      const c=under?['#172d31','#14252a','#13262e','#192e32']:['#172735','#16232c','#1e2730','#16212a'];
      R(x+.3,row+.3,cut-.6,5.1,c[Math.floor(hash(v+j*35+i*7)*4)]);
      R(x+cut,row+.3,24-cut-.4,5.1,c[Math.floor(hash(v-i+j)*4)])
     }
     if(!under&&!top&&i%2===0&&j%2&&!left&&!right)windowPane(x+5,y+2,z>.67);
     if(!top&&i%5===0){R(x+1,y,3,24.2,'#08121d');R(x+1,y,1,24.2,'#30414e');R(x,y+6,5,2,'#111b25')}
    }
    if(med){R(x,y+20,24.2,4,'#23313f');R(x,y+9,23,1,'#233541');R(x+3,y+15,4,2,'#314854')}
    if(top){
     R(x,y,24,6,under?'#254245':'#354254');R(x,y,24,1.6,under?'#82bcaf':med?'#9fbdb9':'#87a4ad');
     R(x+2,y+1,6+z*13,.7,'#cff0fb9c');R(x,y+6,24,3,'#010b12');
     if(z>.84)R(x+14,y+3,6,1,'#060e16');
     if(!med&&!under&&z>.44){R(x+8,y+7,2,z*7,'#080e18')}
    }
    if(left||right){
     const edge=left?x:x+20;
     R(edge,y,4,24,left?'#324e56':'#29404a');R(edge,y+4,4,1,'#081421');R(edge,y+15,4,1,'#081421');
     if(!med&&j<16&&i!==0&&i!==W-1){line(edge+.8,y+14,edge+2,y+11,'#fbc483',.8);line(edge+2,y+11,edge+3.3,y+14,'#fbc483',.8)}
    }
    if(!night&&j===8&&i<52){
     R(x,y+16,24,5,'#080e15');R(x,y+16,24,1,'#375962');
     if(i%6===3){R(x+3,y+12,4,12,'#524637');line(x+5,y+22,x+5,y+39,'#181b18',1.2);C(x+5,y+40,1.4,'#85d3ce')}
    }
   }else if(type==='-'){
    R(x,y,T,4,'#788a91');R(x,y,T,1,'#cdded9');for(let i=0;i<5;i++)line(x+5*i,y+4,x+4+5*i,y+10,'#495761',1.4);R(x,y+10,24,2,'#172530')
   }else if(type==='H'){
    R(x,y,24,24.2,'#0a1b28bb');
    for(let j of [4,18]){R(x+j,y,3,24.4,'#c19155');R(x+j,y,1,24.4,'#ffe3a0')}
    for(let j=1;j<24;j+=6){R(x+5,y+j,14,2,'#e7b266');R(x+6,y+j,12,.7,'#fce0ac')}
   }
  }
 }
 if(night&&night!==2){
  for(let i=a;i<=b;i++){
   const top=map.findIndex(row=>row[i]==='#')*T,x=i*24;
   if(top<=0||top>=384)continue;
   R(x,top+7,24.2,376-top,grad(0,top,0,385,'#00041405','#080e1f33','#030b19c0'));
   if(i%7===3&&top<288){
    line(x,top+4,x,378,'#060f1a',3);line(x+1,top+4,x+1,379,'#48535a99',1);
    for(let k=top+27;k<381;k+=44)R(x-2,k,5,1,'#876147');
   }
  }
 }
 if(!night){
  // The culvert and the shaft have their own depth, drips and distant reflections.
  const xx=22*T;
  R(xx,327,216,29,grad(0,327,0,356,'#09151b00','#090f13ee'));
  R(xx,356,216,4,'#1b2c31');R(xx,360,216,10,grad(0,360,0,370,'#030711c2','#070e1500'));
  if(cam+VW>1210){
   R(1248,192,48,192,grad(0,192,0,384,'#8ad2da4d','#47928c38','#0110240a'));
   for(let j=0;j<4;j++){const h=351-j*39-(t*14)%39;
    line(1266,h,1272,h-6,'#f9d9a3',1.4);line(1272,h-6,1278,h,'#f9d9a3',1.4)}
  }
 }
 if(!night||night===1||night>=3){
  const y=392;
  R(cam,y,VW,160,grad(0,y,0,y+62,'#112c37','#051119','#050b10'));
  for(let i=0;i<130;i++){
   let x=cam+hash(i)*VW,y=393+hash(i+78)**2*55;
   R(x+Math.sin(t*3+i)*3,y,hash(i+43)*19+.4,.68,i%8?'#87cee72e':'#f8a86547')
  }
  if(night===1||night>=3){
   for(let i=0;i<8;i++){
    let x=cam+i*110-(cam*.48%110),c=i%2?'#ff965f44':'#76d8ef38';
    for(let k=0;k<14;k++)R(x+Math.cos(k*.7+t*4)*9-9,394+k*1.8,9+hash(i+k)*19,.7,c)
   }
  }
  if(!night)for(let i=0;i<7;i++){
   const xx=cam+49+(i-1)*95.3-(cam*.63%95.3);
   for(let k=0;k<12;k++)R(xx+Math.sin(t*3+k+i)*6-4,394+k*1.8,3+hash(k+i)*9,.65,'#f79d4b70')
  }
 }
}
function town(){
 // Railings, chimneys, a distant tram wire and illuminated street signs.
 if(night===2||night===8)return;
 let start=Math.floor(cam/24),stop=Math.floor((cam+VW)/24)+1;
 for(let i=start;i<=stop&&i<W;i++){
  let y=map.findIndex(r=>r[i]==='#')*24,x=i*24;
  if(y<=0||y>=384)continue;
  if(i%8<4){
   for(let d=1;d<24;d+=6)line(x+d,y-12,x+d,y,'#081b24',1.3);
   R(x,y-11,24,1.5,'#0a1920');R(x,y-3,24,1,'#0c1b26')
  }
  if(i%13===5){
   R(x+1,y-17,14,17,'#1a2931');R(x-1,y-21,18,4,'#0e1b28');R(x+2,y-17,2,16,'#35424c');
   for(let j=0;j<6;j++){const s=(clock()*.28+j/6)%1;oval(x+9-s*25,y-22-37*s,4+s*11,7+s*4,'#acc7c513')}
  }
 }
 if(night===1||night>=3&&night!==5&&night!==6){
  const signs=['HÓTEL','BÍÓ','BAR','OPIÐ'];
  for(let i=0;i<4;i++){
   const x=night===1?[391,739,1170,1880][i]:[135,529,1190,1740][i];
   if(x<cam-50||x>cam+VW+50)continue;
   const y=map.findIndex(r=>r[Math.floor(x/T)]==='#')*T-53;
   const col=i%2?'#46ecdf':'#ff5861';
   R(x-14,y+10,2,43,'#091321');R(x+12,y+10,2,43,'#091321');
   R(x-26,y-8,52,19,'#081217');R(x-25,y+8,50,1,col);
   if(opts.less||Math.sin(time*5+i)<.99){
    light(x,y,36,col+'52');txt(x,y+5,signs[i],col,11)
   }
  }
 }
}
function memoryLight(){
 if(memory.taken)return;
 const t=clock(),x=memory.x,y=memory.y-5+Math.sin(t*3)*2;
 light(x,y,33,'#51f9ff99');light(x,y,15,'#b1fff4ad');
 poly('#caffef',x,y-10,x+6,y,x,y+10,x-6,y);
 poly('#278fc1',x,y-7,x,y+7,x+4,y);
 poly('#5be0f0',x,y-7,x,y+7,x-4,y);
 for(let i=0;i<5;i++)C(x+10*Math.sin(t+i*1.26),y+6*Math.cos(t+i*1.26),.85,'#b8fcff');
 if(Math.abs(P.x-x)<74&&Math.abs(P.y-y)<46)label(x,y-17,'MINNING','#a1f4f1',8)
}
function prop(e){
 const x=e.x,y=e.y;
 if(e.k==='lamp'){
  R(x-3,y-96,5,96,'#0d1920');R(x-2,y-96,1,96,'#55616a');R(x-5,y-17,9,17,'#132029');
  arc(x,y-87,x+5,y-110,x+18,y-99,'#091525',3);
  poly('#192634',x+11,y-95,x+17,y-101,x+24,y-95);
  R(x+12,y-95,11,2,'#fff1bc');
  light(x+17,y-94,37,'#ffc56399');
  poly(grad(0,y-94,0,y,'#ffce843e','#ffce841f'),x+12,y-94,x+23,y-94,x+61,y,x-47,y);
  oval(x+10,y-1,48,2,'#ffce8455')
 }else if(e.k==='grave'){
  R(x-12,y-4,24,4,'#181f29');C(x,y-20,9,'#384550');R(x-9,y-20,18,16,'#34444f');
  R(x-1,y-25,2,14,'#0f1e29');R(x-5,y-21,10,2,'#0f1e29')
 }else if(e.k==='hide'){
  R(x-16,y-21,32,19,grad(x-16,y,x+16,y,'#123136','#346066','#142f34'));
  for(let i=-12;i<16;i+=6)R(x+i,y-19,2,15,'#122b3099');
  for(const a of [-12,12])C(x+a,y-2,2.8,'#081017');
  const on=P.hidden&&Math.abs(P.x-x)<23&&P.y===y;
  R(x-18,y-25-(on?3:0),36,5,'#0e2027');R(x-18,y-25-(on?3:0),36,1.5,'#88a9a3');
  R(x-5,y-16,10,6,'#dfd49c');R(x-3,y-14,6,1,'#99743b');
  if(on){C(x-4,y-21,1.3,'#ff4936');C(x+4,y-21,1.3,'#ff4936')}
  else if(Math.abs(x-P.x)<56&&Math.abs(P.y-y)<6)label(x,y-44,'↓ FELA','#92ecdd',8)
 }else if(e.k==='exit'){
  const open=goalsDone.every(Boolean),col=open?'#81ffd0':'#ed9872';
  poly('#08141c',x-22,y,x-22,y-44,x,y-62,x+22,y-44,x+22,y);
  line(x-23,y-44,x,y-62,'#96836d',2);line(x,y-62,x+23,y-44,'#96836d',2);
  R(x-14,y-42,28,42,'#475459');R(x-12,y-40,24,40,open?'#7df2ca':'#301a20');
  if(open){light(x,y-16,55,'#7bffc77f');poly('#12272c',x-11,y-40,x+1,y-35,x+1,y,x-11,y)}
  else for(let i=0;i<3;i++)R(x-11,y-9-10*i,22,2,'#693531');
  C(x,y-49,2,col);C(x+7,y-18,1.8,col);label(x,y-71,open?'SKJÓL':'LÆST',col,9)
 }else if(e.k==='bag'){
  const b=y-11+Math.sin(clock()*3+x)*1.5;light(x,b,29,'#ff2b4d99');
  R(x-7,b-9,14,18,'#f4ede0');R(x-6,b-7,12,15,'#b51137');R(x-1,b-5,2,10,'#fff6ec');R(x-4,b-1,8,2,'#fff6ec');
  R(x-2,b-12,4,3,'#b0c6d0');arc(x+2,b+9,x+12,b+15,x+12,b+4,'#bf282a',1)
 }else if(e.k==='uv'){
  const on=uvOn(e);R(x-9,y,18,5,'#2a2f3a');R(x-7,y+5,14,3,on?'#e2c9ff':'#4a3f5e');
  if(on){poly(grad(0,y+8,0,y+150,'#b37bff90','#b37bff06'),x-6,y+8,x+6,y+8,x+82,y+150,x-82,y+150);light(x,y+8,22,'#c9a0ffb0')}
 }else if(e.k==='gen'){
  const p=(clock()*3)%1;R(x-11,y-30,22,30,'#39424a');R(x-11,y-30,22,2,'#8a979c');R(x-8,y-26,16,10,'#121a20');R(x-7,y-25,14*p,8,'#9b6bff');
  C(x+5,y-8,2.5,'#ff4949');C(x-3,y-8,2.5,'#ffd06b');line(x,y-30,x,y-62,'#1b2228',2);light(x,y-21,28,'#9b6bff66');
  if(Math.abs(P.x-x)<80&&Math.abs(P.y-y)<40)label(x,y-40,'⚡ RAFALL','#d7b8ff',8)
 }else if(e.k==='file'){
  const b=y-7+Math.sin(clock()*3)*1.5;light(x,b,26,'#ffd38a88');R(x-8,b-6,16,11,'#c9a35a');R(x-8,b-8,7,2,'#c9a35a');R(x-4,b-3,8,4,'#8b1a1a')
 }else if(e.k==='zero'){
  const t=clock(),b=Math.sin(t*1.3)*1.2;light(x,y-30,60,'#b3122f44');oval(x,y,14,2,'#000a');
  poly('#0b0710',x-4,y-44+b,x+4,y-44+b,x+15,y,x-15,y);poly('#1a0d16',x-3,y-40+b,x+3,y-40+b,x+8,y-4,x-8,y-4);
  poly('#5a0a1e',x-12,y-42+b,x-6,y-52+b,x-2,y-40+b);poly('#5a0a1e',x+12,y-42+b,x+6,y-52+b,x+2,y-40+b);
  C(x,y-46+b,4.6,'#e8e2dc');R(x-4,y-52+b,8,3,'#d8d2cc');C(x-1.6,y-46+b,1,'#ff2140');C(x+1.6,y-46+b,1,'#ff2140');light(x,y-46+b,10,'#ff214066');
  if(Math.abs(P.x-x)<140&&Math.abs(P.y-y)<60&&!S.zero)label(x,y-62,'???','#ff8a9a',9)
 }else if(e.k==='spot'){
  const a=spotAng(e),ox=x,oy=y-18;
  poly(grad(ox,oy,ox+Math.cos(a)*340,oy+Math.sin(a)*340,'#d6b8ffaa','#b37bff00'),ox,oy,ox+Math.cos(a-.1)*340,oy+Math.sin(a-.1)*340,ox+Math.cos(a+.1)*340,oy+Math.sin(a+.1)*340);
  R(x-10,y-8,20,8,'#2a2f3a');line(x-6,y-8,x-2,y-16,'#3a404a',3);line(x+6,y-8,x+2,y-16,'#3a404a',3);
  g.save();g.translate(ox,oy);g.rotate(a);R(-6,-8,16,16,'#3a404a');R(10,-8,3,16,'#f3e6ff');g.restore();light(ox,oy,24,'#c9a0ffaa');
  if(Math.abs(P.x-x)<90&&Math.abs(P.y-y)<70)label(x,y-34,'BÍTA / ÞJÓTA','#e2c9ff',8)
 }else if(e.k==='fire'){
  const on=fireOn(e),ph=(time+e.x*.007)%3.2,warn=!on&&ph>2.7,t=clock();
  poly('#3a2a1a',x-10,y-14,x+10,y-14,x+6,y-6,x-6,y-6);R(x-2,y-6,4,6,'#2a1e14');R(x-8,y-1,16,2,'#2a1e14');
  if(on){for(let k=0;k<5;k++){const w=9-k*1.4+Math.sin(t*20+k)*1.5,h=y-14-k*17;poly(k<2?'#ffd25a':'#ff7a2a',x-w,h,x,h-26-Math.sin(t*15+k)*5,x+w,h)}light(x,y-50,60,'#ff8a3a88')}
  else{C(x,y-15,warn?4:2.5,warn?'#ffb35a':'#ff6a2a');light(x,y-16,warn?26:14,'#ff7a2a66')}
 }else if(e.k==='page'){
  const b=y-8+Math.sin(clock()*2.5+x)*2;light(x,b,30,'#ffe2a088');g.save();g.translate(x,b);g.rotate(Math.sin(clock()*1.7+x)*.15);R(-7,-9,14,17,'#e8d8b0');for(let k=0;k<4;k++)R(-5,-6+k*3.5,10,.8,'#6a4a2a');R(-7,6,14,2,'#8b1a1a');g.restore()
 }else if(e.k==='cam'){
  const color=e.cd>0?'#ff3854':'#f8aa80';
  const a=e.a||1.57;
  g.save();g.translate(x,y);g.rotate(a-Math.PI/2);
  poly(grad(0,6,0,100,color+'42',color+'0a'),0,6,-30,96,30,96);
  R(-8,1,16,7,'#b8bfb1');R(-5,6,10,4,'#17252a');
  C(0,8,2,color);light(0,9,12,color+'d0');g.restore()
 }
}
function cone(e){
 let x=e.x,y=e.y,uv=e.k==='hunter',c=uv?'#b993ff':e.chaseT>0?'#ff7055':'#ffefb2';
 if(uv&&!lampOn(e)||e.dead||!uv&&e.state!=='walk')return;
 g.save();g.translate(x,y-(uv?32:28));g.scale(e.face,1);
 const d=uv?220:180,h=uv?84:32;
 poly(grad(14,0,d,0,c+(uv?'b0':'54'),c+(uv?'61':'2a'),c+'0c'),14,-2,d,-h,d,h,14,2);
 light(16,0,uv?40:24,c+'9a');g.restore()
}
function fangEye(x,y){
 light(x,y,5,'#ff2235ba');C(x,y,1.4,'#fc1225');C(x+.4,y-.4,.65,'#fff1b5')
}
function rat(ph,hero=false,big=false){
 const a=Math.sin(ph),color=hero?'#ded7c5':big?'#422b37':'#948e8c',pale=hero?'#fffde6':big?'#80576b':'#cec1b0';
 const tip=2.5*Math.sin(time*4)+a*.8;
 arc(-8,-5,-13,0,-19,-3,hero?'#db7770':'#7f6367',1.35);
 arc(-19,-3,-22,-6+tip,-26,-4+tip,hero?'#f99d89':'#8c6f6c',.85);
 for(let j of [-5,6]){
  const z=(j<0?1:-1)*a;
  line(j,-6,j+3*z,-1,hero?'#c8b5a8':'#776763',2);line(j+3*z,-1,j+3*z+3,-.8,'#eead94',1)
 }
 g.save();g.translate(0,-Math.abs(a)*.7);
 const fur=grad(0,-12,0,-1,pale,color,hero?'#9e786a':big?'#321f34':'#685658');
 oval(-2,-7,9,5.7,fur,-.13);oval(-5,-6,5.4,4.7,fur);
 poly(color,1,-11,7,-12,11,-9,15,-6,11,-4,6,-4,2,-3);
 arc(-10,-7,-8,-14,3,-11,pale,1.35);line(7,-11,13,-7,pale,.95);
 for(let i=0;i<6;i++){
  const dx=-8+i*1.65;
  line(dx,-9+hash(i)*2,dx+1.25,-10+hash(i)*2,hero?'#ffffff82':'#f2dcc871',.45)
 }
 arc(-9,-4,-7,-9,-4,-6,hero?'#af9885':'#675760',.52);
 oval(5,-12,2.8,3.3,pale,-.45);C(5,-12,1.7,hero?'#db978e':'#8d6e6b');
 line(7,-6.6,10,-5.9,hero?'#d8ab92':'#95776f',.5);
 if(hero||big)fangEye(10,-8.6);else C(10,-8.6,1.25,'#191a20');
 C(14.7,-6.2,.95,'#ac5c5b');
 line(11,-6,16,-8,pale,.4);line(11,-5.9,17,-5,pale,.4);
 if(hero||big)poly('#fffde8',10,-4.5,12,-4.7,11,-2);
 g.restore()
}
function animal(e){
 const x=e.x,y=e.y,ph=e.anim*(e.chaseT>0?1.5:1),a=Math.sin(ph);
 g.save();g.translate(x,y);g.scale(e.face,1);
 if(e.c==='r'||e.c==='R'){
  let s=e.c==='r'?.82:1.19;g.scale(s,s);rat(ph,false,s>1)
 }else if(e.c==='f'){
  line(-2,-5,-2,0,'#eea97b');line(2,-5,2,0,'#eea97b');
  poly('#667487',-6,-8,-14,-7,-6,-3,2,-3);
  oval(0,-6,8,5.4,'#8394a3');oval(-2,-7,6,3.5,'#b6bfcd',-.28);
  oval(5,-10,3.8,5,'#38636d');C(6,-14+a,3.4,'#abc0c7');C(7,-14+a,.9,'#151727');poly('#f7b758',9,-14+a,13,-13+a,9,-12+a)
 }else{
  const dog=e.c==='d',fur=dog?'#372938':'#b5612c',rim=dog?'#b48264':'#ffd782';
  if(dog)g.scale(1.28,1.28);
  arc(-10,-11,-19,-13,-18,-20+a*3,fur,3);
  arc(-18,-20+a*3,-19,-22+a*3,-23,-20+a*3,rim,1.6);
  for(let i=0;i<4;i++){
   let x1=[-8,-5,5,9][i],d=3*Math.sin(ph+(i%2?Math.PI:0)+(i>1?Math.PI:0));
   line(x1,-10,x1+d,-2,fur,3);line(x1+d,-1,x1+d+2,-1,rim,1.65)
  }
  oval(0,-11,12,6.5,fur,.06);arc(-11,-12,-7,-19,8,-15,rim,1.2);
  poly(fur,5,-13,5,-25,10,-20,16,-25,17,-12,12,-9);
  oval(11,-15,6.2,5.6,fur);
  if(dog){R(12,-16,10,5,'#875846');R(19,-17,3,3,'#120f17');line(6,-19,11,-10,'#be3446',2)}
  line(7,-20,14,-19,rim,.6);
 line(10,-19,10,-17,'#441a16',.9);
 line(12,-19,12,-17,'#441a16',.9);
 line(10,-12,5,-13,'#ffd8ae',.4);line(13,-12,19,-14,'#ffd8ae',.4);
 for(let j of [8,14]){C(j,-16,1.4,dog?'#ff775d':'#e9ff9c');C(j+.5,-16,.6,'#152534')}
  poly('#fff0bc',11,-13,15,-13,14,-9,13,-12,12,-10);
  arc(7,-10,12,-8,14,-11,'#f2c497',.8);
  for(let j=-6;j<4;j+=4)line(j,-16,j+2,-13,'#612e20',1)
 }
 g.restore()
}
function feral(ph){
 const sw=Math.sin(ph),lift=Math.abs(sw)*1.6;
 for(let i of [-1,1]){
  const dx=sw*i*5,c=i>0?'#958797':'#524a5a';
  line(-7,-9,-10+dx,-4,c,3.5);line(-10+dx,-4,-10+dx-i*3,-1,c,2.6);
  line(4,-13,7+dx,-7,c,3.5);line(7+dx,-7,9+dx,-1,c,2.3);line(9+dx,-1,12+dx,-1,'#ffe5ca',1.2)
 }
 g.save();g.translate(0,-lift);
 poly('#554e66',-16,-5,-8,-15,-11,-21,-4,-17,-3,-23,0,-19,4,-24,7,-16,13,-14,10,-9,2,-6,-6,-7);
 arc(-13,-8,-5,-21,6,-15,'#a996a3',1.6);
 poly('#b0a3a0',5,-10,3,-22,8,-19,14,-18,18,-11,11,-8);
 poly('#2a1323',10,-11,18,-11,14,-8);
 poly('#fff7de',11,-11,13,-11,12,-7);
 fangEye(13,-14);g.restore()
}
// Skeleton gait: separate hips, planted feet, swinging arms and windblown coat.
function figure(e,hero=false){
 const x=e.x,y=e.y,kind=e.k,hat=kind==='hunter',guard=kind==='cop',mask=kind==='pest';
 if(!hero&&(e.dead||e.state==='faint'||kind==='sleeper')){
  if(e.dead)oval(x,y,23,2.7,'#6e0a21');
  if(kind==='sleeper'&&e.state==='sleep'){R(x-25,y-8,48,8,'#a17d50');txt(x+14,y-21+Math.sin(clock()*2),'Z','#e9f4eb',9)}
  oval(x-4,y-6,16,6,'#475369');C(x+12,y-6,5.7,'#d49a74');R(x+9,y-12,9,3,'#241e25');line(x-19,y-2,x-27,y-2,'#121827',3);return
 }
 let ph=e.anim*(hero?1.6:1.17),run=hero?(P.climb||P.ladder||Math.abs(P.vx)>2?1:0):e.stun>0||e.state==='bitten'?.04:.74;
 const stride=Math.sin(ph)*run,climbing=hero&&(P.climb||P.ladder),jump=hero&&!P.ground&&!climbing;
 const lean=hero?(P.feed?.45:P.dash>0?.53:climbing?.18:stage===3?.32:run*.16):e.state==='bitten'?-.24:0;
 const gala=e.gala,door=kind==='door',gz=hash(Math.floor(e.home||0));
 const coat=hero?'#191928':door?'#3a1a14':gala?['#5a1730','#1d2238','#2d3b2a','#151518'][Math.floor(gz*4)]:guard?'#19365b':hat?(e.c==='u'?'#1d2a36':'#3c2631'):mask?'#b08a36':'#4a6370';
 const edge=hero?'#bd3a4b':door||gala?'#d9b35a':guard?'#708fb3':hat?'#cc9366':mask?'#f9d06b':'#95b4b1';
 const skin=hero?'#dfdcd5':'#d7a07a',t=clock();
 g.save();g.translate(x,y);g.scale(e.face,1);
 if(hat)g.scale(1.08,1.08);
 for(let d of [-1,1]){
  const sw=stride*d,foot=jump?d*7:climbing?6:d*2+sw*8;
  const up=jump?(d===1?8:2):climbing?5+sw*4:Math.max(0,d*Math.cos(ph)*run)*4;
  const knee=(foot+d*2)*.52+2.3+up*.58,leg=d===1?'#243040':'#0b1420';
  line(1,-18,knee,-10-up*.6,leg,5.2);line(knee,-10-up*.6,foot,-2.2-up,leg,4.2);
  line(foot-1,-1.6-up,foot+3,-1.6-up,'#080f17',3);line(foot+2,-3-up,foot+4,-2-up,'#8b745f',.8)
 }
 g.translate(0,-17.5-Math.abs(stride)*1.2);g.rotate(lean);
 if(hero||hat){
  const length=(stage>=4||hat?18:9)+run*8+(e.dash>0?14:0),wave=2*Math.sin(t*6+ph*.3);
  const hem=hero?'#b4203a':'#7c5547';
  poly(hem,-4,-16,-length-4,9+wave,-15,9,-length,13+wave,4,7,7,-16);
  poly('#101524',-6,-16,-length,6+wave,-12,7,-length+3,10+wave,1,5,3,-13);
  line(-length,6+wave,-7,-16,edge,1)
 }
 poly(coat,-6,-16,2,-19,7,-14,5,0,7,5,-7,4,-5,-6);
 line(-6,-13,-5,1,edge,.85);
 if(hero||hat){
  poly(edge,-7,-12,-10,-22,0,-16,8,-19,4,-11);
  poly(coat,-6,-17,3,-11,5,-2,-5,-8);C(4,-12,1.3,'#ffdc9d')
 }
 R(-5,-3,11,2,'#0d1019');R(1,-3,2,2,'#c69254');
 const gy=climbing?-17-stride*6:guard||hat||mask?-12:hero&&P.feed?-13:0;
 let hand=climbing?10:guard||hat||mask||hero&&P.feed?13:-stride*8+3;
 line(-2,-12,hand*.38-2,gy*.46-5,coat,4.5);line(hand*.38-2,gy*.46-5,hand,gy,coat,3.8);C(hand,gy,1.6,skin);
 if(guard||hat||mask){R(10,-14,8,4,'#101820');R(16,-14,2,4,mask?'#888':hat&&!lampOn(e)?'#524473':'#fcf3f5')}
 if(mask){R(-10,-14,5,14,'#767f81');R(-10,-9,5,3,'#fcea8f')}
 // Profile, hair and silhouette.
 poly(skin,-4,-23,4,-24,5,-21,7,-18,5,-18,4,-15,0,-15,-4,-18);
 if(!mask){
  poly(hero?'#14141c':'#302126',-6,-21,-9,-24,-4,-24,-6,-27,1,-26,6,-28,7,-24,5,-21,3,-23,1,-20,-2,-21,-3,-16,-6,-18);
  if(hero){line(-7,-24,0,-26,'#a46961',.8);fangEye(4.5,-20)}
  else C(4,-20,.85,'#101a21')
 }else{C(0,-21,6.3,coat);R(0,-22,7,4,'#1a252a');R(4,-17,5,4,'#526363')}
 if(door){R(-6,-28,12,5,coat);R(-6,-25,12,1.5,edge)}
 if(hat||guard){R(-6,-28,12,6,coat);R(-7,-25,14,1,edge);R(hat?-13:-6,-23,hat?25:16,2,'#0e131b')}
 g.restore()
}
function hero(){
 if(P.hidden)return;
 const x=P.x,y=P.y,f=P.face;
 for(let q of trail){g.globalAlpha=.65*(1-(time-q.t)/.25);poly('#f02c4b',q.x-11*f,q.y+1,q.x+9*f,q.y-12,q.x+14*f,q.y+3,q.x-25*f,q.y+14)}
 g.globalAlpha=1;
 light(x,y-P.h*.6,stage>2?42:29,'#ff42534a');
 if(P.inv>0&&!opts.less)g.globalAlpha=.77+.22*Math.sin(time*22);
 if(stage<=2){
  g.save();g.translate(x,y);g.scale(f,1);
  if(P.climb){g.translate(3,-9);g.rotate(-1.19)}
  else if(!P.ground&&stage===2)g.rotate(cl(P.vy/1400,-.31,.31));
  if(stage===1){g.scale(1.08,1.08);rat(P.anim*1.8,true)}else feral(P.anim*1.3);
  g.restore()
 }else{
  if(P.fly||stage>=8&&!P.ground&&!P.climb&&!P.ladder){const fl=P.fly?Math.sin(time*22):.35,sy=y-P.h*.72;
   for(const d of [-1,1]){const tip=sy-14-fl*16,mid=sy+4+fl*4;
    poly('#1a0a14',x,sy,x+d*14,tip,x+d*30,tip+8,x+d*24,mid,x+d*16,mid-2,x+d*9,mid+3);line(x,sy,x+d*14,tip,'#7a1a2e',1.2);line(x+d*14,tip,x+d*24,mid,'#4a0e1c',.8)}}
  figure(P,true)}
 g.globalAlpha=1;
 const yy=y-P.h-12;
 if(!P.feed){
  poly('#420d23',x-5,yy-4,x,yy+2,x+5,yy-4);
  poly('#ff504d',x-4,yy-5,x,yy,x+4,yy-5);
  line(x-4,yy-5,x+4,yy-5,'#ffb08a',.85)
 }
 if(P.burn>0)light(x,y-P.h*.6,37,'#ff8933a1')
}
function label(x,y,t,color='#f9ce8a',font=9){
 g.font='700 '+font+'px Inter,sans-serif';
 const w=g.measureText(t).width+12;R(x-w/2,y-font-2,w,font+6,'#031017e6');txt(x,y,t,color,font)
}
function diamond(x,y,r,c){
 poly('#101322',x-r-1,y,x,y-r-1,x+r+1,y,x,y+r+1);
 poly(c,x-r,y,x,y-r,x+r,y,x,y+r);
 poly('#483023',x-r*.47,y,x,y-r*.52,x+r*.47,y,x,y+r*.52)
}
function markers(){
 const target=objective(),t=clock();
 for(const e of ents){
  if(e.dead||e.x<cam-20||e.x>cam+VW+20)continue;
  const x=e.x,y=e.y-e.h;
  if(e.k==='small'||e.k==='bag'){
   if(e!==target||!opts.guide)diamond(x,y-11+Math.sin(t*3+x),3.35,'#ff8983')
  }else if(e.k==='hunter'){
   const bar=e.y-68;
   R(x-20,bar-6,40,9,'#080e18cf');
   for(let i=0;i<3;i++)if(e.c!=='u'||i===1)R(x-17+i*12,bar-4,10,3,i<e.hp||e.c==='u'?'#ff5449':'#35384a');
   R(x-17,bar,34*(lampOn(e)?1-e.lt%4/2.4:cl((4-e.lt%4)/1.6,0,1)),1.5,lampOn(e)?'#d5b2ff':'#72ffdc');
   label(x,bar-11,lampOn(e)?'ÚTFJÓLUBLÁTT':'BÍTA',lampOn(e)?'#ebcfff':'#95ffdd',8)
  }else if(e.chaseT>0||e.state==='flee')label(x,y-13,'!','#ff835b',11)
 }
 if(P.feed){
  const x=P.x,y=P.y-62;
  R(x-27,y-1,54,6,'#070a0a');R(x-26,y,52*cl(P.feed.vl/100,0,1),4,P.feed.vl<30?'#ff5342':'#8ae8c9')
 }else if(target&&opts.guide){
  const x=target.x,y=target.y-target.h-15;
  const tx=cl(x,cam+18,cam+VW-18),ty=cl(y,cy+20,cy+VH-26);
  if(tx!==x||ty!==y){
   const a=Math.atan2(y-ty,x-tx);
   g.save();g.translate(tx,ty);g.rotate(a);
   C(0,0,12,'#020912cf');poly('#ffe0a2',7,0,-4,-6,-1,0,-4,6);g.restore()
  }else if(target.k!=='hunter'&&target.k!=='exit'){
   const yy=y+2*Math.sin(4*t);
   light(x,yy,17,'#ffba4459');diamond(x,yy,5,'#ffe3a3')
  }
 }
 for(const v of floats){
  g.globalAlpha=cl((1-v.age)*2,0,1);label(v.x,v.y-26*v.age,v.label,v.color,10)
 }g.globalAlpha=1
}
function weather(){
 const t=clock();
 if(opts.less)return;
 const maxY=night===0?191:383;
 g.beginPath();g.strokeStyle='#b3deec42';g.lineWidth=.56;
 for(let i=0;cy<maxY&&i<147;i++){
  const x=cam+(VW+((hash(i+73)*VW-t*49-cam*.14)%VW))%VW;
  const y=cy+((hash(i+921)*VH+t*(i%2?395:319))%VH);
  if(y>maxY||(night===2&&x>=240||night===5&&x>=288&&x<2664||night===6&&x>=360&&x<3024||night===8||night===9&&time>lv.dur-6)||solid(x,y))continue;
  g.moveTo(x,y);g.lineTo(x-1.65,y+7+i%5)
 }g.stroke();
 for(let i=0;i<26;i++){
  let x=cam+(hash(i*15.4)*VW+t*9)%VW,y=cy+VH*.6+28*Math.sin(i+t*.6);
  if(!solid(x,y))C(x,y,i%4===0?.85:.48,i%4?'#a8e6ff6b':'#ff94558c')
 }
}
const artStyle="consistent art direction for a 2D side-scrolling vampire game, painterly gothic illustration, strong silhouettes, soft volumetric light, slightly desaturated with selective warm accents, no text, no logos, no people";
const nightArt=[
  {
    "src": "art/night1.png",
    "prompt": "Side-view 2D game background, underground Victorian sewer tunnels beneath an old gothic city, brick arches dripping with water, a shallow stream of dark water along the floor, rusted pipes and grates, a narrow vertical shaft with pale moonlight falling from a street grate above, rats’ nests and debris, damp teal and moss-green palette with faint cold light, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night2.png",
    "prompt": "Side-view 2D game background, narrow cobblestone street in the old town of a gothic European city at night, crooked timber and stone houses with slate rooftops and chimneys, pigeons on the gutters, a dim alley with cardboard boxes, flickering street lamps, an old cemetery with a stone mausoleum at the far right, misty teal night with warm window lights, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night3.png",
    "prompt": "Side-view 2D game background, cross-section of an old city hospital at night with three floors, long corridors with tiled walls, metal stretchers, blood bank refrigerators with red blood bags behind glass, security cameras on the ceiling, yellow service ladders between floors, cold fluorescent light mixed with dark shadows, sterile blue-green palette with red accents, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night4.png",
    "prompt": "Side-view 2D game background, rooftops of a gothic city centre at night, flat roofs with water tanks, chimneys, antennas and neon signs, gaps between buildings revealing a street far below, a distant cathedral and clock tower on the skyline, full moon behind drifting clouds, rain-soaked surfaces with reflections, teal and violet palette with warm neon accents, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night5.png",
    "prompt": "Side-view 2D game background, high rooftops of a gothic city with very wide gaps between the buildings, a crimson-tinted night sky, sickly green haze rising from some streets below, police light flickering in the distance, water towers and rooftop billboards, a lone abandoned water tower on the far right, rain and wind, deep red and toxic green accents on a dark teal palette, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night6.png",
    "prompt": "Side-view 2D game background, interior cross-section of an old harbor warehouse converted into a vampire hunters’ headquarters, three floors visible, at night, rusted steel beams, brick walls with cracked sections, metal lockers, wanted posters of vampires pinned to a corkboard, wooden crosses, garlic braids, stacked crates, purple ultraviolet strip lights on the ceilings, moody teal and violet palette with warm orange accents, rain-streaked windows showing a foggy harbor with cranes, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night7.png",
    "prompt": "Side-view 2D game background, cross-section interior of a grand old opera house at night during a premiere, three levels: ornate lobby with crystal chandelier, stalls with red velvet seats facing a stage with heavy crimson curtains and a single spotlight, gilded balconies and a royal box on the top tier, deep crimson damask wallpaper, gold pilasters, warm candle sconces, moody crimson and gold palette with deep shadows, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night8.png",
    "prompt": "Side-view 2D game background, gothic old town at night seen from rooftop level, a wide dark river running through the middle with reflections, old stone bridges, a tall clock tower with a glowing clock face on the far right, purple searchlight beams sweeping the stormy sky, huge blood-red full moon, bats in the distance, slate rooftops and chimneys, teal and crimson palette, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night9.png",
    "prompt": "Side-view 2D game background, ancient catacombs beneath a gothic cathedral, long underground hall of rough stone blocks, arched wall niches filled with rows of skulls and bones, flickering candles, iron braziers, a bottomless dark chasm in the middle with a faint underground river far below, cobwebs and hanging chains, an old stone sarcophagus in the far chamber, warm candlelight against deep brown-black shadows, painted dark gothic illustration style, no characters, wide panoramic 16:9, high detail"
  },
  {
    "src": "art/night10.png",
    "prompt": "Side-view 2D game background, old harbor at the exact moment of sunrise, a long wooden pier stretching into a calm sea on the right, the sun just rising over the horizon with golden light breaking through dark storm clouds, gothic city rooftops and chimneys on the left still in deep blue shadow, wet cobblestone street, warm gold and rose light mixing with cold teal night tones, painted dark gothic illustration style turning hopeful, no characters, wide panoramic 16:9, high detail"
  }
];
function nightImage(i){
 const entry=nightArt[i];
 if(!entry.image){entry.image=new Image();entry.image.src=entry.src}
 return entry.image
}
function paintNight(){
 const img=nightImage(night);
 if(!img.complete||!img.naturalWidth)return false;
 if(night<9)nightImage(night+1);
 const indoor=[2,5,6].includes(night);
 const y=!night?210:indoor?48:cy,h=!night?190:indoor?336:VH;
 if(!night||indoor)skyline();
 const w=Math.max(h*16/9,indoor?540:!night?340:VW*1.16);
 const offset=indoor?cam:cam*.18;
 g.save();
 for(let k=Math.floor(offset/w);k*w<offset+VW;k++){
  const x=cam+k*w-offset;
  g.save();g.translate(x+(k%2?w:0),y);if(k%2)g.scale(-1,1);
  g.drawImage(img,0,0,w+.5,h);g.restore()
 }
 R(cam,y,VW,h,night===9?'rgba(15,7,20,.32)':'rgba(3,10,19,.24)');
 if(night===5&&S&&S.gens>=3)R(cam,y,VW,h,'rgba(0,5,12,.5)');
 g.restore();return true
}
function draw(){
 const t=clock(),sun=cl(1-(lv.dur-time)/35,0,1),sh=opts.less?0:cl(shake*5,0,1);
 g.setTransform(scale,0,0,syScale,0,0);R(0,0,VW,VH,'#060f16');g.save();
 g.lineCap='round';g.lineJoin='round';
 g.translate(-cam+sh*2.8*Math.sin(t*173),-cy+sh*1.7*Math.cos(t*141));
 const painted=paintNight();
 if(!painted&&(night!==0||cy<216))skyline();
 if(night===9){const s=cl(1-(lv.dur-time)/45,0,1.4),sx=136*T,sy=392-s*150;
  R(cam,cy,VW,VH,'rgba(255,170,110,'+(Math.min(1,s)*.1)+')');
  if(!painted&&s>0){light(sx,sy,160*s+40,'#ffbe6e'+Math.round(90*Math.min(1,s)).toString(16).padStart(2,'0'));C(sx,sy,26,'#ffd88a');C(sx,sy,20,'#fff0c4');
   for(let k=0;k<10;k++)R(sx-60+Math.sin(time+k)*20,396+k*3,120-k*8,1.2,'#ffd88a'+(k<5?'99':'55'))}}
 if(!painted&&!night&&cy+VH>209)sewer();
 if(!painted&&night===2)clinic();
 if(!painted&&night===5)hq();
 if(!painted&&night===6)opera();
 if(!painted&&night===8)crypt();
 if(cy<209||night)town();tiles();if(night===7)clockFace();memoryLight();
 for(const e of ents)if(!e.dead&&e.x>cam-80&&e.x<cam+VW+80)prop(e);
 for(const e of ents)if(e.x>cam-240&&e.x<cam+VW+240){
  if((e.k==='hunter'||e.k==='cop')&&!(e.thr>0))cone(e);
  if(e.k==='pest'&&e.spray>0)for(let i=0;i<7;i++)C(e.x+e.face*(13+10*i),e.y-21+Math.sin(time*7+i)*5,8+i,'#9bc65638')
 }
 for(const e of ents){
  if(e.x<cam-60||e.x>cam+VW+60||e.dead&&!e.human&&e.k!=='hunter')continue;
  if(e.human||e.k==='hunter'||e.k==='small'||e.k==='beast'){
   oval(e.x,e.y,e.w*.83,2,'#030711bd');
   if(e.human||e.k==='hunter')figure(e);else animal(e);
   if(e.thr>0&&!e.dead&&e.state!=='faint'){const tt=clock();for(let k=0;k<3;k++)C(e.x+Math.cos(tt*4+k*2.1)*7,e.y-e.h-8+Math.sin(tt*4+k*2.1)*2.5,1.6,'#d7a0ff');light(e.x,e.y-e.h+6,14,'#b37bff55')}
   if(e.poison&&!e.dead&&e.state!=='faint'&&hum().nv){light(e.x,e.y-24,22,'#7dff6a55');C(e.x+3,e.y-40,1,'#9dff7a');line(e.x-2,e.y-34,e.x+1,e.y-30,'#8dff6a',.8)}
  }
 }
 if(P.ground){
  oval(P.x,P.y,P.w*.85,2.55,'#010612cc');
  if(P.y===384&&night!==2&&!P.hidden){
   for(let j=0;j<12;j++){
    const z=hash(j+123)*P.w,w=P.w-j*.64;
    let x=P.x-w*.5+Math.sin(2*t+j*1.4)*3;
    R(x,393+j*1.7,w*.8,.6,stage===1?'#fff3d047':'#ed586042');
    R(x+z,398+j*1.5,4,.65,'#ff62404f')
   }
  }
 }
 hero();
 for(let v of parts){
  g.globalAlpha=cl(v.l*2,0,1);C(v.x,v.y,v.big?3.7:1.2,v.c)
 }g.globalAlpha=1;
 if(!opts.less)for(let v of rings){
  g.globalAlpha=Math.pow(1-v.age/.55,2);g.lineWidth=1.8;g.strokeStyle=v.color;g.beginPath();g.arc(v.x,v.y,7+v.age*90,0,TAU);g.stroke()
 }g.globalAlpha=1;weather();
 const vig=g.createRadialGradient(P.x,P.y-P.h/2,25,P.x,P.y-P.h/2,Math.max(220,VW*.76));
 vig.addColorStop(0,'#03071500');vig.addColorStop(.55,'#01051015');vig.addColorStop(1,hum().nv?'#05172b3b':'#030c1ac2');
 R(cam,cy,VW,VH,vig);
 if(sun>0)R(cam,cy,VW,VH,grad(0,cy,0,cy+VH,'rgba(255,'+(night===9?190:155)+',77,'+sun*(night===9?.18:.55)+')','rgba(231,105,37,'+sun*(night===9?.06:.19)+')'));
 if(blood<25||sh>0){
  const d=g.createRadialGradient(P.x,P.y,35,P.x,P.y,VW*.62);
  d.addColorStop(0,'#e4192800');d.addColorStop(1,'rgba(163,12,28,'+(sh*.4+(blood<25?.32+.1*Math.cos(t*9):0))+')');R(cam,cy,VW,VH,d)
 }
 if(flash>0&&!opts.less)R(cam,cy,VW,VH,'rgba(247,97,61,'+flash*.29+')');
 markers();g.restore()
}
