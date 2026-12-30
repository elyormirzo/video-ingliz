/* --- Qurilmadagi video: fayl hech qayerga yuborilmaydi, brauzerning o'zida ochiladi. Xotirada faqat matn, muqova va fayl manzili qoladi --- */
const FAYL=new Map(),VKENG=/\.(mp4|m4v|webm|mov|mkv|avi|ogv|wmv|flv|ts)$/i;
/* Fayl manzili (Chrome, Edge): sahifa yangilansa ham faylni qayta qidirish shart emas */
const fdb=(amal,...a)=>new Promise((ok,no)=>{const o=indexedDB.open('tinglab',1);o.onupgradeneeded=()=>o.result.createObjectStore('fayl');o.onerror=()=>no(o.error);o.onsuccess=()=>{const b=o.result,t=b.transaction('fayl',amal==='get'||amal==='getAllKeys'?'readonly':'readwrite'),r=t.objectStore('fayl')[amal](...a);t.oncomplete=()=>{b.close();ok(r.result)};t.onerror=t.onabort=()=>{b.close();no(t.error)}}});
fdb('getAllKeys').then(k=>{for(const x of k)if(!ozim.some(d=>d.id===x))fdb('delete',x)}).catch(()=>{});
/* Fayl tanlash oynasi. Natija: {f: fayl, h: manzil yoki null} yoki null */
async function videoTanla(){if(window.showOpenFilePicker)try{const[h]=await showOpenFilePicker({types:[{description:'Video',accept:{'video/*':['.mp4','.m4v','.webm','.mov','.mkv','.avi','.ogv']}}]});return{f:await h.getFile(),h}}catch(e){if(e.name==='AbortError')return null}
 return new Promise(ok=>{const i=el('input');i.type='file';i.accept='video/*,.mkv,.avi';i.hidden=true;i.onchange=()=>{ok(i.files[0]?{f:i.files[0],h:null}:null);i.remove()};i.oncancel=()=>{ok(null);i.remove()};document.body.append(i);i.click()})}
const FXATO="Brauzer bu videoni ocha olmadi. MKV va AVI fayllar ko'pincha ochilmaydi, videoning MP4 nusxasini tanlang.";
function faylPleyer(d){let v,url,yopiq=false,rate=1,ks=null,kp=false;
 const sahna=(m,iz,...x)=>{if(yopiq)return;const s=el('div','sahna');s.append(el('b',0,m),el('span',0,iz),...x);$('ekran').replaceChildren(s)};
 const tash=()=>{if(url)URL.revokeObjectURL(url);url=null};
 const qoy=f=>{if(yopiq)return;FAYL.set(d.id,f);tash();v=el('video');v.playsInline=true;v.preload='auto';v.setAttribute('aria-label',d.nom);v.onloadedmetadata=()=>{v.playbackRate=rate;if(ks!=null)v.currentTime=ks;ks=null;if(kp)v.play().catch(()=>{});kp=false};v.onerror=()=>{v=null;FAYL.delete(d.id);sahna('Video ochilmadi',FXATO,tanla())};v.onclick=()=>$('oyna').click();v.src=url=URL.createObjectURL(f);$('ekran').replaceChildren(v)};
 const tanla=()=>tugma('Faylni tanlash',async()=>{const x=await videoTanla();if(!x)return;if(x.h)fdb('put',x.h,d.id).catch(()=>{});qoy(x.f)},true);
 const sora=()=>sahna('Videoni tanlang',`Sayt videoni saqlamaydi. Shu faylni qayta ko'rsating: ${d.fayl}`,tanla());
 if(FAYL.has(d.id))qoy(FAYL.get(d.id));else{sahna(d.nom,'Fayl ochilyapti...');fdb('get',d.id).then(async h=>{if(!h)return sora();if(await h.queryPermission({mode:'read'})==='granted')return qoy(await h.getFile());
  sahna(d.nom,`Fayl: ${d.fayl}`,tugma('Videoni ochish',async()=>{try{if(await h.requestPermission({mode:'read'})==='granted')return qoy(await h.getFile())}catch{}sora()},true))}).catch(sora)}
 return{ol:()=>v?v.currentTime:0,on:()=>!!v&&!v.paused&&!v.ended,uzun:()=>v&&v.duration||d.uzun||d.q.at(-1).b,play(){v&&v.readyState?v.play().catch(()=>{}):kp=true},pause(){v?v.pause():0;kp=false},yashir(){},seek(x){v&&v.readyState?v.currentTime=x:ks=x},tez(r){rate=r;if(v)v.playbackRate=r},tik(){},yop(){yopiq=true;if(v){v.onerror=null;v.pause();v.removeAttribute('src');v.load()}tash()}}}

