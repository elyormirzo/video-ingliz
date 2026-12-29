const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vaqt=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60|0).padStart(2,'0');
const tok=s=>s.toLowerCase().replace(/[’`]/g,"'").replace(/\b([a-z])-(?=[a-z]\b)/g,'$1').replace(/\bd\.c\b\.?/g,'dc').replace(/(\d)-(?=\d)/g,'$1').match(/[a-z0-9']+/g)||[];
let ozim=[];try{ozim=JSON.parse(localStorage.vi_darslar||'[]')}catch{}
let lug=[];try{lug=JSON.parse(localStorage.vi_lugat||'[]')}catch{}
const saqla=()=>{try{localStorage.vi_lugat=JSON.stringify(lug);return true}catch{return false}},KUN=864e5,ORALIQ=[0,1,3,7,16,35];
let D,P,rejim='sub',ix=0,uzk=true,oxirgi=-1,rec,navbat=0;

/* --- Subtitr o'qish --- */
function srt(s){const n=x=>x.replace(',','.').split(':').reduce((a,b)=>a*60+ +b,0),r=[];
 for(const blok of s.replace(/\r/g,'').split(/\n\s*\n/)){const l=blok.trim().split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)continue;
  const [a,b]=l[i].split('-->').map(x=>n(x.trim().split(/\s+/)[0])),t=l.slice(i+1).join(' ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();if(t&&b>a)r.push({a,b,t})}
 return r.sort((x,y)=>x.a-y.a)}
/* YouTube'ning "Show transcript" oynasidan ko'chirilgan matn: "0:05" va undan keyin gap */
function transkript(s){const r=[];for(let l of s.replace(/\r/g,'').split('\n')){l=l.trim();if(!l||/^(\d+ (hours?|minutes?|seconds?),? ?)+$/.test(l))continue;
  const m=l.match(/^((?:\d+:)?\d{1,2}:\d{2})(?:\s+(.*))?$/);if(m)r.push({a:m[1].split(':').reduce((a,b)=>a*60+ +b,0),t:m[2]||''});else if(r.length)r.at(-1).t+=' '+l}
 const q=r.filter(x=>x.t=x.t.replace(/\[[^\]]*\]/g,'').replace(/\s+/g,' ').trim());q.forEach((x,i)=>{const k=q[i+1];const uz=x.a+2+x.t.split(' ').length*.6;x.b=k&&k.a>x.a?Math.min(k.a,uz):uz});return q}
const oqi=s=>s.includes('-->')?srt(s):transkript(s);
function ytId(h){const m=h.trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)||h.trim().match(/^([\w-]{11})$/);return m&&m[1]}
/* Bo'lak-bo'lak subtitrni to'liq gaplarga yig'adi: tarjima surilib ketmaydi */
function gaplar(en){const r=[];for(const e of en){const o=r.at(-1);
 if(o&&!/[.?!]["')\]]*$/.test(o.t)&&e.a-o.b<1.2&&e.b-o.a<=12&&(o.t+' '+e.t).split(' ').length<=22){o.t+=' '+e.t;o.b=Math.max(o.b,e.b)}else r.push({...e})}return r}
function birlashtir(en,uz){en=gaplar(en);
 const r=en.map(e=>({a:e.a,b:e.b,en:e.t,uz:''}));
 uz.forEach(u=>{let k=-1,eng=0;r.forEach((e,i)=>{const o=Math.min(e.b,u.b)-Math.max(e.a,u.a);if(o>eng){eng=o;k=i}});if(k>=0)r[k].uz+=(r[k].uz?' ':'')+u.t});return r}

/* --- Pleyerlar: bir xil interfeys --- */
function ovozPleyer(d){let t=0,on=false,rate=1,gap=-1,gapir=false,kut=0,old=performance.now();const S=window.speechSynthesis;
 const s=el('div','sahna'),b=el('b',0,d.nom),u=el('span',0,'Namuna dars: ovozni brauzer o\'qiydi');s.append(b,u);$('ekran').replaceChildren(s);
 const jim=()=>{gap=-1;gapir=false;S&&S.cancel()};
 const yashir=()=>{b.textContent=rejim==='test'?d.nom:'Tinglang';u.textContent=''};
 const ayt=i=>{gap=i;kut=0;b.textContent=d.q[i].en;u.textContent=uzk?d.q[i].uz:'';if(rejim==='dik'||rejim==='bosh')yashir();
  if(!S)return;const x=new SpeechSynthesisUtterance(d.q[i].en);x.lang='en-US';x.rate=.95*rate;const v=S.getVoices().find(v=>v.lang.startsWith('en'));if(v)x.voice=v;gapir=true;x.onend=x.onerror=()=>{if(gap===i)gapir=false};S.speak(x)};
 return{ol:()=>t,on:()=>on,uzun:()=>d.q.at(-1).b,play(){on=true;old=performance.now()},pause(){on=false;jim()},yashir,seek(x){const q=d.q.findLast(q=>q.a<=x+.05);t=q?q.a:0;jim()},tez(r){rate=r},
  tik(){const n=performance.now(),dt=(n-old)/1000;old=n;if(!on)return;const i=d.q.findLastIndex(q=>q.a<=t);if(i>=0&&i!==gap&&!gapir)ayt(i);
   let y=t+dt*rate;if(i>=0&&y>=d.q[i].b&&gapir&&(kut+=dt)<6)y=d.q[i].b-.02;t=y;if(t>=this.uzun()){t=this.uzun();this.pause()}},yop:jim}}
let ytApi;function ytYukla(){return ytApi||=new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=ok;const s=el('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytApi=null;no()};document.head.append(s)})}
function ytPleyer(d){let p,tayyor=false,yopiq=false,rate=1,ks=null,kp=false;const xato=m=>{if(!yopiq){const s=el('div','sahna');s.append(el('b',0,m));$('ekran').replaceChildren(s)}};
 $('ekran').replaceChildren(el('div'));const joy=$('ekran').firstChild;
 ytYukla().then(()=>{if(yopiq)return;p=new YT.Player(joy,{videoId:d.yt,playerVars:{playsinline:1,rel:0,cc_load_policy:0,...(d.boshi?{start:Math.floor(d.boshi)}:{})},events:{onReady(){tayyor=true;p.setPlaybackRate(rate);if(ks!=null)p.seekTo(ks,true);if(kp)p.playVideo()},onError(){tayyor=false;xato("Bu video ochilmadi. Egasi boshqa saytlarda ko'rsatishni yopgan bo'lishi mumkin.")}}})},()=>xato("YouTube'ga ulanib bo'lmadi. Internetni tekshiring."));
 return{ol:()=>tayyor?p.getCurrentTime():0,on:()=>tayyor&&p.getPlayerState()===1,uzun:()=>d.oxiri||tayyor&&p.getDuration()||d.q.at(-1).b,play(){tayyor?p.playVideo():kp=true},pause(){tayyor?p.pauseVideo():kp=false},yashir(){},seek(x){tayyor?p.seekTo(x,true):ks=x},tez(r){rate=r;tayyor&&p.setPlaybackRate(r)},tik(){if(d.oxiri&&this.on()&&this.ol()>=d.oxiri)this.pause()},yop(){yopiq=true;tayyor&&p.destroy()}}}

/* --- Bosh sahifa --- */
function uy(){P&&P.yop();P=null;navbat++;ttKarta();rec&&rec.abort();$('dars').hidden=$('lugat').hidden=true;$('uy').hidden=false;const mm=lug.filter(x=>x.k<=Date.now()).length;$('lugoch').textContent=`Lug'atim: ${lug.length} ta so'z`+(mm?`, ${mm} tasi takrorlashga tayyor`:'');const r=$('royxat');r.replaceChildren();
 for(const d of[...ozim,...NAMUNA]){const b=el('button','dars'),i=el('span');i.append(el('b',0,d.nom),el('small',0,(d.yt?'Video':'Namuna')+', '+d.q.length+' ta gap'));b.append(el('span','dj',d.daraja),i);b.onclick=()=>och(d);r.append(b);
  if(ozim.includes(d)){const x=el('button','t',"«"+d.nom+"» darsini o'chirish");x.style.marginBottom='14px';x.onclick=()=>{if(confirm("Dars o'chirilsinmi?")){ozim=ozim.filter(y=>y!==d);localStorage.vi_darslar=JSON.stringify(ozim);uy()}};r.append(x)}}}
$('qosh').onsubmit=e=>{e.preventDefault();const yt=ytId($('fh').value),en=oqi($('fe').value),uz=oqi($('fu').value),x=$('fx');
 if(!yt)return x.textContent="YouTube havolasi noto'g'ri.";if(!en.length)return x.textContent="Inglizcha subtitrda vaqtlar topilmadi. YouTube transkriptini vaqtlari bilan yoki SRT matnini qo'ying.";
 const d={id:'y'+Date.now(),nom:$('fn').value.trim(),daraja:$('fd').value,yt,q:birlashtir(en,uz)};
 try{localStorage.vi_darslar=JSON.stringify([d,...ozim])}catch{return x.textContent="Brauzer xotirasida joy qolmadi."}
 ozim.unshift(d);x.textContent='';e.target.reset();och(d)};

/* --- Dars --- */
const REJIM={sub:'Subtitr',sha:'Shadowing',dik:'Diktant',bosh:"Bo'sh joy",test:'Test'};
function och(d){$('dars').className='';D=d;ix=0;oxirgi=-1;tugash=null;$('uy').hidden=true;$('dars').hidden=false;$('nom').textContent=d.nom;rejim='sub';$('tez').textContent='1x';P=d.yt?ytPleyer(d):ovozPleyer(d);chiz()}
let tugash=null;const gap=i=>gap2(D.q[i]);function gap2(q){P.pause();P.seek(q.a);tugash=q.b;P.play()}
function almash(r){rec&&rec.abort();P.pause();tugash=null;rejim=r;oxirgi=-1;P.yashir();chiz()}
function chiz(){navbat++;const r=$('rejim');r.replaceChildren(...Object.entries(REJIM).filter(([k])=>k!=='test'||TEST[D.id]).map(([k,n])=>{const b=el('button','t',n);b.setAttribute('aria-pressed',k===rejim);b.onclick=()=>almash(k);return b}));
 const j=$('joy');j.replaceChildren();j.scrollTop=0;if(rejim==='sub')D.q.forEach((q,i)=>{const b=el('div','qator'),s=el('div');s.append(sozlar(q,el('span','en')));if(uzk&&q.uz)s.append(el('span','uz',q.uz));const v=el('button','vaqt',vaqt(q.a));v.setAttribute('aria-label',vaqt(q.a)+' dan tinglash');b.append(v,s);b.onclick=()=>{ix=i;tugash=null;P.seek(q.a);P.play()};j.append(b)});else mashq(j);if(rejim==='sub'&&D.manba)j.append(manba())}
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
function ayt(x){const S=window.speechSynthesis;if(!S)return;S.cancel();const u=new SpeechSynthesisUtterance(x);u.lang='en-US';u.rate=.85;S.speak(u)}
function soz(w,q){const k=tok(w)[0];if(!k)return;P.pause();tugash=null;const d=$('varaq'),bor=lug.find(x=>x.w===k);d.replaceChildren();
 const h=el('h2',0,k),i=el('input');h.style.marginTop=0;i.id='varaqt';i.value=bor?bor.t:LUGAT[k]||'';const l=el('label',0,"O'zbekcha tarjimasi");l.htmlFor='varaqt';if(!i.value)i.placeholder="Tarjimasi hali yo'q, o'zingiz yozing";
 const n=el('p','yoq'),t=el('div','q');n.setAttribute('role','alert');t.append(tugma(bor?'Yangilash':"Lug'atga saqlash",()=>{const v=i.value.trim();if(!v){n.textContent='Avval tarjimasini yozing.';return}
  if(bor)bor.t=v;else lug.push({w:k,t:v,g:q.en,u:q.uz,n:0,k:Date.now()});if(saqla())d.close();else n.textContent="Brauzer xotirasida joy qolmadi."},true),tugma('Talaffuzi',()=>ayt(k)),tugma('Yopish',()=>d.close()));
 d.append(h,l,i,el('p','x',q.en),n,t);d.showModal();t.firstChild.focus()}
$('varaq').onclick=e=>{if(e.target===$('varaq'))$('varaq').close()};
function lugatOch(){$('uy').hidden=true;$('lugat').hidden=false;const j=$('lugich');j.replaceChildren();
 if(!lug.length)return j.append(el('p','x',"Hali so'z yo'q. Darsda istalgan so'zni bosing va lug'atga saqlang."));
 const m=lug.filter(x=>x.k<=Date.now());if(m.length)j.append(tugma(`Takrorlash (${m.length})`,()=>karta(m),true));else j.append(el('p','x',"Bugungi so'zlar takrorlandi."));
 for(const x of lug){const r=el('div','lq'),s=el('div');s.append(el('b',0,x.w),el('div','x',x.t));const o=tugma("O'chirish",()=>{lug=lug.filter(y=>y!==x);saqla();lugatOch()});o.setAttribute('aria-label',x.w+" so'zini o'chirish");r.append(s,o);j.append(r)}}
function karta(m){const j=$('lugich'),x=m[0];j.replaceChildren();if(!x)return lugatOch();
 const t=el('div','q');j.append(el('p','x',`Qoldi: ${m.length}`),el('p','katta',x.w),el('p','x',x.g),t);
 t.append(tugma("Javobni ko'rsatish",()=>{t.replaceChildren(tugma('Bilaman',()=>baho(1),true),tugma('Bilmayman',()=>baho(0)));const a=el('div');a.append(el('p','katta ha',x.t));if(x.u)a.append(el('p','x',x.u));t.before(a)},true),tugma('Talaffuzi',()=>ayt(x.w)));
 const baho=ok=>{x.n=ok?Math.min(x.n+1,5):0;if(ok)x.k=Date.now()+ORALIQ[x.n]*KUN;saqla();karta(ok?m.slice(1):[...m.slice(1),x])}}
$('lugoch').onclick=lugatOch;$('lugorqa').onclick=uy;
function test(j){const T=TEST[D.id],m=el('div','mashq');let i=0,ball=0;j.append(m);const sav=()=>{m.replaceChildren();if(i===T.length){m.append(el('p','katta',`Natija: ${ball} / ${T.length}`),tugma('Qaytadan',()=>{i=ball=0;sav()},true));return}
 const[s,v,a]=T[i],n=el('div');n.id='natija';n.setAttribute('aria-live','polite');m.append(el('p','x',`Savol ${i+1} / ${T.length}`),el('p','katta',s));
 const bs=v.map((x,k)=>{const b=tugma(x,()=>{bs.forEach(y=>y.disabled=true);bs[a].classList.add('togri');if(k===a)ball++;else b.classList.add('xato');n.append(el('b',k===a?'ha':'yoq',k===a?"To'g'ri!":"Noto'g'ri. To'g'ri javob: "+v[a]));const d=el('div','q');d.append(tugma(i+1<T.length?'Keyingi savol':'Natijani ko\'rish',()=>{i++;sav()},true));n.append(d)});b.classList.add('javob');m.append(b);return b});m.append(n)};sav()}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
function eshit(n,ok){const bu=navbat;P.pause();tugash=null;rec&&rec.abort();const r=rec=new SR();r.lang='en-US';r.maxAlternatives=3;let bor=false;n.textContent='Eshityapman, gapiring...';
 r.onresult=e=>{if(bu!==navbat||rec!==r)return;bor=true;ok([...e.results[0]].map(x=>x.transcript))};r.onerror=e=>{if(bu!==navbat||rec!==r||e.error==='aborted')return;bor=true;n.textContent=e.error!=='not-allowed'?"Eshitilmadi. Yana bir marta urinib ko'ring.":isSecureContext?'Mikrofonga ruxsat bering.':"Mikrofon faqat https manzilda ishlaydi."};r.onend=()=>{if(bu===navbat&&rec===r&&!bor)n.textContent="Eshitilmadi. Yana bir marta urinib ko'ring."};r.start()}

/* --- Tinglab takrorla: bitta gapni eshitib, ovoz chiqarib qaytarish --- */
const TT=NAMUNA.filter(d=>d.yt).flatMap(d=>d.q.map((q,i)=>({d,q,k:d.id+':'+i}))),MAQSAD=10,OTISH=60;
let tt={o:0,b:{},s:'',k:[],kun:[]};try{tt={...tt,...JSON.parse(localStorage.vi_takror||'{}')}}catch{}
const ttSaqla=()=>{try{localStorage.vi_takror=JSON.stringify(tt)}catch{}};
const sana=(n=0)=>{const d=new Date();d.setDate(d.getDate()-n);return[d.getFullYear(),d.getMonth()+1,d.getDate()].map(x=>String(x).padStart(2,'0')).join('-')};
const bugun=()=>tt.s===sana()?tt.k.length:0;
function ketma(){let n=0,i=tt.kun.includes(sana())?0:1;while(tt.kun.includes(sana(i++)))n++;return n}
function chizgi(){const c=el('div','chiz'),i=el('i');i.style.width=Math.min(100,bugun()/MAQSAD*100)+'%';c.append(i);return c}
function ttKarta(){const n=bugun(),k=ketma();$('ttoch').replaceChildren(el('b',0,'Tinglab takrorla'),el('span',0,"Bitta gapni eshiting, ovoz chiqarib qaytaring."),chizgi(),el('span',0,(n>=MAQSAD?`Bugungi maqsad bajarildi: ${n} ta gap`:`Bugun ${n} / ${MAQSAD} ta gap`)+(k?`. Ketma-ket ${k} kun`:'')))}
/* "I'm" va "I am" gapirganda bitta narsa: taqqoslashdan oldin yoyiladi */
const yoy=s=>s.replace(/[’`]/g,"'").replace(/\blet's\b/gi,'let us').replace(/'m\b/gi,' am').replace(/'re\b/gi,' are').replace(/\b(it|he|she|who|how|what|where|that|there)'s\b/gi,'$1 is');
function ttBelgi(x){if(tt.s!==sana()){tt.s=sana();tt.k=[]}if(!tt.k.includes(x.k))tt.k.push(x.k);if(!tt.kun.includes(tt.s))tt.kun=[...tt.kun,tt.s].slice(-400);tt.b[x.k]=1;ttSaqla()}
function ttOch(){$('uy').hidden=true;$('dars').hidden=false;$('dars').className='tt';$('nom').textContent='Tinglab takrorla';rejim='tt';D=null;if(!TT[tt.o])tt.o=0;ttChiz()}
function ttOt(n){rec&&rec.abort();let o=tt.o+n;if(o<0)return;if(o>=TT.length)o=Math.max(0,TT.findIndex(x=>!tt.b[x.k]));tt.o=o;ttSaqla();ttChiz()}
function ttChiz(){navbat++;const x=TT[tt.o],q=x.q,j=$('joy');if(D!==x.d){P&&P.yop();D=x.d;P=ytPleyer(D)}
 const n=el('div'),h=el('p','x'),c=el('div'),tb=el('div','q'),nav=el('div','q'),qayta=()=>{h.textContent=`Bugun ${bugun()} / ${MAQSAD} ta gap`;c.replaceChildren(chizgi())};n.id='natija';n.setAttribute('aria-live','polite');h.style.margin='0 0 6px';qayta();
 const ijro=v=>()=>{rec&&rec.abort();P.tez(v);gap2(q)},oldi=bugun();
 const bajar=()=>{ttBelgi(x);qayta();k.classList.add('a');if(oldi<MAQSAD&&bugun()>=MAQSAD)n.append(el('p','ha',`Bugungi maqsad bajarildi! Ketma-ket ${ketma()} kun.`))};
 const qol=tugma('Ovoz chiqarib aytdim',()=>{n.replaceChildren(el('b','ha','Barakalla!'));bajar();qol.disabled=true});
 tb.append(tugma('Tinglash',ijro(1),!SR),tugma('Sekin',ijro(.75)));
 if(SR)tb.append(tugma('Takrorlash',()=>eshit(n,v=>{const A=yoy(q.en),[s,f]=v.map(s=>[yoy(s),solishtir(A,yoy(s)).foiz]).sort((a,b)=>b[1]-a[1])[0];natija({en:q.en},s,A);if(f>=OTISH)bajar();else n.append(el('p',0,"Yana bir marta tinglab, sekinroq ayting."))}),true));else tb.append(qol);
 const k=tugma('Keyingi gap',()=>ttOt(1)),o=tugma('Oldingi',()=>ttOt(-1));o.disabled=!tt.o;nav.append(o,k);
 j.replaceChildren(h,c,sozlar(q,el('p','katta')),el('p','x',q.uz),tb,n,nav);if(SR&&!isSecureContext)tb.append(qol);if(D.manba)j.append(manba());j.scrollTop=0;ijro(1)()}
{let y=null,x0=0;const j=$('joy');j.addEventListener('touchstart',e=>{y=rejim==='tt'&&e.touches.length===1?e.touches[0].clientY:null;x0=e.touches[0].clientX;j.dataset.t=j.scrollTop<=1?1:'';j.dataset.p=j.scrollTop+j.clientHeight>=j.scrollHeight-2?1:''},{passive:true});
 j.addEventListener('touchend',e=>{if(y==null)return;const f=y-e.changedTouches[0].clientY,g=Math.abs(x0-e.changedTouches[0].clientX);y=null;if(Math.abs(f)<70||g>Math.abs(f))return;if(f>0&&j.dataset.p)ttOt(1);else if(f<0&&j.dataset.t)ttOt(-1)},{passive:true})}
