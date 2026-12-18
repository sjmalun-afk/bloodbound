const $=i=>document.getElementById(i);
const cv=$('cv'),g=cv.getContext('2d',{alpha:false});
const T=24,ROWS=18;
let VW=576,VH=432,cy=0,scale=2,impact=0,rings=[],floats=[],trail=[],flares=0;
const roman=['I','II','III','IV','V','VI','VII','VIII','IX','X'];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));

const ST=[null,
 {n:'Meindýr',w:18,h:12,sp:129,jump:0,climb:0,gain:'Skríða, fela sig, bíta smádýr'},
 {n:'Vansköpuð vera',w:20,h:20,sp:151,jump:545,climb:1,gain:'Klifra upp veggi og stökkva'},
 {n:'Hálfmanneskja',w:16,h:40,sp:165,jump:565,climb:1,dash:1,people:1,gain:'Ráðast á fólk, þjóta áfram'},
 {n:'Ung vampíra',w:16,h:42,sp:185,jump:605,climb:1,dash:1,people:1,disguise:1,nv:1,gain:'Mannlegt útlit og nætursjón'},
 {n:'Veiðimaður',w:16,h:42,sp:200,jump:640,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,gain:'Ofurhraði og stökk milli húsa'},
 {n:'Blóðvampíra',w:16,h:44,sp:205,jump:650,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,smash:1,gain:'Brjóta hurðir og veggi'},
 {n:'Æðri vampíra',w:16,h:44,sp:210,jump:655,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,smash:1,mesmer:1,gain:'Dáleiða fólk með augnaráðinu'},
 {n:'Myrkrahöfðingi',w:16,h:46,sp:215,jump:660,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,smash:1,mesmer:1,fly:1,gain:'Fljúga á leðurblökuvængjum'},
 {n:'Fornvampíra',w:16,h:46,sp:220,jump:665,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,smash:1,mesmer:1,fly:1,regen:1,gain:'Sár gróa og þú rís upp aftur einu sinni á nóttu'},
 {n:'Daywalker',w:16,h:46,sp:225,jump:670,climb:1,dash:1,people:1,disguise:1,nv:1,sprint:1,smash:1,mesmer:1,fly:1,regen:1,day:1,gain:'Lifir í dagsbirtu ef blóðið er yfir 50%'}];
const LADDER=[['Meindýr','Skríða, fela sig'],['Vansköpuð vera','Klifra, stökkva'],['Hálfmanneskja','Ráðast á fólk'],['Ung vampíra','Mannlegt útlit'],['Veiðimaður','Ofurhraði'],['Blóðvampíra','Brjóta veggi'],['Æðri vampíra','Dáleiðsla'],['Myrkrahöfðingi','Flug'],['Fornvampíra','Endurnýjun'],['Daywalker','Lifir í dagsbirtu']];

function build(w,f){const m=[...Array(ROWS)].map(()=>Array(w).fill('.'));
 const R=(a,b,c,d,ch='#')=>{for(let y=b;y<=d;y++)for(let x=a;x<=c;x++)m[y][x]=ch};
 const E=s=>s.trim().split(/\s+/).forEach(t=>{const[x,y]=t.slice(1).split(',').map(Number);m[y][x]=t[0]});
 f(R,E);return m}

