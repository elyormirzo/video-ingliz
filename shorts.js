/* --- Shorts: qisqa sahnalar. Har gap alohida, so'zlar aytilgan paytda bo'yaladi --- */
IK.shorts='M7 3h10v18H7zM11 9.500l3 2.500-3 2.500z';IK.qayt='M4 5v5h5M5 15a8 8 0 1 0 1-8L4 10';IK.kozy='M3 3l18 18M10 6a10 10 0 0 1 11 6 13 13 0 0 1-3 4M6 8a13 13 0 0 0-3 4 10 10 0 0 0 12 5.500';IK.tepa='M6 15l6-6 6 6';IK.past='M6 9l6 6 6-6';
const shKor=s=>!!(tt.sh||{})[s.id];
let shD='';
function shKarta(s,i){const c=el('button','shk'),m=el('img'),v=el('span'),kor=shKor(s);m.src=`shorts/${s.id}.jpg?2`;m.alt='';m.loading='lazy';v.append(el('b',0,s.nom),el('small',0,kor?"Ko'rilgan":`${s.q.length} ta gap`));c.append(m,el('em',0,s.d),el('u',0,vaqt(s.D).replace(/^0/,'')),v);if(kor)v.lastChild.prepend(ik('belgi',15));c.dataset.id=s.id;c.type='button';c.onclick=()=>shOch(i);return c}
function shortsRoyxat(){const g=el('div','shr'),n=SHORTS.filter(shKor).length,b=el('div','bolb'),fl=el('div','shf');b.append(el('h2',0,'Shorts'),el('span','x',`${n} / ${SHORTS.length} ko'rildi`));
 for(const d of['',...new Set(SHORTS.map(s=>s.d))].sort()){const k=el('button','t',d||'Hammasi');k.type='button';k.setAttribute('aria-pressed',d===shD);k.onclick=()=>{shD=d;shortsRoyxat()};fl.append(k)}
 SHORTS.forEach((s,i)=>{if(!shD||s.d===shD)g.append(shKarta(s,i))});
 $('b-shorts').replaceChildren(b,el('p','x',"Yarim daqiqalik sahnalar. Har bir gapni tushuning, takrorlang va aytib ko'ring."),fl,g)}
let shI=0,shQ=0,shT={uz:true,yash:false,takror:false,tez:1},shV=null;
function shPleyer(){const v=shV;return{sh:true,ol:()=>v.currentTime,on:()=>!v.paused&&!v.ended,uzun:()=>v.duration||0,play(){v.play().catch(()=>{})},pause(){v.pause()},seek(x){v.currentTime=x},tez(r){v.playbackRate=r},yashir(){},tik(){},yop(){v.pause();v.removeAttribute('src');v.load();cancelAnimationFrame(shR);$('shorts').hidden=true;document.body.style.overflow=''}}}
let shR=0,shYoz=()=>{},shKet=()=>{};
function shOch(i){if(darvoza(()=>shOch(i)))return;if(!shV){shV=el('video');shV.playsInline=true;shV.setAttribute('playsinline','');shV.preload='auto'}
 shI=i;$('uy').hidden=true;$('shorts').hidden=false;document.body.style.overflow='hidden';D=null;P=shPleyer();shChiz(true)}
