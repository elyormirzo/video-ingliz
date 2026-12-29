/* --- Hisob: Telegram kodi bilan kirish, lug'at va natijalarni qurilmalar orasida saqlash --- */
const SERVER='https://qdfpxafkpxixwlbilyil.supabase.co/functions/v1/tinglab',BOT='tinglab_uz_bot';
IK.odam='M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.500-6 8-6s8 2 8 6';
let hisob=null,oz=0,hsKut=0,hsIsh=null,hsVaqt=0;try{hisob=JSON.parse(localStorage.vi_hisob||'null')}catch{}
const hsSaqla=()=>{try{hisob?localStorage.vi_hisob=JSON.stringify(hisob):localStorage.removeItem('vi_hisob')}catch{}};
async function sora(amal,b={}){const r=await fetch(SERVER,{method:'POST',body:JSON.stringify({amal,...(hisob?{token:hisob.token}:{}),...b})}),j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(j.x||'server');e.x=j.x;throw e}return j}
/* Ikki qurilmadagi ma'lumot qo'shiladi, hech qaysi so'z yoki kun yo'qolmaydi */
function qosh2(m){if(!m)return;for(const s of m.lug){const b=lug.find(x=>x.w===s.w);if(!b)lug.push(s);else if(s.k>b.k)Object.assign(b,s)}
 const s=m.tt;tt.b={...s.b,...tt.b};tt.sz={...s.sz,...tt.sz};if(s.vq){const v={...tt.vq};for(const k in s.vq){v[k]={...v[k]};for(const q in s.vq[k])v[k][q]=Math.max(v[k][q]||0,s.vq[k][q])}tt.vq=v}if((s.prof?.v||0)>(tt.prof?.v||0))tt.prof=s.prof;tt.kun=[...new Set([...(s.kun||[]),...tt.kun])].sort().slice(-400);
 if(s.s>tt.s){tt.s=s.s;tt.k=s.k;tt.o=s.o}else if(s.s===tt.s){tt.k=[...new Set([...s.k,...tt.k])];tt.o=Math.max(tt.o,s.o)}}
const yoz2=()=>{try{localStorage.vi_lugat=JSON.stringify(lug);localStorage.vi_takror=JSON.stringify(tt)}catch{}if(!$('uy').hidden)uy();else pill()};
/* saqla() va ttSaqla() har o'zgarishda chaqiradi */
function ozgardi(){if(!hisob)return;oz++;hisob.iflos=1;hsSaqla();clearTimeout(hsKut);hsKut=setTimeout(()=>sinx().catch(()=>{}),2500)}
function sinx(){return hsIsh||(hsIsh=sinx2().finally(()=>{hsIsh=null}))}
async function sinx2(){if(!hisob)return;try{for(let i=0;i<4;i++){
  const r=await sora('ol');if(!hisob)return;hsVaqt=Date.now();hisob.ism=r.ism;hisob.nom=r.nom;const yv=hisob.hv!==r.havola||hisob.ds!==r.dost;hisob.hv=r.havola;hisob.ds=r.dost;if(yv)hsTugma();
  if(r.versiya!==hisob.v&&r.malumot){if(hisob.iflos)qosh2(r.malumot);else if($('uy').hidden)return;else{lug=r.malumot.lug;tt={o:0,b:{},s:'',k:[],kun:[],...r.malumot.tt}}yoz2()}
  hisob.v=r.versiya;hsSaqla();if(!hisob.iflos)return;
  const n=oz;try{const s=await sora('saqla',{malumot:{lug,tt},versiya:hisob.v});if(!hisob)return;hisob.v=s.versiya;if(n===oz)hisob.iflos=0;hsSaqla();if(n===oz)return}catch(e){if(e.x!=='eski')throw e}}
 }catch(e){if(e.x==='sessiya'){hisob=null;hsSaqla();hsTugma()}throw e}}