const NIGHTS=[
 {title:'Undir borginni',place:'holræsakerfinu',theme:'sewer',under:9,dur:150,stage:1,blood:65,hide:'Yfirgefinn kjallari',
  story:'Þú vaknar eftir bitið, hálfdauður, í holræsinu undir borginni. Þú ert lítill og veikburða, og kettir og stórar rottur geta drepið þig.',
  hint:'Fylgdu gyllta merkinu. Haltu inni BÍTA eða E og farðu að rottu.',
  map:()=>build(72,(R,E)=>{R(0,16,71,17);R(0,8,51,8);R(54,8,71,8);R(0,0,0,15);R(54,9,71,15);R(22,9,30,14);R(62,3,71,7);
   E('S3,15 r10,15 r26,15 r46,15 c15,15 R40,15 k8,15 k19,15 k37,15 l20,7 l42,7 k30,7 h35,7 k55,7 l57,7 c60,7 X68,2')}),
  goals:[{t:()=>`Veiddu gráar rottur · ${Math.min(S.small,3)} / 3`,d:()=>S.small>=3,on:()=>evolve(2)},
   {t:()=>'Klifraðu upp hægri vegginn · haltu ↑ inni',d:()=>P.y<=8*T+1}],
  final:'Finndu skjól á þakinu til hægri'},
 {title:'Fyrsta fórnarlambið',place:'gamla bænum',theme:'street',under:99,dur:210,stage:2,blood:60,hide:'Grafhýsið í kirkjugarðinum',
  story:'Þú vaknar í kjallaranum og hungrið er verra. Dúfur sofa uppi á húsþökunum. Í húsasundinu austast sefur maður undir pappakössum.',
  hint:'Haltu stökkhnappinum inni við vegg til að klifra upp á þökin.',
  map:()=>build(112,(R,E)=>{R(0,16,111,17);R(0,0,0,15);R(111,0,111,15);R(12,10,20,15);R(26,7,32,15);R(44,9,54,15);R(57,13,59,13,'-');R(65,13,67,13,'-');R(71,12,73,12,'-');R(76,11,83,15);
   E('S2,15 k9,15 f14,9 f18,9 f29,6 k35,15 r37,15 p40,15 f49,8 k58,15 h61,15 l62,15 d64,15 k68,15 h70,15 l74,15 f79,10 k85,15 r87,15 z90,15 R95,15 t98,15 t101,15 t104,15 X108,15')}),
  goals:[{t:()=>`Veiddu dúfur og rottur · ${Math.min(S.small,5)} / 5`,d:()=>S.small>=5,on:()=>evolve(3)},
   {t:()=>'Bíttu sofandi manninn í húsasundinu',d:()=>S.sleeper}],
  final:'Finndu grafhýsið til hægri'},
 {title:'Blóðbankinn',place:'Borgarsjúkrahúsinu',theme:'hosp',under:99,dur:210,stage:3,blood:60,hide:'Neðanjarðarbyrgi',
  story:'Smádýrablóð dugar ekki lengur. Borgarsjúkrahúsið geymir blóðpoka á öllum hæðum, en verðir og öryggismyndavélar gæta þeirra.',
  hint:'Haltu upp eða niður við stiga. Verðir sjá þig í ljósinu.',
  map:()=>build(100,(R,E)=>{R(0,16,99,17);R(0,0,0,15);R(99,0,99,15);R(10,0,98,1);R(10,2,10,13);R(11,11,98,11);R(11,6,98,6);
   R(30,11,30,15,'H');R(86,11,87,11,'.');R(70,6,70,10,'H');R(56,6,57,6,'.');
   E('S3,15 l6,15 h20,15 b25,15 k38,15 g45,15 v50,12 b65,15 k75,15 X96,15 b40,10 g50,10 k62,10 v60,7 h80,10 b92,10 h64,5 b75,5 g85,5 k90,5 b95,5')}),
  goals:[{t:()=>`Safnaðu blóðpokum · ${Math.min(S.bags,4)} / 4`,d:()=>S.bags>=4,on:()=>evolve(4)}],
  final:'Náðu að kjallaradyrunum neðst til hægri'},
 {title:'Veiðimaðurinn',place:'miðborginni',theme:'roof',under:99,dur:190,stage:4,blood:65,hide:'Íbúð með ljósþéttum gluggum',
  story:'Einhver hefur fundið slóðina þína. Vampíruveiðimaður bíður á húsþökunum með útfjólubláan lampa. Þú lítur nú út eins og manneskja, en bara á meðan blóðforðinn er yfir 40%.',
  hint:'Þú getur þotið áfram í loftinu. Hver sprettur kostar 4% blóð.',
  map:()=>build(124,(R,E)=>{R(0,16,123,17);R(0,8,14,15);R(18,7,28,15);R(32,9,40,15);R(45,6,58,15);R(67,8,76,15);R(80,7,100,15);R(104,9,123,15);
   E('S3,7 f10,7 f25,6 k36,8 h42,15 f52,5 l60,15 o62,15 h64,15 k70,7 f72,7 k84,6 U92,6 k97,6 h102,15 X118,8')}),
  goals:[{t:()=>'Bíttu veiðimanninn þegar lampinn slokknar',d:()=>S.hunter}],
  final:'Komdu þér í skjól í íbúðinni til hægri'},
 {title:'Eitrað blóð',place:'miðborginni',theme:'roof',under:99,dur:210,stage:5,blood:70,hide:'Yfirgefinn vatnsturn',
  story:'Dauði veiðimannsins kallaði á sérsveit. Hún hefur sprautað eitri í blóð sumra borgarbúa til að veiða þig. Nætursjónin sýnir eitrið sem grænan bjarma. Bilin milli húsanna eru orðin of breið fyrir venjulegt stökk.',
  hint:'Haltu ÞJÓTA eða Shift inni á hlaupum til að ná ofurhraða og stökkva yfir breiðu bilin.',
  map:()=>build(150,(R,E)=>{R(0,16,149,17);R(0,8,16,15);R(22,7,36,15);R(47,9,60,15);R(65,6,80,15);R(92,8,104,15);R(109,7,122,15);R(133,9,149,15);
   E('S3,7 f10,7 f26,6 h31,6 o41,15 x43,15 x54,8 f57,8 k67,5 u73,5 k78,5 l84,15 h87,15 f95,7 h99,7 k111,6 u115,6 x119,6 o127,15 x130,15 u140,8 k136,8 X146,8')}),
  goals:[{t:()=>`Drekktu úr hreinum manneskjum · ${Math.min(S.clean||0,2)} / 2`,d:()=>(S.clean||0)>=2},
   {t:()=>`Sigraðu sérsveitarmenn · ${Math.min(S.squad||0,3)} / 3`,d:()=>(S.squad||0)>=3}],
  final:'Komdu þér í skjól í vatnsturninum lengst til hægri'},
 {title:'Höfuðstöðvarnar',place:'höfninni',theme:'hq',under:99,dur:270,stage:6,blood:85,hide:'Gamla kapellan',
  story:'Sérsveitarmennirnir báru heimilisfang á sér: gamalt vöruhús við höfnina, höfuðstöðvar vampíruveiðimannanna. Útfjólubláir lampar knúnir af rafölum vernda hverja hæð. Nú ertu nógu sterkur til að brjóta veggi.',
  hint:'Þjóttu (Shift / Þjóta) á sprungna veggi til að brjóta þá. Brothljóðið vekur verðina.',
  map:()=>build(120,(R,E)=>{R(0,16,119,17);R(12,0,110,1);R(12,2,12,12);R(12,13,12,15,'%');R(110,2,110,12);R(110,13,110,15,'%');R(13,11,109,11);R(13,6,109,6);
   R(30,11,30,15,'H');R(80,6,80,10,'H');R(50,6,51,6,'.');R(95,11,96,11,'.');R(45,12,45,15,'%');R(60,7,60,10,'%');R(95,2,95,5,'%');
   E('S3,15 l7,15 k20,15 b26,15 v35,12 w38,12 k58,15 G55,15 w65,12 g70,15 w88,12 b100,15 b48,15 b78,10 b30,5 b20,10 k40,10 w40,7 g50,10 G70,10 w75,7 u88,10 v90,7 w62,2 k66,5 g70,5 b85,5 G99,5 w102,2 u103,5 q107,5 l113,15 X116,15')}),
  goals:[{t:()=>`Eyðileggðu UV-rafalana · ${Math.min(S.gens||0,3)} / 3`,d:()=>(S.gens||0)>=3},
   {t:()=>'Finndu skjalið um vampíruna sem beit þig · efsta hæð',d:()=>S.file}],
  final:'Brjóttu þér leið út um austurvegginn og finndu skjól'},
 {title:'Óperuhúsið',place:'óperuhúsinu',theme:'opera',under:99,dur:240,stage:7,blood:70,hide:'Leikmunageymslan undir sviðinu',
  story:'Skjalið vísaði á gamla óperuhúsið. Í kvöld er frumsýning og salurinn er fullur af prúðbúnu fólki. Dyraverðir gæta læstra hliða á hverri hæð. Nú geturðu beygt huga fólks að vilja þínum.',
  hint:'Snúðu þér að manneskju og ýttu á Q / Dáleiða. Hún gleymir þér í 10 sekúndur og dyraverðir opna hliðin fyrir þig.',
  map:()=>build(130,(R,E)=>{R(0,16,129,17);R(15,0,125,1);R(15,2,15,12);R(125,2,125,15);R(16,11,124,11);R(16,6,124,6);
   R(40,12,40,15,'!');R(75,7,75,10,'!');R(105,2,105,5,'!');R(55,11,55,15,'H');R(90,6,90,10,'H');R(118,6,119,6,'.');R(118,11,123,11,'.');
   E('S3,15 l7,15 k11,15 a20,15 a27,15 g31,15 a35,15 J38,15 k45,15 A62,15 A66,15 A70,15 A74,15 g82,15 k88,15 X121,15 k50,10 g64,10 J73,10 A80,10 A84,10 k98,10 g108,10 k94,5 g99,5 J103,5 Z113,5')}),
  goals:[{t:()=>`Dáleiddu dyraverðina og opnaðu hliðin · ${Math.min(S.gates||0,3)} / 3`,d:()=>(S.gates||0)>=3},
   {t:()=>'Finndu Viðfangsefni núll í konungsstúkunni · efsta hæð',d:()=>S.zero}],
  final:'Stökktu niður um opið austast og flýðu inn í leikmunageymsluna'},
 {title:'Yfir ánni',place:'gamla bænum við ána',theme:'sky',under:99,dur:240,stage:8,blood:75,hide:'Klukknaloftið',
  story:'Viðfangsefni núll bíður efst í gamla klukkuturninum handan árinnar. Veiðimennirnir hafa reist útfjólublá kastljós á húsþökunum sem leita himininn. Í nótt vaxa þér vængir.',
  hint:'Haltu STÖKK eða ↑ inni í loftinu til að fljúga. Flugið kostar blóð. Forðastu fjólubláu kastljósin.',
  map:()=>build(160,(R,E)=>{R(0,16,65,17);R(101,16,159,17);R(0,9,12,15);R(27,7,38,15);R(53,8,64,15);R(101,6,112,15);R(127,8,136,15);R(142,3,149,15);
   E('S3,8 f9,8 k6,8 h18,15 f30,6 K34,6 u37,6 h45,15 k56,7 K61,7 f58,7 k104,5 K108,5 u111,5 h118,15 o122,15 f130,7 k133,7 Z144,2 X148,2')}),
  goals:[{t:()=>`Brjóttu útfjólubláu kastljósin · ${Math.min(S.spots||0,3)} / 3`,d:()=>(S.spots||0)>=3},
   {t:()=>'Fljúgðu upp á klukkuturninn og hittu Viðfangsefni núll',d:()=>S.zero}],
  final:'Farðu inn um hlerann í klukknaloftinu'},
 {title:'Grafhvelfingin',place:'grafhvelfingu dómkirkjunnar',theme:'crypt',under:99,dur:250,stage:9,blood:75,hide:'Glæsilegt stórhýsi Viðfangsefnis núll',
  story:'Undir dómkirkjunni liggur grafhvelfing sem enginn hefur opnað í tvær aldir. Þar svaf Viðfangsefni núll áður en hann vaknaði, og þar eru týndu blöðin úr dagbók hans. Regla veiðimannanna hefur sent stórmeistara sinn niður á undan þér.',
  hint:'Sár þín gróa ef þú forðast frekari skaða í smástund. Ef blóðið klárast rísðu upp aftur, en aðeins einu sinni á nóttu.',
  map:()=>build(140,(R,E)=>{R(0,0,139,1);R(0,2,0,15);R(139,2,139,15);R(0,16,60,17);R(81,16,139,17);R(12,11,22,11,'-');R(31,2,31,12);R(31,13,31,15,'%');R(40,9,50,9,'-');R(100,10,110,10);R(111,2,111,9);
   E('S3,15 k7,15 n17,10 F20,15 u26,15 k34,15 F38,15 u44,15 n45,8 F46,15 F54,15 w66,2 w75,2 k85,15 F90,15 U95,15 k104,15 n106,9 F116,15 u122,15 k128,15 X134,15')}),
  goals:[{t:()=>`Finndu blöðin úr dagbók Viðfangsefnis núll · ${Math.min(S.pages||0,3)} / 3`,d:()=>(S.pages||0)>=3},
   {t:()=>'Sigraðu stórmeistara Reglunnar · bíttu þegar lampinn slokknar',d:()=>S.hunter}],
  final:'Farðu upp stigann í austasta hvelfingunni'},
 {title:'Dögunin',place:'höfninni',theme:'dawn',under:99,dur:200,stage:10,blood:70,hide:'Heima',
  story:'Tíunda nóttin. Viðfangsefni núll bíður á enda gömlu bryggjunnar, þeirrar sömu og á ljósmyndinni í veskinu þínu. Ef þú hefur haldið í mennskuna getur þú staðið í sólinni. Regla veiðimannanna veit það líka og ætlar að stöðva þig.',
  hint:'Komdu þér niður að bryggjunni. Þegar sólin rís þarftu að hafa yfir 50% blóð til að lifa hana af.',
  map:()=>build(150,(R,E)=>{R(0,16,117,17);R(10,9,22,15);R(30,7,40,15);R(50,10,62,15);R(72,6,80,15);R(92,9,104,15);R(118,16,149,16);
   E('S3,15 h8,15 b16,8 u26,15 o35,15 h44,15 k47,15 f56,9 u60,9 o66,15 h70,15 u77,5 k84,15 x86,15 b96,8 o100,15 h108,15 k112,15 b123,15 h127,15 Z144,15')}),
  goals:[{t:()=>'Komdu niður að bryggjunni fyrir sólarupprás',d:()=>S.pier},
   {t:()=>blood<50?`Nærðu þig upp fyrir 50% áður en sólin rís · ${Math.floor(blood)}%`:'Stattu í fyrstu sólargeislunum',d:()=>S.pier&&time>=lv.dur+2&&blood>=50,on:()=>{cue('won');say('Sólin vermir andlitið. Þú brennur ekki.',3)}}],
  final:'Gakktu til Viðfangsefnis núll á enda bryggjunnar'}
];

