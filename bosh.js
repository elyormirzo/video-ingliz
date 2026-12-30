/* --- Bosh sahifa: chap menyu, davom ettirish, Shorts qatori, ko'nikmalar, daraja filtri --- */
IK.uyi='M4 11l8-7 8 7v9h-5v-6H9v6H4z';IK.qulq='M4 17v-4a8 8 0 0 1 16 0v4M4 14h3v6H4zM17 14h3v6h-3z';IK.ong='M5 12h14M13 6l6 6-6 6';
const DARS=()=>[...ozim,...NAMUNA],aytildi=d=>d.q.filter((_,k)=>tt.b[d.id+':'+k]).length,oxDars=()=>DARS().find(d=>d.id===tt.d);
/* Mashq uchun dars: oxirgi ochilgani, bo'lmasa birinchi tugamagani */
const hozDars=()=>oxDars()||NAMUNA.find(d=>d.yt&&aytildi(d)<d.q.length)||NAMUNA[0];
const mashqOch=(d,r)=>{if(darvoza(()=>mashqOch(d,r)))return;och(d);if(r)almash(r)};
let bT='video',bM='',bK=[];
/* Daraja: avval profildagisi, keyin o'zi tanlagani. Profilda daraja o'zgarsa, yana o'shanga qaytadi */
let bTan=null;try{bTan=JSON.parse(localStorage.vi_daraja||'null')}catch{}
const profD=()=>tt.prof?.l||'',darajam=()=>bTan&&bTan.p===profD()?bTan.d:profD();
const darajaQoy=d=>{bTan={d,p:profD()};try{localStorage.vi_daraja=JSON.stringify(bTan)}catch{}};
/* Darslar mavzusi */
const MAVZU={voa1:'Muloqot',voa2:'Muloqot',voa3:'Muloqot',voa5:'Uy va oila',voa10:'Uy va oila',voa12:'Uy va oila',voa6:'Shahar',voa11:'Shahar',voa7:'Ish',voa8:'Ish',b1suhbat:'Ish',voa23:'Shahar',voa21:'Muloqot',a2ish:'Ish',a2qor:'Ish',a2sayohat:'Shahar',a2tosh:'Muloqot',a2asal:'Muloqot'},MIK={Muloqot:'gap','Uy va oila':'uyi',Shahar:'joy',Ish:'sumka'};
IK.gap='M4 5h16v11H10l-5 4v-4H4z';IK.joy='M12 21c-4-5-7-8-7-11a7 7 0 0 1 14 0c0 3-3 6-7 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4z';IK.sumka='M4 8h16v11H4zM9 8V5h6v3M4 13h16';
{const eski=och;och=d=>{if(tt.d!==d.id){tt.d=d.id;ttSaqla()}eski(d)}}
const havola=(n,f)=>{const b=el('button','hv',n);b.type='button';b.append(ik('ong',16));b.onclick=f;return b};
const sarlavha=(n,...x)=>{const d=el('div','bolb');d.append(el('h2',0,n),...x);return d};
const otish=y=>{yorliq=y;uy();scrollTo(0,0)};
IK.intervyu='M3 5h12v8H8l-3 3v-3H3zM18 9h3v8h-2v3l-3-3h-5v-1';IK.kino='M4 9h16v11H4zM4 9l1-4 15-2 .5 3.500M9 4.500l2 4M14 3.800l2 4';IK.mult='M12 3l2.500 5.500 6 .7-4.500 4 1.300 6L12 16.200 6.700 19.200l1.300-6-4.500-4 6-.7z';
/* Bosh sahifadagi katalogni kerakli bo'limda ochadi */
/* O'zi qo'shgan darslar: darajadan qat'i nazar ko'rinadi. Video darslarda hammasi, Multfilm va Kinoda o'z bo'limidagisi */
const meniOch=()=>{bT='video';bM='';yorliq='video';uy();$('menid')?.scrollIntoView({block:'start'})};
const turOch=k=>{bT=k;bM='';yorliq='video';uy();$('tanla').scrollIntoView({block:'start'})};
function rasmcha(d){const r=el('span','rasm');if(d.yt||d.rasm){const m=el('img');m.alt='';m.src=muqova(d);m.onerror=()=>m.remove();r.append(m)}r.append(el('span','dj',d.daraja),el('span','uzunl',vaqt((d.oxiri||d.q.at(-1).b)-(d.boshi||0))));return r}
function boshChiz(){
 /* Davom ettirish: hali dars ochilmagan bo'lsa, birinchi dars taklif qilinadi */
 const ox=oxDars(),d=ox||hozDars(),dv=$('davom');dv.replaceChildren();
 {const n=aytildi(d),k=el('div','panel dvk'),m=el('div','dvm'),q=el('div','q'),kt=el('button','dvr'),us=el('div','dvu'),jr=el('div','dvj'),js=el('p');kt.type='button';kt.setAttribute('aria-label',d.nom+(ox?': davom ettirish':': boshlash'));const ra=rasmcha(d),ij=el('span','ijrob');ij.append(ik('ijro',26));ra.append(ij);kt.append(ra);kt.onclick=()=>och(d);
  const bt=(i,t,f,a)=>{const b=tugma(t,f,a);b.prepend(ik(i,17));return b};const tk=bt('sha','Tinglab takrorla',()=>ttDars(d));tk.id='ttoch';q.append(bt('ijro',ox?'Davom etish':'Boshlash',()=>och(d),true),tk);
  us.append(el('span','bdj',d.daraja),el('span','bdj ikki',d.q.some(q=>q.uz)?'EN, UZ':'EN'),el('span','qol',n<d.q.length?`${d.q.length-n} ta gap qoldi`:'Tugatildi'));js.append(el('span',0,'Aytilgan gaplar: '),el('b',0,`${n} / ${d.q.length}`),el('i',0,Math.round(n/d.q.length*100)+'%'));jr.append(js,chizgi(n/d.q.length));
  const hh=el('h3'),hb=el('button','dvn',d.nom);hb.type='button';hb.onclick=()=>och(d);hh.append(hb);m.append(us,hh,el('p','mnb',ozim.includes(d)?d.kanal||'YouTube':d.film?`${d.film}, ${FILM[d.film]?.e||'Blender'}`:d.yt?'VOA Learning English':'TingLab'),jr,q);k.append(kt,m);
  const g=el('div','dvg'),yaq=x=>(x.tur===d.tur)+(x.film===d.film),nv=NAMUNA.filter(x=>x.yt&&x!==d&&aytildi(x)<x.q.length).sort((x,y)=>yaq(y)-yaq(x)).slice(0,3);g.append(k);
  if(nv.length){const p=panel('Navbatda');p.classList.add('nvp');for(const x of nv){const b=el('button','nvb'),s=el('span'),y=aytildi(x);s.append(el('b',0,x.nom),el('small',0,`${x.daraja}, `+(y?`${y} / ${x.q.length} gap aytildi`:`${x.q.length} ta gap`)));b.append(rasmcha(x),s);b.onclick=()=>och(x);p.append(b)}g.append(p)}
  dv.append(ipBosh(),sarlavha(ox?'Davom ettirish':"Birinchi darsingiz",havola('Natijalarim',()=>otish('men'))),g)}
 /* Tez o'tish */
 $('tezyol').replaceChildren(el('span','x','Yoki:'),...[['ielts','IELTS',()=>ielOch()],...(ozim.length?[['film',`Mening darslarim (${ozim.length})`,meniOch]]:[]),['mult','Multfilm',()=>turOch('multfilm')],['kino','Kino',()=>turOch('kino')],['intervyu','Intervyu',()=>turOch('intervyu')],['fayl','Faylni ochish',()=>faylOch()],['shorts','Shorts',()=>shOch(Math.max(0,SHORTS.findIndex(s=>!shKor(s))))],['kitob',"10 ta so'z",()=>sozDars(SDARS.find(x=>!szTam(x))||SDARS[0])],['dik','Diktant',()=>mashqOch(hozDars(),'dik')]].map(([i,t,f])=>{const b=el('button','t');b.type='button';b.append(ik(i,17),el('span',0,t));/* yon menyuda bor: keng ekranda qaytarilmaydi */if(['film','mult','kino','intervyu','shorts'].includes(i))b.dataset.y=1;b.onclick=f;return b}));
 /* Ko'nikmalar */
 const kn=el('div','kng'),h=hozDars(),t=SDARS.filter(szTam).length*10;for(const[i,n,z,f]of[['qulq','Tinglash','Video darsni ikki tilli subtitr bilan tinglang.',()=>och(h)],['sha','Gapirish','Bitta gapni eshiting va ovoz chiqarib qaytaring.',ttOch],['dik','Yozish',"Eshitganingizni yozing, xatolaringizni ko'ring.",()=>mashqOch(h,'dik')],['yol',"So'zlar",t?`A1 so'zlari: ${t} / ${SDARS.length*10} ta o'rganildi.`:"200 ta A1 so'zi, har darsda 10 tadan.",()=>otish('soz')]]){const c=el('button','knk'),s=el('span','mi');c.type='button';s.append(ik(i,20));const o=el('i',0,'Ochish');o.append(ik('ong',16));c.append(s,el('b',0,n),el('small',0,z),o);c.onclick=f;kn.append(c)}
 $('konik').replaceChildren(sarlavha("Ko'nikmalar"),kn);
 katalog()}
