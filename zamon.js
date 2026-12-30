/* --- Silliq o'tishlar, qidiruv, Shorts'ning jonli ko'rinishi --- */
IK.izla='M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5';IK.chapga='M19 12H5M11 6l-6 6 6 6';
const kamHarakat=matchMedia('(prefers-reduced-motion:reduce)');
/* Bo'lim almashganda sahifa silliq o'tadi; darsda esa kartadagi rasm videoga aylanadi.
   Ovoz yoki mikrofonni ishga tushiradigan tugmalarga tegilmaydi: ular bosilgan zahoti ishlashi kerak. */
let otyapti=false;
document.addEventListener('click',e=>{const b=e.target.closest?.('#yorliq button,#yon nav button[data-s],.ybr,.hv,.dars,.dvr,.nvb,#tanla .t,#orqa,#lugorqa,#lugoch,#uy .shf button');
 if(!b||otyapti||!e.isTrusted||!document.startViewTransition||kamHarakat.matches)return;
 e.preventDefault();e.stopImmediatePropagation();const r=b.querySelector('.rasm');if(r)r.style.viewTransitionName='kadr';
 const t=document.startViewTransition(()=>{if(r)r.style.viewTransitionName='';if(r)$('ekran').style.viewTransitionName='kadr';otyapti=true;try{b.click()}finally{otyapti=false}});
 t.ready.catch(()=>{});t.finished.finally(()=>{$('ekran').style.viewTransitionName=''})},true);
/* Sichqoncha ustida turganda Shorts ovozsiz o'ynaydi */
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!kamHarakat.matches&&!navigator.connection?.saveData){let kt=null,vq=0,vd=null;
 const toxta=()=>{clearTimeout(vq);if(vd){vd.pause();vd.removeAttribute('src');vd.load();vd.remove();vd=null}kt=null};
 document.addEventListener('pointerover',e=>{const c=e.target.closest?.('.shk');if(c===kt)return;toxta();if(!c)return;kt=c;
  vq=setTimeout(()=>{if(!c.isConnected)return;vd=el('video');vd.muted=vd.loop=vd.playsInline=true;vd.setAttribute('aria-hidden','true');vd.src=`shorts/${c.dataset.id}.mp4?2`;const v=vd;v.onplaying=()=>v.classList.add('bor');c.querySelector('img').after(v);v.play().catch(()=>{})},220)});
 document.addEventListener('click',toxta,true)}