const DEF={r:{w:14,h:10,k:'small',sp:30,blood:12},f:{w:14,h:12,k:'small',sp:0,blood:10},
 R:{w:24,h:14,k:'beast',sp:50,chase:75,dmg:8,blood:14,see:120,until:1},
 c:{w:28,h:18,k:'beast',sp:40,chase:90,dmg:8,blood:10,see:110,until:2},
 d:{w:34,h:24,k:'beast',sp:55,chase:165,dmg:20,blood:16,see:200,until:9},
 p:{w:16,h:40,k:'pest',sp:35,see:150,human:1},h:{w:16,h:40,k:'ped',sp:40,see:170,human:1},
 z:{w:40,h:14,k:'sleeper',human:1},g:{w:16,h:42,k:'cop',sp:50,chase:129,dmg:16,see:180,human:1},
 o:{w:16,h:42,k:'cop',sp:50,chase:129,dmg:16,see:180,human:1},U:{w:18,h:46,k:'hunter',sp:55,hp:3},u:{w:18,h:46,k:'hunter',sp:45,hp:1},
 x:{w:16,h:40,k:'ped',sp:40,see:170,human:1,poison:1},G:{w:22,h:30,k:'gen'},w:{w:16,h:8,k:'uv'},q:{w:16,h:12,k:'file'},
 a:{w:16,h:40,k:'ped',sp:30,see:160,human:1,gala:1},A:{w:16,h:40,k:'ped',sp:0,see:150,human:1,gala:1,seat:1},J:{w:16,h:42,k:'door',see:160,human:1},Z:{w:18,h:48,k:'zero'},K:{w:22,h:22,k:'spot'},n:{w:16,h:14,k:'page'},F:{w:20,h:14,k:'fire'},
 v:{w:16,h:10,k:'cam'},b:{w:14,h:16,k:'bag'},k:{w:30,h:26,k:'hide'},l:{w:4,h:96,k:'lamp'},t:{w:18,h:22,k:'grave'},X:{w:22,h:44,k:'exit'}};

let bars=new Set(),brk=new Set(),lv,map,W,ents,P,S,stage=1,blood=60,heat=0,time=0,night=0,mode='intro',tot={kills:0,spared:0,wit:0,cams:0},save=null;
let held={},pressed={},msg='',msgT=0,cam=0,shake=0,flash=0,banner=null,parts=[],beat=0,ac,goalsDone=[],last=0,uiT=0;

let memory;
const memoir=[
 'Lykt af kaffi. Einn sólargeisli á eldhúsborðinu.',
 'Tvö nöfn rispuð í málninguna á gluggakistunni.',
 'Rödd við sjúkrarúmið. „Ég bíð eftir þér heima.“',
 'Ljósmynd í veskinu: tvær manneskjur á bryggju í sólskini.',
 'Lykt af regni á heitu malbiki. Einhver hló við hliðina á þér.',
 'Tónlist í gegnum vegg. Einhver söng fyrir þig á afmælisdaginn þinn.',
 'Vindur í hárinu á hjóli niður brekku. Einhver kallaði nafnið þitt og hló.',
 'Hönd í þinni hendi á sjúkrahúsganginum. „Ekki fara,“ sagði hún.',
 'Bryggjan í sólskini. Þú lofaðir að koma heim fyrir kvöldmat.',
 'Þú manst heimilisfangið. Lykillinn er enn í vasanum.'
];
function tileT(tx,ty){if(tx<0||tx>=W)return'#';if(ty<0||ty>=ROWS)return'.';return map[ty][tx]}
const tileAt=(px,py)=>tileT(Math.floor(px/T),Math.floor(py/T));
const solid=(px,py)=>tileAt(px,py)==='#';
function oneWay(tx,ty){const c=tileT(tx,ty);return c==='-'||(c==='H'&&tileT(tx,ty-1)!=='H')}
const hum=()=>ST[stage];

function loadNight(i,fromSave,preview){
 night=i;lv=NIGHTS[i];brk=new Set();bars=new Set();const m=lv.map();W=m[0].length;ents=[];cam=0;cy=0;held={};pressed={};impact=shake=flash=0;rings=[];floats=[];trail=[];beat=0;let sx=2,sy=15;
 for(let y=0;y<ROWS;y++)for(let x=0;x<W;x++){const c=m[y][x];
  if(c==='S'){sx=x;sy=y;m[y][x]='.'}
  else if(c==='%'){m[y][x]='#';brk.add(x+','+y)}
  else if(c==='!'){m[y][x]='#';bars.add(x+','+y)}
  else if(DEF[c]){m[y][x]='.';const d=DEF[c];ents.push({c,...d,x:x*T+T/2,y:c==='v'||c==='w'?y*T:(y+1)*T,face:Math.random()<.5?-1:1,vl:100,state:c==='z'?'sleep':'walk',cd:0,wait:0,chaseT:0,lt:Math.random()*3,anim:Math.random()*9,home:x*T+T/2,stun:0,calm:0,turn:0});const n=ents[ents.length-1];if(c==='J')n.face=-1;if(c==='A')n.face=1;if(i===5&&n.k==='cop')Object.assign(n,{chase:100,dmg:10,see:150})}}
 map=m;const before=stage;stage=Math.max(stage,lv.stage);
 const [mx,my]=[[40,8],[73,12],[94,6],[60,16],[100,8],[72,6],[47,11],[82,4],[70,6],[76,6]][night];
 memory={x:(mx+.5)*T,y:my*T-14,taken:false};
 if(!fromSave)blood=Math.max(blood,lv.blood);
 const notes=[];
 if(i>0&&heat>=30){let n=0;for(const e of ents)if(e.c==='h'&&n++%2===0){e.c='o';Object.assign(e,DEF.o,{state:'walk'})}notes.push('Lögreglueftirlit hefur verið aukið.')}
 if(i>0&&heat>=60){ents=ents.filter(e=>e.c!=='h');notes.push('Útgöngubann: fólk er hætt að ganga eitt úti á kvöldin.')}
 P={x:sx*T+T/2,y:(sy+1)*T,vx:0,vy:0,face:1,ground:0,inv:0,kb:0,dash:0,dcd:0,mantle:0,ladder:0,climb:0,drop:0,hidden:0,feed:null,lock:0,anim:0,burn:0,mcd:0};
 size();S={small:0,victims:0,bags:0,hunter:0,kills:0,spared:0,wit:0,cams:0};
 time=0;goalsDone=lv.goals.map(()=>0);parts=[];banner={a:'Nótt '+roman[i],b:lv.title,t:2.2};if(stage>before&&!preview){banner.c='Stig '+roman[stage-1]+' · '+hum().n+': '+hum().gain;banner.t=4}frameCamera(0,true);
 if(!preview){save={night:i,stage,heat,blood,tot:{...tot}};store()}
 say(notes[0]||lv.hint,4.5);ui(true)}

function size(){const s=hum();P.w=s.w;P.h=s.h;
 for(let k=0;k<4&&overlapSolid();k++)P.y-=T/2}
function overlapSolid(){for(let y=P.y-P.h+1;y<P.y;y+=8)for(const x of[P.x-P.w/2+1,P.x+P.w/2-1])if(solid(x,y))return 1;return 0}

function say(s,d=2.4){msg=s;msgT=d;ui(true)}
function ring(x,y,color){
 rings.push({x,y,color,age:0})
}
function pop(x,y,label,color='#ffdac4'){
 floats.push({x,y,label,color,age:0})
}
function earn(e,n){
 ring(e.x,e.y-8,'#ff6e5f');pop(e.x,e.y-20,'+'+n+'%');impact=.10
}
function evolve(n){stage=n;size();flash=.6;banner={a:'Þróun: stig '+n,b:ST[n].n,c:ST[n].gain,t:3.2};
 cue('evolve');ring(P.x,P.y-14,'#ffe6b6');blip(P.x,P.y-10,'#ffbe7d',26);impact=.22;P.inv=1.75;msgT=0}

