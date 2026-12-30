const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* Belgilar */
const IK={savat:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',kar:'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12',kitob:'M12 6c-2-1.500-5-2-9-2v14c4 0 7 .500 9 2 2-1.500 5-2 9-2V4c-4 0-7 .500-9 2zM12 6v14',chap:'M15 5l-7 7 7 7',oldin:'M18 6l-8 6 8 6zM6 6v12',key:'M6 6l8 6-8 6zM18 6v12',ijro:'M8 5l11 7-11 7z',tox:'M8 5v14M16 5v14',halqa:'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',oy:'M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z',quyosh:'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19',olov:'M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-2 1-3.500 2-4.500 0 2 1 3 2 3 1.500-2 .500-6 2-9.500z',sub:'M3 5h18v14H3zM7 11h4M7 15h7M14 11h3',sha:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3',dik:'M4 20l1-4L16 5l3 3L8 19zM14 7l3 3',bosh:'M3 8h4M17 8h4M9 8h6M4 16h16M9 5v6M15 5v6',test:'M9 9a3 3 0 1 1 4 2.800c-.700.300-1 .800-1 1.700M12 17v.010M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z'};
function ik(n,o=20){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');for(const[k,v]of Object.entries({width:o,height:o,viewBox:'0 0 24 24',fill:['ijro','oldin','key'].includes(n)?'currentColor':'none',stroke:'currentColor','stroke-width':n==='tox'?4:2,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))s.setAttribute(k,v);p.setAttribute('d',IK[n]);s.append(p);return s}
const vaqt=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60|0).padStart(2,'0');
const tok=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/\b([a-z])-(?=[a-z]\b)/g,'$1').replace(/\bd\.c\b\.?/g,'dc').replace(/(\d)-(?=\d)/g,'$1').replace(/\ba\.m\b\.?/g,"a'm").replace(/\bco-work/g,'cowork').match(/[a-z0-9']+/g)||[];
const muqova=d=>d.rasm||'https://i.ytimg.com/vi/'+d.yt+'/hqdefault.jpg';
let ozim=[];try{ozim=JSON.parse(localStorage.vi_darslar||'[]')}catch{}
let lug=[];try{lug=JSON.parse(localStorage.vi_lugat||'[]')}catch{}
const saqla=()=>{try{localStorage.vi_lugat=JSON.stringify(lug);window.ozgardi&&ozgardi();return true}catch{return false}},KUN=864e5,ORALIQ=[0,1,3,7,16,35];
let D,P,rejim='sub',ix=0,uzk=true,oxirgi=-1,rec,navbat=0,uzh=1,halqa=false,kutH=0;

/* --- Subtitr o'qish --- */
function srt(s){const n=x=>x.replace(',','.').split(':').reduce((a,b)=>a*60+ +b,0),r=[];
 for(const blok of s.replace(/\r/g,'').split(/\n\s*\n/)){const l=blok.trim().split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)continue;
  const [a,b]=l[i].split('-->').map(x=>n(x.trim().split(/\s+/)[0])),t=l.slice(i+1).join(' ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();if(t&&b>a)r.push({a,b,t})}
 return r.sort((x,y)=>x.a-y.a)}
/* YouTube'ning "Show transcript" oynasidan ko'chirilgan matn: "0:05" va undan keyin gap */
/* Nusxa olinganda YouTube vaqt, uning o'qilishi va gapni yopishtirib yuboradi: "3:453 минуты 45 секундthere are". O'qilishi vaqtga teng bo'lsagina olib tashlanadi */
function belgisiz(l,a){let s=l,n=0,k=0;for(;!k||n<a;k++){const m=s.match(/^[\s,]*(\d+)\s*(час[а-яё]*|минут[а-яё]*|секунд[а-яё]*|soat|daqiqa|minut(?!e)|soniya|sekund|hour|minute|second)/i);if(!m)break;s=s.slice(m[0].length);if(/^(hour|minute|second)$/i.test(m[2])&&+m[1]!==1)s=s.replace(/^s/i,'');n+=m[1]*(/^(час|soat|hour)/i.test(m[2])?3600:/^(мин|daq|min)/i.test(m[2])?60:1)}return k&&n===a?s.trim():l}
function transkript(s){const r=[];let yangi=false;for(let l of s.replace(/\r/g,'').split('\n')){l=l.trim();if(!l||/^(эпизод|глава|раздел|chapter|bo'lim|bob|qism) \d+: /i.test(l))continue;
  const m=l.match(/^((?:\d+:)?\d{1,2}:[0-5]\d)(.*)$/);if(m){const a=m[1].split(':').reduce((a,b)=>a*60+ +b,0),t=m[2].trim();r.push({a,t:belgisiz(t,a)});yangi=!t;continue}
  const o=r.at(-1);if(!o)continue;if(yangi){yangi=false;l=belgisiz(l,o.a)}else if(/[а-яё]/i.test(l)&&!/[a-z]/i.test(l)&&/[a-z]/i.test(o.t))continue;o.t+=' '+l}
 return tozaQ(r)}
/* [Music] yozuvi gap qachon tugaganini bildiradi: avval tugash vaqti olinadi, keyin u tashlab yuboriladi */
const izohsiz=t=>t.replace(/(^|\s)-\s*\[[^\]]*\](?:\s*\[[^\]]*\])*(?=\s+-|\s*$)/g,'$1').replace(/((?:^|\s)-)\s*\[[^\]]*\]\s*/g,'$1').replace(/\[[^\]]*\]/g,' ').replace(/\s+/g,' ').trim().replace(/^-(?=\S)(?!.*\s-\S)/,'');/* gapiruvchi chiziqchasi faqat ikki kishi gapirganda qoladi */
function tozaQ(r){r.forEach((x,i)=>{const k=r[i+1];x.t=izohsiz(x.t);const uz=x.a+2+x.t.split(' ').length*.6;x.b=k&&k.a>x.a?Math.min(k.a,uz):uz});return r.filter(x=>x.t)}
const oqi=s=>s.includes('-->')?srt(s):transkript(s);
function ytId(h){const m=h.trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)||h.trim().match(/^([\w-]{11})$/);return m&&m[1]}
/* Bo'lak-bo'lak subtitrni to'liq gaplarga yig'adi: tarjima surilib ketmaydi */
function gaplar(en){const r=[],jm=en.reduce((n,e)=>n+e.t.split(' ').length,0),nuq=en.filter(e=>/[.?!]/.test(e.t)).length*25>=jm,sek=nuq?12:6,soz=nuq?22:12;/* avtomatik subtitrda nuqta bo'lmaydi: qisqa bo'laklar qoladi */for(const e of en){const o=r.at(-1);
 if(o&&!/[.?!]["')\]]*$/.test(o.t)&&e.a-o.b<1.2&&e.b-o.a<=sek&&(o.t+' '+e.t).split(' ').length<=soz){o.m.push([o.t.length+1,e.a]);o.t+=' '+e.t;o.b=Math.max(o.b,e.b)}else r.push({...e,m:[[0,e.a]]})}return r}
function birlashtir(en,uz){en=gaplar(en);
 const r=en.map(e=>({a:e.a,b:e.b,en:e.t,uz:'',m:e.m}));
 uz.forEach(u=>{let k=-1,eng=0;r.forEach((e,i)=>{const o=Math.min(e.b,u.b)-Math.max(e.a,u.a);if(o>eng){eng=o;k=i}});if(k>=0)r[k].uz+=(r[k].uz?' ':'')+u.t});return r}

/* t paytda gapning nechanchi harfi aytilyapti. m: bo'laklarning [harf, vaqt] belgilari. Bo'lakdan keyingi pauza so'zlarga yoyilmaydi (taxminan sekundiga 12 harf) */
function harfda(q,t,m=q.m){if(!m)return(t-q.a)/(q.b-q.a)*q.en.length;let i=m.findLastIndex(x=>x[1]<=t);if(i<0)i=0;const[h,a]=m[i],[h2,b]=m[i+1]||[q.en.length+1,q.b];return h+Math.min(1,Math.max(0,(t-a)/Math.max(.2,Math.min(b-a,(h2-h)/12))))*(h2-h-.01)}

/* --- Pleyerlar: bir xil interfeys --- */
function ovozPleyer(d){let t=0,on=false,rate=1,gap=-1,gapir=false,kut=0,old=performance.now();const S=window.speechSynthesis;
 const s=el('div','sahna'),b=el('b',0,d.nom),u=el('span',0,'Namuna dars: ovozni brauzer o\'qiydi');s.append(b,u);$('ekran').replaceChildren(s);
 const jim=()=>{gap=-1;gapir=false;S&&S.cancel()};
 const yashir=()=>{b.textContent=rejim==='test'||rejim==='ielts'?d.nom:'Tinglang';u.textContent=''};
 const ayt=i=>{gap=i;kut=0;b.textContent=d.q[i].en;u.textContent=uzk?d.q[i].uz:'';if(rejim==='dik'||rejim==='bosh')yashir();
  if(!S)return;const x=new SpeechSynthesisUtterance(d.q[i].en);x.lang='en-US';x.rate=.95*rate;const v=engOvoz();if(v)x.voice=v;gapir=true;x.onend=x.onerror=()=>{if(gap===i)gapir=false};S.speak(x)};
 return{ol:()=>t,on:()=>on,uzun:()=>d.q.at(-1).b,play(){on=true;old=performance.now()},pause(){on=false;jim()},yashir,seek(x){const q=d.q.findLast(q=>q.a<=x+.05);t=q?q.a:0;jim()},tez(r){rate=r},
  tik(){const n=performance.now(),dt=(n-old)/1000;old=n;if(!on)return;const i=d.q.findLastIndex(q=>q.a<=t);if(i>=0&&i!==gap&&!gapir)ayt(i);
   let y=t+dt*rate;if(i>=0&&y>=d.q[i].b&&gapir&&(kut+=dt)<6)y=d.q[i].b-.02;t=y;if(t>=this.uzun()){t=this.uzun();this.pause()}},yop:jim}}
let ytApi;function ytYukla(){return ytApi||=new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=ok;const s=el('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytApi=null;no()};document.head.append(s)})}
function ytPleyer(d){let p,tayyor=false,yopiq=false,rate=1,ks=null,kp=false,ccv=0;/* gap video ostida bor: YouTube'ning o'z subtitri qachon yuklansa ham o'chiriladi */const ccOch=()=>{try{if(!yopiq&&p.getOptions()?.includes('captions')){p.setOption('captions','track',{});p.unloadModule('captions')}}catch{}};const xato=m=>{if(!yopiq){const s=el('div','sahna');s.append(el('b',0,m));$('ekran').replaceChildren(s)}};
 $('ekran').replaceChildren(el('div'));const joy=$('ekran').firstChild;
 ytYukla().then(()=>{if(yopiq)return;p=new YT.Player(joy,{videoId:d.yt,playerVars:{playsinline:1,rel:0,controls:0,fs:0/* boshqaruv o'zimizniki: video toza ko'rinadi */,...(d.boshi?{start:Math.floor(d.boshi)}:{})},events:{onReady(){tayyor=true;p.setPlaybackRate(rate);if(ks!=null)p.seekTo(ks,true);if(kp)p.playVideo()},onApiChange(){ccOch()},onStateChange(e){if(e.data===1)ccOch()},onError(){tayyor=false;xato("Bu video ochilmadi. Egasi boshqa saytlarda ko'rsatishni yopgan bo'lishi mumkin.")}}})},()=>xato("YouTube'ga ulanib bo'lmadi. Internetni tekshiring."));
 return{ol:()=>tayyor?p.getCurrentTime():0,on:()=>tayyor&&p.getPlayerState()===1,uzun:()=>d.oxiri||tayyor&&p.getDuration()||d.q.at(-1).b,play(){tayyor?p.playVideo():kp=true},pause(){tayyor?p.pauseVideo():kp=false},yashir(){},seek(x){tayyor?p.seekTo(x,true):ks=x},tez(r){rate=r;tayyor&&p.setPlaybackRate(r)},tik(){if(tayyor&&Date.now()-ccv>1000){ccv=Date.now();ccOch()}if(d.oxiri&&this.on()&&this.ol()>=d.oxiri)this.pause()},yop(){yopiq=true;tayyor&&p.destroy()}}}

/* O'zi qo'shgan darsning bo'limi: odam tanlagani, bo'lmasa kanal yoki nomidan */
const MULTK=/netflix jr|trash truck|cartoon|multfilm|мультик|мультфильм|animated|animation|disney|pixar|dreamworks|nickelodeon|nick jr|peppa|bluey|paw patrol|cocomelon|tom (and|&) jerry|spongebob|\bkids\b/i,bolim=d=>d.bolim||(MULTK.test(d.kanal+' '+d.nom)?'multfilm':/harry potter|garri potter|movieclips|warner bros/i.test(d.kanal+' '+d.nom)?'kino':/interview|intervyu|интервью/i.test(d.nom)?'intervyu':'video');
/* --- Bosh sahifa --- */
function uy(){kinoYop();tomYop();P&&P.yop();P=null;navbat++;ttKarta();jimRec();$('dars').hidden=$('lugat').hidden=$('sozdars').hidden=true;$('uy').hidden=false;const mm=lug.filter(x=>x.k<=Date.now()).length;const lb=$('lugoch'),ls=el('i',mm?'bor':'',mm||lug.length);lb.replaceChildren(ik('kitob',18),el('b',0,"Lug'atim"),ls);lb.setAttribute('aria-label',`Lug'atim: ${lug.length} ta so'z`+(mm?`, ${mm} tasi takrorlashga tayyor`:''));lb.title=lb.getAttribute('aria-label');const r=$('royxat');r.replaceChildren();
 for(const d of[...ozim,...NAMUNA]){const g=el('div'),b=el('button','dars'),ra=el('span','rasm'),i=el('span','mal'),n=d.q.filter((_,k)=>tt.b[d.id+':'+k]).length;
  if(d.yt||d.rasm){const m=el('img');m.alt='';m.loading='lazy';m.src=muqova(d);m.onerror=()=>m.remove();ra.append(m)}
  ra.append(el('span','dj',d.daraja),el('span','uzunl',vaqt((d.oxiri||d.q.at(-1).b)-(d.boshi||0))));i.append(el('b',0,d.nom),el('small',0,(d.yt||d.fayl?'Video':'Namuna')+', '+(n?`${n} / ${d.q.length} gap aytildi`:d.q.length+' ta gap')));if(n)i.append(chizgi(n/d.q.length));
  b.append(ra,i);b.onclick=()=>och(d);g.append(b);r.append(g);
  if(ozim.includes(d)){b.style.height='auto';const q=el('div','ozb'),s=el('select'),x=el('button','ik');x.append(ik('savat',18));x.title="O'chirish";for(const[k,n]of[['video','Video dars'],['multfilm','Multfilm'],['kino','Kino'],['intervyu','Intervyu']]){const o=el('option',0,n);o.value=k;s.append(o)}s.value=bolim(d);s.setAttribute('aria-label',`«${d.nom}» bo'limi`);s.onchange=()=>{d.bolim=s.value;try{localStorage.vi_darslar=JSON.stringify(ozim)}catch{}drBelgi(d);uy()};x.type='button';x.setAttribute('aria-label',"«"+d.nom+"» darsini o'chirish");x.onclick=()=>{if(confirm("Dars o'chirilsinmi?")){ozim=ozim.filter(y=>y!==d);localStorage.vi_darslar=JSON.stringify(ozim);drBelgi(d,1);uy()}};q.append(s,x);g.append(q)}}}
/* --- Dars --- */
const REJIM={sub:'Subtitr',sha:'Shadowing',dik:'Diktant',bosh:"Bo'sh joy",test:'Test',ielts:'IELTS'};
/* Darslar faqat hisob bilan ochiladi. Kirmagan bo'lsa kirish oynasi chiqadi, kirgach o'zi bosgan dars ochiladi (f) */
let kutish=null;
function darvoza(f){if(typeof hisob==='undefined'||hisob)return false;hsOch(null,f);return true}
function och(d){if(darvoza(()=>och(d)))return;$('dars').className=uzh===2?'xiral':'';halqaQoy(false);pill();D=d;ix=0;oxirgi=-1;tugash=null;$('uy').hidden=$('lugat').hidden=$('sozdars').hidden=true;$('dars').hidden=false;$('nom').textContent=d.yt&&TOMOSHA.find(x=>x.yt===d.yt)?.nom||d.nom.split(' | ')[0];rejim='sub';$('tez').textContent='1x';P=d.yt?ytPleyer(d):d.fayl?faylPleyer(d):ovozPleyer(d);chiz();if(YON.matches)kinoOch(true)}
let tugash=null;const gap=i=>gap2(D.q[i]);function gap2(q){P.pause();P.seek(q.a);tugash=q.b;P.play()}
function almash(r){jimRec();P.pause();tugash=null;rejim=r;oxirgi=-1;halqaQoy(false);P.yashir();chiz()}
/* Bu videolarda inglizcha yozuv tasvirning o'zida bor: javob ko'rinib qolmasligi uchun pastki qismi yopiladi */
const yozuvli=d=>!!d.yt&&/^(voa\d|a2(ish|sayohat|tosh|qor|asal)$|b1suhbat$|bek\d)/.test(d.id),parda=v=>$('dars').classList.toggle('parda',v&&yozuvli(D));
function chiz(){navbat++;parda(rejim==='dik'||rejim==='bosh');const r=$('rejim');r.replaceChildren(...Object.entries(REJIM).filter(([k])=>k==='test'?TEST[D.id]:k==='ielts'?IELTS[D.id]:true).map(([k,n])=>{const b=el('button');b.append(ik(k),el('span',0,n));b.setAttribute('aria-pressed',k===rejim);b.onclick=()=>almash(k);return b}));
 const j=$('joy');j.replaceChildren();j.scrollTop=0;izoh(rejim==='sub'?D.q[ix]:null);if(rejim==='sub'){const Q=el('div');Q.id='qatorlar';
 if(D.q.length>15){const f=el('input');f.id='izla';f.type='search';f.placeholder='Matndan qidirish';f.setAttribute('aria-label','Matndan qidirish');f.oninput=()=>{const s=f.value.trim().toLowerCase();D.q.forEach((q,i)=>Q.children[i].hidden=!!s&&!(q.en+' '+q.uz).toLowerCase().includes(s))};j.append(f)}
 D.q.forEach((q,i)=>{const b=el('div','qator'),v=el('button','vaqt');v.append(ik('ijro',11),vaqt(q.a-(D.boshi||0)));v.setAttribute('aria-label',(i+1)+'-gapni tinglash');b.append(v,sozlar(q,el('span','en')));if(uzk&&q.uz)b.append(uzEl(q));b.onclick=()=>otga(i);Q.append(b)});j.append(Q)}else mashq(j);if(rejim==='sub'&&D.manba)j.append(manba())}
function uzEl(q){const u=el('span','uz',q.uz);u.onclick=e=>{if(uzh===2&&!u.classList.contains('och')){e.stopPropagation();u.classList.add('och')}};return u}
function izoh(q){const z=$('izoh');z.replaceChildren();z.hidden=!q;z.classList.toggle('uzun',!!q&&q.en.length>75);if(q){z.append(sozlar(q,el('div','en')));if(uzk&&q.uz){const u=uzEl(q);z.append(u)}}}
function otga(i){if(!D.q[i])return;ix=i;tugash=null;kutH=Date.now();P.seek(D.q[i].a);P.play()}
function halqaQoy(v){halqa=v;$('halqa').setAttribute('aria-pressed',v)}
function sozlar(q,en){q.en.split(' ').forEach((w,k)=>{if(k)en.append(' ');const x=el('button','w',w);x.onclick=e=>{e.stopPropagation();soz(w,q)};en.append(x)});return en}
function manba(){const p=el('p','x','Manba: '),a=el('a',0,D.manba.nom);a.href=D.manba.url;a.target='_blank';a.rel='noopener';p.style.margin='16px 8px';p.append(a);return p}
const tugma=(n,f,a)=>{const b=el('button','t'+(a?' a':''),n);b.type='button';b.onclick=f;return b};
function solishtir(asl,siz){const a=tok(asl),b=tok(siz),L=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=a.length-1;i>=0;i--)for(let k=b.length-1;k>=0;k--)L[i][k]=a[i]===b[k]?L[i+1][k+1]+1:Math.max(L[i+1][k],L[i][k+1]);
 const r=[];let i=0,k=0;while(i<a.length||k<b.length){if(i<a.length&&k<b.length&&a[i]===b[k]){r.push(['ha',a[i++]]);k++}else if(k>=b.length||(i<a.length&&L[i+1][k]>=L[i][k+1]))r.push(['yetmadi',a[i++]]);else r.push(['ortiq',b[k++]])}
 return{r,foiz:Math.round(100*L[0][0]/Math.max(a.length,b.length,1))}}
function natija(q,s,A=q.en){const n=$('natija'),{r,foiz}=solishtir(A,s);n.replaceChildren(el('b',foiz===100?'ha':'',foiz===100?"To'g'ri!":foiz+"% to'g'ri"));const p=el('p','katta');
 r.forEach(([t,w])=>p.append(el('span',t==='ha'?'ha':t==='ortiq'?'yoq w2':'yoq',w),' '));n.append(p);if(foiz<100)n.append(el('p','x',"Qizil so'zlar tushib qolgan, ustiga chizilganlari ortiqcha."));if(q.uz)n.append(el('p','x',q.uz))}
/* --- So'z oynasi va lug'at --- */
/* Oldindan yozilgan tabiiy ovoz (ovoz/ papkasi, ro'yxati ovozlar.js da). Yozuvi yo'q so'zni brauzer o'qiydi, bor ovozlarning eng yaxshisi bilan */
let ovA,ovB;
const ovKod=t=>{let n=2166136261;for(const c of t)n=Math.imul(n^c.codePointAt(0),16777619)>>>0;return n.toString(36)};
const ovBor=t=>typeof OVOZ!=='undefined'&&OVOZ.has(ovKod(t.trim()));
function engOvoz(){const b=v=>(/natural|neural|premium|enhanced/i.test(v.name)?8:0)+(/google|siri|samantha|\b(ava|aria|jenny|allison)\b/i.test(v.name)?4:0)+(/^en.US/i.test(v.lang)?2:0)-(/espeak|compact|eloquence/i.test(v.name+v.voiceURI)?6:0);return(window.speechSynthesis?.getVoices()||[]).filter(v=>/^en/i.test(v.lang)).sort((x,y)=>b(y)-b(x))[0]}
function brauzerOvoz(x){const S=window.speechSynthesis;if(!S)return;const u=new SpeechSynthesisUtterance(x),v=engOvoz();u.lang='en-US';u.rate=.9;if(v)u.voice=v;S.speak(u)}
function jimOvoz(){window.speechSynthesis?.cancel();if(ovA){ovA.onended=ovA.onerror=null;ovA.pause()}ovB?.();ovB=null}
/* Matnni so'zlarga ajratadi: iboralar belgisi (mark) buzilmaydi, bitta so'z ikki bo'lakka tushsa ham raqami bir */
function sozBol(e){if(e.ovS)return e.ovS;const L=[],B=[],w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let i=-1,yangi=true;while(w.nextNode())B.push(w.currentNode);
 for(const n of B)n.replaceWith(...n.data.split(/(\s+)/).filter(Boolean).map(x=>{if(!x.trim()){yangi=true;return x}if(yangi)i++;yangi=false;const s=el('span','ovs',x);(L[i]??=[]).push(s);return s}));return e.ovS=L}
/* O'qilayotgan so'zni belgilab boradi */
function sozYur(e,V){const L=sozBol(e);let h=-1,r;const qoy=i=>{if(i===h)return;L[h]?.forEach(s=>s.classList.remove('hoz'));L[i]?.forEach(s=>s.classList.add('hoz'));h=i},yur=()=>{const t=ovA.currentTime+.06;qoy(ovA.currentTime?V.findLastIndex(v=>v<=t):-1);r=requestAnimationFrame(yur)};yur();return()=>{cancelAnimationFrame(r);qoy(-1)}}
/* mat: o'qiladigan matn turgan element. tug berilsa, u ijro paytida To'xtatish tugmasiga aylanadi */
function ayt(x,tug,mat){const t=x.trim(),bu=tug&&tug.dataset.ijro;jimOvoz();if(bu)return;if(!ovBor(t))return brauzerOvoz(t);
 ovA??=new Audio;const tam=()=>{ovB?.();ovB=null};
 if(tug){const e=[...tug.childNodes];tug.dataset.ijro=1;tug.replaceChildren(ik('tox',16),"To'xtatish");ovB=()=>{delete tug.dataset.ijro;tug.replaceChildren(...e)}}
 const V=mat&&OVAQT[ovKod(t)];if(V){const a=ovB,b=sozYur(mat,V);ovB=()=>{a?.();b()}}
 let xato=false;const yiqil=()=>{if(xato)return;xato=true;tam();brauzerOvoz(t)};ovA.onended=tam;ovA.onerror=yiqil;ovA.src='ovoz/'+ovKod(t)+'.mp3';ovA.play().catch(e=>{if(e.name!=='AbortError')yiqil()})}
/* [talaffuz] yozuvi va karnay tugmasi; yozuvi yo'q so'zda faqat karnay */
function oqil(w){const p=el('span','ipa'),b=el('button','kar');b.type='button';b.append(ik('kar',18));b.title='Talaffuzini eshitish';b.setAttribute('aria-label',w+' talaffuzini eshitish');b.onclick=()=>ayt(w);if(IPA[w])p.append(el('span',0,'['+IPA[w]+']'));p.append(b);return p}
function soz(w,q){const k=tok(w)[0];if(!k)return;P?.pause();tugash=null;const d=$('varaq'),bor=lug.find(x=>x.w===k);d.replaceChildren();
 const h=el('h2',0,k),i=el('input');h.style.marginTop=0;i.id='varaqt';i.value=bor?bor.t:sozT(k);const l=el('label',0,"O'zbekcha tarjimasi");l.htmlFor='varaqt';if(!i.value)i.placeholder="Tarjimasi hali yo'q, o'zingiz yozing";
 const n=el('p','yoq'),t=el('div','q');n.setAttribute('role','alert');t.append(tugma(bor?'Yangilash':"Lug'atga saqlash",()=>{const v=i.value.trim();if(!v){n.textContent='Avval tarjimasini yozing.';return}
  if(bor)bor.t=v;else lug.push({w:k,t:v,g:q.en,u:q.uz,n:0,k:Date.now()});if(saqla())d.close();else n.textContent="Brauzer xotirasida joy qolmadi."},true),tugma('Yopish',()=>d.close()));
 d.append(h,oqil(k),l,i,el('p','x',q.en),n,t);d.showModal();t.firstChild.focus()}
$('varaq').onclick=e=>{if(e.target===$('varaq'))$('varaq').close()};
function lugatOch(){if(darvoza(()=>lugatOch()))return;tomYop();$('uy').hidden=$('sozdars').hidden=true;$('lugat').hidden=false;const j=$('lugich');j.replaceChildren();
 if(!lug.length){const p=el('div','panel lugb'),q=el('div','q');q.append(tugma("10 ta so'z o'rganish",()=>sozDars(SDARS.find(x=>!szTam(x))||SDARS[0]),true),tugma('Video darsni ochish',()=>och(hozDars())));p.append(el('h2',0,"Hali so'z yo'q"),el('p','x',"Videoda istalgan so'zni bosing va saqlang. So'z darslarida o'rganganlaringiz ham shu yerga tushadi. Keyin ularni unutmasingizdan oldin takrorlatamiz."),q);return j.append(p)}
 const m=lug.filter(x=>x.k<=Date.now());if(m.length)j.append(tugma(`Takrorlash (${m.length})`,()=>karta(m),true));else j.append(el('p','x',"Bugungi so'zlar takrorlandi."));
 for(const x of lug){const r=el('div','lq'),s=el('div');const u=el('div','lqs');u.append(el('b',0,x.w),oqil(x.w));s.append(u,el('div','x',x.t));const o=tugma("O'chirish",()=>{lug=lug.filter(y=>y!==x);saqla();lugatOch()});o.setAttribute('aria-label',x.w+" so'zini o'chirish");r.append(s,o);j.append(r)}}
function karta(m){const j=$('lugich'),x=m[0];j.replaceChildren();if(!x)return lugatOch();
 const t=el('div','q');j.append(el('p','x',`Qoldi: ${m.length}`),el('p','katta',x.w),oqil(x.w),el('p','x',x.g),t);
 t.append(tugma("Javobni ko'rsatish",()=>{t.replaceChildren(tugma('Bilaman',()=>baho(1),true),tugma('Bilmayman',()=>baho(0)));const a=el('div');a.append(el('p','katta ha',x.t));if(x.u)a.append(el('p','x',x.u));t.before(a)},true));
 const baho=ok=>{x.n=ok?Math.min(x.n+1,5):0;if(ok)x.k=Date.now()+ORALIQ[x.n]*KUN;saqla();karta(ok?m.slice(1):[...m.slice(1),x])}}
$('lugoch').onclick=lugatOch;$('lugorqa').onclick=uy;
function test(j){const T=TEST[D.id],m=el('div','mashq');let i=0,ball=0;j.append(m);const sav=()=>{m.replaceChildren();if(i===T.length){m.append(el('p','katta',`Natija: ${ball} / ${T.length}`),tugma('Qaytadan',()=>{i=ball=0;sav()},true));return}
 const[s,v,a]=T[i],n=el('div');n.id='natija';n.setAttribute('aria-live','polite');m.append(el('p','x',`Savol ${i+1} / ${T.length}`),el('p','katta',s));
 const bs=v.map((x,k)=>{const b=tugma(x,()=>{bs.forEach(y=>y.disabled=true);bs[a].classList.add('togri');if(k===a)ball++;else b.classList.add('xato');n.append(el('b',k===a?'ha':'yoq',k===a?"To'g'ri!":"Noto'g'ri. To'g'ri javob: "+v[a]));const d=el('div','q');d.append(tugma(i+1<T.length?'Keyingi savol':'Natijani ko\'rish',()=>{i++;sav()},true));n.append(d)});b.classList.add('javob');m.append(b);return b});m.append(n)};sav()}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
/* Brauzer nutqni matnga aylantiradi. Yakuniy javob kelmasa, oxirgi eshitilgani olinadi */
function eshit(n,ok,h={}){if(rec&&rec.yoniq){rec.stop();return}const bu=navbat,holat=h.holat||(()=>{}),men=()=>bu===navbat&&rec===r;P.pause();tugash=null;jimRec();const r=rec=new SR();let v=null,xato='',tugadi=false,t;
 r.lang='en-US';r.maxAlternatives=3;r.interimResults=true;r.yoniq=true;n.replaceChildren('Eshityapman, gapiring...');holat(true);
 const tamom=()=>{if(tugadi)return;tugadi=true;clearTimeout(t);r.yoniq=false;if(!men())return;holat(false);if(xato==='aborted'){n.replaceChildren();return}if(v&&v[0].trim())return ok(v);
  n.replaceChildren(el('b','yoq',{'not-allowed':isSecureContext?"Mikrofonga ruxsat yo'q. Manzil qatoridagi belgini bosib, mikrofonga ruxsat bering.":'Mikrofon faqat https manzilda ishlaydi.','audio-capture':'Mikrofon topilmadi. Ulanganini tekshiring.',network:"Nutqni tekshirib bo'lmadi. Internetni tekshiring yoki saytni Chrome'da oching.",'service-not-allowed':"Bu brauzer nutqni tekshira olmaydi. Saytni Chrome'da oching.",'language-not-supported':"Bu brauzer nutqni tekshira olmaydi. Saytni Chrome'da oching."}[xato]||"Eshitilmadi. Mikrofonga yaqinroq gapirib ko'ring."));h.xato&&h.xato(xato)};
 r.onresult=e=>{if(tugadi||!men())return;const R=[...e.results],oxir=R.at(-1),bosh=R.slice(0,-1).map(x=>x[0].transcript).join(' ');v=[...oxir].map(x=>(bosh+' '+x.transcript).trim());if(oxir.isFinal===false)h.jonli&&h.jonli(v[0]);else{tamom();r.stop&&r.stop()}};
 r.onerror=e=>{xato=e.error;if(xato!=='no-speech')tamom()};r.onend=tamom;t=setTimeout(()=>{r.stop();t=setTimeout(()=>{r.abort();tamom()},2000)},12000);
 try{r.start()}catch{xato='service-not-allowed';tamom()}}
function jimRec(){if(rec){rec.yoniq=false;rec.abort()}}
/* Gapdagi so'zlarni bo'yaydi: aytilgani yashil, yakunda tushib qolgani qizil */
function boya(p,q,s,oxir){const h=s==null?[]:solishtir(yoy(q.en),yoy(s)).r.filter(x=>x[0]!=='ortiq').map(x=>x[0]==='ha');let i=0;for(const b of p.querySelectorAll('.w')){const m=tok(yoy(b.textContent)).length,k=h.slice(i,i+=m);b.classList.toggle('ha',!!m&&k.length===m&&k.every(Boolean));b.classList.toggle('yoq',!!oxir&&!!m&&!k.every(Boolean))}}

/* --- Tinglab takrorla: bitta gapni eshitib, ovoz chiqarib qaytarish --- */
const TT=NAMUNA.filter(d=>d.yt).flatMap(d=>d.q.map((q,i)=>({d,q,k:d.id+':'+i}))),MAQSAD=10,OTISH=60;
let tt={o:0,b:{},s:'',k:[],kun:[]};try{tt={...tt,...JSON.parse(localStorage.vi_takror||'{}')}}catch{}
const ttSaqla=()=>{try{localStorage.vi_takror=JSON.stringify(tt);window.ozgardi&&ozgardi()}catch{}};
const sana=(n=0)=>{const d=new Date();d.setDate(d.getDate()-n);return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const bugun=()=>tt.s===sana()?tt.k.length:0;
function ketma(){let n=0,i=tt.kun.includes(sana())?0:1;while(tt.kun.includes(sana(i++)))n++;return n}
function chizgi(f=bugun()/MAQSAD){const c=el('div','chiz'),i=el('i');i.style.width=Math.min(100,f*100)+'%';c.append(i);return c}
function pill(){const k=ketma();document.querySelectorAll('.pill.kun').forEach(p=>{p.hidden=!k;p.replaceChildren(ik('olov',16),k+' kun')});document.querySelector('.pill.bug').textContent=`Bugun ${bugun()} / ${MAQSAD}`}
function bahola(n,q,v,ok){const A=yoy(q.en),[s,f]=v.map(s=>[yoy(s),solishtir(A,yoy(s)).foiz]).sort((a,b)=>b[1]-a[1])[0];natija({en:q.en,uz:rejim==='tt'?'':q.uz},s,A);if(f>=OTISH)ok();else n.append(el('p',0,"Yana bir marta tinglab, sekinroq ayting."))}
function ttKarta(){pill();const n=bugun(),k=ketma(),nq=el('div','nuq');for(let i=0;i<MAQSAD;i++)nq.append(el('i',i<n?'b':''));
 $('kunlik').replaceChildren(nq,el('span',0,(n>=MAQSAD?`Maqsad bajarildi: ${n} ta gap`:`Bugun ${n} / ${MAQSAD} ta gap`)+(k?`, ketma-ket ${k} kun`:'')))}
/* "I'm" va "I am" gapirganda bitta narsa: taqqoslashdan oldin yoyiladi */
const yoy=s=>s.replace(/[’`]/g,"'").replace(/\blet's\b/gi,'let us').replace(/'m\b/gi,' am').replace(/'re\b/gi,' are').replace(/\b(it|he|she|who|how|what|where|that|there)'s\b/gi,'$1 is');
function ttBelgi(k){if(tt.s!==sana()){tt.s=sana();tt.k=[]}if(!tt.k.includes(k))tt.k.push(k);if(!tt.kun.includes(tt.s))tt.kun=[...tt.kun,tt.s].slice(-400);tt.b[k]=1;ttSaqla()}
function ttOch(){if(darvoza(()=>ttOch()))return;$('uy').hidden=true;$('dars').hidden=false;$('dars').className='tt';$('nom').textContent='Tinglab takrorla';rejim='tt';P&&P.yop();P=null;D=null;if(!TT[tt.o])tt.o=0;ttChiz()}
function ttOt(n){jimRec();let o=tt.o+n;if(o<0)return;if(o>=TT.length)o=Math.max(0,TT.findIndex(x=>!tt.b[x.k]));tt.o=o;ttSaqla();ttChiz()}
function ttChiz(){navbat++;const eskS=$('joy').querySelector('.dsub'),keng=eskS?!eskS.hidden:matchMedia('(min-width:900px)').matches;const x=TT[tt.o],q=x.q,j=$('joy');if(tt.d!==x.d.id){tt.d=x.d.id;ttSaqla()}if(D!==x.d){P&&P.yop();D=x.d;P=ytPleyer(D)}
 const n=el('div'),h=el('p','x'),c=el('div'),gp=sozlar(q,el('p','katta')),nav=el('div','q ttnav'),qayta=()=>{h.textContent=`Bugun ${bugun()} / ${MAQSAD} ta gap`;c.replaceChildren(chizgi())};n.id='natija';n.setAttribute('aria-live','polite');h.style.margin='0 0 6px';qayta();
 const ijro=v=>()=>{jimRec();P.tez(v);gap2(q)},oldi=bugun(),bel=(b,i)=>{b.prepend(ik(i,16));return b};
 const bajar=()=>{ttBelgi(x.k);pill();qayta();k.classList.add('a');if(oldi<MAQSAD&&bugun()>=MAQSAD)n.append(el('p','ha',`Bugungi maqsad bajarildi! Ketma-ket ${ketma()} kun.`))};
 const qol=tugma('Ovoz chiqarib aytdim',()=>{n.replaceChildren(el('b','ha','Barakalla!'));bajar();qol.disabled=true}),mk=el('div','mikq'),mb=el('button','mik'),my=el('span',0,'Bosing va gapiring');
 const holat=v=>{mb.classList.toggle('yon',v);mb.setAttribute('aria-pressed',v);my.textContent=v?"Eshityapman, bo'lgach bosing":'Yana aytish'};mb.type='button';mb.id='gapir';mb.append(ik('sha',34));mb.setAttribute('aria-label','Gapirish');
 mb.onclick=()=>{if(!(rec&&rec.yoniq))boya(gp,q);eshit(n,v=>{const A=yoy(q.en),[s,f]=v.map(s=>[s,solishtir(A,yoy(s)).foiz]).sort((a,b)=>b[1]-a[1])[0];boya(gp,q,s,true);
  n.replaceChildren(el('b',f>=OTISH?'ha':'yoq',f===100?"To'g'ri! Barakalla!":f>=OTISH?`Yaxshi! ${f}% to'g'ri`:"Yana bir marta tinglab, sekinroq ayting."));if(f<100)n.append(el('p','x','Siz aytdingiz: '+s));if(f>=OTISH)bajar()},
  {holat,jonli:s=>boya(gp,q,s),xato:()=>{if(!qol.isConnected)mk.after(qol)}})};mk.append(mb,my);
 const tb=el('div','q tttin');tb.append(bel(tugma('Tinglash',ijro(1)),'ijro'),bel(tugma('Sekin',ijro(.75)),'ijro'));const sb=bel(tugma('Subtitr',()=>{const d=j.querySelector('.dsub');d.hidden=!d.hidden;sb.setAttribute('aria-pressed',!d.hidden);if(!d.hidden){ttJoy();if(innerWidth<900)d.scrollIntoView({block:'start'})}}),'sub');sb.setAttribute('aria-pressed',keng);tb.append(sb);
 const k=tugma('Keyingi gap',()=>ttOt(1)),o=tugma('Oldingi',()=>ttOt(-1));o.disabled=!tt.o;nav.append(o,k);
 j.replaceChildren(h,c,gp,el('p','x',q.uz),tb,...(SR?[mk]:[]),...(SR&&isSecureContext?[]:[qol]),n,nav);j.append(ttSub(x,keng));if(D.manba)j.append(manba());j.scrollTop=0;ttJoy();ijro(1)()}
function ttJoy(){const L=$('joy').querySelector('.dsl'),on=L.querySelector('.on');L.scrollTop=on.offsetTop-L.clientHeight/2+on.clientHeight/2}
/* Bitta gap mashqida ham darsning butun subtitri ko'rinib turadi: gapni bossangiz, o'shanga o'tadi */
function ttSub(x,ochiq){const d=el('section','dsub'),s=el('h2',0,'Dars subtitri'),L=el('div','dsl'),b0=TT.findIndex(t=>t.d===x.d),i0=tt.o-b0;d.hidden=!ochiq;
 x.d.q.forEach((q,i)=>{const b=el('button','qator'+(i===i0?' on':''));b.type='button';b.append(el('span','en',q.en),el('span','uz',q.uz));if(i===i0)b.setAttribute('aria-current','true');b.onclick=()=>{jimRec();tt.o=b0+i;ttSaqla();ttChiz()};L.append(b)});
 const t=tugma("To'liq darsni ochish",()=>{const D0=x.d;P&&P.yop();P=null;och(D0);otga(i0)});t.classList.add('dst');t.prepend(ik('sub',17));d.append(s,L,t);return d}
{let y=null,x0=0;const j=$('joy');j.addEventListener('touchstart',e=>{y=rejim==='tt'&&e.touches.length===1?e.touches[0].clientY:null;x0=e.touches[0].clientX;j.dataset.t=j.scrollTop<=1?1:'';j.dataset.p=j.scrollTop+j.clientHeight>=j.scrollHeight-2?1:''},{passive:true});
 j.addEventListener('touchend',e=>{if(y==null)return;const f=y-e.changedTouches[0].clientY,g=Math.abs(x0-e.changedTouches[0].clientX);y=null;if(Math.abs(f)<70||g>Math.abs(f))return;if(f>0&&j.dataset.p)ttOt(1);else if(f<0&&j.dataset.t)ttOt(-1)},{passive:true})}
/* Shu darsning aytilmagan birinchi gapidan boshlaydi */
function ttDars(d){const b=TT.findIndex(x=>x.d===d);if(b<0)return mashqOch(d,'sha');if(TT[tt.o]?.d!==d){const y=d.q.findIndex((_,i)=>!tt.b[d.id+':'+i]);tt.o=b+Math.max(0,y);ttSaqla()}ttOch()}
function mashq(j){if(rejim==='test')return test(j);if(rejim==='ielts')return j.append(ieltsKarta(D));const q=D.q[ix],m=el('div','mashq'),kl=D.id+':'+ix,n=el('div');n.id='natija';n.setAttribute('aria-live','polite');
 m.append(el('p','x',`${ix+1} / ${D.q.length}`));const tb=el('div','q');tb.append(tugma('Tinglash',()=>gap(ix),true));
 if(rejim==='sha'){m.append(el('p','katta',q.en));if(uzk&&q.uz)m.append(el('p','x',q.uz));
  if(SR)tb.append(tugma('Gapirish',()=>eshit(n,s=>bahola(n,q,s,()=>{ttBelgi(kl);pill()}))));
  else n.textContent="Bu brauzer nutqni tekshira olmaydi. Tinglab, ovoz chiqarib takrorlang."; m.append(tb,n)}
 if(rejim==='dik'){const f=el('form'),i=el('input');i.setAttribute('aria-label','Eshitganingizni yozing');i.placeholder='Eshitganingizni yozing';i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;const t=el('button','t a','Tekshirish');t.style.marginTop='8px';
  const W=tok(q.en);let och=0;const yp=el('p','yashirin'),yz=()=>yp.replaceChildren(...W.map((w,k)=>el('span',0,k<och?w:'•'.repeat(w.length))));yz();const yb=tugma("1 ta so'z ochish",()=>{och++;yz();if(och>=W.length)yb.disabled=true});yb.style.margin='8px 0 0 8px';
  f.append(yp,i,t,yb);f.onsubmit=e=>{e.preventDefault();if(i.value.trim())natija(q,i.value)};m.append(tb,f,n)}
 if(rejim==='bosh'){const w=q.en.split(' '),nom=w.map((x,i)=>[tok(x)[0]||'',i]).sort((a,b)=>/\d/.test(a[0])-/\d/.test(b[0])||b[0].length-a[0].length),[soz,o]=nom[0];
  const p=el('p','katta');w.forEach((x,i)=>{if(i)p.append(' ');p.append(el('span',i===o?'bosh':'',i===o?'_____':x))});m.append(p);if(uzk&&q.uz)m.append(el('p','x',q.uz));
  const h=[...new Set(D.q.flatMap(x=>tok(x.en)))].filter(x=>x!==soz&&!/\d/.test(x)&&!tok(q.en).includes(x)).sort((a,b)=>Math.abs(a.length-soz.length)-Math.abs(b.length-soz.length)).slice(0,3);
  const v=el('div','q');[soz,...h].sort().forEach(x=>v.append(tugma(x,e=>{if(x===soz){p.querySelector('.bosh').textContent=w[o];p.querySelector('.bosh').className='ha';n.replaceChildren(el('b','ha',"To'g'ri!"));v.querySelectorAll('button').forEach(b=>b.disabled=true)}else{e.target.disabled=true;n.replaceChildren(el('b','yoq',"Bu emas. Yana tinglab ko'ring."))}})));m.append(tb,v,n)}
 const nav=el('div','q'),o=tugma('Oldingi',()=>ot(-1)),k=tugma('Keyingi',()=>ot(1));o.disabled=!ix;k.disabled=ix===D.q.length-1;nav.append(o,k);m.append(nav);j.append(m)}
function ot(n){jimRec();ix+=n;chiz();gap(ix)}
/* Orqaga: strelka va logo */
function orqaBelgi(b){const i=el('img');i.src='belgi.svg?3';i.alt='';i.width=i.height=30;b.classList.add('orql');b.append(ik('chap'),i)}
orqaBelgi($('orqa'));orqaBelgi($('lugorqa'));$('old').append(ik('oldin'));$('key').append(ik('key'));$('halqa').append(ik('halqa'));
/* Katta ekran: qora fon, katta video va ostida bitta yirik gap. Telefon yonboshlasa o'zi yoqiladi */
IK.kat='M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5';IK.ayl='M8 2h8v13H8zM4 12v6a3 3 0 0 0 3 3h12M16 18l3 3-3 3';
let kinoOzi=false;const YON=matchMedia('(min-width:560px) and (max-height:500px) and (orientation:landscape) and (pointer:coarse)'),kinoda=()=>$('dars').classList.contains('kino'),qulf=()=>typeof screen.orientation?.lock==='function'&&!!document.documentElement.requestFullscreen;
async function toliq(yon){try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen({navigationUI:'hide'})}catch{return}if(yon&&kinoda())try{await screen.orientation.lock(yon)}catch{}}
function kinoOch(ozi){if(kinoda()||rejim==='tt'||rejim==='lis'||$('dars').hidden||!D)return;if(rejim!=='sub'){rejim='sub';oxirgi=-1;chiz()}kinoOzi=!!ozi;$('dars').classList.add('kino');$('dars').classList.toggle('qulfsiz',!qulf());$('orqa').setAttribute('aria-label','Katta ekrandan chiqish');if(!ozi)toliq('landscape')}
function kinoYop(){if(!kinoda())return;$('dars').classList.remove('kino');$('orqa').setAttribute('aria-label','Darslarga qaytish');oxirgi=-1;try{screen.orientation?.unlock?.()}catch{}if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})}
$('kat').append(ik('kat',20),el('span',0,'Katta'));$('ayl').append(ik('ayl'));$('kat').onclick=()=>kinoOch();
$('ayl').onclick=()=>toliq(document.fullscreenElement&&innerWidth>innerHeight?'portrait':'landscape');
YON.addEventListener('change',()=>{if(/^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName||''))return;if(YON.matches)kinoOch(true);else if(kinoOzi)kinoYop()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)kinoYop()});
$('chap').addEventListener('click',()=>{if(kinoda()&&!document.fullscreenElement&&qulf())toliq()});
$('orqa').onclick=()=>kinoda()?kinoYop():uy();const ijro=()=>{if(P.on()){P.pause();tugash=null}else if(rejim!=='sub')gap(ix);else{if(P.ol()>=P.uzun()-.2||P.ol()<(D.boshi||0)-1)P.seek(D.boshi||0);P.play()}};$('oyna').onclick=ijro;
const surish=n=>{if(rejim==='tt')return ttOt(n);if(rejim==='test'||rejim==='ielts'||rejim==='lis'||!D.q[ix+n])return;rejim==='sub'?otga(ix+n):ot(n)};$('old').onclick=()=>surish(-1);$('key').onclick=()=>surish(1);
$('halqa').onclick=()=>{halqaQoy(!halqa);if(halqa&&!P.on())rejim==='sub'?otga(ix):gap(ix)};
$('yol').oninput=e=>{tugash=null;halqaQoy(false);P.seek(+e.target.value)};
/* Video tagidagi qizil chiziq: bosilsa yoki surilsa o'sha joyga o'tadi (klaviatura uchun pastdagi #yol bor) */
{const z=$('izoh'),y=$('yol');let id=null;const ot=e=>{const b=z.getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-b.left)/b.width));y.value=+y.min+f*(y.max-y.min);y.oninput({target:y});z.style.setProperty('--f',100*f+'%')};
z.addEventListener('pointerdown',e=>{if(!P||e.button||matchMedia('(orientation:landscape) and (max-height:599px)').matches||e.clientY-z.getBoundingClientRect().top>15)return;id=e.pointerId;z.setPointerCapture(id);ot(e)});z.addEventListener('pointermove',e=>{if(e.pointerId===id&&P)ot(e)});for(const h of['pointerup','pointercancel'])z.addEventListener(h,()=>{id=null})}
$('tez').onclick=()=>{const T=[1,.75,.5,1.25],v=T[(T.indexOf(parseFloat($('tez').textContent))+1)%4];$('tez').textContent=v+'x';P.tez(v)};
/* UZ tugmasi: ko'rinadi, xira (bosilsa ochiladi), yashirin */
function uzQoy(){uzk=uzh>0;const b=$('uzk');b.textContent='UZ';b.setAttribute('aria-pressed',uzh===1);b.style.opacity=uzh?1:.5;b.style.filter=uzh===2?'blur(1.2px)':'';b.setAttribute('aria-label',"O'zbekcha tarjima: "+['yashirin',"ko'rinadi",'xira'][uzh]);b.title=b.getAttribute('aria-label');$('dars').classList.toggle('xiral',uzh===2)}
$('uzk').onclick=()=>{uzh=(uzh+1)%3;uzQoy();oxirgi=-1;chiz()};uzQoy();
function rangQoy(){const t=document.documentElement.dataset.k==='tun';document.querySelectorAll('.rang').forEach(b=>{b.replaceChildren(ik(t?'quyosh':'oy'));b.setAttribute('aria-label',t?"Yorug' ko'rinish":"Tungi ko'rinish")});holatRang()}
/* Telefon tepasidagi chiziq: darsda video bilan bir xil qora */
function holatRang(){const q=!$('dars').hidden&&!$('dars').classList.contains('tt')&&matchMedia('(max-width:899px)').matches;document.querySelector('meta[name=theme-color]').content=q||document.documentElement.dataset.k==='tun'?'#000000':'#f5f5f7'}
new MutationObserver(holatRang).observe($('dars'),{attributes:true,attributeFilter:['hidden','class']});
document.querySelectorAll('.rang').forEach(b=>b.onclick=()=>{const k=document.documentElement.dataset.k==='tun'?'kun':'tun';document.documentElement.dataset.k=k;try{localStorage.vi_rang=k}catch{}rangQoy()});rangQoy();
document.addEventListener('keydown',e=>{if(!P||P.sh||rejim==='lis'||$('varaq').open||e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();surish(e.key==='ArrowLeft'?-1:1)}else if(e.key===' '&&e.target.tagName!=='BUTTON'&&e.target.tagName!=='A'){e.preventDefault();rejim==='tt'?(P.on()?P.pause():gap2(TT[tt.o].q)):ijro()}});
let holat=null;
setInterval(()=>{if(!P||P.sh)return;const edi=P.on();P.tik();const t=P.ol(),hq=halqa&&rejim!=='tt'&&rejim!=='test'&&rejim!=='ielts'?D.q[ix]:null;
 const y=$('yol');y.min=D.boshi||0;y.max=P.uzun();if(document.activeElement!==y||P.on())y.value=t;{const f=100*(y.value-y.min)/(y.max-y.min||1)+'%';y.style.setProperty('--f',f);$('izoh').style.setProperty('--f',f)}if(holat!==P.on()){holat=P.on();$('oyna').replaceChildren(ik(holat?'tox':'ijro'));$('oyna').setAttribute('aria-label',holat?"To'xtatish":'Boshlash')}$('soat').textContent=vaqt(Math.max(0,t-(D.boshi||0)))+' / '+vaqt(P.uzun()-(D.boshi||0));
 if(hq&&edi&&t>=hq.b-.01){if(Date.now()-kutH>700){kutH=Date.now();tugash=null;P.seek(hq.a);P.play()}return}
 if(tugash!=null&&!hq&&t>=tugash-.03){P.pause();tugash=null}
 if(rejim!=='sub')return;
 const tk=t+(!hq&&P.on()?.12:0),i=D.q.findLastIndex(q=>q.a<=tk+.01),qs=$('qatorlar').children;if(i!==oxirgi){qs[oxirgi]?.classList.remove('on');qs[oxirgi]?.querySelectorAll('.w.on').forEach(w=>w.classList.remove('on'));oxirgi=i;if(i>=0){ix=i;izoh(D.q[i]);qs[i].classList.add('on');if(!$('izla')?.value)$('joy').scrollTo({top:qs[i].offsetTop-$('joy').clientHeight/3,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
 if(i>=0){const q=D.q[i],f=harfda(q,tk,q.m||(D.av?[[0,q.a]]:null));for(const e of[qs[i],$('izoh')]){let s=0;e.querySelectorAll('.w').forEach(w=>{const e=s+w.textContent.length+1;w.classList.toggle('on',f>=s&&f<e);s=e})}}},80);