/* Subtitr matni: kodlash, reklama, tovush izohlari va chiziqchalar tozalanadi */
async function matnOl(f){const b=new Uint8Array(await f.arrayBuffer());if(b[0]===255&&b[1]===254)return new TextDecoder('utf-16le').decode(b);if(b[0]===254&&b[1]===255)return new TextDecoder('utf-16be').decode(b);try{return new TextDecoder('utf-8',{fatal:true}).decode(b)}catch{return new TextDecoder('windows-1252').decode(b)}}
const subOqi=s=>oqi(s).map(x=>({...x,t:x.t.replace(/\{\\[^}]*\}|\[[^\]]*\]|\([^)]*\)|[♪♫#]/g,' ').replace(/(^|[.?!…"]\s+)[-–—]\s*/g,'$1').replace(/\s+/g,' ').trim()})).filter(x=>/[\p{L}\d]/u.test(x.t)&&!/opensubtitles|subtitles? by|synced|www\.|https?:|\.(com|org|net)\b/i.test(x.t));
/* Muqova va uzunlik: videoning o'zidan olinadi */
function videoKor(f){return new Promise((ok,no)=>{const u=URL.createObjectURL(f),v=el('video');let t;const tugat=(fn,x)=>{clearTimeout(t);v.onerror=v.onseeked=v.onloadeddata=null;v.removeAttribute('src');v.load();URL.revokeObjectURL(u);fn(x)};let uzun=0;
 t=setTimeout(()=>uzun?tugat(ok,{uzun,rasm:''}):tugat(no,1),12000);v.muted=true;v.playsInline=true;v.preload='auto';v.onerror=()=>tugat(no,1);
 v.onloadeddata=()=>{if(!v.videoWidth)return tugat(no,1);uzun=Number.isFinite(v.duration)?v.duration:0;v.onseeked=()=>{let rasm='';try{const c=el('canvas'),n=Math.max(320/v.videoWidth,180/v.videoHeight);c.width=320;c.height=180;c.getContext('2d').drawImage(v,(320-v.videoWidth*n)/2,(180-v.videoHeight*n)/2,v.videoWidth*n,v.videoHeight*n);rasm=c.toDataURL('image/jpeg',.7)}catch{}tugat(ok,{uzun,rasm})};v.currentTime=Math.min(uzun*.2||0,300)};v.src=u})}

/* Oyna: video va subtitr tanlash */
function faylOch(){if(darvoza(()=>faylOch()))return;let vid=null,en=[],uz=[],n=0;const d=$('fayld'),f=el('form'),h=el('h2',0,"O'z videongizni ochish"),q3=el('ol','qad3'),nm=el('input'),dj=el('select'),xt=el('p','yoq'),ok=tugma('Darsni ochish',null,true);h.id='fayldh';ok.type='submit';ok.disabled=true;xt.setAttribute('role','alert');
 const holat=()=>{const p=el('p','fhl');p.setAttribute('role','status');return p},yoz=(p,c,t)=>{p.className='fhl '+c;p.textContent=t},hv=holat(),he=holat(),hu=holat(),tek=()=>{ok.disabled=!(vid&&en.length)};
 const fk=(t,a,fn)=>{const l=el('label','t fk'),i=el('input');i.type='file';i.accept=a;l.append(ik('fayl',17),t,i);i.onchange=()=>{const x=i.files[0];i.value='';if(x)fn(x)};return l};
 const vq=async x=>{if(!x)return;const m=++n;vid=null;tek();yoz(hv,'x','Tekshirilyapti...');try{const k=await videoKor(x.f);if(m!==n)return;vid={...x,...k};if(!nm.value)nm.value=x.f.name.replace(VKENG,'').replace(/[._]+/g,' ').trim().slice(0,120);yoz(hv,'ha',`${x.f.name}${k.uzun?', '+vaqt(k.uzun):''}`);mos()}catch{if(m===n)yoz(hv,'yoq',FXATO)}tek()};
 const mos=()=>{if(vid&&vid.uzun&&en.length&&en.at(-1).a>vid.uzun+5)yoz(he,'yoq',"Subtitr videodan uzunroq. U boshqa videoniki bo'lishi mumkin.")};
 const sub=async(x,ing)=>{const p=ing?he:hu;let r=[];if(x.size>3e6)yoz(p,'yoq','Fayl juda katta. SRT yoki VTT subtitr faylini tanlang.');else{r=subOqi(await matnOl(x));const t=r.map(x=>x.t).join(' '),lot=(t.match(/[a-z]/gi)||[]).length,kir=(t.match(/[а-яё]/gi)||[]).length;
   if(!r.length)yoz(p,'yoq',"Bu faylda vaqtlari bilan yozilgan gaplar topilmadi. SRT yoki VTT faylni tanlang.");else if(ing&&kir>lot){r=[];yoz(p,'yoq','Bu ruscha subtitr. Inglizchasini tanlang.')}else yoz(p,'ha',`${x.name}, ${ing?birlashtir(r,[]).length:r.length} ta gap`)}
  if(ing)en=r;else uz=r;mos();tek()};
 const li=(t,iz,b,p)=>{const l=el('li'),q=el('div','q');q.append(b);l.append(el('b',0,t),el('p','x',iz),q,p);return l},vb=tugma('Video fayl',async()=>vq(await videoTanla()));vb.prepend(ik('film',17));
 q3.append(li('Videoni tanlang','MP4 yoki WebM fayl eng yaxshi ochiladi.',vb,hv),li('Inglizcha subtitrni tanlang','.srt yoki .vtt fayl. Usiz sayt gaplarni bilmaydi.',fk('Subtitr fayl','.srt,.vtt,.txt',x=>sub(x,1)),he));
 const kk=el('div','ikki2'),k1=el('div'),k2=el('div'),l1=el('label',0,'Dars nomi'),l2=el('label',0,'Daraja');nm.id='fln';nm.maxLength=120;dj.id='fld';l1.htmlFor='fln';l2.htmlFor='fld';for(const x of['A1','A2','B1','B2','C1','C2'])dj.append(el('option',0,x));dj.value=darajaH();k1.append(l1,nm);k2.append(l2,dj);kk.append(k1,k2);
 const de=el('details');de.append(el('summary',0,"O'zbekcha subtitr qo'shish (ixtiyoriy)"),el('p','x',"Bo'lmasa, dars inglizcha ochiladi. So'zni bossangiz, tarjimasi baribir chiqadi."),fk('Subtitr fayl','.srt,.vtt,.txt',x=>sub(x,0)),hu);
 const tg=el('div','yt2');tg.append(tugma('Bekor qilish',()=>d.close()),ok);f.append(h,q3,kk,de,el('p','x yizoh',"Video saytga yuklanmaydi va boshqalarga ko'rinmaydi. U qurilmangizda qoladi."),xt,tg);
 f.onsubmit=async e=>{e.preventDefault();if(!vid||!en.length)return;const x={id:'y'+Date.now(),fayl:vid.f.name,uzun:vid.uzun,rasm:vid.rasm,kanal:'Qurilmadagi video',nom:nm.value.trim()||'Mening videom',daraja:dj.value,q:birlashtir(en,uz)};
  try{localStorage.vi_darslar=JSON.stringify([x,...ozim])}catch{xt.textContent=SABAB.joy;return}ozim.unshift(x);FAYL.set(x.id,vid.f);if(vid.h)fdb('put',vid.h,x.id).catch(()=>{});d.close();och(x)};
 d.replaceChildren(f);d.showModal();d.scrollTop=0}
$('fayld').addEventListener('close',()=>$('fayld').replaceChildren());

/* Yuklab olingan subtitr ovozdan surilgan bo'lsa, shu yerda moslanadi */
{const eski=chiz;chiz=()=>{eski();if(rejim!=='sub'||!D?.fayl)return;const d=D,p=el('div','surish'),s=el('span'),yoz=()=>{const v=d.sur||0;s.textContent=v?`Subtitr ${Math.abs(v).toFixed(1).replace('.',',')} soniya ${v>0?'kechroq':'ertaroq'}`:'Subtitr ovozga mosmi?'};
 const sur=n=>{if(d.q[0].a+n<0)return;for(const q of d.q){q.a+=n;q.b+=n;q.m?.forEach(x=>x[1]+=n)}d.sur=Math.round(((d.sur||0)+n)*10)/10;yoz();d.q.forEach((q,i)=>$('qatorlar').children[i].querySelector('.vaqt').lastChild.textContent=vaqt(q.a));try{localStorage.vi_darslar=JSON.stringify(ozim)}catch{}};
 const b=(t,a,n)=>{const x=tugma(t,()=>sur(n));x.setAttribute('aria-label',a);x.title=a;return x};s.setAttribute('role','status');p.append(b('−0,5','Subtitrni yarim soniya ertaroq chiqarish',-.5),s,b('+0,5','Subtitrni yarim soniya kechroq chiqarish',.5));yoz();$('joy').prepend(p)}}