function hurt(n,fx){if(P.inv>0||P.hidden)return;blood-=n;wound(n);P.inv=1;P.kb=.25;P.vx=Math.sign(P.x-fx||1)*230;P.vy=-230;P.ground=0;P.climb=0;P.ladder=0;P.mantle=0;shake=.25;cue('hurt');pop(P.x,P.y-P.h-12,'−'+n+'%','#ff8a82');if(n<10)say('Feldu þig í gámi með ↓ eða haltu áfram.',1.6)}
function wound(n){P.hurtT=time;if(hum().regen)S.wound=Math.min(60,(S.wound||0)+n*.6)}
const PAGES=['„Ár 1723. Ég sá sólina í síðasta sinn á brúðkaupsdaginn minn. Ég hef ekki gleymt hlýjunni.“',
 '„Blóð þess sem man dagsljósið getur kallað það fram aftur. Sjálfur hef ég gleymt því of lengi.“',
 '„Ef sá sem ég bít heldur í mennsku sína í tíu nætur getur hann gengið í dagsbirtu. Og ég með honum.“'];
function blip(x,y,c,n=8){for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*120,vy:-Math.random()*140,l:.6+Math.random()*.4,c})}

function suspicious(){return !hum().disguise||blood<40||P.feed}
function inLight(){return ents.some(e=>e.k==='lamp'&&Math.abs(P.x-e.x)<60&&P.y<=e.y+2&&P.y>e.y-110)}
function canSee(e,range,cone=true){
 if(P.hidden)return 0;const dx=P.x-e.x;if(cone&&Math.abs(dx)>10&&Math.sign(dx)!==e.face)return 0;
 if(Math.abs(dx)>range*(inLight()?1.35:1))return 0;
 const ey=e.y-e.h*.7,py=P.y-P.h/2;if(Math.abs(py-ey)>55)return 0;
 const n=Math.ceil(Math.abs(dx)/12)+1;for(let i=1;i<n;i++)if(solid(e.x+dx*i/n,ey+(py-ey)*i/n))return 0;return 1}
function alarm(x){const rad=night===5?280:450;for(const e of ents)if(e.k==='cop'&&!e.dead&&e.state!=='faint'&&Math.abs(e.x-x)<rad){e.chaseT=5;e.face=Math.sign(P.x-e.x)||1}}
function witness(e){if(e.saw)return;e.saw=1;S.wit++;heat+=8;alarm(e.x);say(e.k==='cop'?'Lögreglan sá þig!':'Vitni sá þig og hleypur öskrandi burt!');cue('alert',e.x)}

function walk(e,dir,dist){e.face=dir;const nx=e.x+dir*dist,fr=nx+dir*e.w/2;
 if(e.k==='small'&&Math.abs(nx-e.home)>51)return 0;if(solid(fr,e.y-4))return 0;const ft=Math.floor(fr/T),fy=Math.floor((e.y+2)/T),fl=tileT(ft,fy);
 if(!(fl==='#'||oneWay(ft,fy)))return 0;e.x=nx;e.anim+=dist*.12;return 1}
function patrol(e,sp,dt){if(e.wait>0){e.wait-=dt;return}if(!walk(e,e.face,sp*dt)){e.face*=-1;e.wait=.7}else if(Math.random()<dt*.12)e.wait=1+Math.random()*1.5}
const touch=(e,pad=0)=>Math.abs(e.x-P.x)<(e.w+P.w)/2+pad&&P.y-P.h<e.y&&e.y-e.h<P.y;

function biteAction(){
 const s=hum();let best=null,bd=1e9;
 for(const e of ents){if(e.dead||['hide','lamp','grave','exit','cam','uv','file','zero'].includes(e.k))continue;
  if(!touch(e,18)||e.state==='faint'||blocked(e))continue;const d=Math.abs(e.x-P.x)+(Math.sign(e.x-P.x)===P.face?0:18)+(canBite(e)?0:80)-(e.k==='sleeper'?45:0);if(d<bd){bd=d;best=e}}
 if(!best){say('Haltu takkanum inni og færðu þig nær bráðinni.',1.6);return}
 const e=best;
 if(e.k==='small'||(e.k==='beast'&&stage>e.until)){e.dead=1;blood=Math.min(100,blood+e.blood);if(e.k==='small')S.small++;blip(e.x,e.y-6,'#c3122f',12);flash=.25;cue('bite',e.x);earn(e,e.blood);msgT=0;return}
 if(e.k==='beast'){say(stage<2?'Of stórt fyrir þig. Flýðu eða feldu þig!':'Þú ert of veikburða til að ráðast á þetta dýr.');return}
 if(e.k==='bag'){takeBag(e);return}
 if(e.k==='gen'){destroyGen(e);return}
 if(e.k==='spot'){destroySpot(e);return}
 if(e.k==='hunter'){if(stage<3)return;const behind=(P.x-e.x)*e.face<0;
  if(lampOn(e)&&!behind){say('Lampinn blindar þig. Bíddu þar til hann slokknar!');return}
  if(e.stun>.47)return;e.hp--;e.stun=1.15;e.lt=2.5;P.kb=.2;P.inv=.86;P.vx=-Math.sign(e.x-P.x)*151;P.vy=-145;P.ground=0;blip(e.x,e.y-30,'#c3122f',14);shake=.3;cue('bite',e.x);impact=.15;ring(e.x,e.y-30,'#ff3743');
  if(e.hp<=0){e.dead=1;e.state='dead';if(e.c==='u'){S.squad=(S.squad||0)+1;blood=Math.min(100,blood+20);heat+=6;say('Sérsveitarmaður fallinn · '+S.squad+'. Blóð +20',2.5)}else{S.hunter=1;blood=Math.min(100,blood+35);heat+=10;say('Veiðimaðurinn er fallinn. Blóð +35',3.5)}}else say('Veiðimaðurinn · '+e.hp+' / 3',1);return}
 if(e.human){if(!s.people){say('Þú ert enn of veikburða til að ráðast á fólk.');return}
  if(e.state==='faint'||e.state==='dead'){say('Það er ekkert eftir hér.');return}
  if(e.k==='door'&&!e.opened){say('Dyravörðurinn er með lyklana. Dáleiddu hann með Q / Dáleiða.');return}
  if(e.k==='cop'&&e.chaseT>0&&Math.sign(P.x-e.x)===e.face){say('Komdu aftan að honum, hann sér þig!');return}
  if(!P.ground&&Math.abs(P.y-e.y)>10)return;P.feed=e;P.lock=blood<20;e.state='bitten';P.face=Math.sign(e.x-P.x)||1;cue('bite',e.x);ring(e.x,e.y-e.h*.78,'#ff6059');msgT=0}}
function destroyGen(e){e.dead=1;S.gens=(S.gens||0)+1;blip(e.x,e.y-15,'#b98bff',22);ring(e.x,e.y-15,'#c9a0ff');shake=.35;impact=.15;cue('smash',e.x);alarm(e.x);heat+=3;say(S.gens<3?'UV-rafall eyðilagður · '+S.gens+' / 3':'Öll útfjólubláu ljósin slokkna!',2.5)}
function seeThrough(e){const y1=P.y-P.h*.5,y2=e.y-e.h*.5,n=Math.ceil(Math.hypot(P.x-e.x,y1-y2)/6);
 for(let i=1;i<n;i++){const px=P.x+(e.x-P.x)*i/n,py=y1+(y2-y1)*i/n;if(solid(px,py)&&!bars.has(Math.floor(px/T)+','+Math.floor(py/T)))return 0}return 1}
function mesmerTarget(){let best=null,bd=1e9;
 for(const e of ents){if(e.dead||!e.human||e.state!=='walk'&&e.state!=='flee'||e.thr>0||e.k==='sleeper')continue;
  const dx=e.x-P.x;if(Math.abs(dx)>8&&Math.sign(dx)!==P.face&&!(e.k==='door'&&Math.abs(dx)<70))continue;if(Math.abs(dx)>170||Math.abs(e.y-P.y)>30)continue;
  if(!seeThrough(e))continue;const d=Math.abs(dx)-(e.k==='door'?60:0);if(d<bd){bd=d;best=e}}
 return best}