/* Bir xil multfilm va kinolar bitta to'plam kartasida turadi, bosilsa qismlari ochiladi */
const guruh=x=>x.film==='Yangi multfilmlar'&&x.asar||x.film,GM={multfilm:'Mening multfilmlarim',kino:'Mening kinolarim',intervyu:'Mening intervyularim'},TB={multfilm:['mult','Multfilmlar','Hamma multfilmlar','sahna'],kino:['kino','Kinolar','Hamma kinolar','sahna'],intervyu:['intervyu','Intervyular','Hamma intervyular','suhbat']},gFilm=()=>yorliq==='video'&&!!TB[bT]&&!!bM;
let gY=null;
const guruhOch=(k,n)=>{gY=yorliq==='video'&&!$('uy').hidden&&bT===k&&!bM?scrollY:null;bT=k;bM=n;yorliq='video';uy();$('royxat').scrollIntoView({block:'start'})};
const guruhYop=()=>{bM='';katalog();gY===null?$('tanla').scrollIntoView({block:'start'}):scrollTo(0,gY);gY=null};
function gKarta(nom,W,f){const b=el('button','gk'),t=el('span','gkt'+(W.length>1?' kop':'')),r=el('span','rasm'),i=el('span','gkm'),m=el('img'),d=[...new Set(W.map(x=>x.daraja))].sort();b.type='button';m.alt='';m.loading='lazy';m.src=muqova(W.find(x=>x.id==='tk8')||W[0]);m.onerror=()=>m.remove();r.append(m,el('span','dj',d.length>1?d[0]+'–'+d.at(-1):d[0]),el('span','uzunl',W.length+' ta'));t.append(r);i.append(el('b',0,nom));b.append(t,i);b.setAttribute('aria-label',`${nom}: ${W.length} ta video, ${d.join(', ')}`);b.onclick=f;return b}
/* Katalog: tur, daraja va mavzu tanlanadi, natija kanallar bo'yicha chiqadi */
function katalog(){const R=$('royxat');if(!R.querySelector(':scope>.knl'))bK=[...R.children];
 const A=DARS(),FL=!!TB[bT],mv=x=>FL?guruh(x):bT==='video'?(ozim.includes(x)?'Mening darslarim':MAVZU[x.id]):bT==='soz'?SOZ.find(b=>b.d.includes(x)).nom:'',dj=x=>bT==='soz'?'A1':x.daraja||x.d,L=bT==='video'?A.filter(x=>!x.tur):FL?[...TOMOSHA,...A].filter(x=>x.tur===bT):bT==='shorts'?SHORTS:SDARS;
 const D=[...new Set(L.map(dj))].sort(),X=darajam(),M=bT==='shorts'?[]:[...new Set(L.filter(x=>FL||!D.includes(X)||dj(x)===X).map(mv))];const xoh=darajam(),bD=D.includes(xoh)?xoh:'',ism={video:'video dars',multfilm:'multfilm',kino:'kino',intervyu:'mashhur mehmon',shorts:'Shorts',soz:"so'z darsi"}[bT];const MN=FL?ozim.filter(d=>bolim(d)===bT):[];if(!M.includes(bM)&&!(MN.length&&bM===GM[bT]))bM='';const gD=!FL||!bM||L.some(x=>mv(x)===bM&&dj(x)===bD);
 const tg=(t,on,f,i,c='')=>{const b=el('button','t '+c);b.type='button';if(i)b.append(ik(i,18));b.append(el('span',0,t));b.setAttribute('aria-pressed',on);b.onclick=f;return b};
 $('ktur').replaceChildren(...[['video','film','Video darslar'],['multfilm','mult','Multfilm'],['kino','kino','Kino'],['intervyu','intervyu','Intervyu'],['shorts','shorts','Shorts'],['soz','kitob',"So'zlar"]].map(([k,i,t])=>tg(t,bT===k,()=>{bT=k;bM='';katalog()},i)));
 {const k=$('ktur'),b=k.querySelector('[aria-pressed=true]');if(b)k.scrollLeft=b.offsetLeft-k.offsetLeft-(k.clientWidth-b.offsetWidth)/2}
 $('dfiltr').replaceChildren(...['',...D].map(x=>{const b=tg(x||'Hammasi',x===bD,()=>{if(FL&&bM&&x&&!L.some(y=>mv(y)===bM&&dj(y)===x))bM='';darajaQoy(x);katalog()},0,(x?'d'+x:'')+(x&&x===profD()?' meniki':'')),n=x?L.filter(y=>dj(y)===x).length:L.length;b.append(el('small',0,n));b.setAttribute('aria-label',`${x||'Hammasi'}: ${n} ta`+(x&&x===profD()?', sizning darajangiz':''));return b}));
 const dz=$('dizoh');dz.hidden=true;if(xoh&&!bD){dz.textContent=`${xoh} darajada hali ${ism} yo'q, shuning uchun hammasi ko'rsatildi.`;dz.hidden=false}else if(bD&&bD===profD()){dz.textContent=`${bD} sizning darajangiz, shunga mos darslar tanlandi.`;dz.hidden=false}
 $('kmavzu').hidden=FL||M.length<2;$('kmavzu').replaceChildren(...['',...M].map(x=>tg(x||'Barcha mavzular',x===bM,()=>{bM=x;katalog()},MIK[x])));
 const mos=x=>(!bD||!gD||dj(x)===bD)&&(!bM||mv(x)===bM),knl=(bel,nom,izoh,ich,...x)=>{const p=el('section','panel knl'),h=el('div','knh'),b=el('span','knb'),t=el('div');b.append(bel);t.append(el('h2',0,nom),el('p','x',izoh));h.append(b,t,...x);p.append(h,ich);return p},P=[],tola=(c,E)=>{const g=el('div',c);g.append(...E);return g};
 const OZ=bT==='video'||FL&&bM===GM[bT]?ozim.map((d,i)=>bT==='video'||bolim(d)===bT?bK[i]:0).filter(Boolean):[];if(OZ.length&&(FL||!bM||bM==='Mening darslarim')){const p=knl(ik(FL?TB[bT][0]:'odam',24),GM[bT]||'Mening darslarim',`${OZ.length} ta dars, faqat sizga ko'rinadi`,tola('ktl',OZ));p.id='menid';P.push(p)}
 if(bT==='video'){const G=[["Let's Learn English",x=>!ozim.includes(x)&&x.yt&&!x.tur,()=>'VOA','VOA Learning English, Anna hikoyasi'],['TingLab suhbatlari',x=>!ozim.includes(x)&&!x.yt,()=>{const m=el('img');m.src='belgi.svg?3';m.alt='';return m},"videosiz qisqa suhbatlar"]];
  for(const[n,f,bl,iz]of G){const E=A.map((x,i)=>f(x)&&mos(x)?bK[i]:0).filter(Boolean);if(E.length)P.push(knl(bl(),n,`${E.length} ta dars, ${iz}`,tola('ktl',E)))}}
 else if(FL){const be=()=>ik(TB[bT][0],24),yig=n=>{const W=L.filter(x=>mv(x)===n);if(W[0].asar&&bT==='multfilm')W.reverse();/* yangilari boshida */return W.filter(mos)};
  if(!bM){const K=M.map(n=>[n,yig(n)]).filter(k=>k[1].length),C=K.map(([n,W])=>gKarta(n,W,W.length>1?()=>guruhOch(bT,n):()=>(TOMOSHA.includes(W[0])?tomOch:och)(W[0])));if(MN.length)C.unshift(gKarta(GM[bT],MN,()=>guruhOch(bT,GM[bT])));if(C.length)P.push(knl(be(),TB[bT][1],`${K.length} ta ${ism}, ${K.reduce((a,k)=>a+k[1].length,0)} ta video`,tola('gkl',C)))}
  else{if(M.includes(bM)){const W=yig(bM),f=FILM[bM];P.push(knl(be(),bM,f?`${f.i}. ${W.length} ta ${TB[bT][3]}, ${f.e||'Blender'}, ${f.y}. Tarjimasi bilan`:`${W.length} ta video, rasmiy kanallardan`,tola('ktl',W.map(x=>TOMOSHA.includes(x)?tomKarta(x):bK[A.indexOf(x)]))))}
   const o=el('button','t gor');o.type='button';o.append(ik('chapga',18),el('span',0,TB[bT][2]));o.onclick=guruhYop;P[0]?.prepend(o)}}
 else if(bT==='shorts'){const E=SHORTS.map((s,i)=>mos(s)?shKarta(s,i):0).filter(Boolean);P.push(knl(ik('shorts',24),'Shorts',`${E.length} ta yarim daqiqalik sahna`,tola('ktl kts',E),havola("Hammasini ko'rish",()=>otish('shorts'))))}
 else for(const b of SOZ){const E=b.d.filter(mos).map(d=>{const c=el('button','szk'),t=el('span');c.type='button';t.append(el('b',0,d.nom),el('small',0,szTam(d)?"O'rganildi":d.s.slice(0,3).map(x=>x.w).join(', ')+` va yana ${d.s.length-3} ta`));c.append(el('i',0,d.e),t);if(szTam(d))c.append(ik('belgi',20));c.onclick=()=>sozDars(d);return c});if(E.length)P.push(knl(b.d[0].e,b.nom,`${E.length} ta dars, ${E.length*10} ta so'z`,tola('ktl',E),havola("Yo'lni ko'rish",()=>otish('soz'))))}
 if(!P.length)P.push(el('p','x panel knl',"Bu daraja va mavzuda hali dars yo'q. Boshqa mavzuni tanlab ko'ring."));
 R.replaceChildren(...P)}
