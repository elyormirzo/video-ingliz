/* --- Hisob: Telegram kodi bilan kirish, lug'at va natijalarni qurilmalar orasida saqlash --- */
const SERVER='https://qdfpxafkpxixwlbilyil.supabase.co/functions/v1/tinglab',BOT='tinglab_uz_bot';
IK.chiq='M10 4H5v16h5M14 8l4 4-4 4M18 12H9';IK.sovga='M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-5 0-5-4-2.500-4S12 7 12 7zM12 7c5 0 5-4 2.500-4S12 7 12 7z';IK.odam='M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3.500-6 8-6s8 2 8 6';
let hisob=null,oz=0,hsKut=0,hsIsh=null,hsVaqt=0;try{hisob=JSON.parse(localStorage.vi_hisob||'null')}catch{}
const hsSaqla=()=>{try{hisob?localStorage.vi_hisob=JSON.stringify(hisob):localStorage.removeItem('vi_hisob')}catch{}};
async function sora(amal,b={}){const r=await fetch(SERVER,{method:'POST',body:JSON.stringify({amal,...(hisob?{token:hisob.token}:{}),...b})}),j=await r.json().catch(()=>({}));
 if(!r.ok){const e=new Error(j.x||'server');e.x=j.x;throw e}return j}
/* Ikki qurilmadagi ma'lumot qo'shiladi, hech qaysi so'z yoki kun yo'qolmaydi */
function qosh2(m){if(!m)return;for(const s of m.lug){const b=lug.find(x=>x.w===s.w);if(!b)lug.push(s);else if(s.k>b.k)Object.assign(b,s)}
 const s=m.tt;tt.b={...s.b,...tt.b};tt.sz={...s.sz,...tt.sz};if(s.il){const v={...tt.il};for(const k in s.il)v[k]=Math.max(v[k]||0,s.il[k]);tt.il=v}if(s.sh)tt.sh={...s.sh,...tt.sh};if(s.vq){const v={...tt.vq};for(const k in s.vq){v[k]={...v[k]};for(const q in s.vq[k])v[k][q]=Math.max(v[k][q]||0,s.vq[k][q])}tt.vq=v}if((s.prof?.v||0)>(tt.prof?.v||0))tt.prof=s.prof;if(s.dr){const r={...tt.dr};for(const y in s.dr)if(!r[y]||s.dr[y].v>r[y].v)r[y]=s.dr[y];tt.dr=r}tt.kun=[...new Set([...(s.kun||[]),...tt.kun])].sort().slice(-400);
 if(s.s>tt.s){tt.s=s.s;tt.k=s.k;tt.o=s.o}else if(s.s===tt.s){tt.k=[...new Set([...s.k,...tt.k])];tt.o=Math.max(tt.o,s.o)}}
const yoz2=()=>{try{localStorage.vi_lugat=JSON.stringify(lug);localStorage.vi_takror=JSON.stringify(tt)}catch{}if(!$('uy').hidden)uy();else pill();drSol();/* ochiq sahifada turib kirgan bo'lsa: to'liq darsga o'tadi */if(hisob&&!$('tomosha').hidden){const d=TOMOSHA.find(d=>d.id===D?.id);if(d)tomToliq(d)}};
/* saqla() va ttSaqla() har o'zgarishda chaqiradi */
function ozgardi(){if(!hisob)return;oz++;hisob.iflos=1;hsSaqla();clearTimeout(hsKut);hsKut=setTimeout(()=>sinx().catch(()=>{}),2500)}
function sinx(){return hsIsh||(hsIsh=sinx2().finally(()=>{hsIsh=null}))}
async function sinx2(){if(!hisob)return;try{for(let i=0;i<4;i++){
  const r=await sora('ol');if(!hisob)return;hsVaqt=Date.now();hisob.ism=r.ism;hisob.nom=r.nom;const yv=hisob.hv!==r.havola||hisob.ds!==r.dost;hisob.hv=r.havola;hisob.ds=r.dost;if(yv)hsTugma();
  if(r.versiya!==hisob.v&&r.malumot){if(hisob.iflos)qosh2(r.malumot);else if($('uy').hidden)return;else{lug=r.malumot.lug;tt={o:0,b:{},s:'',k:[],kun:[],...r.malumot.tt}}yoz2()}
  hisob.v=r.versiya;hsSaqla();if(!hisob.iflos)return;
  const n=oz;try{const s=await sora('saqla',{malumot:{lug,tt},versiya:hisob.v});if(!hisob)return;hisob.v=s.versiya;if(n===oz)hisob.iflos=0;hsSaqla();if(n===oz)return}catch(e){if(e.x!=='eski')throw e}}
 }catch(e){if(e.x==='sessiya'){hisob=null;hsSaqla();hsTugma()}throw e}}