function hsTugma(){const b=$('hisob');b.classList.toggle('kirgan',!!hisob);b.replaceChildren(hisob&&rasmi()?yuz(''):ik('odam',18),el('b',0,hisob?tt.prof?.n||hisob.ism||'Hisobim':'Kirish'));b.title=hisob?'Hisobim':"Kirish: natijalarni saqlash";b.setAttribute('aria-label',b.title);if(yorliq==='men'&&!$('uy').hidden)natijalar()}
/* --- Profil: ism, username, rasm, daraja --- */
const rasmi=()=>{const r=tt.prof?.r;return typeof r==='string'&&r.startsWith('data:image/jpeg;base64,')?r:''};
function yuz(ism,r=rasmi()){const s=el('span','yuz',r?'':([...ism][0]||'').toUpperCase());if(r){const i=el('img');i.src=r;i.alt='';s.append(i)}return s}
/* Rasm shu yerda 160x160 qilib kichraytiriladi, asl fayl hech qayerga yuborilmaydi */
async function kichik(f){const u=URL.createObjectURL(f);try{const i=new Image();i.src=u;await i.decode();const c=document.createElement('canvas'),n=Math.min(i.naturalWidth,i.naturalHeight);c.width=c.height=160;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,160,160);g.drawImage(i,(i.naturalWidth-n)/2,(i.naturalHeight-n)/2,n,n,0,0,160,160);return c.toDataURL('image/jpeg',.82)}finally{URL.revokeObjectURL(u)}}
function profOch(yangi){const d=$('kir');d.replaceChildren();if(!d.open)d.showModal();const p=tt.prof||{};let r=rasmi(),l=p.l||'A1',vq,nv=0;
 const f=el('form','prof'),i=el('input'),u=el('input'),h=el('p','x hol'),x=el('p','yoq'),R=el('div','q'),fl=el('input'),dj=el('div','darj'),di=el('p','x kichik'),lab=(t,e)=>{const q=el('label',0,t);q.append(e);return q};
 i.value=p.n||hisob?.ism||'';i.maxLength=40;i.required=true;i.autocomplete='given-name';u.value=hisob?.nom||'';u.maxLength=20;u.autocomplete='off';u.autocapitalize='none';u.spellcheck=false;h.setAttribute('aria-live','polite');x.setAttribute('role','alert');fl.type='file';fl.accept='image/*';fl.hidden=true;
 const HOL={nom:"3-20 ta belgi: lotin harfi bilan boshlansin, raqam va _ mumkin.",band:'Bu username band.'},hol=(t,c)=>{h.textContent=t;h.className=(c||'x')+' hol'};
 u.oninput=()=>{const v=u.value=u.value.toLowerCase().replace(/^@/,'').replace(/\s/g,'');clearTimeout(vq);const n=++nv;if(!v||v===hisob?.nom)return hol('');if(!/^[a-z][a-z0-9_]{2,19}$/.test(v))return hol(HOL.nom);hol('Tekshirilyapti...');
  vq=setTimeout(()=>sora('nom',{nom:v,tekshir:true}).then(()=>n===nv&&hol("Bo'sh",'ha'),e=>n===nv&&hol(HOL[e.x]||"Tekshirib bo'lmadi, internetni ko'ring.",'yoq')),400)};
 const rch=()=>{const t=tugma('Rasm tanlash',()=>fl.click());R.replaceChildren(yuz(i.value||'M',r),t);if(r)R.append(tugma('Olib tashlash',()=>{r='';rch()}));R.querySelectorAll('button').forEach(b=>b.type='button')};rch();i.oninput=()=>{if(!r)rch()};
 fl.onchange=async()=>{const a=fl.files[0];fl.value='';if(!a)return;x.textContent='';try{r=await kichik(a);rch()}catch{x.textContent="Bu rasm ochilmadi. JPG yoki PNG rasm tanlang."}};
 const dch=()=>{dj.replaceChildren(...['A1','A2','B1','B2','C1','C2'].map(n=>{const b=tugma(n,()=>{l=n;dch();dj.querySelector('[aria-pressed=true]').focus()});b.type='button';b.setAttribute('aria-pressed',n===l);return b}));di.textContent=l==='A1'?'':"Hozircha darslarimiz A1 darajasida. Ular takrorlash uchun ham foydali."};dch();dj.setAttribute('role','group');dj.setAttribute('aria-label','Darajangiz');
 const s=el('button','t a',yangi?'Saqlash va boshlash':'Saqlash');f.append(lab('Ism',i));if(hisob)f.append(lab('Username (ixtiyoriy)',u),h);f.append(R,fl,el('p','sar','Darajangiz'),dj,di,x,s);
 f.onsubmit=async e=>{e.preventDefault();const n=i.value.trim();if(!n)return i.focus();x.textContent='';s.disabled=true;clearTimeout(vq);nv++;
  try{if(hisob&&u.value!==(hisob.nom||'')){const j=await sora('nom',{nom:u.value});hisob.nom=j.nom;hsSaqla()}}catch(e){s.disabled=false;if(HOL[e.x]){hol(HOL[e.x],'yoq');u.focus()}else x.textContent="Saqlanmadi. Internetni tekshirib, qayta urinib ko'ring.";return}
  tt.prof={n,l,r,v:Date.now()};ttSaqla();hsTugma();d.close();if(!$('uy').hidden)uy()};
 d.append(el('h2',0,yangi?"Profilni to'ldiring":'Profilim'),el('p','x',hisob?'Username va rasm ixtiyoriy. Ularni faqat siz ko\'rasiz.':'Rasm ixtiyoriy. Profil shu qurilmada saqlanadi.'),f,tugma(yangi?'Keyinroq':'Bekor qilish',()=>d.close()))}
