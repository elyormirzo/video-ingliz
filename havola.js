/* --- O'z videosi: YouTube havolasi va transkriptdan dars yasash. Hammasi qurilmada qoladi --- */
IK.qoy='M8 5H5v16h14V5h-3M8 3h8v4H8zM12 10v7M9 14l3 3 3-3';IK.ekran2='M7 3h10v18H7zM10 18h4';IK.havola='M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1';IK.fayl='M6 3h8l4 4v14H6zM14 3v4h4M9 13h6M9 17h6';
let yvid=null;
const xabarH=(t,c='yoq')=>{const x=$('havx');x.className=c;x.textContent=t};
function havolaXato(h){if(!h)return'YouTube videosining havolasini qo\'ying.';if(/tiktok|instagram|facebook|vk\.com|t\.me/i.test(h))return'Hozircha faqat YouTube havolasi ishlaydi.';if(/youtube\.com\/(@|c\/|channel\/|user\/|playlist)/i.test(h))return'Bu kanal yoki ro\'yxat havolasi. Bitta videoni ochib, o\'shaning havolasini qo\'ying.';return'Havola noto\'g\'ri. U youtube.com/watch?v=... yoki youtu.be/... ko\'rinishida bo\'ladi.'}
$('havola').onsubmit=async e=>{e.preventDefault();const h=$('fh').value.trim(),yt=ytId(h);if(!yt){xabarH(havolaXato(h));$('fh').focus();return}
 const bor=[...ozim,...NAMUNA].find(d=>d.yt===yt);if(bor){xabarH('');$('havola').reset();holatH();och(bor);return}
 const b=$('havb');b.disabled=true;xabarH('Video tekshirilyapti...','x');yvid={yt,nom:'',kanal:''};
 try{const c=new AbortController(),t=setTimeout(()=>c.abort(),7000),r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+yt),{signal:c.signal});clearTimeout(t);
  if(r.ok){const j=await r.json();yvid.nom=j.title||'';yvid.kanal=j.author_name||''}
  else{b.disabled=false;return xabarH(r.status===401||r.status===403?'Bu videoning egasi uni boshqa saytlarda ko\'rsatishni yopib qo\'ygan. Boshqa video tanlang.':'Bunday video topilmadi yoki u yopiq. Havolani tekshiring.')}}catch{/* nomini olib bo'lmadi: odam o'zi yozadi */}
 xabarH('Matni olinyapti, biroz kuting...','x');let sabab='';try{const j=await matnSo({amal:'matn',yt,...(hisob?{token:hisob.token}:{})}),q=birlashtir(tozaQ(j.en.map(([a,t])=>({a,t}))),uzQ(j.uz));if(!q.length)throw{x:'yoq'};
  b.disabled=false;xabarH('');if(darsQosh({nom:yvid.nom||'Mening videom',daraja:darajaH(),q,av:1}))return;sabab='joy'}catch(e){sabab=e.x||'xizmat'}
 b.disabled=false;xabarH('');yangiOch(sabab)};