function hsTugma(){const b=$('hisob');b.classList.toggle('kirgan',!!hisob);b.replaceChildren(hisob&&rasmi()?yuz(''):ik('odam',18),el('b',0,hisob?tt.prof?.n||hisob.ism||'Hisobim':'Kirish'));b.title=hisob?'Hisobim':"Kirish: natijalarni saqlash";b.setAttribute('aria-label',b.title);if(yorliq==='men'&&!$('uy').hidden)natijalar();yonChiz()}
/* --- Profil: ism, username, rasm, daraja --- */
const rasmi=()=>{const r=tt.prof?.r;return typeof r==='string'&&r.startsWith('data:image/jpeg;base64,')?r:''};
function yuz(ism,r=rasmi()){const s=el('span','yuz',r?'':([...ism][0]||'').toUpperCase());if(r){const i=el('img');i.src=r;i.alt='';s.append(i)}return s}
/* Rasm shu yerda 160x160 qilib kichraytiriladi, asl fayl hech qayerga yuborilmaydi */
const rasmOch=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u});
async function kichik(f){let u='',i;try{
  try{u=URL.createObjectURL(f);i=await rasmOch(u)}
  catch{try{i=await createImageBitmap(f)}catch{i=await rasmOch(await new Promise((ok,no)=>{const o=new FileReader();o.onload=()=>ok(o.result);o.onerror=no;o.readAsDataURL(f)}))}}
  const c=document.createElement('canvas'),e=i.naturalWidth||i.width,b=i.naturalHeight||i.height,n=Math.min(e,b);if(!n)throw 0;c.width=c.height=160;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,160,160);g.drawImage(i,(e-n)/2,(b-n)/2,n,n,0,0,160,160);return c.toDataURL('image/jpeg',.82)}finally{if(u)URL.revokeObjectURL(u)}}
