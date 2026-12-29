const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const vaqt=s=>String(s/60|0).padStart(2,'0')+':'+String(s%60|0).padStart(2,'0');
const tok=s=>s.toLowerCase().replace(/[’`]/g,"'").match(/[a-z0-9']+/g)||[];
let ozim=[];try{ozim=JSON.parse(localStorage.vi_darslar||'[]')}catch{}
let D,P,rejim='sub',ix=0,uzk=true,oxirgi=-1,rec,navbat=0;

/* --- Subtitr o'qish --- */
function srt(s){const n=x=>x.replace(',','.').split(':').reduce((a,b)=>a*60+ +b,0),r=[];
 for(const blok of s.replace(/\r/g,'').split(/\n\s*\n/)){const l=blok.trim().split('\n'),i=l.findIndex(x=>x.includes('-->'));if(i<0)continue;
  const [a,b]=l[i].split('-->').map(x=>n(x.trim().split(/\s+/)[0])),t=l.slice(i+1).join(' ').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim();if(t&&b>a)r.push({a,b,t})}
 return r.sort((x,y)=>x.a-y.a)}
function ytId(h){const m=h.trim().match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/)||h.trim().match(/^([\w-]{11})$/);return m&&m[1]}
function birlashtir(en,uz){
 const r=en.map(e=>({a:e.a,b:e.b,en:e.t,uz:''}));
 uz.forEach(u=>{let k=-1,eng=0;r.forEach((e,i)=>{const o=Math.min(e.b,u.b)-Math.max(e.a,u.a);if(o>eng){eng=o;k=i}});if(k>=0)r[k].uz+=(r[k].uz?' ':'')+u.t});return r}

/* --- Pleyerlar: bir xil interfeys --- */
function ovozPleyer(d){let t=0,on=false,rate=1,gap=-1,gapir=false,kut=0,old=performance.now();const S=window.speechSynthesis;
 const s=el('div','sahna'),b=el('b',0,d.nom),u=el('span',0,'Namuna dars: ovozni brauzer o\'qiydi');s.append(b,u);$('ekran').replaceChildren(s);
 const jim=()=>{gap=-1;gapir=false;S&&S.cancel()};
 const ayt=i=>{gap=i;kut=0;b.textContent=d.q[i].en;u.textContent=uzk?d.q[i].uz:'';if(rejim==='dik'||rejim==='bosh'){b.textContent='Tinglang';u.textContent=''}
  if(!S)return;const x=new SpeechSynthesisUtterance(d.q[i].en);x.lang='en-US';x.rate=.95*rate;const v=S.getVoices().find(v=>v.lang.startsWith('en'));if(v)x.voice=v;gapir=true;x.onend=x.onerror=()=>{if(gap===i)gapir=false};S.speak(x)};
 return{ol:()=>t,on:()=>on,uzun:()=>d.q.at(-1).b,play(){on=true;old=performance.now()},pause(){on=false;jim()},seek(x){const q=d.q.findLast(q=>q.a<=x+.05);t=q?q.a:0;jim()},tez(r){rate=r},
  tik(){const n=performance.now(),dt=(n-old)/1000;old=n;if(!on)return;const i=d.q.findLastIndex(q=>q.a<=t);if(i>=0&&i!==gap&&!gapir)ayt(i);
   let y=t+dt*rate;if(i>=0&&y>=d.q[i].b&&gapir&&(kut+=dt)<6)y=d.q[i].b-.02;t=y;if(t>=this.uzun()){t=this.uzun();this.pause()}},yop:jim}}
let ytApi;function ytYukla(){return ytApi||=new Promise((ok,no)=>{window.onYouTubeIframeAPIReady=ok;const s=el('script');s.src='https://www.youtube.com/iframe_api';s.onerror=()=>{ytApi=null;no()};document.head.append(s)})}
function ytPleyer(d){let p,tayyor=false,yopiq=false,rate=1;const xato=m=>{if(!yopiq){const s=el('div','sahna');s.append(el('b',0,m));$('ekran').replaceChildren(s)}};
 $('ekran').replaceChildren(el('div'));const joy=$('ekran').firstChild;
 ytYukla().then(()=>{if(yopiq)return;p=new YT.Player(joy,{videoId:d.yt,playerVars:{playsinline:1,rel:0,cc_load_policy:0},events:{onReady(){tayyor=true;p.setPlaybackRate(rate)},onError(){tayyor=false;xato("Bu video ochilmadi. Egasi boshqa saytlarda ko'rsatishni yopgan bo'lishi mumkin.")}}})},()=>xato("YouTube'ga ulanib bo'lmadi. Internetni tekshiring."));
 return{ol:()=>tayyor?p.getCurrentTime():0,on:()=>tayyor&&p.getPlayerState()===1,uzun:()=>tayyor&&p.getDuration()||d.q.at(-1).b,play(){tayyor&&p.playVideo()},pause(){tayyor&&p.pauseVideo()},seek(x){tayyor&&p.seekTo(x,true)},tez(r){rate=r;tayyor&&p.setPlaybackRate(r)},tik(){},yop(){yopiq=true;tayyor&&p.destroy()}}}

/* --- Bosh sahifa --- */
function uy(){P&&P.yop();P=null;rec&&rec.abort();$('dars').hidden=true;$('uy').hidden=false;const r=$('royxat');r.replaceChildren();
 for(const d of[...ozim,...NAMUNA]){const b=el('button','dars'),i=el('span');i.append(el('b',0,d.nom),el('small',0,(d.yt?'YouTube':'Namuna')+', '+d.q.length+' ta gap'));b.append(el('span','dj',d.daraja),i);b.onclick=()=>och(d);r.append(b);
  if(d.yt){const x=el('button','t',"«"+d.nom+"» darsini o'chirish");x.style.marginBottom='14px';x.onclick=()=>{if(confirm("Dars o'chirilsinmi?")){ozim=ozim.filter(y=>y!==d);localStorage.vi_darslar=JSON.stringify(ozim);uy()}};r.append(x)}}}
$('qosh').onsubmit=e=>{e.preventDefault();const yt=ytId($('fh').value),en=srt($('fe').value),uz=srt($('fu').value),x=$('fx');
 if(!yt)return x.textContent="YouTube havolasi noto'g'ri.";if(!en.length)return x.textContent="Inglizcha subtitrda vaqtlar topilmadi. SRT yoki VTT matnini to'liq qo'ying.";
 const d={id:'y'+Date.now(),nom:$('fn').value.trim(),daraja:$('fd').value,yt,q:birlashtir(en,uz)};
 try{localStorage.vi_darslar=JSON.stringify([d,...ozim])}catch{return x.textContent="Brauzer xotirasida joy qolmadi."}
 ozim.unshift(d);x.textContent='';e.target.reset();och(d)};

/* --- Dars --- */
const REJIM={sub:'Subtitr',sha:'Shadowing',dik:'Diktant',bosh:"Bo'sh joy"};
function och(d){D=d;ix=0;oxirgi=-1;tugash=null;$('uy').hidden=true;$('dars').hidden=false;$('nom').textContent=d.nom;rejim='sub';$('tez').textContent='1x';P=d.yt?ytPleyer(d):ovozPleyer(d);chiz()}
let tugash=null;function gap(i){const q=D.q[i];P.pause();P.seek(q.a);tugash=q.b;P.play()}
function almash(r){rec&&rec.abort();P.pause();tugash=null;rejim=r;oxirgi=-1;chiz()}
function chiz(){navbat++;const r=$('rejim');r.replaceChildren(...Object.entries(REJIM).map(([k,n])=>{const b=el('button','t',n);b.setAttribute('aria-pressed',k===rejim);b.onclick=()=>almash(k);return b}));
 const j=$('joy');j.replaceChildren();j.scrollTop=0;if(rejim==='sub')D.q.forEach((q,i)=>{const b=el('button','qator'),s=el('span'),en=el('span','en');q.en.split(' ').forEach((w,k)=>{if(k)en.append(' ');en.append(el('span','w',w))});s.append(en);if(uzk&&q.uz)s.append(el('span','uz',q.uz));b.append(el('time',0,vaqt(q.a)),s);b.onclick=()=>{ix=i;tugash=null;P.seek(q.a);P.play()};j.append(b)});else mashq(j)}
const tugma=(n,f,a)=>{const b=el('button','t'+(a?' a':''),n);b.type='button';b.onclick=f;return b};
function solishtir(asl,siz){const a=tok(asl),b=tok(siz),L=Array.from({length:a.length+1},()=>Array(b.length+1).fill(0));
 for(let i=a.length-1;i>=0;i--)for(let k=b.length-1;k>=0;k--)L[i][k]=a[i]===b[k]?L[i+1][k+1]+1:Math.max(L[i+1][k],L[i][k+1]);
 const r=[];let i=0,k=0;while(i<a.length||k<b.length){if(i<a.length&&k<b.length&&a[i]===b[k]){r.push(['ha',a[i++]]);k++}else if(k>=b.length||(i<a.length&&L[i+1][k]>=L[i][k+1]))r.push(['yetmadi',a[i++]]);else r.push(['ortiq',b[k++]])}
 return{r,foiz:Math.round(100*L[0][0]/Math.max(a.length,b.length,1))}}
function natija(q,s){const n=$('natija'),{r,foiz}=solishtir(q.en,s);n.replaceChildren(el('b',foiz===100?'ha':'',foiz===100?"To'g'ri!":foiz+"% to'g'ri"));const p=el('p','katta');
 r.forEach(([t,w])=>p.append(el('span',t==='ha'?'ha':t==='ortiq'?'yoq w2':'yoq',w),' '));n.append(p);if(foiz<100)n.append(el('p','x',"Qizil so'zlar tushib qolgan, ustiga chizilganlari ortiqcha."));if(q.uz)n.append(el('p','x',q.uz))}
function mashq(j){const q=D.q[ix],m=el('div','mashq'),bu=navbat,n=el('div');n.id='natija';n.setAttribute('aria-live','polite');
 m.append(el('p','x',`${ix+1} / ${D.q.length}`));const tb=el('div','q');tb.append(tugma('Tinglash',()=>gap(ix),true));
 if(rejim==='sha'){m.append(el('p','katta',q.en));if(uzk&&q.uz)m.append(el('p','x',q.uz));const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(SR)tb.append(tugma('Gapirish',()=>{P.pause();tugash=null;rec&&rec.abort();const r=rec=new SR();r.lang='en-US';let bor=false;n.textContent='Eshityapman, gapiring...';
   r.onresult=e=>{if(bu!==navbat)return;bor=true;natija(q,e.results[0][0].transcript)};r.onerror=e=>{if(bu!==navbat||e.error==='aborted')return;bor=true;n.textContent=e.error==='not-allowed'?'Mikrofonga ruxsat bering.':"Eshitilmadi. Yana bir marta urinib ko'ring."};r.onend=()=>{if(bu===navbat&&rec===r&&!bor)n.textContent="Eshitilmadi. Yana bir marta urinib ko'ring."};r.start()}));
  else n.textContent="Bu brauzer nutqni tekshira olmaydi. Tinglab, ovoz chiqarib takrorlang."; m.append(tb,n)}
 if(rejim==='dik'){const f=el('form'),i=el('input');i.setAttribute('aria-label','Eshitganingizni yozing');i.placeholder='Eshitganingizni yozing';i.autocomplete='off';i.autocapitalize='off';i.spellcheck=false;const t=el('button','t a','Tekshirish');t.style.marginTop='8px';f.append(i,t);f.onsubmit=e=>{e.preventDefault();if(i.value.trim())natija(q,i.value)};m.append(tb,f,n)}
 if(rejim==='bosh'){const w=q.en.split(' '),nom=w.map((x,i)=>[tok(x)[0]||'',i]).sort((a,b)=>b[0].length-a[0].length),[soz,o]=nom[0];
  const p=el('p','katta');w.forEach((x,i)=>{if(i)p.append(' ');p.append(el('span',i===o?'bosh':'',i===o?'_____':x))});m.append(p);if(uzk&&q.uz)m.append(el('p','x',q.uz));
  const h=[...new Set(D.q.flatMap(x=>tok(x.en)))].filter(x=>x!==soz&&!tok(q.en).includes(x)).sort((a,b)=>Math.abs(a.length-soz.length)-Math.abs(b.length-soz.length)).slice(0,3);
  const v=el('div','q');[soz,...h].sort().forEach(x=>v.append(tugma(x,e=>{if(x===soz){p.querySelector('.bosh').textContent=w[o];p.querySelector('.bosh').className='ha';n.replaceChildren(el('b','ha',"To'g'ri!"));v.querySelectorAll('button').forEach(b=>b.disabled=true)}else{e.target.disabled=true;n.replaceChildren(el('b','yoq',"Bu emas. Yana tinglab ko'ring."))}})));m.append(tb,v,n)}
 const nav=el('div','q'),o=tugma('Oldingi',()=>ot(-1)),k=tugma('Keyingi',()=>ot(1));o.disabled=!ix;k.disabled=ix===D.q.length-1;nav.append(o,k);m.append(nav);j.append(m)}
function ot(n){rec&&rec.abort();ix+=n;chiz();gap(ix)}
$('orqa').onclick=uy;$('oyna').onclick=()=>{if(P.on()){P.pause();tugash=null}else if(rejim!=='sub')gap(ix);else{if(P.ol()>=P.uzun()-.2)P.seek(0);P.play()}};
$('yol').oninput=e=>{tugash=null;P.seek(+e.target.value)};$('tez').onclick=()=>{const T=[1,.75,.5,1.25],v=T[(T.indexOf(parseFloat($('tez').textContent))+1)%4];$('tez').textContent=v+'x';P.tez(v)};
$('uzk').onclick=()=>{uzk=!uzk;$('uzk').setAttribute('aria-pressed',uzk);$('uzk').style.opacity=uzk?1:.55;oxirgi=-1;chiz()};
setInterval(()=>{if(!P)return;P.tik();const t=P.ol();if(tugash!=null&&t>=tugash-.03){P.pause();tugash=null}
 const y=$('yol');y.max=P.uzun();if(document.activeElement!==y||P.on())y.value=t;$('oyna').textContent=P.on()?"To'xtatish":'Boshlash';if(rejim!=='sub')return;
 const i=D.q.findLastIndex(q=>q.a<=t+.01),qs=$('joy').children;if(i!==oxirgi){qs[oxirgi]?.classList.remove('on');qs[oxirgi]?.querySelectorAll('.w.on').forEach(w=>w.classList.remove('on'));oxirgi=i;if(i>=0){ix=i;qs[i].classList.add('on');$('joy').scrollTo({top:qs[i].offsetTop-$('joy').clientHeight/3,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}}
 if(i>=0){const q=D.q[i],ws=[...qs[i].querySelectorAll('.w')],f=(t-q.a)/(q.b-q.a)*q.en.length;let s=0;ws.forEach(w=>{const e=s+w.textContent.length+1;w.classList.toggle('on',f>=s&&f<e);s=e})}},80);
uy();
