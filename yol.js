/* --- Bo'limlar: video darslar, so'zlar yo'li, natijalarim --- */
IK.belgi='M5 12l5 5 9-10';IK.film='M3 5h18v14H3zM10 9l5 3-5 3z';IK.yol='M5 4h9a4 4 0 0 1 0 8H9a4 4 0 0 0 0 8h10';IK.ust='M5 20v-7M12 20V5M19 20v-11';IK.qalam='M4 20l1-5L16 4l4 4L9 19z';IK.yop='M6 6l12 12M18 6L6 18';
for(const b of SOZ)for(const d of b.d)for(const x of d.s)LUGAT[x.w]??=x.t;
const SDARS=SOZ.flatMap(b=>b.d),szTam=d=>!!(tt.sz||{})[d.id];let yorliq='video';
function yorliqlar(){$('yorliq').replaceChildren(...[['video','uyi','Bosh'],['shorts','shorts','Shorts'],['ielts','ielts','IELTS'],['soz','yol',"So'zlar"],['men','ust','Natijalarim']].map(([k,i,n])=>{const b=el('button');b.append(ik(i,18),n);if(k===yorliq)b.setAttribute('aria-current','page');b.onclick=()=>{yorliq=k;uy();scrollTo(0,0)};$('b-'+k).hidden=k!==yorliq;return b}));
 if(yorliq==='shorts')shortsRoyxat();if(yorliq==='soz')sozYol();if(yorliq==='men')natijalar();if(yorliq==='ielts')ielRoyxat()}
{const eski=uy;uy=()=>{eski();yorliqlar()}}
const panel=(nom,...x)=>{const p=el('section','panel');if(nom)p.append(el('h2',0,nom));p.append(...x);return p};
/* n hafta: dushanbadan boshlanadi, mashq qilingan kunlar to'q rangda */
function taqvim(n){const g=el('div','kunq'),h=(new Date().getDay()+6)%7;for(const k of['Du','Se','Ch','Pa','Ju','Sh','Ya'])g.append(el('span',0,k));
 for(let i=n*7-1;i>=0;i--){const o=i-(6-h),s=o>=0?sana(o):'',u=el('u',(tt.kun.includes(s)?'b':'')+(o?'':' bug'),s?+s.slice(8):'');if(s)u.title=s;g.append(u)}return g}
const takror=()=>lug.filter(x=>x.k<=Date.now());
function sozYol(){const q=$('b-soz'),r=el('div','yolr'),y=el('div'),a=el('aside','panel'),t=SDARS.filter(szTam).length,hoz=SDARS.find(d=>!szTam(d)),tk=takror().length;
 for(const b of SOZ){const s=el('section','bolim'),h=el('div','bolb');h.append(el('h2',0,b.nom),el('span','x',`${b.d.filter(szTam).length} / ${b.d.length} dars`));s.append(h);
  for(const d of b.d){const k=el('div','qad'+(szTam(d)?' tam':d===hoz?' hoz':'')),e=el('span','qbel',d.e),c=el('button','qk'),m=el('span');e.setAttribute('aria-hidden','true');if(szTam(d))e.append(ik('belgi',22));m.append(el('b',0,d.nom),el('small',0,d.s.slice(0,3).map(x=>x.w).join(', ')+` va yana ${d.s.length-3} ta`));c.append(m);if(d===hoz)c.append(el('i',0,'Boshlash'));else if(szTam(d))c.append(el('small',0,"O'rganildi"));c.onclick=()=>sozDars(d);k.append(e,c);s.append(k)}y.append(s)}
 a.append(el('h2',0,"A1 so'zlari"),el('p',0,`${t*10} / ${SDARS.length*10} ta so'z o'rganildi`),chizgi(t/SDARS.length));
 const p=el('p','x',tk?`${tk} ta so'zni takrorlash vaqti keldi.`:"O'rgangan so'zlaringiz lug'atingizga tushadi va unutib qo'ymasingizdan oldin takrorlashga chiqadi.");p.style.marginTop='14px';a.append(p);if(tk)a.append(tugma(`Takrorlash (${tk})`,()=>{lugatOch();karta(takror())},true));
 const w=el('div');w.style.marginTop='18px';w.append(taqvim(1));a.append(w);r.append(y,a);q.replaceChildren(r)}