function mesmer(){if(!hum().mesmer){say('Dáleiðsla opnast á stigi VII.');return}
 if(P.mcd>0||P.hidden)return;const e=mesmerTarget();
 if(!e){say('Snúðu þér að manneskju í sjónlínu til að dáleiða hana.',1.6);return}
 P.mcd=1;blood-=5;e.thr=10;e.chaseT=0;e.state='walk';e.face=Math.sign(P.x-e.x)||1;S.hyp=(S.hyp||0)+1;
 cue('mesmer',e.x);ring(e.x,e.y-e.h*.8,'#c58bff');ring(P.x,P.y-P.h*.8,'#c58bff');blip(e.x,e.y-e.h,'#d7a0ff',10);
 for(let i=0;i<14;i++){const k=i/14;parts.push({x:P.x+(e.x-P.x)*k,y:P.y-P.h*.85+(e.y-e.h*.85-P.y+P.h*.85)*k,vx:0,vy:-12,l:.5+k*.4,c:'#c58bff',big:1})}
 if(e.k==='door'&&!e.opened){e.opened=1;e.thr=1e9;openGate(e)}
 else say(e.k==='cop'?'Vörðurinn starir tómum augum út í loftið · 10 sek.':'Dáleidd manneskja gleymir þér · 10 sek.',1.8)}
function openGate(e){const ex=Math.floor(e.x/T),ey=Math.floor(e.y/T);let n=0;
 for(const k of [...bars]){const [tx,ty]=k.split(',').map(Number);if(Math.abs(tx-ex)<=4&&ty<ey&&ty>=ey-5){bars.delete(k);map[ty][tx]='.';n++;parts.push({x:tx*T+12,y:ty*T+12,vx:(Math.random()-.5)*40,vy:-30,l:.8,c:'#e3c06a',big:1})}}
 S.gates=(S.gates||0)+1;cue('collect');setTimeout(()=>cue('off'),250);say('Dyravörðurinn opnar hliðið eins og í svefni · '+S.gates+' / 3',2.5)}
function destroySpot(e){e.dead=1;S.spots=(S.spots||0)+1;blip(e.x,e.y-14,'#c9a0ff',24);ring(e.x,e.y-14,'#e2c9ff');shake=.3;impact=.15;cue('smash',e.x);heat+=3;say(S.spots<3?'Kastljós brotið · '+S.spots+' / 3':'Himininn er myrkur. Fljúgðu að turninum!',2.5)}
function spotAng(e){return -Math.PI/2+Math.sin(time*.55+e.x*.01)*1.05}
function spotHit(e){if(P.hidden)return 0;const ox=e.x,oy=e.y-18,dx=P.x-ox,dy=P.y-P.h/2-oy,d=Math.hypot(dx,dy);if(d>340||d<8||dy>10)return 0;let da=Math.atan2(dy,dx)-spotAng(e);da=Math.atan2(Math.sin(da),Math.cos(da));return Math.abs(da)<.085+10/d}
function fireOn(e){return ((time+e.x*.007)%3.2)<1.1}
function uvOn(e){return (S.gens||0)<3&&((time+e.x*.013)%4.5)<3}
const isBrk=(px,py)=>brk.has(Math.floor(px/T)+','+Math.floor(py/T));
function smash(tx,ty){let n=0;
 for(let y=ty;y>=0&&brk.has(tx+','+y);y--){brk.delete(tx+','+y);map[y][tx]='.';n++}
 for(let y=ty+1;y<ROWS&&brk.has(tx+','+y);y++){brk.delete(tx+','+y);map[y][tx]='.';n++}
 const x=tx*T+T/2;for(let i=0;i<n*8;i++)parts.push({x:x+(Math.random()-.5)*20,y:(ty+.5)*T+(Math.random()-.5)*T*n,vx:P.face*(60+Math.random()*180),vy:-Math.random()*220,l:.7+Math.random()*.5,c:i%3?'#5a6a72':'#ff7a3a'});
 shake=.4;impact=.18;flash=.15;cue('smash',x);S.walls=(S.walls||0)+1;heat+=2;alarm(x);say('BRAK! Verðirnir heyrðu í þér.',1.8)}
function takeBag(e){e.dead=1;S.bags++;blood=Math.min(100,blood+15);blip(e.x,e.y-8,'#ff2d55',10);cue('collect');earn(e,15);msgT=0}

function feed(dt){const e=P.feed;P.vx=0;
 if(e.poison)P.lock=0;
 if(held.B||P.lock){const r=blood>=80?1.25:1;e.vl-=42*dt*r;blood=Math.min(100,blood+(e.poison?-15:19)*dt*r);if(e.poison&&!e.warned){e.warned=1;S.poison=1;say('Eitrað blóð! Slepptu strax!',2.5);cue('hurt')}if(Math.random()<dt*14)blip(e.x,e.y-10,'#a3001f',1);
  if(P.lock&&blood>=50)P.lock=0;
  if(e.vl<=0){e.state='dead';e.dead=1;S.kills++;heat+=12;S.victims++;if(!e.poison)S.clean=(S.clean||0)+1;if(e.k==='sleeper')S.sleeper=true;P.feed=null;P.lock=0;cue('hurt');say('Fórnarlambið lést. Það verður tekið eftir þessu.',3)}}
 else{e.state='faint';S.spared++;heat+=3;S.victims++;if(!e.poison)S.clean=(S.clean||0)+1;if(e.k==='sleeper')S.sleeper=true;P.feed=null;say('Þú slepptir takinu. Fórnarlambið lifir.',3);cue('menu')}
 for(const w of ents)if(w!==e&&w.human&&!w.dead&&!(w.thr>0)&&w.state!=='faint'&&w.state!=='sleep'&&w.k!=='sleeper'&&canSee(w,w.see||170))witness(w)}

function lampOn(e){return (e.lt%4)<2.4&&!(e.stun>0)}

function updPlayer(dt){
 const s=hum(),frenzy=blood<20,wasHide=P.hidden;P.inv-=dt;P.dcd-=dt;P.kb-=dt;P.mantle-=dt;P.drop-=dt;P.dash-=dt;
 if(!P.feed&&!held.D){
   if(pressed.B||held.B&&ents.some(e=>(!e.human||e.k==='sleeper')&&canBite(e)))biteAction()
 }
 P.mcd-=dt;if(pressed.M&&!P.feed)mesmer();
 if(P.feed){feed(dt);return}
 let dir=(held.R?1:0)-(held.L?1:0);
 P.hidden=held.D&&P.ground&&!frenzy&&ents.some(e=>e.k==='hide'&&Math.abs(e.x-P.x)<e.w/2+4&&Math.abs(e.y-P.y)<4);
 if(held.D&&frenzy&&P.ground&&msgT<=0)say('Blóðæði: þú getur ekki falið þig!');
 if(P.hidden&&!wasHide)cue('hide');if(P.hidden)dir=0;if(dir)P.face=dir;
 if(pressed.S){if(!s.dash)say('Sprettur opnast á stigi 3.');else if(P.dcd<=0&&!P.hidden){P.dash=.22;P.dcd=.7;P.inv=Math.max(P.inv,.22);P.ladder=0;blood-=4;cue('dash',P.x+P.face*90);blip(P.x,P.y-P.h/2,'#46d8de',6)}}
 let sp=s.sp*(blood<60&&blood>=20?.88:1)*(frenzy?1.15:1);
 P.sprint=0;if(s.sprint&&held.S&&!P.hidden&&dir){sp*=1.75;blood-=2.2*dt;P.sprint=1;if(!trail.length||time-trail[trail.length-1].t>.03)trail.push({x:P.x,y:P.y-P.h*.5,t:time})}
 // ladders
 
 if(night===2&&P.ground&&P.kb<=0&&P.dash<=0&&!P.hidden&&(held.U||held.D)){
  const xx=P.y===384?732:P.y===144?1692:held.U?1692:732;
  if(Math.abs(P.x-xx)<22&&tileAt(xx,P.y+(held.U?-1:1))==='H')P.x=xx;
 }
 if(!P.ladder&&s.climb&&P.dash<=0&&P.kb<=0&&!P.hidden){if(held.U&&tileAt(P.x,P.y-1)==='H'){P.ladder=1;P.x=Math.floor(P.x/T)*T+T/2}else if(held.D&&P.ground&&tileAt(P.x,P.y+1)==='H'){P.ladder=1;P.y+=3;P.x=Math.floor(P.x/T)*T+T/2}}
 if(P.ladder){
   P.vy=held.U?-122:held.D?122:0;P.vx=0;P.anim+=Math.abs(P.vy)*dt*.055;
   if(dir&&!P.vy){P.ladder=0;P.vx=dir*s.sp;moveX(P.vx*dt);return}
   moveY(P.vy*dt,1);
   if(P.ground){P.ladder=0;return}
   if(P.vy<0&&tileAt(P.x,P.y-.01)!=='H'){
     P.y=Math.round(P.y/T)*T;P.vy=0;P.ground=1;P.ladder=0;P.buffer=0;
   }
   return
 }
 // wall climb
 const side=dir||P.face,wx=side>0?P.x+P.w/2+1:P.x-P.w/2-1;
 const wMid=solid(wx,P.y-P.h*.5),wFoot=solid(wx,P.y-3);
 if(s.climb&&held.U&&!P.hidden&&(wMid||wFoot)&&P.mantle<=0&&P.kb<=0&&wx>T&&wx<(W-1)*T&&!(night===2&&P.x>240&&P.x<2376)){
  if(wMid){P.climb=side;P.vy=-152;P.buffer=0;P.vx=0;P.face=side}
  else if(P.climb){P.vy=-285;P.mantle=.3;P.msd=side;P.climb=0}
 }else P.climb=0;
 if(P.ground)P.coyote=.095;else P.coyote=(P.coyote||0)-dt;
 if(pressed.U&&!P.climb)P.buffer=.135;else P.buffer=(P.buffer||0)-dt;
 if(P.buffer>0&&P.coyote>0&&!P.climb&&!P.hidden&&P.kb<=0){P.buffer=0;P.coyote=0;if(s.jump){P.vy=-s.jump;P.ground=0;cue('move')}else if(!(wMid||wFoot))say('Þú getur ekki stokkið enn. Bíttu rottur til að styrkjast.')}
 if(P.dash>0){P.vx=P.face*430;P.vy=Math.min(P.vy,0)*.2}
 else if(P.mantle>0)P.vx=P.msd*120;
 else if(P.kb<=0)P.vx=P.climb?0:dir*sp;
 P.fly=0;if(s.fly&&!P.ground&&!P.climb&&!P.ladder&&held.U&&P.dash<=0&&P.kb<=0&&!P.hidden&&blood>3&&P.vy>-175){P.vy=Math.max(P.vy-2700*dt,-175);blood-=3*dt;P.fly=1;P.flap=(P.flap||0)+dt;if(P.flap>.32){P.flap=0;cue('flap')}}
 if(!P.climb&&!(P.dash>0))P.vy=Math.min(P.vy+1500*dt,720);
 if(P.y-P.h<-30){P.y=P.h-30;P.vy=Math.max(P.vy,0)}
 if(held.D&&P.ground&&!P.hidden){const ty=Math.floor((P.y+1)/T),l=Math.floor((P.x-P.w/2+1)/T),r=Math.floor((P.x+P.w/2-1)/T);if(oneWay(l,ty)&&oneWay(r,ty)&&tileT(l,ty)==='-')P.drop=.25}
 if(P.dash>0){const fx=P.x+P.face*(P.w/2+4),tx=Math.floor(fx/T);for(let ty=Math.floor((P.y-P.h+1)/T);ty<=Math.floor((P.y-1)/T);ty++)if(brk.has(tx+','+ty)){if(s.smash)smash(tx,ty);else if(msgT<=0)say('Veggurinn er sprunginn, en þú ert ekki nógu sterkur enn.');break}}
 const fall=P.vy;moveX(P.vx*dt);moveY(P.vy*dt,P.drop>0);
 if(P.ground&&fall>310){cue('land');blip(P.x,P.y,'#b6e6da',4)}
 if(P.dash>0&&(!trail.length||time-trail[trail.length-1].t>.018))trail.push({x:P.x,y:P.y-P.h*.5,t:time});
 
 P.anim+=Math.abs(P.vx)*dt*.06+(P.climb?dt*6:0)}

