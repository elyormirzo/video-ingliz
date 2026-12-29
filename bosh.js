/* --- Bosh sahifa: chap menyu, davom ettirish, Shorts qatori, ko'nikmalar, daraja filtri --- */
IK.uyi='M4 11l8-7 8 7v9h-5v-6H9v6H4z';IK.qulq='M4 17v-4a8 8 0 0 1 16 0v4M4 14h3v6H4zM17 14h3v6h-3z';IK.ong='M5 12h14M13 6l6 6-6 6';
const DARS=()=>[...ozim,...NAMUNA],aytildi=d=>d.q.filter((_,k)=>tt.b[d.id+':'+k]).length,oxDars=()=>DARS().find(d=>d.id===tt.d);
/* Mashq uchun dars: oxirgi ochilgani, bo'lmasa birinchi tugamagani */
const hozDars=()=>oxDars()||NAMUNA.find(d=>d.yt&&aytildi(d)<d.q.length)||NAMUNA[0];
const mashqOch=(d,r)=>{och(d);if(r)almash(r)};
let bD='',bJoy='';
{const eski=och;och=d=>{if(tt.d!==d.id){tt.d=d.id;ttSaqla()}eski(d)}}
const havola=(n,f)=>{const b=el('button','hv',n);b.type='button';b.append(ik('ong',16));b.onclick=f;return b};
const sarlavha=(n,...x)=>{const d=el('div','bolb');d.append(el('h2',0,n),...x);return d};
const otish=y=>{yorliq=y;uy();scrollTo(0,0)};
function rasmcha(d){const r=el('span','rasm');if(d.yt){const m=el('img');m.alt='';m.src='https://i.ytimg.com/vi/'+d.yt+'/mqdefault.jpg';m.onerror=()=>m.remove();r.append(m)}r.append(el('span','dj',d.daraja),el('span','uzunl',vaqt((d.oxiri||d.q.at(-1).b)-(d.boshi||0))));return r}
function boshChiz(){
 /* Davom ettirish */
 const d=oxDars(),dv=$('davom');dv.hidden=!d;dv.replaceChildren();
 if(d){const n=aytildi(d),k=el('div','panel dvk'),m=el('div'),q=el('div','q'),kt=el('button','dvr');kt.type='button';kt.setAttribute('aria-label',d.nom+': davom ettirish');kt.append(rasmcha(d));kt.onclick=()=>och(d);
  const bt=(i,t,f,a)=>{const b=tugma(t,f,a);b.prepend(ik(i,17));return b};q.append(bt('ijro','Davom etish',()=>och(d),true),bt('sha','Shadowing',()=>mashqOch(d,'sha')),bt('dik','Diktant',()=>mashqOch(d,'dik')));
  m.append(el('h3',0,d.nom),el('p','x',`${n} / ${d.q.length} gap aytildi`),chizgi(n/d.q.length),q);k.append(kt,m);
  const g=el('div','dvg'),nv=NAMUNA.filter(x=>x.yt&&x!==d&&aytildi(x)<x.q.length).slice(0,2);g.append(k);
  if(nv.length){const p=panel('Navbatda');for(const x of nv){const b=el('button','nvb'),s=el('span');s.append(el('b',0,x.nom),el('small',0,`${x.q.length} ta gap`));b.append(rasmcha(x),s);b.onclick=()=>och(x);p.append(b)}g.append(p)}
  dv.append(sarlavha('Davom ettirish'),g)}
 /* Shorts qatori: avval ko'rilmaganlari */
 const L=SHORTS.map((s,i)=>i).sort((a,b)=>shKor(SHORTS[a])-shKor(SHORTS[b])),sq=el('div','shl'),oq=(i,t,y)=>{const b=el('button','ik oq');b.type='button';b.setAttribute('aria-label',t);b.append(ik(i,18));b.onclick=()=>sq.scrollBy({left:y*sq.clientWidth*.8,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});return b};sq.append(...L.slice(0,10).map(i=>shKarta(SHORTS[i],i)));$('shqator').replaceChildren(sarlavha('Shorts',oq('chapga','Oldingilari',-1),oq('ong','Keyingilari',1),havola('Hammasi',()=>otish('shorts'))),sq);
 /* Ko'nikmalar */
 const kn=el('div','kng'),h=hozDars(),t=SDARS.filter(szTam).length*10;for(const[i,n,z,f]of[['qulq','Tinglash','Video darsni ikki tilli subtitr bilan tinglang.',()=>och(h)],['sha','Gapirish','Bitta gapni eshiting va ovoz chiqarib qaytaring.',ttOch],['dik','Yozish',"Eshitganingizni yozing, xatolaringizni ko'ring.",()=>mashqOch(h,'dik')],['yol',"So'zlar",t?`A1 so'zlari: ${t} / ${SDARS.length*10} ta o'rganildi.`:"200 ta A1 so'zi, har darsda 10 tadan.",()=>otish('soz')]]){const c=el('button','knk'),s=el('span','mi');c.type='button';s.append(ik(i,20));const o=el('i',0,'Ochish');o.append(ik('ong',16));c.append(s,el('b',0,n),el('small',0,z),o);c.onclick=f;kn.append(c)}
 $('konik').replaceChildren(sarlavha("Ko'nikmalar"),kn);
 /* Darslar: daraja filtri */
 const A=DARS(),D=[...new Set(A.map(x=>x.daraja))].sort(),fl=$('dfiltr');if(bD&&!D.includes(bD))bD='';fl.replaceChildren(...['',...D].map(x=>{const b=el('button','t',x||'Hammasi');b.type='button';b.setAttribute('aria-pressed',x===bD);b.onclick=()=>{bD=x;boshChiz()};return b}));
 [...$('royxat').children].forEach((c,i)=>{c.hidden=!!bD&&A[i].daraja!==bD})}