/* Dars: 5 ta so'z bilan tanishish, ulardan savol, yana 5 ta, oxirida hammasidan savol. Xato qilingani qaytib keladi */
const aral=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const k=Math.random()*(i+1)|0;[a[i],a[k]]=[a[k],a[i]]}return a};
function sozDars(d){if(darvoza(()=>sozDars(d)))return;tomYop();$('uy').hidden=true;const M=$('sozdars');M.hidden=false;scrollTo(0,0);const ovoz=!!window.speechSynthesis,[a,b]=[d.s.slice(0,5),d.s.slice(5)],S=(x,t)=>({x,t});
 const Q=[...a.map(x=>S(x,'k')),...aral(a).map((x,i)=>S(x,i%2&&ovoz?'eshit':'en')),...b.map(x=>S(x,'k')),...aral(b).map((x,i)=>S(x,i%2&&ovoz?'eshit':'en')),...aral(d.s).map((x,i)=>S(x,i%2?'uz':'gap'))];
 let i=0,xato=0,jami=Q.length;const tep=el('div','sdt'),yo=el('button','ik'),ch=chizgi(0),mk=el('div','sdk'),ps=el('div','sdp');yo.append(ik('yop'));yo.setAttribute('aria-label',"Darsdan chiqish");yo.onclick=()=>{window.speechSynthesis&&speechSynthesis.cancel();uy()};tep.append(yo,ch);M.replaceChildren(tep,mk,ps);
 const misol=(x,yash)=>{const p=el('p','mis'),k=x.g.toLowerCase().search(new RegExp('\\b'+x.w+'\\b'));p.append(x.g.slice(0,k),el('b',0,yash?'_____':x.g.slice(k,k+x.w.length)),x.g.slice(k+x.w.length),el('span',0,x.u));return p};
 const key=()=>{i++;qad()};
 function qad(){ch.firstChild.style.width=100*i/Q.length+'%';if(i===Q.length)return tamom();const{x,t}=Q[i],bel=el('div','bel',x.e);bel.setAttribute('aria-hidden','true');ps.replaceChildren();
  if(t==='k'){mk.replaceChildren(bel,el('h1',0,x.w),oqil(x.w),el('p','tar',x.t),misol(x));const k=tugma(i<Q.length-1&&Q[i+1].t!=='k'?'Endi tekshiramiz':'Keyingi',key,true);ps.append(k);k.focus({preventScroll:true});ayt(x.w);return}
  const uzcha=t==='en',xx=y=>uzcha?y.t:y.w,v=aral([x,...aral(d.s.filter(y=>y!==x&&xx(y)!==xx(x))).slice(0,3)]),j=el('div','jav'),n=el('p');n.setAttribute('aria-live','polite');
  mk.replaceChildren(el('p','x',{en:"Bu so'z nimani bildiradi?",eshit:"Qaysi so'zni eshitdingiz?",uz:"Inglizchasi qaysi?",gap:"Bo'sh joyga qaysi so'z tushadi?"}[t]));
  if(t==='en'){mk.append(el('h1',0,x.w),oqil(x.w));ayt(x.w)}if(t==='uz')mk.append(bel,el('h1',0,x.t));if(t==='gap')mk.append(misol(x,true));if(t==='eshit'){const k=el('button','katk');k.append(ik('kar',42));k.setAttribute('aria-label','Yana eshitish');k.onclick=()=>ayt(x.w);mk.append(k);ayt(x.w)}
  const bs=v.map(y=>{const k=tugma(xx(y),()=>{bs.forEach(z=>z.disabled=true);bs[v.indexOf(x)].classList.add('togri');const ok=y===x,bu=i;
    if(ok){n.className='ha';n.textContent="To'g'ri!";if(t!=='en'&&t!=='eshit')ayt(x.w);setTimeout(()=>{if(i===bu&&M.contains(n)&&!M.hidden)key()},t==='gap'||t==='uz'?1100:800)}
    else{xato++;k.classList.add('xato');n.className='yoq';n.textContent=`${x.w}: ${x.t}`;Q.push(S(x,t));ayt(x.w);const kk=tugma('Keyingi',key,true);ps.append(kk);kk.focus({preventScroll:true})}});return k});j.append(...bs);mk.append(j);ps.append(n)}
 function tamom(){const yangi=!szTam(d);tt.sz={...tt.sz,[d.id]:1};if(!tt.kun.includes(sana()))tt.kun=[...tt.kun,sana()].slice(-400);ttSaqla();let q=0;
  for(const x of d.s)if(!lug.some(y=>y.w===x.w)){lug.push({w:x.w,t:x.t,g:x.g,u:x.u,n:1,k:Date.now()+KUN});q++}if(q)saqla();
  const bel=el('div','bel','🎉');bel.setAttribute('aria-hidden','true');mk.replaceChildren(bel,el('h1',0,yangi?'Dars tugadi!':'Takrorladingiz!'),el('p','tar',xato?`${jami-d.s.length-Math.min(xato,jami-d.s.length)} ta savolga xatosiz javob berdingiz`:'Bironta ham xato qilmadingiz!'),el('p','x',q?`${q} ta so'z lug'atingizga qo'shildi. Ertaga ularni takrorlashga chiqaramiz.`:"Bu so'zlar lug'atingizda bor."));
  const k=SDARS.find(y=>!szTam(y)),kq=el('div');kq.style.cssText='display:grid;gap:10px';if(k)kq.append(tugma('Keyingi dars: '+k.nom,()=>sozDars(k),true));kq.append(tugma("So'zlar yo'liga qaytish",()=>uy(),!k));ps.replaceChildren(kq)}
 qad()}