$('ttoch').onclick=ttOch;
function mashq(j){if(rejim==='test')return test(j);const q=D.q[ix],m=el('div','mashq'),n=el('div');n.id='natija';n.setAttribute('aria-live','polite');
 m.append(el('p','x',`${ix+1} / ${D.q.length}`));const tb=el('div','q');tb.append(tugma('Tinglash',()=>gap(ix),true));
 if(rejim==='sha'){m.append(el('p','katta',q.en));if(uzk&&q.uz)m.append(el('p','x',q.uz));
  if(SR)tb.append(tugma('Gapirish',()=>eshit(n,s=>natija(q,s[0]))));
  else n.textContent="Bu brauzer nutqni tekshira olmaydi. Tinglab, ovoz chiqarib takrorlang."; m.append(tb,n)}
 if(rejim==='dik'){const f=el('form'),i=el('input');i.setAttribute('aria-label','Eshitganingizni yozing');i.placeholder='Eshitganingizni yozing';i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;const t=el('button','t a','Tekshirish');t.style.marginTop='8px';
  const W=tok(q.en);let och=0;const yp=el('p','yashirin'),yz=()=>yp.replaceChildren(...W.map((w,k)=>el('span',0,k<och?w:'•'.repeat(w.length))));yz();const yb=tugma("1 ta so'z ochish",()=>{och++;yz();if(och>=W.length)yb.disabled=true});yb.style.margin='8px 0 0 8px';
  f.append(yp,i,t,yb);f.onsubmit=e=>{e.preventDefault();if(i.value.trim())natija(q,i.value)};m.append(tb,f,n)}
 if(rejim==='bosh'){const w=q.en.split(' '),nom=w.map((x,i)=>[tok(x)[0]||'',i]).sort((a,b)=>/\d/.test(a[0])-/\d/.test(b[0])||b[0].length-a[0].length),[soz,o]=nom[0];
  const p=el('p','katta');w.forEach((x,i)=>{if(i)p.append(' ');p.append(el('span',i===o?'bosh':'',i===o?'_____':x))});m.append(p);if(uzk&&q.uz)m.append(el('p','x',q.uz));
  const h=[...new Set(D.q.flatMap(x=>tok(x.en)))].filter(x=>x!==soz&&!/\d/.test(x)&&!tok(q.en).includes(x)).sort((a,b)=>Math.abs(a.length-soz.length)-Math.abs(b.length-soz.length)).slice(0,3);
  const v=el('div','q');[soz,...h].sort().forEach(x=>v.append(tugma(x,e=>{if(x===soz){p.querySelector('.bosh').textContent=w[o];p.querySelector('.bosh').className='ha';n.replaceChildren(el('b','ha',"To'g'ri!"));v.querySelectorAll('button').forEach(b=>b.disabled=true)}else{e.target.disabled=true;n.replaceChildren(el('b','yoq',"Bu emas. Yana tinglab ko'ring."))}})));m.append(tb,v,n)}
 const nav=el('div','q'),o=tugma('Oldingi',()=>ot(-1)),k=tugma('Keyingi',()=>ot(1));o.disabled=!ix;k.disabled=ix===D.q.length-1;nav.append(o,k);m.append(nav);j.append(m)}