function profOch(yangi){const d=$('kir');d.className='';d.replaceChildren();if(!d.open)d.showModal();const p=tt.prof||{};let r=rasmi(),l=p.l||'A1',vq,nv=0;
 const f=el('form','prof'),i=el('input'),u=el('input'),h=el('p','x hol'),x=el('p','yoq'),R=el('div','q'),fl=el('input'),dj=el('div','darj'),di=el('p','x kichik'),lab=(t,e)=>{const q=el('label',0,t);q.append(e);return q};
 i.value=p.n||hisob?.ism||'';i.maxLength=40;i.required=true;i.autocomplete='given-name';u.value=hisob?.nom||'';u.maxLength=20;u.autocomplete='off';u.autocapitalize='none';u.spellcheck=false;h.setAttribute('aria-live','polite');x.setAttribute('role','alert');fl.type='file';fl.accept='image/*';fl.setAttribute('aria-label','Rasm tanlash');
 const HOL={nom:"3-20 ta belgi: lotin harfi bilan boshlansin, raqam va _ mumkin.",band:'Bu username band.'},hol=(t,c)=>{h.textContent=t;h.className=(c||'x')+' hol'};
 u.oninput=()=>{const v=u.value=u.value.toLowerCase().replace(/^@/,'').replace(/\s/g,'');clearTimeout(vq);const n=++nv;if(!v||v===hisob?.nom)return hol('');if(!/^[a-z][a-z0-9_]{2,19}$/.test(v))return hol(HOL.nom);hol('Tekshirilyapti...');
  vq=setTimeout(()=>sora('nom',{nom:v,tekshir:true}).then(()=>n===nv&&hol("Bo'sh",'ha'),e=>n===nv&&hol(HOL[e.x]||"Tekshirib bo'lmadi, internetni ko'ring.",'yoq')),400)};
 /* Rasm oynasini brauzerning o'zi ochadi (label ichidagi input): kod bilan ochish ayrim telefonlarda bloklanadi */
 const rx=el('p','hol'),rt=el('label','t rsm'),rs=el('span',0,'Rasm tanlash');rx.setAttribute('aria-live','polite');rt.append(rs,fl);
 const rch=()=>{R.querySelectorAll('.yuz,button').forEach(b=>b.remove());R.prepend(yuz(i.value||'M',r));if(!rt.isConnected)R.append(rt);if(r)R.append(tugma('Olib tashlash',()=>{r='';rch()}));R.querySelectorAll('button').forEach(b=>b.type='button')};rch();i.oninput=()=>{if(!r)rch()};
 fl.onchange=async()=>{const a=fl.files[0];if(!a)return;rx.className='x hol';rx.textContent='Rasm tayyorlanyapti...';try{r=await kichik(a);rch();rx.textContent=''}catch{rx.className='yoq hol';rx.textContent="Bu rasm ochilmadi. JPG yoki PNG rasm tanlang."}fl.value=''};
 const dch=()=>{dj.replaceChildren(...['A1','A2','B1','B2','C1','C2'].map(n=>{const b=tugma(n,()=>{l=n;dch();dj.querySelector('[aria-pressed=true]').focus()});b.type='button';b.setAttribute('aria-pressed',n===l);return b}));di.textContent=l==='A1'?'':"Hozircha darslarimiz A1 darajasida. Ular takrorlash uchun ham foydali."};dch();dj.setAttribute('role','group');dj.setAttribute('aria-label','Darajangiz');
 const s=el('button','t a',yangi?'Saqlash va boshlash':'Saqlash');f.append(lab('Ism',i));if(hisob)f.append(lab('Username (ixtiyoriy)',u),h);f.append(R,rx,el('p','sar','Darajangiz'),dj,di,x,s);
 f.onsubmit=async e=>{e.preventDefault();const n=i.value.trim();if(!n)return i.focus();x.textContent='';s.disabled=true;clearTimeout(vq);nv++;
  try{if(hisob&&u.value!==(hisob.nom||'')){const j=await sora('nom',{nom:u.value});hisob.nom=j.nom;hsSaqla()}}catch(e){s.disabled=false;if(HOL[e.x]){hol(HOL[e.x],'yoq');u.focus()}else x.textContent="Saqlanmadi. Internetni tekshirib, qayta urinib ko'ring.";return}
  tt.prof={n,l,r,v:Date.now()};ttSaqla();hsTugma();d.close();if(!$('uy').hidden)uy()};
 d.append(el('h2',0,yangi?"Profilni to'ldiring":'Profilim'),el('p','x',hisob?'Username va rasm ixtiyoriy. Ularni faqat siz ko\'rasiz.':'Rasm ixtiyoriy. Profil shu qurilmada saqlanadi.'),f,tugma(yangi?'Keyinroq':'Bekor qilish',()=>d.close()))}
/* Hisobni o'chirish: alohida oynada tasdiqlanadi */
function ochirOch(){const d=$('kir'),x=el('p','yoq'),h=tugma("Ha, o'chirilsin",async()=>{h.disabled=true;x.textContent='';try{clearTimeout(hsKut);await sora('ochir');hisob=null;hsSaqla();hsTugma();d.close();if(!$('uy').hidden)uy()}catch{h.disabled=false;x.textContent="O'chmadi. Internetni tekshirib, qayta urinib ko'ring."}});x.setAttribute('role','alert');d.className='';
 d.replaceChildren(el('h2',0,"Hisobni o'chirasizmi?"),el('p','x',"Serverdagi lug'at, natijalar va profilingiz butunlay o'chadi, qaytarib bo'lmaydi. Shu qurilmadagi nusxasi qoladi."),x,h,tugma('Bekor qilish',()=>d.close()));if(!d.open)d.showModal()}