/* --- Faol vaqt: sahifa ochiq va oxirgi 1 daqiqada harakat bo'lsa (yoki video ketayotgan bo'lsa) sanaladi. tt.vq: kun -> qurilma -> soniya --- */
let vqQ='';try{vqQ=localStorage.vi_qur||(localStorage.vi_qur=Math.random().toString(36).slice(2,8))}catch{vqQ='x'}
let vqOx=Date.now(),vqY=0;for(const e of['pointerdown','keydown','scroll','touchstart'])addEventListener(e,()=>{vqOx=Date.now()},{passive:true,capture:true});
const vqYoz=()=>{if(!vqY)return;const k=sana(),v={...tt.vq},d={...v[k]};d[vqQ]=(d[vqQ]||0)+vqY;vqY=0;v[k]=d;const c=Object.keys(v).sort();while(c.length>400)delete v[c.shift()];tt.vq=v;ttSaqla()};
let videoKet=()=>{try{return!!P&&P.on()}catch{return false}};
setInterval(()=>{if(document.hidden||(Date.now()-vqOx>6e4&&!videoKet()))return;vqY+=5;if(vqY>=60)vqYoz()},5000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)vqYoz()});
const vqK=k=>Object.values((tt.vq||{})[k]||{}).reduce((a,b)=>a+b,0)+(k===sana()?vqY:0),vqN=n=>{let s=0;for(let i=0;i<n;i++)s+=vqK(sana(i));return s};
const vqM=s=>s<60?(s?'1 daqiqadan kam':'0 daqiqa'):s<3600?Math.floor(s/60)+' daqiqa':Math.floor(s/3600)+' soat '+Math.floor(s%3600/60)+' daqiqa';
function vaqtlar(){const q=el('div'),b=el('div','vqs'),eng=Math.max(600,...[0,1,2,3,4,5,6].map(i=>vqK(sana(i))));for(const[t,v]of[['Bugun',vqN(1)],["So'nggi 7 kun",vqN(7)],["So'nggi 30 kun",vqN(30)]]){const d=el('p');d.append(el('span',0,t),el('b',0,vqM(v)));q.append(d)}q.className='vqj';
 for(let i=0;i<7;i++){const s=vqK(sana(i)),d=new Date();d.setDate(d.getDate()-i);b.append(el('span',0,i?['Ya','Du','Se','Ch','Pa','Ju','Sh'][d.getDay()]+', '+d.getDate():'Bugun'),chizgi(s/eng),el('span',0,s?s<60?'<1 daq':Math.round(s/60)+' daq':'0'))}
 return panel('Faol vaqt',q,b)}