function hsOch(ochir){const d=$('kir'),yop=tugma('Yopish',()=>d.close());d.replaceChildren();if(!d.open)d.showModal();
 const lg=el('img');lg.src='belgi.svg?2';lg.alt='';lg.width=lg.height=56;const x=el('p','yoq');x.setAttribute('role','alert');
 if(hisob){const h=el('h2',0,tt.prof?.n||hisob.ism||'Hisobim'),p=el('p','x',"Lug'atingiz va natijalaringiz hisobingizda saqlanadi. Boshqa qurilmada ham shu Telegram bilan kiring.");
  const chiq=tugma('Hisobdan chiqish',async()=>{chiq.disabled=true;x.textContent='';try{clearTimeout(hsKut);if(hisob.iflos)await sinx();if(hisob?.iflos)throw 0;await sora('chiq').catch(e=>{if(e.x!=='sessiya')throw e});hisob=null;hsSaqla();lug=[];tt={o:0,b:{},s:'',k:[],kun:[]};yoz2();hsTugma();d.close()}catch{chiq.disabled=false;if(!hisob)return hsOch();x.textContent="Internet yo'q. Oxirgi natijalar saqlanmay qolmasligi uchun keyinroq chiqing."}});
  const och=tugma("Hisobni o'chirish",()=>{p.textContent="Serverdagi lug'at va natijalaringiz butunlay o'chadi, qaytarib bo'lmaydi. Shu qurilmadagi nusxasi qoladi.";chiq.hidden=true;och.replaceWith(tugma("Ha, o'chirilsin",async e=>{e.target.disabled=true;try{clearTimeout(hsKut);await sora('ochir');hisob=null;hsSaqla();hsTugma();d.close()}catch{e.target.disabled=false;x.textContent="O'chmadi. Internetni tekshirib, qayta urinib ko'ring."}}))});
  d.append(lg,h,p,x,tugma('Profilni tahrirlash',()=>profOch(),true),chiq,och,yop);if(ochir===true)och.click();return}
 const h=el('h2',0,'Kodni kiriting'),p=el('p','x'),a=el('a',0,'@'+BOT);a.href='https://t.me/'+BOT+'?start=kod';a.target='_blank';a.rel='noopener';p.append(a,' botiga ',el('b',0,'/start'),' yozing, 6 xonali kodni oling va shu yerga kiriting.');
 const f=el('form','kod'),i=el('input'),k=[...Array(6)].map(()=>el('span'));Object.assign(i,{inputMode:'numeric',autocomplete:'one-time-code',maxLength:6,pattern:'[0-9]*'});i.setAttribute('aria-label','6 xonali kod');
 const chiz2=()=>k.forEach((s,n)=>{s.textContent=i.value[n]||'';s.className=n===Math.min(i.value.length,5)?'hoz':''});chiz2();f.append(...k,i);
 const yubor=async()=>{if(i.value.length<6||i.disabled)return;i.disabled=true;x.className='x';x.textContent='Tekshirilyapti...';
  try{const r=await sora('kirish',{kod:i.value});hisob={token:r.token,ism:r.ism,nom:r.nom,hv:r.havola,ds:r.dost,v:r.versiya,iflos:1};hsSaqla();qosh2(r.malumot);yoz2();hsTugma();tt.prof?hsOch():profOch(true);sinx().catch(()=>{})}
  catch(e){i.disabled=false;x.className='yoq';x.textContent=e.x==='kod'?"Kod noto'g'ri yoki eskirgan. Botdan yangisini oling.":e.x==='kop'?"Juda ko'p urinish bo'ldi. 10 daqiqadan keyin qayta urinib ko'ring.":"Server bilan aloqa yo'q. Birozdan keyin qayta urinib ko'ring.";i.value='';chiz2();i.focus()}};
 i.oninput=()=>{const v=i.value.replace(/\D/g,'').slice(0,6);if(v!==i.value)i.value=v;x.textContent='';chiz2();yubor()};f.onsubmit=e=>{e.preventDefault();yubor()};
 /* maxLength nusxalangan "123 456" ni kesib qo'ymasin */
 i.onpaste=e=>{e.preventDefault();i.value=(e.clipboardData.getData('text').match(/\d/g)||[]).join('').slice(0,6);i.oninput()};
 const bot=el('a','t a botga','Botni ochish');bot.href=a.href;bot.target='_blank';bot.rel='noopener';
 d.append(lg,h,p,f,x,el('p','x ajrat',"Kodingiz yo'qmi?"),bot,el('p','x kichik',"Kirish ixtiyoriy: darslar kirmasdan ham ochiq. Kirsangiz, lug'at va natijalaringiz boshqa qurilmada ham ko'rinadi."),yop);i.focus()}
$('hisob').onclick=hsOch;hsTugma();uy();sinx().catch(()=>{});
document.addEventListener('visibilitychange',()=>{if(!hisob)return;if(document.hidden){if(hisob.iflos)sinx().catch(()=>{})}else if(Date.now()-hsVaqt>3e4)sinx().catch(()=>{})});