async function chiqish(b,x){b.disabled=true;x.textContent='';try{clearTimeout(hsKut);if(hisob.iflos)await sinx();if(hisob?.iflos)throw 0;await sora('chiq').catch(e=>{if(e.x!=='sessiya')throw e});hisob=null;hsSaqla();yozOchir();ipOchir();ozim=ozim.filter(d=>!(d.av&&tt.dr?.[d.yt]));try{localStorage.vi_darslar=JSON.stringify(ozim)}catch{}lug=[];tt={o:0,b:{},s:'',k:[],kun:[]};yoz2();hsTugma();$('kir').close()}catch{b.disabled=false;if(!hisob)return hsOch();x.textContent="Internet yo'q. Oxirgi natijalar saqlanmay qolmasligi uchun keyinroq chiqing."}}
/* Profil menyusi: ketma-ket kunlar, takrorlash, so'zlar yo'li, taklif, sozlamalar */
function menyu(d){const ism=tt.prof?.n||hisob.ism||'Hisobim',n=ketma(),ng=[3,7,14,30,60,100,200,365].find(k=>k>n)||n+100,tk=takror().length,yop=()=>d.close(),bor=(y,f)=>()=>{yop();yorliq=y;uy();scrollTo(0,0);f&&f()};d.className='menyu';
 const t=el('button','mt'),tm=el('span');tm.append(el('b',0,ism),el('small',0,"Profilni ko'rish"));t.append(yuz(ism),tm);t.onclick=bor('men');
 const o=el('section','olov'),os=el('div','os'),on=el('div'),w=el('p');on.append(ik('olov',26),el('b',0,n),el('small',0,'kun ketma-ket'));os.append(on,taqvim(1));w.append(n?`${ng} kunlik belgigacha ${ng-n} kun qoldi`:"Bugun bitta dars qiling, hisob shu kundan boshlanadi");o.append(os,w,chizgi(n/ng));
 const q=(i,c,nom,izoh,f)=>{const b=el('button','mq'),s=el('span','mi '+c),m=el('span');s.append(ik(i,20));m.append(el('b',0,nom),el('small',0,izoh));b.append(s,m);b.onclick=f;return b},x=el('p','yoq'),tun=()=>document.documentElement.dataset.k==='tun';x.setAttribute('role','alert');
 const oc=q('belgi','m1','Takrorlash',tk?`${tk} ta so'z tayyor`:"Hozircha takrorlaydigan so'z yo'q",bor('soz',()=>{lugatOch();if(tk)karta(takror())}));
 const past=el('div','mp'),qt=(i,nom,f,c)=>{const b=el('button',c);b.append(ik(i,18),el('span',0,nom));b.onclick=f;return b},rg=el('small',0,tun()?'Tungi':'Kunduzgi'),r=qt('oy','Rang',()=>{document.querySelector('.rang').click();rg.textContent=tun()?'Tungi':'Kunduzgi'}),ch=qt('chiq','Hisobdan chiqish',()=>chiqish(ch,x),'qz');r.append(rg);past.append(qt('qalam','Profilni tahrirlash',()=>profOch()),r,ch);
 const gr=el('div','mg');gr.append(oc,q('kitob','m2',"Lug'atim",`${lug.length} ta so'z`,bor('soz',()=>lugatOch())),q('yol','m3',"So'zlar yo'li",`${SDARS.filter(szTam).length*10} / ${SDARS.length*10} ta so'z o'rganildi`,bor('soz')),q('sovga','m4',"Do'stlarni taklif qilish",`${hisob.ds||0} ta do'st keldi`,bor('men',()=>document.querySelector('.tkl')?.scrollIntoView({block:'center'}))));d.append(t,o,gr,past,x,tugma('Yopish',yop));adminT(past)}