/* Matnni server oladi. Tarjima keyin qo'shilsa, saqlangan darsga o'zi tushadi */
const MATN='https://qdfpxafkpxixwlbilyil.supabase.co/functions/v1/tinglab-matn',uzQ=u=>(u||[]).map(([a,b,t])=>({a,b,t})),darajaH=()=>['A1','A2','B1','B2','C1','C2'].includes(profD())?profD():'B1';
async function matnSo(b){const c=new AbortController(),t=setTimeout(()=>c.abort(),45000);try{const r=await fetch(MATN,{method:'POST',body:JSON.stringify(b),signal:c.signal}),j=await r.json().catch(()=>({}));if(!r.ok)throw{x:j.x||'xizmat'};return j}finally{clearTimeout(t)}}
function darsQosh(x){const d={id:'y'+Date.now(),yt:yvid.yt,kanal:yvid.kanal,...x};try{localStorage.vi_darslar=JSON.stringify([d,...ozim])}catch{return false}ozim.unshift(d);drBelgi(d);if($('yangi').open)$('yangi').close();$('havola').reset();holatH();ochYangi=d;och(d);ochYangi=null;return true}
async function tarjimalar(){const k=ozim.filter(d=>d.av&&!d.q.some(q=>q.uz&&q.m));if(!k.length)return;const j=await matnSo({amal:'tarjima',yt:k.map(d=>d.yt).slice(0,50)});let n=0;for(const d of k){const m=j.q.find(x=>x.yt===d.yt);if(!m||d===D&&$('uy').hidden)continue;d.q=birlashtir(tozaQ(m.en.map(([a,t])=>({a,t}))),uzQ(m.uz));n++}
 if(n){try{localStorage.vi_darslar=JSON.stringify(ozim)}catch{}if(!$('uy').hidden)uy()}}
setTimeout(()=>tarjimalar().catch(()=>{}),1500);
/* Tarjimasi hali yo'q dars ochilayotganda ham so'raladi: tayyor bo'lsa, dars darrov tarjima bilan ochiladi. Ko'pi bilan 2 soniya kutiladi */
let ochYangi=null;{const eski=och;let n=0;och=d=>{const m=++n;if(!d.av||d===ochYangi||$('uy').hidden||d.q.some(q=>q.uz&&q.m))return eski(d);
 Promise.race([tarjimalar(),new Promise(k=>setTimeout(k,2000))]).catch(()=>{}).then(()=>{if(m===n&&!$('uy').hidden)eski(d)})}}
const SABAB={kirish:"Hisobingizga kirsangiz, matnni sayt o'zi oladi. Kirmasdan ham quyidagicha qo'lda qo'yishingiz mumkin.",yoq:"Bu videoda inglizcha subtitr topilmadi. SRT faylingiz bo'lsa, uni qo'ying yoki boshqa video tanlang.",kun:"Bugun 2 ta videoning matnini avtomatik oldingiz, ertaga yana olasiz. Hozir matnni qo'lda qo'yishingiz mumkin.",oy:"Bu oy avtomatik olish tugadi. Matnni qo'lda qo'yishingiz mumkin.",xizmat:"Matnni avtomatik olib bo'lmadi. Uni qo'lda qo'yishingiz mumkin.",joy:"Brauzer xotirasida joy qolmadi. Eski darslaringizdan birini o'chiring."};SABAB.server=SABAB.xizmat;
const holatH=()=>{$('havb').classList.toggle('a',!!$('fh').value.trim());$('hqoy').hidden=!!$('fh').value.trim()};$('fh').oninput=()=>{holatH();xabarH('')};
const buferdan=async(m,x)=>{try{const t=await navigator.clipboard.readText();if(!t.trim())return x("Buferda matn yo'q. Avval nusxa oling.");m.value=t;m.dispatchEvent(new Event('input'))}catch{m.focus();x('Brauzer ruxsat bermadi. Maydonni bosib, Ctrl+V qiling.')}};
$('hqoy').onclick=()=>buferdan($('fh'),xabarH);$('hqoy').prepend(ik('qoy',18));$('havb').prepend(ik('ijro',16));$('havi').append(ik('havola',22));
/* Ikkinchi qadam: transkript */
function matnHolat(){const s=$('fe').value,x=$('fholat'),b=$('fsaqla');b.disabled=true;x.className='x';if(!s.trim()){x.textContent='';return[]}
 const en=oqi(s),gt=en.map(x=>x.t).join(' '),lot=(gt.match(/[a-z]/gi)||[]).length,kir=(gt.match(/[а-яё]/gi)||[]).length;
 if(!en.length){x.className='yoq';x.textContent="Matnda vaqtlar yo'q. Transkriptni 0:05 kabi vaqtlari bilan birga ko'chiring.";return[]}
 if(kir>lot){x.className='yoq';x.textContent="Bu ruscha matn. Transkript oynasining pastidan tilni English qilib, qayta ko'chiring.";return[]}
 const n=birlashtir(en,[]).length;x.className='ha';x.textContent=`Tayyor: ${n} ta gap topildi.`;b.disabled=false;return en}