function moveX(dx){P.x+=dx;const ty0=Math.floor((P.y-P.h+1)/T),ty1=Math.floor((P.y-1)/T);
 if(dx>0){const tx=Math.floor((P.x+P.w/2)/T);for(let ty=ty0;ty<=ty1;ty++)if(tileT(tx,ty)==='#'){P.x=tx*T-P.w/2-.01;return}}
 if(dx<0){const tx=Math.floor((P.x-P.w/2)/T);for(let ty=ty0;ty<=ty1;ty++)if(tileT(tx,ty)==='#'){P.x=(tx+1)*T+P.w/2+.01;return}}}
function moveY(dy,ignoreOne){const prev=P.y;P.y+=dy;P.ground=0;const l=Math.floor((P.x-P.w/2+1)/T),r=Math.floor((P.x+P.w/2-1)/T);
 if(dy>=0){const ty=Math.floor(P.y/T);for(let tx=l;tx<=r;tx++){const c=tileT(tx,ty);
  if(c==='#'||(!ignoreOne&&oneWay(tx,ty)&&prev<=ty*T+.5)){P.y=ty*T;P.vy=0;P.ground=1;P.climb=0;return}}}
 else{const ty=Math.floor((P.y-P.h)/T);for(let tx=l;tx<=r;tx++)if(tileT(tx,ty)==='#'){P.y=(ty+1)*T+P.h;P.vy=0;return}}}

function updEnts(dt){
 for(const e of ents){if(e.dead&&e.k!=='hunter')continue;e.cd-=dt;e.anim+=dt;
  if(e.thr>0){e.thr-=dt;if(e.thr<=0)e.saw=0;continue}
  switch(e.k){
  case'small':if(e.c==='r'){if(Math.abs(P.x-e.x)<70&&Math.abs(P.y-e.y)<30&&!P.hidden)walk(e,Math.sign(e.x-P.x)||1,70*dt)||walk(e,-e.face,40*dt);else patrol(e,e.sp,dt)}break;
  case'beast':{e.calm-=dt;if(P.hidden)e.chaseT=0;else if(!(e.calm>0)&&canSee(e,e.see,false)&&stage<=e.until+1)e.chaseT=2.5;
   if(e.chaseT>0){e.chaseT-=dt;const d=Math.sign(P.x-e.x);if(Math.abs(P.x-e.x)>6)walk(e,d,e.chase*dt);else e.face=d||e.face}else patrol(e,e.sp,dt);
   if(stage<=e.until&&touch(e,-4)&&e.calm<=0&&P.inv<=0&&!P.hidden){hurt(e.dmg,e.x);e.chaseT=0;e.calm=3}break}
  case'pest':{if(e.state!=='walk')break;
   if(e.spray>0){e.spray-=dt;const x0=e.x+e.face*10,x1=e.x+e.face*80;if(Math.min(x0,x1)<P.x&&P.x<Math.max(x0,x1)&&Math.abs(P.y-e.y)<40&&!P.hidden){blood-=22*dt;if(msgT<=0)say('Eitur! Komdu þér úr skýinu.')}if(Math.random()<dt*30)parts.push({x:x0+(x1-x0)*Math.random(),y:e.y-20-Math.random()*20,vx:e.face*20,vy:-10,l:.7,c:'#8fd16a88',big:1})}
   else if(canSee(e,e.see)&&e.cd<=0){e.spray=1.4;e.cd=3.2;cue('spray',e.x);if(stage>=3)witness(e)}
   else patrol(e,e.sp,dt);break}
  case'ped':{if(e.state==='flee'){walk(e,e.face,115*dt)||(e.face*=-1);break}if(e.state!=='walk')break;
   if(canSee(e,e.see)&&suspicious()){witness(e);e.state='flee';e.face=Math.sign(e.x-P.x)||1}else patrol(e,e.sp,dt);break}
  case'cop':{if(e.state!=='walk')break;
   if(P.hidden||Math.abs(e.y-P.y)>74)e.chaseT=0;
   if(e.cd>.74)break;
   if(canSee(e,e.see)&&suspicious()){if(!e.saw)witness(e);e.chaseT=4}
   if(e.chaseT>0){e.chaseT-=dt;const d=Math.sign(P.x-e.x);if(Math.abs(P.x-e.x)>14)walk(e,d,e.chase*dt);else e.face=d||e.face;
    if(touch(e,2)&&e.cd<=0&&P.inv<=0&&!P.hidden&&!P.ladder){hurt(e.dmg,e.x);cue('shock');e.cd=1.68;say('Rafbyssa! −'+e.dmg+' blóð')}}
   else patrol(e,e.sp,dt);break}
  case'cam':{e.a=Math.PI/2+.75*Math.sin(time*.7+e.x*.01);if(P.hidden||!suspicious())break;
   const dx=P.x-e.x,dy=P.y-P.h/2-e.y,d=Math.hypot(dx,dy);let da=Math.atan2(dy,dx)-e.a;da=Math.atan2(Math.sin(da),Math.cos(da));
   if(d<104&&Math.abs(da)<.3&&e.cd<=0){e.cd=4;S.cams++;heat+=6;alarm(e.x);say('Öryggismyndavél náði þér! Verðirnir eru á leiðinni.');cue('alert',e.x)}break}
  case'hunter':{if(e.dead)break;e.lt+=dt*.9;e.stun-=dt;
   const aware=Math.abs(P.x-e.x)<300&&Math.abs(P.y-e.y)<90&&!P.hidden;
   if(e.stun>0){}else if(aware){const d=Math.sign(P.x-e.x)||1;if(d!==e.face){e.turn+=dt;if(e.turn>.58){e.face=d;e.turn=0}}else{e.turn=0;if(Math.abs(P.x-e.x)>120)walk(e,d,63*dt)}}else patrol(e,e.sp,dt);
   if(lampOn(e)&&!P.hidden&&P.inv<=0&&!blocked(e)){const dx=(P.x-e.x)*e.face,py=P.y-P.h/2,ly=e.y-32;if(dx>0&&dx<220&&Math.abs(py-ly)<18+dx*.35){blood-=23*dt;P.burn=.15;if(msgT<=0)say('Útfjólublátt ljós brennir þig!',1)}}
   if(touch(e,-2)&&lampOn(e))hurt(10,e.x);break}
  case'bag':if(touch(e))takeBag(e);break;
  case'door':if(e.state==='walk'&&canSee(e,e.see)&&suspicious())witness(e);break;
  case'spot':if(spotHit(e)&&P.inv<=0){blood-=26*dt;P.burn=.15;if(msgT<=0)say('Kastljósið brennir þig! Komdu þér úr geislanum.',1)}if(P.dash>0&&touch(e,4))destroySpot(e);break;
  case'page':if(touch(e,4)){e.dead=1;S.pages=(S.pages||0)+1;cue('memory');ring(e.x,e.y-8,'#ffe2a0');blood=Math.min(100,blood+6);banner={a:'Dagbókarblað · '+S.pages+' / 3',b:'Viðfangsefni núll',c:PAGES[S.pages-1],t:6}}break;
  case'fire':if(fireOn(e)&&!P.hidden&&P.inv<=0&&Math.abs(P.x-e.x)<14&&P.y>e.y-90&&P.y-P.h<e.y){blood-=24*dt;P.burn=.15;if(msgT<=0)say('Helgur eldur! Bíddu þar til loginn dvín.',1)}break;
  case'zero':if(night===9){if(touch(e,10)&&mode==='run'){if(lv.goals.every((q,i)=>goalsDone[i]))finale();else if(msgT<=0)say('„Ekki enn. Bíddu eftir sólinni með mér.“',2)}break}
   if(touch(e,10)&&!S.zero&&night===7){S.zero=1;cue('memory');ring(e.x,e.y-24,'#ff3b55');banner={a:'Viðfangsefni núll',b:'„Nú sérðu borgina eins og ég.“',c:'Ég var einu sinni manneskja eins og þú. Til er leið aftur út í dagsljósið, en hún liggur í gegnum fortíð mína.',t:6.5};break}
   if(touch(e,10)&&!S.zero){S.zero=1;e.dead=1;cue('memory');ring(e.x,e.y-24,'#ff3b55');for(let i=0;i<40;i++)parts.push({x:e.x+(Math.random()-.5)*20,y:e.y-Math.random()*48,vx:(Math.random()-.5)*160,vy:-40-Math.random()*120,l:1+Math.random(),c:i%3?'#140812':'#b3122f',big:1});
   banner={a:'Viðfangsefni núll',b:'„Loksins ertu kominn.“',c:'Ég beit þig ekki af grimmd. Ég valdi þig. Komdu til mín þegar þú getur flogið.',t:6}}break;
  case'gen':if(P.dash>0&&stage>=6&&touch(e,4))destroyGen(e);break;
  case'file':if(touch(e,4)){e.dead=1;S.file=1;cue('memory');ring(e.x,e.y-8,'#ffd38a');banner={a:'Skjal veiðimannanna',b:'Viðfangsefni núll',c:'Vampíran sem beit þig hefur fylgst með þér frá fyrstu nóttinni. Síðast séð í gamla óperuhúsinu.',t:5.5}}break;
  case'uv':if(uvOn(e)&&!P.hidden&&P.inv<=0){const dy=P.y-P.h/2-e.y;if(dy>0&&dy<150&&Math.abs(P.x-e.x)<14+dy*.45){blood-=(night===5?13:20)*dt;P.burn=.15;if(msgT<=0)say('Útfjólublátt ljós! Eyðileggðu rafalana.',1)}}break;
  case'exit':if(touch(e)&&mode==='run'&&blood>0){if(lv.goals.every((q,i)=>goalsDone[i]))nightDone();else if(msgT<=0)say('Ekki enn: '+lv.goals.find((q,i)=>!goalsDone[i]).t(),2)}break}}}