/* Chap menyu: faqat keng ekranda ko'rinadi, telefonda tepadagi yorliqlar qoladi */
function yonChiz(){const kir=typeof hisob!=='undefined'&&hisob,ism=tt.prof?.n||kir&&hisob.ism||'Mehmon',tk=takror().length,n=ketma(),lg=!$('lugat').hidden,Y=$('yon');
 const br=el('button','ybr'),bi=el('img'),bn=el('span','','Ting');br.type='button';bi.src='belgi.svg?3';bi.alt='';bi.width=bi.height=36;bn.append(el('b',0,'Lab'));br.append(bi,bn);br.setAttribute('aria-label','TingLab, bosh sahifa');br.onclick=()=>otish('video');
 const nv=el('nav');nv.setAttribute('aria-label','Menyu');const h=hozDars();
 for(const[g,q]of[['Asosiy',[['uyi','Bosh sahifa',()=>otish('video'),'video'],['ielts','IELTS',()=>ielOch(),'ielts'],...(ozim.length?[['film','Mening darslarim',meniOch,'',ozim.length]]:[]),['mult','Multfilm',()=>turOch('multfilm')],['kino','Kino',()=>turOch('kino')],['intervyu','Intervyu',()=>turOch('intervyu')],['shorts','Shorts',()=>otish('shorts'),'shorts']]],["Ko'nikmalar",[['qulq','Tinglash',()=>och(h)],['sha','Gapirish',ttOch],['dik','Yozish',()=>mashqOch(h,'dik')]]],["So'z boyligi",[['yol',"So'zlar yo'li",()=>otish('soz'),'soz'],['kitob',"Lug'atim",()=>{lugatOch();scrollTo(0,0)},'lug',tk||'']]],['Siz',[['ust','Natijalarim',()=>otish('men'),'men'],['odam','Profil',()=>profOch()]]]]){nv.append(el('h2',0,g));
  for(const[i,t,f,k,s]of q){const b=el('button',0);b.type='button';b.append(ik(i,19),el('span',0,t));if(s){const x=el('i',0,s);x.title=k?`${s} ta so'z takrorlashga tayyor`:`${s} ta dars`;b.append(x)}if(k)b.dataset.s=k;if(k&&(lg?k==='lug':k===yorliq))b.setAttribute('aria-current','page');b.onclick=f;nv.append(b)}}
 const p=el('button','yod'),m=el('span');p.type='button';m.append(el('b',0,kir?ism:tt.prof?.n||'Kirish'),el('small',0,n?`${n} kun ketma-ket`:kir?'Hisobim':'Natijalarni saqlash'));p.append(yuz(ism),m);p.onclick=e=>hsOch(e);
 const es=Y.querySelector('nav')?.scrollTop||0;Y.replaceChildren(br,nv,p);nv.scrollTop=es;
 const s=new Date().getHours();$('salom').textContent=(s<5?'Xayrli tun':s<11?'Xayrli tong':s<18?'Xayrli kun':'Xayrli kech')+(ism==='Mehmon'?'!':', '+ism+'!')}
{const eski=uy;uy=()=>{eski();if(yorliq==='video')boshChiz();if(typeof yuz==='function')yonChiz()}}
{const eski=lugatOch;lugatOch=()=>{eski();yonChiz()};$('lugoch').onclick=lugatOch;$('lugorqa').onclick=$('orqa').onclick=()=>kinoda()?kinoYop():uy()}