function ot(n){rec&&rec.abort();ix+=n;chiz();gap(ix)}
$('orqa').onclick=uy;$('oyna').onclick=()=>{if(P.on()){P.pause();tugash=null}else if(rejim!=='sub')gap(ix);else{if(P.ol()>=P.uzun()-.2||P.ol()<(D.boshi||0)-1)P.seek(D.boshi||0);P.play()}};
$('yol').oninput=e=>{tugash=null;P.seek(+e.target.value)};$('tez').onclick=()=>{const T=[1,.75,.5,1.25],v=T[(T.indexOf(parseFloat($('tez').textContent))+1)%4];$('tez').textContent=v+'x';P.tez(v)};
$('uzk').onclick=()=>{uzk=!uzk;$('uzk').setAttribute('aria-pressed',uzk);$('uzk').style.opacity=uzk?1:.55;oxirgi=-1;chiz()};
setInterval(()=>{if(!P)return;P.tik();const t=P.ol();if(tugash!=null&&t>=tugash-.03){P.pause();tugash=null}
 const y=$('yol');y.min=D.boshi||0;y.max=P.uzun();if(document.activeElement!==y||P.on())y.value=t;$('oyna').textContent=P.on()?"To'xtatish":'Boshlash';if(rejim!=='sub')return;
 const i=D.q.findLastIndex(q=>q.a<=t+.01),qs=$('joy').children;if(i!==oxirgi){qs[oxirgi]?.classList.remove('on');qs[oxirgi]?.querySelectorAll('.w.on').forEach(w=>w.classList.remove('on'));oxirgi=i;if(i>=0){ix=i;qs[i].classList.add('on');$('joy').scrollTo({top:qs[i].offsetTop-$('joy').clientHeight/3,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
 if(i>=0){const q=D.q[i],ws=[...qs[i].querySelectorAll('.w')],f=(t-q.a)/(q.b-q.a)*q.en.length;let s=0;ws.forEach(w=>{const e=s+w.textContent.length+1;w.classList.toggle('on',f>=s&&f<e);s=e})}},80);
uy();