function tick(dt){
 time+=dt;blood-=.45*dt;P.burn-=dt;const b0=blood;
 const dawn=time>=lv.dur;
 if(dawn){if(hum().day){if(blood<50){blood-=5*dt;P.burn=.15;if(msgT<=0)say('Of veikburða fyrir dagsljósið! Nærðu þig upp fyrir 50%.',1)}}else{blood-=30*dt;P.burn=.15;if(msgT<=0)say('SÓLIN ER RISIN. Þú brennur!',1)}}
 if(night===9&&!S.pier&&P.x>119*T&&P.ground){S.pier=1;if(lv.dur-time>9)time=lv.dur-9;cue('dawn');say('Himininn roðnar. Sólin er að rísa…',3)}
 if(!memory.taken&&Math.hypot(P.x-memory.x,P.y-P.h*.5-memory.y)<25){
  memory.taken=true;S.memory=1;blood=Math.min(100,blood+8);
  cue('memory');ring(memory.x,memory.y,'#7affe6');
  banner={a:'Minningabrot · '+((tot.memory||0)+1)+' / '+NIGHTS.length,b:'Fyrra líf',c:memoir[night],t:4.3}
 }
 if(time-dt<lv.dur-30&&time>=lv.dur-30){cue('dawn');say(hum().day?'Sólin rís eftir 30 sekúndur. Haltu blóðinu yfir 50%!':'Dögun eftir 30 sekúndur!',3)}
 if(blood>0)updPlayer(dt);if(blood>0)updEnts(dt);if(mode!=='run')return;
 if(P.burn>0&&blood<b0&&!dawn){P.hurtT=time;if(hum().regen)S.wound=Math.min(60,(S.wound||0)+(b0-blood)*.6)}
 if(P.ground&&!P.hidden&&blood>0&&solid(P.x,P.y+2))P.safe={x:P.x,y:P.y};
 if(hum().regen&&S.wound>0&&time-(P.hurtT||0)>1.2&&P.burn<=0&&blood>0){const d=Math.min(S.wound,14*dt);S.wound-=d;blood+=d;if(Math.random()<dt*10)parts.push({x:P.x+(Math.random()-.5)*14,y:P.y-Math.random()*P.h,vx:0,vy:-30,l:.6,c:'#ff8aa0',big:1})}
 for(const v of rings)v.age+=dt;
 for(const v of floats)v.age+=dt;
 floats=floats.filter(v=>v.age<1);rings=rings.filter(v=>v.age<.55);trail=trail.filter(v=>time-v.t<.25);
 
 lv.goals.forEach((q,i)=>{if(!goalsDone[i]&&q.d()){goalsDone[i]=1;if(q.on)q.on();else{cue('collect');if(msgT<=0)say('Verkefni lokið. Finndu skjól.',2)}}});
 for(const p of parts){p.l-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.big?0:400*dt}parts=parts.filter(p=>p.l>0);
 msgT-=dt;shake-=dt;flash-=dt;if(banner&&(banner.t-=dt)<=0)banner=null;
 heat=Math.min(100,heat);blood=Math.min(100,blood);
 if(P.y>ROWS*T+40)blood=0;
 if(blood<=0&&hum().regen&&!S.risen&&!dawn){S.risen=1;S.wound=0;blood=40;P.inv=2.2;P.feed=null;P.lock=0;if(P.y>ROWS*T||P.fellOut){const s=P.safe||{x:P.x,y:P.y};P.x=s.x;P.y=s.y}P.vx=P.vy=0;flash=.6;impact=.25;cue('evolve');ring(P.x,P.y-P.h/2,'#ff3b55');blip(P.x,P.y-20,'#c3122f',30);banner={a:'Endurnýjun',b:'Þú rís upp aftur',c:'Fornvampíran deyr ekki svo auðveldlega. Næst verður enginn annar séns í nótt.',t:3.5}}
 if(blood<=0){blood=0;if(P.y>ROWS*T&&!dawn){die('Þú féllst í djúpið','Vængirnir báru þig ekki alla leið. Haltu ↑ inni í loftinu til að fljúga.');return}die(dawn?'Sólin reis':'Þorstinn sigraði',dawn?'Þú náðir ekki í skjól fyrir dögun og brannst upp í morgunsólinni.':'Blóðforðinn kláraðist. Nærðu þig oftar og forðastu árásir.')}}

function finale(){mode='choice';cue('memory');held={};
 panel(`<div class="cap">Nótt X · Dögunin</div><h2>Viðfangsefni núll</h2>
 <p>Sólin rís yfir hafinu. Þú stendur í geislunum og brennur ekki. Viðfangsefni núll stendur í skugga bryggjuhússins og réttir fram höndina.</p>
 <p>„Þú hélst í mennskuna í tíu nætur. Ef þú tekur í höndina á mér get ég staðið í sólinni með þér. Eftir þrjú hundruð ár.“</p>
 <div class="row"><button class="go" data-act="share">Taka í höndina á honum</button><button data-act="refuse">Stíga til baka</button></div>`)}