/* Chap menyu: faqat keng ekranda ko'rinadi, telefonda tepadagi yorliqlar qoladi */
function yonChiz(){const kir=typeof hisob!=='undefined'&&hisob,ism=tt.prof?.n||kir&&hisob.ism||'Mehmon',tk=takror().length,n=ketma(),lg=!$('lugat').hidden,Y=$('yon');
 const br=el('button','ybr'),bi=el('img'),bn=el('span','','Ting');br.type='button';bi.src='belgi.svg?3';bi.alt='';bi.width=bi.height=36;bn.append(el('b',0,'Lab'));br.append(bi,bn);br.setAttribute('aria-label','TingLab, bosh sahifa');br.onclick=()=>otish('video');
 const nv=el('nav');nv.setAttribute('aria-label','Menyu');const h=hozDars();
 for(const[g,q]of[['Asosiy',[['uyi','Bosh sahifa',()=>otish('video'),'video'],['shorts','Shorts',()=>otish('shorts'),'shorts']]],["Ko'nikmalar",[['qulq','Tinglash',()=>och(h)],['sha','Gapirish',ttOch],['dik','Yozish',()=>mashqOch(h,'dik')]]],["So'z boyligi",[['yol',"So'zlar yo'li",()=>otish('soz'),'soz'],['kitob',"Lug'atim",()=>{lugatOch();scrollTo(0,0)},'lug',tk||'']]],['Siz',[['ust','Natijalarim',()=>otish('men'),'men'],['odam','Profil',()=>profOch()]]]]){nv.append(el('h2',0,g));
  for(const[i,t,f,k,s]of q){const b=el('button',0);b.type='button';b.append(ik(i,19),el('span',0,t));if(s){const x=el('i',0,s);x.title=`${s} ta so'z takrorlashga tayyor`;b.append(x)}if(k)b.dataset.s=k;if(k&&(lg?k==='lug':k===yorliq))b.setAttribute('aria-current','page');b.onclick=f;nv.append(b)}}
 const p=el('button','yod'),m=el('span');p.type='button';m.append(el('b',0,kir?ism:tt.prof?.n||'Kirish'),el('small',0,n?`${n} kun ketma-ket`:kir?'Hisobim':'Natijalarni saqlash'));p.append(yuz(ism),m);p.onclick=e=>hsOch(e);
 const es=Y.querySelector('nav')?.scrollTop||0;Y.replaceChildren(br,nv,p);nv.scrollTop=es;
 const s=new Date().getHours();$('salom').textContent=(s<5?'Xayrli tun':s<11?'Xayrli tong':s<18?'Xayrli kun':'Xayrli kech')+(ism==='Mehmon'?'!':', '+ism+'!')}
{const eski=uy;uy=()=>{eski();if(yorliq==='video')boshChiz();if(typeof yuz==='function')yonChiz()}}
{const eski=lugatOch;lugatOch=()=>{eski();yonChiz()};$('lugoch').onclick=lugatOch;$('lugorqa').onclick=$('orqa').onclick=()=>uy()}