function shOt(n){const i=shI+n;if(i<0)return;if(i>=SHORTS.length)return uy();shI=i;jimRec();shChiz(true)}
function shChiz(boshla){navbat++;const s=SHORTS[shI],M=$('shorts'),v=shV;shQ=0;let tugadi=false,oxW=null;
 const tm=(i,n,f,c)=>{const b=el('button',c||'shb');b.type='button';b.append(ik(i,22));if(n)b.append(el('span',0,n));b.onclick=f;return b};
 const kar=el('div','shkar'),tep=el('div','sht'),yo=tm('yop','',()=>uy(),'shy'),uzb=el('button','shy','UZ'),ek=el('div','she'),seg=el('div','shs'),mt=el('div','shm'),en=el('p','shen'),uz=el('p','shuz'),nt=el('div','shn'),son=el('span','x2');yo.setAttribute('aria-label',"Shorts'dan chiqish");nt.setAttribute('aria-live','polite');
 tep.append(yo,el('b',0,s.nom),el('span','x2',`${shI+1} / ${SHORTS.length}`),uzb);v.poster=`shorts/${s.id}.jpg?2`;if(boshla){v.src=`shorts/${s.id}.mp4?2`;v.playbackRate=v.defaultPlaybackRate=shT.tez}ek.append(v);
 const S=s.q.map((q,i)=>{const b=el('button'),u=el('i');b.append(u);b.setAttribute('aria-label',`${i+1}-gap`);b.onclick=()=>borish(i);seg.append(b);return u});
 const b1=tm('qayt','Qayta',()=>borish(shQ)),b2=tm('tox',"To'xtatish",()=>P.on()?P.pause():oyna(),'shb kat'),b3=tm('key','Keyingi gap',()=>shQ<s.q.length-1?borish(shQ+1):tamom());
 const asb=el('div','sha'),bos=(b,x)=>b.setAttribute('aria-pressed',x);
 const y=tm('kozy','Yashirish',()=>{shT.yash=!shT.yash;bos(y,shT.yash);M.classList.toggle('yash',shT.yash);en.classList.remove('och')}),t=tm('halqa','Takror',()=>{shT.takror=!shT.takror;bos(t,shT.takror);if(shT.takror&&!P.on())borish(shQ)}),z=el('button','shb'),gp=tm('sha','Aytish',gapir);
 const zq=()=>z.replaceChildren(el('b',0,shT.tez+'x'),el('span',0,'Tezlik'));zq();z.type='button';z.onclick=()=>{const T=[1,.75,.5];shT.tez=T[(T.indexOf(shT.tez)+1)%3];v.defaultPlaybackRate=shT.tez;P.tez(shT.tez);zq()};
 bos(y,shT.yash);bos(t,shT.takror);M.classList.toggle('yash',shT.yash);const uq=()=>{bos(uzb,shT.uz);uz.hidden=!shT.uz};uzb.type='button';uzb.setAttribute('aria-label',"O'zbekcha tarjima");uzb.onclick=()=>{shT.uz=!shT.uz;uq()};uq();
 asb.append(y,t,z);if(SR)asb.append(gp);const bosh=el('div','shq');bosh.append(b1,b2,b3);const ol=el('div','sho'),o1=tm('tepa','Oldingi video',()=>shOt(-1)),o2=tm('past','Keyingi video',()=>shOt(1));o1.disabled=!shI;o2.disabled=shI===SHORTS.length-1;const cq=tm('yop','Chiqish',()=>uy(),'shb chq');ol.append(cq,o1,o2);
 mt.append(son,en,uz,nt);const man=el('a','shv','Video: VOA Learning English');man.href='https://learningenglish.voanews.com/p/5644.html';man.target='_blank';man.rel='noopener';
 const past=el('div','shp');past.append(mt,bosh,man);kar.append(ek,seg,tep,asb,past);M.replaceChildren(kar,ol);ek.onclick=()=>b2.click();
 function gapQoy(i){shQ=i;oxW=null;const q=s.q[i];son.textContent=`${i+1} / ${s.q.length}`;en.replaceChildren();en.classList.remove('och');sozlar(q,en);uz.textContent=q.uz;nt.replaceChildren();S.forEach((u,k)=>{u.style.width=k<i?'100%':'0'})}
 en.addEventListener('click',e=>{if(shT.yash&&!en.classList.contains('och')){e.stopPropagation();en.classList.add('och')}},true);
 function borish(i){jimRec();if(tugadi)return shChiz2(i);gapQoy(i);P.seek(Math.max(0,s.q[i].w[0]-.08));P.play()}
 function shChiz2(i){tugadi=false;kar.classList.remove('savolda');gapQoy(i);P.seek(Math.max(0,s.q[i].w[0]-.08));P.play()}
 function oyna(){tugadi?borish(0):P.play()}
 function gapir(){const q=s.q[shQ],k=`s-${s.id}:${shQ}`;en.classList.add('och');if(!(rec&&rec.yoniq))boya(en,q);eshit(nt,v=>{const A=yoy(q.en),[x,f]=v.map(x=>[x,solishtir(A,yoy(x)).foiz]).sort((a,b)=>b[1]-a[1])[0];boya(en,q,x,true);nt.replaceChildren(el('b',f>=OTISH?'ha':'yoq',f===100?"To'g'ri! Barakalla!":f>=OTISH?`Yaxshi! ${f}% to'g'ri`:"Yana bir marta tinglab, sekinroq ayting."));if(f>=OTISH){ttBelgi(k);pill()}},{holat:x=>gp.classList.toggle('yon',x),jonli:x=>boya(en,q,x)})}
 function tamom(){if(tugadi)return;tugadi=true;P.pause();jimRec();S.forEach(u=>u.style.width='100%');if(!shKor(s)){tt.sh={...tt.sh,[s.id]:1};if(!tt.kun.includes(sana()))tt.kun=[...tt.kun,sana()].slice(-400);ttSaqla();pill()}
  kar.classList.add('savolda');son.textContent='Savol';en.replaceChildren(s.s);en.classList.add('och');uz.textContent='';const J=el('div','shj'),bs=aral(s.j).map(x=>{const b=el('button',0,x);b.type='button';b.onclick=()=>{const ok=x===s.j[0];bs.forEach(z=>{z.disabled=true;if(z.textContent===s.j[0])z.classList.add('togri')});if(!ok)b.classList.add('xato');const oxir=shI===SHORTS.length-1,k=el('button','shk2',oxir?"Ro'yxatga qaytish":'Keyingi video');k.type='button';k.onclick=()=>shOt(1);J.append(el('p',ok?'ha':'yoq',ok?"To'g'ri!":"Noto'g'ri. To'g'risi yashil rangda."),k);k.focus()};return b});J.append(...bs);nt.replaceChildren(J)}
 let bel=null;function kadr(){if(M.hidden||P?.sh!==true)return;const on=P.on();if(on!==bel){bel=on;b2.replaceChildren(ik(on?'tox':'ijro',22),el('span',0,on?"To'xtatish":'Boshlash'))}
  if(!tugadi){const t=v.currentTime,q=s.q[shQ];if(on&&shT.takror&&t>=q.b-.02){P.seek(Math.max(0,q.w[0]-.08))}
   else{let i=s.q.findLastIndex(x=>x.w[0]-.1<=t);if(i<0)i=0;if(on&&!shT.takror&&!v.seeking&&i>shQ)gapQoy(i)}
   const h=s.q[shQ];S[shQ].style.width=Math.max(0,Math.min(1,(t-h.w[0])/(h.b-h.w[0])))*100+'%';const w=on||t>0?t>h.b?-1:h.w.findLastIndex(x=>x<=t+.03):-1;if(w!==oxW){oxW=w;en.querySelectorAll('.w').forEach((b,k)=>b.classList.toggle('on',k===w))}}
  shR=requestAnimationFrame(kadr)}
 v.onended=()=>{if(shT.takror)borish(shQ);else tamom()};v.onerror=()=>{if(v.getAttribute('src'))nt.replaceChildren(el('b','yoq',"Video ochilmadi. Internetni tekshirib, qayta urinib ko'ring."))};
 shYoz=()=>b2.click();shKet=n=>{const i=shQ+n;if(i>=s.q.length)tamom();else borish(Math.max(0,i))};
 cancelAnimationFrame(shR);gapQoy(0);if(boshla)P.play();shR=requestAnimationFrame(kadr)}
document.addEventListener('keydown',e=>{if($('shorts').hidden||$('varaq').open||$('kir').open||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.key;if(k==='Escape')uy();else if(k==='ArrowRight')shKet(1);else if(k==='ArrowLeft')shKet(-1);else if(k==='ArrowDown'&&shI<SHORTS.length-1)shOt(1);else if(k==='ArrowUp')shOt(-1);else if(k===' '&&!/^(BUTTON|A)$/.test(e.target.tagName))shYoz();else return;e.preventDefault()});
{let y=null,x=0;const M=$('shorts');M.addEventListener('touchstart',e=>{const k=M.querySelector('.shkar');y=e.touches.length===1&&k.scrollHeight<=k.clientHeight+4?e.touches[0].clientY:null;x=e.touches[0].clientX},{passive:true});
 M.addEventListener('touchend',e=>{if(y==null)return;const f=y-e.changedTouches[0].clientY,g=Math.abs(x-e.changedTouches[0].clientX);y=null;if(Math.abs(f)<70||g>Math.abs(f))return;if(f<0||shI<SHORTS.length-1)shOt(f>0?1:-1)},{passive:true})}