/* --- Natijalarim --- */
function halqacha(f,yoz,nom){const d=el('div'),ns='http://www.w3.org/2000/svg',s=document.createElementNS(ns,'svg'),C=2*Math.PI*40;s.setAttribute('viewBox','0 0 100 100');s.setAttribute('aria-hidden','true');
 for(const[r,n]of[['--chiziq',1],['--asos',f]]){if(!n)continue;const c=document.createElementNS(ns,'circle');for(const[k,v]of Object.entries({cx:50,cy:50,r:40,fill:'none',stroke:`var(${r})`,'stroke-width':10,'stroke-linecap':n===1?'butt':'round','stroke-dasharray':`${C*Math.min(1,n)} ${C}`,transform:'rotate(-90 50 50)'}))c.setAttribute(k,v);s.append(c)}
 const t=document.createElementNS(ns,'text');t.setAttribute('x',50);t.setAttribute('y',58);t.textContent=yoz;s.append(t);d.append(s,el('div',0,nom));return d}
/* Ro'yxat serverdan olinadi; sahifa qayta chizilganda miltillamasligi uchun oxirgisi eslab qolinadi */
let qurR=null,qurV=0,qurT='';
function qurilmalar(){const q=el('div','qur'),chiz=()=>{q.replaceChildren(...qurR.map(x=>{const d=el('div',x.men?'men':''),b=el('span','bel',/^Komp/.test(x.nom)?'💻':'📱'),m=el('div'),v=new Date(x.oxirgi),t=n=>String(n).padStart(2,'0');b.setAttribute('aria-hidden','true');m.append(el('b',0,x.nom||'Qurilma'),el('small',0,x.men?'Shu qurilma':`Oxirgi marta: ${t(v.getDate())}.${t(v.getMonth()+1)}.${v.getFullYear()}, ${t(v.getHours())}:${t(v.getMinutes())}`));d.append(b,m);
  if(!x.men){const c=tugma('Chiqarish',async()=>{c.disabled=true;try{await sora('uz',{id:x.id});qurR=qurR.filter(y=>y!==x);chiz()}catch{c.disabled=false;c.textContent="Bo'lmadi, qayta bosing"}});c.setAttribute('aria-label',x.nom+': hisobdan chiqarish');d.append(c)}return d}))};
 if(qurT!==hisob.token){qurR=null;qurV=0;qurT=hisob.token}
 if(qurR)chiz();else q.append(el('p','x','Yuklanmoqda...'));
 if(Date.now()-qurV>15000){qurV=Date.now();sora('qurilmalar').then(r=>{qurR=r.q;const h=document.querySelector('.kq .qur');if(h&&h!==q){h.replaceWith(q)}chiz()},()=>{qurV=0;if(!qurR){const h=document.querySelector('.kq .qur')||q;h.replaceChildren(el('p','x',"Ro'yxat ochilmadi. Internetni tekshirib, sahifani yangilang."))}})}
 return q}