/* Qidiruv: darslar, Shorts, so'zlar va video ichidagi gaplar */
const past=s=>s.toLowerCase().replace(/[ʻʼ‘’`]/g,"'");
function belgila(t,s){const b=el('span'),i=past(t).indexOf(s);if(!s||i<0){b.textContent=t;return b}b.append(t.slice(0,i),el('mark',0,t.slice(i,i+s.length)),t.slice(i+s.length));return b}
function izlaOch(){if($('izlash').open)return;const d=$('izlash'),t=el('div','izt'),f=el('input'),x=el('button','ik'),n=el('div','izn');f.type='text';f.placeholder="Dars, so'z yoki gap";f.setAttribute('aria-label','Qidirish');f.autocomplete='off';f.enterKeyHint='search';x.type='button';x.setAttribute('aria-label','Yopish');x.append(ik('yop'));x.onclick=()=>d.close();t.append(ik('izla'),f,x);n.setAttribute('aria-live','polite');d.replaceChildren(t,n);
 const chiz=()=>{const s=past(f.value.trim()),bor=(...a)=>a.some(z=>past(z||'').includes(s)),G=[],D=DARS();
  const yop=g=>()=>{d.close();g()};
  G.push(['Darslar',D.filter(k=>bor(k.nom)).slice(0,s?5:3).map(k=>['film',k.nom,`${k.daraja}, ${k.q.length} ta gap`,yop(()=>och(k))])]);
  if(s)G.push(['IELTS',[...LIS.filter(k=>bor(k.n,'ielts listening')).map(k=>['qulq',k.n,'Listening testi',yop(()=>lisOch(k))]),...SPK.filter(k=>bor(k.n,k.en,'ielts speaking')).map(k=>['sha',k.n,'Speaking mavzusi',yop(()=>spkOch(k))]),...RD.filter(k=>bor(k.n,k.s,'ielts reading')).map(k=>['m_matn',k.n,'Reading matni',yop(()=>rdOch(k))]),...US.filter(k=>bor(k.n,'ielts usul')).map(k=>['m_usul',k.n,IPB[k.b][0]+', usul darsi',yop(()=>usOch(k))]),...WRI.filter(k=>bor(k.n,k.tur,'ielts writing')).map(k=>['dik',k.n,'Writing, '+k.tur.slice(0,6),yop(()=>wrOch(k))])].slice(0,s==='ielts'?24:6)]);
  if(s)G.push(["To'plamlar",Object.keys(TB).flatMap(t=>[...new Set([...TOMOSHA,...NAMUNA].filter(k=>k.tur===t).map(guruh))].map(n=>[t,n,[...TOMOSHA,...NAMUNA].filter(k=>k.tur===t&&guruh(k)===n)])).filter(k=>k[2].length>1&&bor(k[1])).slice(0,4).map(([t,n,W])=>[TB[t][0],n,`${W.length} ta video`,yop(()=>guruhOch(t,n))])]);
  if(s)G.push(['Multfilm, kino va intervyu',TOMOSHA.filter(k=>bor(k.nom,k.asar||'',k.film,k.kanal)).slice(0,5).map(k=>[TB[k.tur][0],k.nom,`${k.asar||k.film}, ${k.daraja}`,yop(()=>tomOch(k))])]);
  G.push(['Shorts',SHORTS.map((k,i)=>[k,i]).filter(([k])=>bor(k.nom)).slice(0,s?5:3).map(([k,i])=>['shorts',k.nom,`${k.d}, ${vaqt(k.D)}`,yop(()=>shOch(i))])]);
  if(s){const W=SDARS.flatMap(k=>k.s).filter(k=>bor(k.w,k.t));W.sort((a,b)=>(past(b.w)===s||past(b.t)===s)-(past(a.w)===s||past(a.t)===s)||past(b.w).startsWith(s)-past(a.w).startsWith(s));
   G.push(["So'zlar",W.slice(0,5).map(k=>['kitob',k.w,k.t,yop(()=>soz(k.w,{en:k.g,uz:k.u}))])]);
   if(s.length>1){const L=[];for(const k of D)k.q.forEach((q,i)=>{if(L.length<6&&bor(q.en,q.uz))L.push(['sha',q.en,q.uz||k.nom,yop(()=>{och(k);otga(i)})])});G.push(['Videodagi gaplar',L])}}
  n.replaceChildren();for(const[g,L]of G){if(!L.length)continue;const q=el('section');q.append(el('h3',0,g));for(const[i,a,z,fn]of L){const b=el('button','izb'),m=el('span');b.type='button';const bb=el('b'),zz=el('small');bb.append(belgila(a,s));zz.append(belgila(z,s));m.append(bb,zz);b.append(ik(i,19),m);b.onclick=fn;q.append(b)}n.append(q)}
  if(!n.children.length)n.append(el('p','x',`«${f.value.trim()}» topilmadi. Boshqa so'z bilan qidirib ko'ring.`))};
 f.oninput=chiz;d.onkeydown=e=>{const L=[...n.querySelectorAll('.izb')],i=L.indexOf(document.activeElement);if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();const j=i+(e.key==='ArrowDown'?1:-1);j<0?f.focus():L[Math.min(j,L.length-1)]?.focus()}else if(e.key==='Enter'&&e.target===f){e.preventDefault();L[0]?.click()}};
 chiz();d.showModal();f.focus()}
$('izlash').addEventListener('click',e=>{if(e.target===$('izlash'))$('izlash').close()});
{const b=$('izoch'),k=el('kbd',0,/Mac/.test(navigator.platform)?'⌘ K':'Ctrl K');b.append(ik('izla',19),el('span',0,"Dars, so'z yoki gap qidiring"),k);b.onclick=izlaOch;
 /* Keng ekranda qidiruv tepadagi qatorda turadi */
 const mq=matchMedia('(min-width:1000px)'),q=()=>mq.matches?$('izjoy').after(b):$('b-video').prepend(b);mq.addEventListener('change',q);q()}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&!e.altKey&&e.key.toLowerCase()==='k'&&!$('uy').hidden&&!document.querySelector('dialog[open]')&&$('shorts').hidden){e.preventDefault();izlaOch()}});
/* Brauzerning "orqaga" tugmasi: ochiq dars, Shorts yoki bo'limni yopadi, saytdan chiqarib yubormaydi */
{let hz=0,kut=false,ty=0,tb=yorliq,och1=$('uy').hidden;history.scrollRestoration='manual';history.replaceState({c:0},'');
 const chuq=()=>(yorliq!=='video')+$('uy').hidden+gFilm();
 const tekis=()=>{if(kut)return;const c=chuq();while(hz<c)history.pushState({c:++hz},'');if(hz>c){kut=true;history.go(c-hz);hz=c}};
 addEventListener('scroll',()=>{if(!$('uy').hidden)ty=scrollY},{passive:true});
 new MutationObserver(()=>{const h=$('uy').hidden;if(och1&&!h&&tb===yorliq)scrollTo(0,ty);och1=h;tb=yorliq;tekis()}).observe($('uy'),{attributes:true,attributeFilter:['hidden'],subtree:true,childList:true});
 addEventListener('popstate',e=>{const c=e.state?.c||0;if(kut){kut=false;hz=c;tekis();return}hz=c;if(document.querySelector('dialog[open]')){document.querySelector('dialog[open]').close();tekis();return}
  if(kinoda()){kinoYop();tekis();return}
  window.speechSynthesis?.cancel();if($('uy').hidden)uy();else if(yorliq!=='video')otish('video');else if(gFilm())guruhYop();tekis()});tekis()}
/* Shorts: videodan tashqaridagi qora joyni bossa ham yopiladi */
$('shorts').addEventListener('click',e=>{if(e.target===$('shorts'))uy()});

/* Ochiq qolgan eski sahifa: yangi versiya chiqqan bo'lsa, bosh sahifada o'zi yangilanadi. Dars, yozuv yoki oyna ustida bezovta qilmaydi */
{const V=s=>+(s.match(/ilova\.js\?v=(\d+)/)||[])[1]||0,men=V(document.querySelector('script[src*="ilova.js"]').src);let vaqti=0;
 const bosh=()=>!$('uy').hidden&&!document.querySelector('dialog[open]')&&!$('fh').value&&!location.hash&&/^(\?v=\d+)?$/.test(location.search);
 const tek=async()=>{if(document.hidden||!bosh()||Date.now()-vaqti<60000)return;vaqti=Date.now();try{const r=await fetch(location.pathname+'?t='+Date.now(),{cache:'no-store'}),n=r.ok?V(await r.text()):0;if(n>men&&bosh()&&location.search!=='?v='+n)location.replace(location.pathname+'?v='+n)}catch{}};
 if(location.search==='?v='+men)history.replaceState(history.state,'',location.pathname);
 document.addEventListener('visibilitychange',tek);addEventListener('pageshow',tek);new MutationObserver(tek).observe($('uy'),{attributes:true,attributeFilter:['hidden']})}
