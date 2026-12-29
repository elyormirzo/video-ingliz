// Namuna darslar: matn o'zimizniki, ovozni brauzer o'qiydi. [inglizcha, o'zbekcha]
// YouTube darsi: {id,nom,daraja,yt:'VIDEO_ID',q:[{a:boshi,b:oxiri,en,uz}]}
const NAMUNA=[
{id:'kafe',nom:'Kafeda buyurtma',daraja:'A1',m:[
["Hi! What can I get for you?","Salom! Sizga nima beray?"],
["Can I have a coffee, please?","Bitta qahva bera olasizmi?"],
["Sure. Would you like milk in it?","Albatta. Sut qo'shaymi?"],
["Yes, but no sugar, thank you.","Ha, lekin shakarsiz, rahmat."],
["Anything to eat with that?","Yoniga yeydigan biror narsa ham olasizmi?"],
["The apple cake looks delicious.","Olmali pirog juda mazali ko'rinyapti."],
["That's five dollars in total.","Hammasi bo'lib besh dollar."],
["Here you are. Keep the change.","Marhamat. Qaytimi kerak emas."]]},
{id:'dost',nom:"Do'st bilan yarashish",daraja:'A2',m:[
["You didn't answer my messages yesterday.","Kecha xabarlarimga javob bermading."],
["I know, and I'm really sorry.","Bilaman, chin dildan uzr so'rayman."],
["I was worried about you.","Sendan xavotir oldim."],
["I had a bad day and I turned off my phone.","Kunim yomon o'tdi va telefonimni o'chirib qo'ydim."],
["You can always talk to me.","Men bilan har doim gaplashishing mumkin."],
["Thank you. That means a lot.","Rahmat. Bu men uchun juda muhim."],
["Let's go for a walk and forget about it.","Kel, sayr qilaylik-da, buni unutaylik."]]},
{id:'suhbat',nom:'Ish suhbati',daraja:'B1',m:[
["Thanks for coming in. Tell me a little about yourself.","Kelganingiz uchun rahmat. O'zingiz haqingizda biroz gapirib bering."],
["I've been working as a designer for three years.","Uch yildan beri dizayner bo'lib ishlayman."],
["What do you enjoy most about your job?","Ishingizda sizga eng ko'p nima yoqadi?"],
["I like solving problems that people face every day.","Odamlar har kuni duch keladigan muammolarni hal qilishni yoqtiraman."],
["Why did you decide to leave your last company?","Nega oldingi kompaniyangizdan ketishga qaror qildingiz?"],
["I felt ready for a bigger challenge.","O'zimni kattaroq sinovga tayyor his qildim."],
["When would you be able to start?","Qachondan ish boshlay olasiz?"],
["I could start at the beginning of next month.","Keyingi oyning boshidan boshlay olaman."]]}
].map(d=>{let t=.3;return{...d,q:d.m.map(([en,uz])=>{const a=t;t+=1+en.length*.07;return{a,b:t,en,uz}})}});
// Haqiqiy video darslar. boshi/oxiri: videoning o'ynaladigan qismi (soniya)
NAMUNA.unshift(
{id:'voa1',nom:'Tanishuv: Anna va Pit',daraja:'A1',yt:'heycg7D5VZw',boshi:200,oxiri:230,
manba:{nom:'VOA Learning English',url:'https://learningenglish.voanews.com/a/lets-learn-english-lesson-one/3111026.html'},q:[
{a:201,b:202.6,en:"Hi, are you Anna?",uz:"Salom, siz Annamisiz?"},
{a:202.7,b:204.6,en:"Yes, hi there. Are you Pete?",uz:"Ha, salom. Siz Pitmisiz?"},
{a:204.6,b:205.75,en:"I am Pete.",uz:"Men Pitman."},
{a:205.75,b:207.2,en:"Nice to meet you.",uz:"Tanishganimdan xursandman."},
{a:208.8,b:210.3,en:"Let's try that again.",uz:"Keling, boshqatdan boshlaymiz."},
{a:211,b:213.2,en:"I'm Anna. Nice to meet you.",uz:"Men Annaman. Tanishganimdan xursandman."},
{a:213.2,b:217.2,en:"I'm Pete. Anna, is that A-N-A?",uz:"Men Pitman. Anna, ismingiz A-N-A deb yoziladimi?"},
{a:217.4,b:219.7,en:"No, A-N-N-A.",uz:"Yo'q, A-N-N-A."},
{a:220.3,b:222.2,en:"Well, Anna with two Ns.",uz:"Demak, ikkita N bilan yoziladigan Anna."},
{a:222.6,b:227.1,en:"Welcome to 1400 Irving Street.",uz:"Irving ko'chasi, 1400-uyga xush kelibsiz."},
{a:227.1,b:229.8,en:"My new apartment! Yes!",uz:"Yangi kvartiram! Zo'r!"}]});