function natijalar(){const kir=typeof hisob!=='undefined'&&hisob,ism=tt.prof?.n||kir&&hisob.ism||(kir?'Hisobim':'Mehmon'),aytdi=TT.filter(x=>tt.b[x.k]).length,st=SDARS.filter(szTam).length,yod=lug.filter(x=>x.n>=3).length;
 const mk=el('div','menk'),mt=el('div'),h=el('h1',0,ism+' '),qa=el('button','ik qalam');qa.append(ik('qalam',18));qa.setAttribute('aria-label',"Profilni tahrirlash");h.append(qa);qa.onclick=()=>profOch();if(kir&&hisob.nom||tt.prof?.l)mt.append(el('small','x',[kir&&hisob.nom&&'@'+hisob.nom,tt.prof?.l&&'Daraja: '+tt.prof.l].filter(Boolean).join(' · ')));mt.prepend(h);mt.append(el('p','x',kir?'Natijalaringiz hisobingizda saqlanadi.':"Natijalaringiz faqat shu qurilmada. Yo'qolmasligi uchun kiring."));mk.append(yuz(ism),mt,tugma(kir?'Menyu':'Telegram bilan kirish',()=>hsOch(),!kir));
 const sn=el('div','sonlar tort');for(const[n,t]of[[ketma(),'ketma-ket kun'],[tt.kun.length,'jami mashq kuni'],[aytdi,'aytilgan gap'],[lug.length,"lug'atdagi so'z"]]){const d=el('div');d.append(el('b',0,n),el('span',0,t));sn.append(d)}
 const hl=el('div','halq'),fz=(a,b)=>b?Math.round(100*a/b)+'%':'0%';hl.append(halqacha(aytdi/TT.length,fz(aytdi,TT.length),`Gaplar: ${aytdi} / ${TT.length}`),halqacha(st/SDARS.length,fz(st,SDARS.length),`So'z darslari: ${st} / ${SDARS.length}`),halqacha(lug.length?yod/lug.length:0,fz(yod,lug.length),`Yodlangan so'zlar: ${yod} / ${lug.length}`));
 const dv=el('div'),V=NAMUNA.filter(d=>d.yt),nn=d=>d.q.filter((_,k)=>tt.b[d.id+':'+k]).length,v=V.find(d=>nn(d)&&nn(d)<d.q.length)||V.find(d=>!nn(d)),s=SDARS.find(d=>!szTam(d)),qat=(n,t,f)=>{const c=el('button','qk'),m=el('span');c.style.marginTop='10px';m.append(el('b',0,n),el('small',0,t));c.append(m,el('i',0,'Ochish'));c.onclick=f;dv.append(c)};
 const tk=takror().length;if(tk)qat("So'zlarni takrorlash",`${tk} ta so'z tayyor`,()=>{lugatOch();karta(takror())});if(v)qat(v.nom,`Video dars, ${nn(v)} / ${v.q.length} gap aytildi`,()=>och(v));if(s)qat(s.nom,"So'z darsi, 10 ta so'z",()=>sozDars(s));
 const r=el('div','yolr menr'),ch=el('div','yolr'),on=el('div','yolr');ch.style.gridTemplateColumns=on.style.gridTemplateColumns='minmax(0,1fr)';ch.append(panel("O'zlashtirish",hl),panel("So'nggi 4 hafta",taqvim(4)));on.append(vaqtlar());if(dv.children.length)on.append(panel('Davom ettirish',dv));if(kir&&hisob.hv){const q=el('div','q tkl'),i=el('input'),b=tugma('Nusxalash',async()=>{try{await navigator.clipboard.writeText(hisob.hv)}catch{i.select();document.execCommand('copy')}b.textContent='Nusxalandi';setTimeout(()=>b.textContent='Nusxalash',1500)},true);i.readOnly=true;i.value=hisob.hv;i.setAttribute('aria-label','Taklif havolasi');i.onfocus=()=>i.select();q.append(i,b);
  on.append(panel("Do'stlarni taklif qiling",el('p','x',"Do'stingiz shu havola orqali botga kirib, saytga kirsa, hisobga olinadi."),q,el('p',0,`Taklif qilganlaringiz: ${hisob.ds||0}`)))}
 r.append(ch,on);
 if(kir){const q=panel('Kirgan qurilmalar',qurilmalar());q.classList.add('kq');on.append(q);const o=panel("Hisobni o'chirish",el('p','x',"Serverdagi lug'at, natijalar va profilingiz darhol va butunlay o'chadi. Keyin qaytarib bo'lmaydi."),tugma("Hisobni o'chirish",()=>ochirOch()));o.classList.add('xavf');on.append(o)}
 const w=el('div','yolr');w.style.gridTemplateColumns='minmax(0,1fr)';w.append(panel('',mk),sn,r);$('b-men').replaceChildren(w)}