function die(a,b){mode='dead';cue('death');panel(`<div class="cap">Nótt ${night+1} · ${lv.title}</div><h2>${a}</h2><p>${b}</p><div class="row"><button class="go" data-act="retry">Reyna nóttina aftur</button><button data-act="menu">Aðalvalmynd</button></div>`)}

function nightDone(){mode='news';cue('won');
 for(const k of ['kills','spared','wit','cams','memory'])tot[k]=(tot[k]||0)+(S[k]||0);
 const h=[],pl=lv.place;
 if(S.kills)h.push(`${S.kills===1?'Lík fannst':S.kills+' lík fundust'} í ${pl}. Lögreglan útilokar ekki að um raðmorðingja sé að ræða.`);
 if(S.spared)h.push(`${S.spared===1?'Manneskja fannst':S.spared+' manneskjur fundust'} meðvitundarlaus${S.spared>1?'ar':''} með undarleg bitsár á hálsi.`);
 if(S.wit)h.push('Vitni lýsa „ófreskju“ sem hvarf upp vegg á ógnarhraða.');
 if(S.cams)h.push('Óskýr upptaka úr öryggismyndavél vekur óhug á netinu.');
 if(S.bags)h.push(`${S.bags} blóðpokum var stolið af Borgarsjúkrahúsinu í nótt.`);
 if(S.choice==='share')h.push('Sjómenn sáu tvær manneskjur standa á enda gömlu bryggjunnar í sólarupprásinni. Önnur þeirra grét.');
 if(S.choice==='refuse')h.push('Sjómenn fundu ösku á enda gömlu bryggjunnar. Vindurinn bar hana út á haf.');
 if(S.pages)h.push('Næturvörður dómkirkjunnar heyrði fótatak í grafhvelfingunni, þar sem enginn hefur stigið fæti í tvær aldir.');
 if(S.hunter&&night===8)h.push('Stórmeistari Reglu veiðimannanna er horfinn. Reglan hefur boðað til neyðarfundar.');
 if(S.risen)h.push('Vitni segja að særð vera hafi risið upp af gólfinu eins og ekkert hefði í skorist.');
 if(S.hunter&&night===3)h.push('Maður í síðum frakka fannst látinn á húsþaki. Hjá honum lá útfjólublár lampi.');
 if(S.gates)h.push('Frumsýningargestir í óperuhúsinu muna ekkert eftir kvöldinu. Dyraverðir fundust standandi og starandi út í loftið.');
 if(S.spots)h.push('Kastljós á húsþökum við ána fundust mölbrotin. Íbúar segjast hafa séð risavaxna leðurblöku bera við tunglið.');
 if(S.zero&&night===7)h.push('Klukkuturninn sló þrettán högg á miðnætti. Enginn hefur getað útskýrt það.');
 if(S.zero&&night===6)h.push('Starfsfólk óperunnar segir konungsstúkuna hafa staðið auða í heila öld. Samt logaði þar ljós í nótt.');
 if(S.gens)h.push('Sprenging í vöruhúsi við höfnina. Vitni heyrðu öskur og brothljóð langt fram á nótt.');
 if(S.walls>2)h.push('Verkfræðingar skilja ekki hvernig steinveggir vöruhússins voru rifnir innan frá.');
 if(S.squad)h.push(night===4?`${S.squad} meðlimir sérsveitar fundust meðvitundarlausir á húsþökum. Yfirvöld neita að tjá sig.`:`${S.squad} veiðimenn Reglunnar fundust meðvitundarlausir í ${pl}.`);
 if(S.poison)h.push('Heilbrigðisyfirvöld vara við: blóð nokkurra borgarbúa reyndist bera óþekkt eitur.');
 if(night===0)h.push('Meindýraeyðar kvarta undan óvenju árásargjörnum rottum í holræsunum.');
 if(!h.length)h.push('Kyrrlát nótt í borginni. Enginn virðist hafa tekið eftir neinu.');
 const lad=LADDER.map(([n,a],i)=>`<span class="${i+1===stage?'on':i+1<stage?'done':''}"><b>${i+1}</b> ${n}<br>${a}</span>`).join('');
 const last=night===NIGHTS.length-1;
 heat=Math.round(heat*.7);
 const warn=heat>=60?'Útgöngubann er líklegt næstu nótt.':heat>=30?'Lögreglan mun auka eftirlit næstu nótt.':'Borgin grunar ekkert enn.';
 if(last){end(h);return}
 blood=Math.max(55,Math.min(90,blood));
 save={night:night+1,stage,heat,blood,tot:{...tot}};store();
 panel(`<div class="cap">Nótt ${night+1} lokið · ${Math.floor(time)} sek.</div><h2>Í skjóli: ${lv.hide}</h2>
 <div class="news"><b>Morgunfréttir</b>${h.map(x=>`<div>${x}</div>`).join('')}</div>
 <div class="keys">${S.memory?memoir[night]:'Minningabrotið varð eftir í myrkrinu.'}</div>
 <div class="cap" style="margin-top:15px">Minningar ${tot.memory}/${NIGHTS.length} · Árvekni borgarinnar · ${heat}%</div><div class="meter"><i style="width:${heat}%"></i></div><p class="keys">${warn}</p>
 <details><summary>Þróun · stig ${stage} af 10</summary><div class="ladder">${lad}</div></details>
 <div class="row"><button class="go" data-act="next">Nótt ${night+2}: ${NIGHTS[night+1].title}</button></div>`)}

function end(h){mode='end';const t=tot,all=t.kills+t.spared,hu=all?Math.round(t.spared/all*100):100;
 try{localStorage.removeItem('bloodbound-v1')}catch(e){}save=null;
 const verdict=t.kills===0?'Þú þyrmdir öllum sem þú drakkst úr. Mennskan lifir enn innra með þér, en hungrið vex með hverri nótt.':hu>=50?'Þú hefur tekið líf, en oftar sleppt takinu. Þú ert enn á mörkunum.':'Skrímslið er að sigra. Borgin óttast þig og þú ert farinn að njóta þess.';
 panel(`<div class="cap">${['','Ein','Tvær','Þrjár','Fjórar','Fimm','Sex','Sjö','Átta','Níu','Tíu'][NIGHTS.length]} nætur að baki</div><h2>Þú lifðir af</h2>
 <div class="news"><b>Morgunfréttir</b>${h.map(x=>`<div>${x}</div>`).join('')}</div>
 <p>Látnir: <b>${t.kills}</b> · Sleppt lifandi: <b>${t.spared}</b> · Vitni: <b>${t.wit}</b> · Myndavélar: <b>${t.cams}</b></p>
 <div class="cap">Mennska · ${hu}%</div><div class="meter"><i style="width:${hu}%"></i></div>
 <p>${verdict}</p>
 <div class="cap">Minningabrot · ${t.memory}/${NIGHTS.length}</div>
 <p>${t.memory===NIGHTS.length?'Þú stingur lyklinum í skrána. Handan dyranna ilmar kaffið. „Þarna ertu loksins,“ segir röddin sem þú hélst að þú hefðir glatað. Í fyrsta sinn í '+['','Ein','Tvær','Þrjár','Fjórar','Fimm','Sex','Sjö','Átta','Níu','Tíu'][NIGHTS.length].toLowerCase()+' nætur manstu eigið nafn.':'Bláu minningabrotin geyma sögu þína. Finndu eitt á hverri nóttu til að komast að því hver bíður þín.'}</p>${S.choice?`<p>${S.choice==='share'?'Þú tekur í kalda höndina. Sólin skín á ykkur bæði. Viðfangsefni núll lokar augunum og brosir í fyrsta sinn í þrjú hundruð ár. Svo gengur hann út í morguninn, frjáls, og þú sérð hann aldrei aftur.':'Þú stígur til baka. Sólargeislinn nær honum án þín. Hann kinkar kolli, eins og hann hafi alltaf vitað þetta, og verður að ösku sem vindurinn ber út á haf. Bölvunin endar með honum, en ekki með þér.'}</p><p>${hu>=50?'Á daginn gengur þú um borgina eins og hver önnur manneskja. Á nóttunni vakir þú yfir henni úr myrkrinu. Tvöfalt líf, en það er þitt líf.':'Á daginn brosir þú til nágrannanna. Á nóttunni veiðirðu. Borgin veit ekki að skrímslið býr í næsta húsi.'}</p>`:'<p>Fyrsta kafla lýkur hér. Þú ert enn bundinn nóttinni.</p>'}
 <div class="tag">Þú varst einu sinni manneskja.<br>Hvað myndirðu gera til að verða það aftur?</div>
 <div class="row"><button class="go" data-act="new">Spila aftur</button></div>`)}