/* Admin panel tugmasi faqat sayt egasida chiqadi. Ruxsatni server hal qiladi, bu yerda faqat eslab qolinadi */
async function adminT(p){if(!hisob)return;if(hisob.adm===undefined){const t=hisob.token;try{const r=await fetch(SERVER+'-admin',{method:'POST',body:JSON.stringify({amal:'men',token:t})});if(!r.ok&&r.status!==403)return;if(hisob?.token!==t)return;hisob.adm=r.ok?1:0;hsSaqla()}catch{return}}if(hisob.adm!==1||!p.isConnected)return;const b=el('button');b.append(ik('odam',18),el('span',0,'Admin panel'));b.onclick=()=>location.assign('admin.html');p.prepend(b)}
$('kir').addEventListener('click',e=>{if(e.target===$('kir')&&$('kir').className==='menyu')$('kir').close()});
/* Menyu bosilgan tugmaning yonidan ochiladi */
function langar(d,e){const y=e?.currentTarget?.classList?.contains('yod'),r=(y?e.currentTarget:$('hisob')).getBoundingClientRect(),w=document.documentElement.clientWidth;d.style.setProperty('--mj',y?`auto auto ${Math.round(innerHeight-r.top+8)}px ${Math.round(r.left+10)}px`:`${Math.round(r.bottom+10)}px ${Math.max(12,Math.round(w-r.right))}px auto auto`);d.style.setProperty('--mb',Math.round(y?innerHeight-r.top+20:r.bottom+22)+'px');d.style.setProperty('--mo',y?'0% 100%':'92% 0%')}
function hsOch(e,keyin){kutish=keyin||null;const d=$('kir'),yop=tugma('Yopish',()=>d.close());d.className='';d.replaceChildren();if(hisob){menyu(d);langar(d,e)}if(!d.open)d.showModal();if(hisob)return;
 const lg=el('img');lg.src='belgi.svg?3';lg.alt='';lg.width=lg.height=56;const x=el('p','yoq');x.setAttribute('role','alert');
 const h=el('h2',0,keyin?'Boshlash uchun kiring':'Kodni kiriting'),p=el('p','x'),a=el('a',0,'@'+BOT);a.href='https://t.me/'+BOT+'?start=kod';a.target='_blank';a.rel='noopener';p.append(a,' botiga ',el('b',0,'/start'),' yozing, 6 xonali kodni oling va shu yerga kiriting.');
 const f=el('form','kod'),i=el('input'),k=[...Array(6)].map(()=>el('span'));Object.assign(i,{inputMode:'numeric',autocomplete:'one-time-code',maxLength:6,pattern:'[0-9]*'});i.setAttribute('aria-label','6 xonali kod');
 const chiz2=()=>k.forEach((s,n)=>{s.textContent=i.value[n]||'';s.className=n===Math.min(i.value.length,5)?'hoz':''});chiz2();f.append(...k,i);
 const yubor=async()=>{if(i.value.length<6||i.disabled)return;i.disabled=true;x.className='x';x.textContent='Tekshirilyapti...';
  try{const r=await sora('kirish',{kod:i.value});hisob={token:r.token,ism:r.ism,nom:r.nom,hv:r.havola,ds:r.dost,v:r.versiya,iflos:1};hsSaqla();qosh2(r.malumot);yoz2();hsTugma();tt.prof?d.close():profOch(true);sinx().catch(()=>{})}
  catch(e){i.disabled=false;x.className='yoq';x.textContent=e.x==='kod'?"Kod noto'g'ri yoki eskirgan. Botdan yangisini oling.":e.x==='kop'?"Juda ko'p urinish bo'ldi. 10 daqiqadan keyin qayta urinib ko'ring.":"Server bilan aloqa yo'q. Birozdan keyin qayta urinib ko'ring.";i.value='';chiz2();i.focus()}};
 i.oninput=()=>{const v=i.value.replace(/\D/g,'').slice(0,6);if(v!==i.value)i.value=v;x.textContent='';chiz2();yubor()};f.onsubmit=e=>{e.preventDefault();yubor()};
 /* maxLength nusxalangan "123 456" ni kesib qo'ymasin */
 i.onpaste=e=>{e.preventDefault();i.value=(e.clipboardData.getData('text').match(/\d/g)||[]).join('').slice(0,6);i.oninput()};
 const bot=el('a','t a botga','Botni ochish');bot.href=a.href;bot.target='_blank';bot.rel='noopener';
 d.append(lg,h,p,f,x,el('p','x ajrat',"Kodingiz yo'qmi?"),bot,el('p','x kichik',"Bepul, telefon raqami so'ralmaydi. Lug'at va natijalaringiz hamma qurilmangizda bir xil turadi."),yop);i.focus()}