function yangiOch(sabab){const d=$('yangi'),v=yvid,s=$('ysabab');s.replaceChildren();s.hidden=!SABAB[sabab];if(!s.hidden){s.append(el('p',0,SABAB[sabab]));if(sabab==='kirish'){const k=tugma('Kirish',()=>{d.close();hsOch()},true);k.type='button';s.append(k)}}$('qosh').reset();$('fx').textContent='';$('fn').value=v.nom;$('fd').value=darajaH();const m=el('img');m.alt='';m.src='https://i.ytimg.com/vi/'+v.yt+'/hqdefault.jpg';const r=el('span','rasm'),t=el('div');r.append(m);t.append(el('b',0,v.nom||'YouTube videosi'),el('small',0,v.kanal||'YouTube'));$('yvid').replaceChildren(r,t);$('ylink').href='https://www.youtube.com/watch?v='+v.yt;matnHolat();d.showModal();d.scrollTop=0}
$('fe').oninput=()=>{matnHolat()};$('eqoy').onclick=()=>buferdan($('fe'),t=>{$('fholat').className='yoq';$('fholat').textContent=t});$('eqoy').prepend(ik('qoy',17));$('ylink').prepend(ik('ijro',15));$('efl').prepend(ik('fayl',17));
$('ffayl').onchange=async e=>{const f=e.target.files[0];if(!f)return;if(f.size>3e6){$('fholat').className='yoq';$('fholat').textContent='Fayl juda katta. SRT yoki VTT subtitr faylini tanlang.';return}$('fe').value=await f.text();e.target.value='';matnHolat()};
$('ybekor').onclick=()=>$('yangi').close();$('yangi').addEventListener('click',e=>{if(e.target===$('yangi')&&!$('fe').value)$('yangi').close()});
$('qosh').onsubmit=e=>{e.preventDefault();const en=matnHolat(),x=$('fx');if(!en.length||!yvid)return;const uz=oqi($('fu').value);if($('fu').value.trim()&&!uz.length)return x.textContent="O'zbekcha matnda vaqtlar topilmadi. SRT qo'ying yoki bu maydonni bo'sh qoldiring.";
 if(!darsQosh({nom:$('fn').value.trim()||yvid.nom||'Mening videom',daraja:$('fd').value,q:birlashtir(en,uz)}))x.textContent=SABAB.joy};
/* Ilova qilib o'rnatish: faqat brauzer bunga tayyor bo'lsa ko'rinadi */
{let so=null;const q=$('ilova'),ios=/iPhone|iPad|iPod/.test(navigator.userAgent),bor=matchMedia('(display-mode:standalone)').matches||navigator.standalone,yopgan=()=>{try{return localStorage.vi_ilova}catch{}},kors=()=>{if(!bor&&!yopgan())q.hidden=false};
 $('ilbel').append(ik('ekran2',22));$('ilyop').append(ik('yop',18));$('ilyop').onclick=()=>{q.hidden=true;try{localStorage.vi_ilova='1'}catch{}};
 addEventListener('beforeinstallprompt',e=>{e.preventDefault();so=e;kors()});addEventListener('appinstalled',()=>{q.hidden=true});
 $('ilor').onclick=async()=>{if(so){so.prompt();const r=await so.userChoice.catch(()=>null);so=null;if(r)q.hidden=true}};
 if(ios){$('ilor').hidden=true;$('iltx').textContent="Safari'da Ulashish tugmasini bosib, «Bosh ekranga qo'shish»ni tanlang.";kors()}}