/* Kirish (va yangi odamda profil) oynasi yopilgach bosilgan dars ochiladi, kirmay yopsa unutiladi */
$('kir').addEventListener('close',()=>{if($('kir').open)return;/* oldingi yopilishning kechikkan xabari */const f=kutish;kutish=null;if(f&&hisob)f()});
$('hisob').onclick=e=>hsOch(e);hsTugma();uy();sinx().catch(()=>{});
document.addEventListener('visibilitychange',()=>{if(!hisob)return;if(document.hidden){if(hisob.iflos)sinx().catch(()=>{})}else if(Date.now()-hsVaqt>3e4)sinx().catch(()=>{})});
/* --- O'zi qo'shgan YouTube darslari qurilmalar orasida. Hisobda faqat ro'yxat turadi (tt.dr: video raqami, nomi, bo'limi), matnni har bir qurilma o'zi oladi. Fayldan va qo'lda qo'yilgan matndan yasalganlari qurilmada qoladi --- */
function drBelgi(d,och){if(!d.av||!d.yt)return;tt.dr={...tt.dr,[d.yt]:och?{v:Date.now(),x:1}:{v:Date.now(),i:d.id,n:d.nom,k:d.kanal,d:d.daraja,...(d.bolim?{b:d.bolim}:{})}};ttSaqla()}
let drIsh=0;
async function drSol(){if(drIsh)return;drIsh=1;try{const R=tt.dr||{},yangi=[];let oz=ozim.filter(d=>!(d.av&&R[d.yt]?.x)),uzg=oz.length!==ozim.length;
  for(const d of oz){const r=R[d.yt];if(d.av&&r&&(r.b||'')!==(d.bolim||'')){if(r.b)d.bolim=r.b;else delete d.bolim;uzg=true}}
  const kerak=Object.entries(R).filter(([y,r])=>!r.x&&/^[\w-]{11}$/.test(y)&&!ozim.some(d=>d.yt===y));
  for(let i=0;i<kerak.length;i+=3)yangi.push(...(await Promise.all(kerak.slice(i,i+3).map(async([yt,r])=>{try{const j=await matnSo({amal:'matn',yt}),q=birlashtir(tozaQ(j.en.map(([a,t])=>({a,t}))),uzQ(j.uz));return q.length?{id:r.i,yt,kanal:r.k||'',nom:r.n||'Mening videom',daraja:r.d||'B1',...(r.b?{bolim:r.b}:{}),av:1,q}:null}catch{return null}}))).filter(Boolean));
  if(!uzg&&!yangi.length)return;const bor=new Set(yangi.map(d=>d.yt));oz=[...ozim.filter(d=>!(d.av&&tt.dr?.[d.yt]?.x)&&!bor.has(d.yt)),...yangi.filter(d=>tt.dr?.[d.yt]&&!tt.dr[d.yt].x)].sort((a,b)=>(+b.id.slice(1)||0)-(+a.id.slice(1)||0));
  localStorage.vi_darslar=JSON.stringify(oz);ozim=oz;if(!$('uy').hidden)uy()}catch{/* joy yetmasa yoki internet uzilsa, keyingi safar */}finally{drIsh=0}}
for(const d of[...ozim].reverse())if(d.av&&d.yt&&!tt.dr?.[d.yt])drBelgi(d);
drSol();
