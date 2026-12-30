// TingLab kirish tizimi: Telegram bot 6 xonali kod beradi, sayt shu kod bilan kiradi.
import postgres from "npm:postgres@3.4.5";
const TOKEN = Deno.env.get("TINGLAB_BOT_TOKEN") ?? "";
const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 2, idle_timeout: 20 });
const MANZIL = Deno.env.get("SUPABASE_URL") + "/functions/v1/tinglab";
const SAYT = ["https://tinglab.uz", "http://tinglab.uz", "https://www.tinglab.uz"];
const DAQIQA = 5, ENG_KATTA = 300_000;

const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
async function imzo(turi: string, matn = "") {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(TOKEN), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(turi + ":" + matn)));
}
async function tg(usul: string, tana: unknown = {}) {
  const r = await fetch(`https://api.telegram.org/bot${TOKEN}/${usul}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(tana) });
  return await r.json();
}
function yangiKod() {
  const a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= 4_294_000_000);
  return String(a[0] % 1_000_000).padStart(6, "0");
}

async function kodBer(id: number) {
  await sql`delete from tl.kod where muddat < now()`;
  for (let i = 0; i < 5; i++) {
    const k = yangiKod(), x = await imzo("kod", k);
    const r = await sql`insert into tl.kod(odam, xesh, muddat) values(${id}, ${x}, now() + ${DAQIQA + " minutes"}::interval)
      on conflict(odam) do update set xesh = excluded.xesh, muddat = excluded.muddat returning 1`.catch(() => []);
    if (r.length) return k;
  }
  return "";
}
const MENYU = { keyboard: [["🔑 Kirish kodi", "👤 Profil"], ["📱 Qurilmalar", "🎁 Taklif"]].map((q) => q.map((text) => ({ text }))), resize_keyboard: true, is_persistent: true };
const toza = (s: unknown) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const havola = (t: string) => "https://t.me/tinglab_uz_bot?start=" + t;
const SAYTGA = { text: "🌐 Saytga o'tish", url: "http://tinglab.uz" };
// Taklif bilan kelgan do'st saytga birinchi marta kirgandan keyin hisoblanadi
const dostlar = async (id: number) => (await sql`select count(*)::int as n from tl.odam where chaqirgan = ${id} and kirgan`)[0].n;

function kodXabar(kod: string) {
  if (!kod) return { text: "Kod berib bo'lmadi. Birozdan keyin yana urinib ko'ring." };
  return {
    text: `🔑 Saytga kirish kodingiz:\n\n<code>${kod}</code>\n\nKod <b>${DAQIQA} daqiqa</b> ishlaydi. Uni saytdagi kirish oynasiga yozing.\n\n⚠️ Kodni hech kimga bermang.`,
    reply_markup: { inline_keyboard: [
      [{ text: "📋 Kodni nusxalash", copy_text: { text: kod } }],
      [{ text: "🔄 Yangi kod", callback_data: "kod" }, { text: "🎁 Taklif qilish", callback_data: "taklif" }],
      [SAYTGA],
    ] },
  };
}
async function profXabar(id: number) {
  const [o] = await sql`select ism, nom, malumot, to_char(yaratilgan at time zone 'Asia/Tashkent', 'DD.MM.YYYY') as sana, to_char(now() at time zone 'Asia/Tashkent', 'YYYY-MM-DD') as bugun,
    (select count(*)::int from tl.sessiya where odam = ${id}) as qur from tl.odam where id = ${id}`;
  const t = o.malumot?.tt ?? {}, p = t.prof ?? {}, v = t.vq ?? {};
  const son = (x: unknown) => Object.keys(x ?? {}).length, daq = (k: string) => Object.values(v[k] ?? {}).reduce((a: number, b) => a + (Number(b) || 0), 0) / 60;
  return {
    text: `👤 <b>Profil</b>\n\nIsm: <b>${toza(p.n || o.ism)}</b>${o.nom ? `\nUsername: <b>${o.nom}</b>` : ""}\nDaraja: <b>${toza(p.l || "tanlanmagan")}</b>\nRo'yxatdan o'tgan: ${o.sana}\n\n🎧 Mashq: bugun ${Math.floor(daq(o.bugun))} daq · jami ${Math.floor(Object.keys(v).reduce((a, k) => a + daq(k), 0))} daq\n📅 Mashq kunlari: <b>${son(t.kun)}</b>\n🗣 Aytilgan gaplar: <b>${son(t.b)}</b>\n✅ So'z darslari: <b>${son(t.sz)}</b>\n📚 Lug'atdagi so'zlar: <b>${son(o.malumot?.lug)}</b>\n🎁 Taklif qilganlaringiz: <b>${await dostlar(id)}</b>`,
    reply_markup: { inline_keyboard: [[{ text: `📱 Qurilmalar (${o.qur})`, callback_data: "qur" }, { text: "🎁 Taklif qilish", callback_data: "taklif" }], [SAYTGA]] },
  };
}
async function qurXabar(id: number) {
  const q = await sql`select qurilma, to_char(oxirgi at time zone 'Asia/Tashkent', 'DD.MM.YYYY HH24:MI') as v from tl.sessiya where odam = ${id} order by oxirgi desc limit 10`;
  if (!q.length) return { text: "📱 Hozir hech qaysi qurilmada kirilmagan.", reply_markup: { inline_keyboard: [[SAYTGA]] } };
  return {
    text: `📱 Hisobingiz ochiq qurilmalar: <b>${q.length}</b>\n\n${q.map((x: { v: string; qurilma: string }, i: number) => `${i + 1}. ${x.qurilma || "Qurilma"}, oxirgi marta ${x.v}`).join("\n")}\n\nNotanish qurilma bo'lsa, hammasidan chiqing va yangi kod bilan qayta kiring.`,
    reply_markup: { inline_keyboard: [[{ text: "🚪 Hammasidan chiqish", callback_data: "chiq" }]] },
  };
}
async function takXabar(id: number) {
  const [o] = await sql`select taklif from tl.odam where id = ${id}`, h = havola(o.taklif);
  return {
    text: `🎁 Do'stlaringizni taklif qiling\n\n${h}\n\nDo'stingiz shu havola orqali botga kirib, saytga kirsa, hisobga olinadi.\n\nTaklif qilganlaringiz: <b>${await dostlar(id)}</b>`,
    reply_markup: { inline_keyboard: [
      [{ text: "📤 Ulashish", url: "https://t.me/share/url?url=" + encodeURIComponent(h) + "&text=" + encodeURIComponent("TingLab: ingliz tilini video orqali bepul o'rganing") }],
      [{ text: "📋 Havolani nusxalash", copy_text: { text: h } }],
    ] },
  };
}
async function bot(req: Request) {
  if (req.headers.get("x-telegram-bot-api-secret-token") !== await imzo("webhook")) return new Response("yo'q", { status: 401 });
  const u = await req.json(), c = u.callback_query, m = c?.message ?? u.message, kim = c?.from ?? m?.from;
  if (!kim || kim.is_bot || m?.chat?.type !== "private") return new Response("ok");
  const id = kim.id, ism = String(kim.first_name ?? "").slice(0, 64), matn = c ? "" : String(m.text ?? "");
  const tgnom = /^[A-Za-z0-9_]{1,32}$/.test(kim.username ?? "") ? kim.username : null; // Telegram username, bo'lsa
  const kodi = /^\/start ([0-9a-f]{10})$/.exec(matn)?.[1] ?? "";
  // Taklif faqat birinchi marta yozgan odamga yoziladi
  await sql`insert into tl.odam(id, ism, tgnom, chaqirgan) values(${id}, ${ism}, ${tgnom}, (select id from tl.odam where taklif = ${kodi})) on conflict(id) do update set ism = excluded.ism, tgnom = excluded.tgnom`;
  const yubor = (x: Record<string, unknown>) => tg("sendMessage", { chat_id: id, parse_mode: "HTML", link_preview_options: { is_disabled: true }, ...x });
  if (c) {
    const yangila = (x: Record<string, unknown>) => tg("editMessageText", { chat_id: id, message_id: m.message_id, parse_mode: "HTML", ...x });
    await tg("answerCallbackQuery", { callback_query_id: c.id });
    if (c.data === "kod") await yangila(kodXabar(await kodBer(id)));
    else if (c.data === "taklif") await yubor(await takXabar(id));
    else if (c.data === "qur") await yubor(await qurXabar(id));
    else if (c.data === "chiq") { await sql`delete from tl.sessiya where odam = ${id}`; await yangila(await qurXabar(id)); }
  } else if (matn.includes("Profil")) await yubor(await profXabar(id));
  else if (matn.includes("Qurilmalar")) await yubor(await qurXabar(id));
  else if (matn.includes("Taklif")) await yubor(await takXabar(id));
  else {
    if (matn.startsWith("/start")) await yubor({ text: `👋 Xush kelibsiz, ${toza(ism)}! Bu TingLab boti: ingliz tilini video orqali bepul o'rganamiz.\n\nPastdagi menyudan foydalaning.`, reply_markup: MENYU });
    await yubor(kodXabar(await kodBer(id)));
  }
  return new Response("ok");
}

// "Kompyuter · Chrome · Windows": faqat tayyor so'zlardan tuziladi, IP manzil saqlanmaydi
function qurilma(req: Request) {
  const a = req.headers.get("user-agent") ?? "", top = (r: [RegExp, string][]) => r.find(([x]) => x.test(a))?.[1] ?? "";
  const tizim = top([[/iPhone/, "iPhone"], [/iPad/, "iPad"], [/Android/, "Android"], [/Windows/, "Windows"], [/Mac OS X/, "Mac"], [/CrOS/, "ChromeOS"], [/Linux/, "Linux"]]);
  const br = top([[/YaBrowser/, "Yandex"], [/OPR\/|Opera/, "Opera"], [/Edg/, "Edge"], [/SamsungBrowser/, "Samsung"], [/Firefox|FxiOS/, "Firefox"], [/Chrome|CriOS/, "Chrome"], [/Safari/, "Safari"]]);
  return [/iPhone|Android.*Mobile/.test(a) ? "Telefon" : /iPad|Android/.test(a) ? "Planshet" : "Kompyuter", br, tizim].filter(Boolean).join(" · ");
}
async function kirish(req: Request, kod: unknown) {
  if (typeof kod !== "string" || !/^\d{6}$/.test(kod)) return { x: "kod", s: 400 };
  const kim = (await imzo("ip", (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim())).slice(0, 24);
  // Kodni taxmin qilib topishga qarshi: bitta manzildan 8 ta, hammadan 200 ta xato, 10 daqiqada
  await sql`delete from tl.urinish where vaqt < now() - interval '10 minutes'`;
  const [u] = await sql`select count(*) filter (where kim = ${kim})::int as men, count(*)::int as jami from tl.urinish`;
  if (u.men >= 8 || u.jami >= 200) return { x: "kop", s: 429 };
  const [k] = await sql`delete from tl.kod where xesh = ${await imzo("kod", kod)} and muddat > now() returning odam`;
  if (!k) { await sql`insert into tl.urinish(kim) values(${kim})`; return { x: "kod", s: 401 }; }
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  await sql`insert into tl.sessiya(xesh, odam, qurilma) values(${await imzo("sessiya", token)}, ${k.odam}, ${qurilma(req)})`;
  const [o] = await sql`update tl.odam set kirgan = true where id = ${k.odam} returning ism, nom, malumot, versiya, taklif`;
  return { token, ism: o.ism, nom: o.nom, havola: havola(o.taklif), dost: await dostlar(k.odam), malumot: o.malumot, versiya: o.versiya, s: 200 };
}

async function sorov(req: Request, b: Record<string, any>) {
  if (b.amal === "kirish") return await kirish(req, b.kod);
  if (typeof b.token !== "string" || !/^[0-9a-f]{64}$/.test(b.token)) return { x: "sessiya", s: 401 };
  const x = await imzo("sessiya", b.token);
  const [e] = await sql`update tl.sessiya set oxirgi = now(), qurilma = ${qurilma(req)} where xesh = ${x} and oxirgi > now() - interval '180 days' returning odam`;
  if (!e) return { x: "sessiya", s: 401 };
  if (b.amal === "ol") {
    const [o] = await sql`select ism, nom, malumot, versiya, taklif from tl.odam where id = ${e.odam}`;
    const { taklif, ...q } = o;
    return { ...q, havola: havola(taklif), dost: await dostlar(e.odam), s: 200 };
  }
  if (b.amal === "saqla") {
    const m = b.malumot;
    if (!m || !Array.isArray(m.lug) || typeof m.tt !== "object" || !m.tt) return { x: "malumot", s: 400 };
    // Boshqa qurilma orada saqlagan bo'lsa, ustidan yozilmaydi: sayt avval birlashtiradi
    const [o] = await sql`update tl.odam set malumot = ${sql.json({ lug: m.lug, tt: m.tt })}, versiya = versiya + 1
      where id = ${e.odam} and versiya = ${Number(b.versiya) | 0} returning versiya`;
    return o ? { versiya: o.versiya, s: 200 } : { x: "eski", s: 409 };
  }
  if (b.amal === "nom") { // username: bo'sh satr uni olib tashlaydi, tekshir faqat bo'shligini aytadi
    const n = b.nom === "" ? null : b.nom;
    if (n !== null && (typeof n !== "string" || !/^[a-z][a-z0-9_]{2,19}$/.test(n))) return { x: "nom", s: 400 };
    if (n && (/^(admin|support|yordam|telegram)/.test(n) || n.includes("tinglab"))) return { x: "band", s: 409 };
    const [bor] = await sql`select 1 from tl.odam where nom = ${n} and id <> ${e.odam}`;
    if (bor) return { x: "band", s: 409 };
    if (!b.tekshir) {
      const r = await sql`update tl.odam set nom = ${n} where id = ${e.odam} returning 1`.catch((err) => { if (err.code === "23505") return []; throw err; });
      if (!r.length) return { x: "band", s: 409 };
    }
    return { nom: n, s: 200 };
  }
  if (b.amal === "qurilmalar") {
    const q = await sql`select left(xesh, 16) as id, qurilma as nom, oxirgi, xesh = ${x} as men from tl.sessiya where odam = ${e.odam} and oxirgi > now() - interval '180 days' order by men desc, oxirgi desc limit 20`;
    return { q: [...q], s: 200 };
  }
  if (b.amal === "uz") { // boshqa qurilmani hisobdan chiqarish
    if (typeof b.id !== "string" || !/^[0-9a-f]{16}$/.test(b.id)) return { x: "id", s: 400 };
    await sql`delete from tl.sessiya where odam = ${e.odam} and left(xesh, 16) = ${b.id} and xesh <> ${x}`;
    return { s: 200 };
  }
  if (b.amal === "chiq") { await sql`delete from tl.sessiya where xesh = ${x}`; return { s: 200 }; }
  if (b.amal === "ochir") { await sql`delete from tl.odam where id = ${e.odam}`; return { s: 200 }; }
  return { x: "amal", s: 400 };
}

Deno.serve(async (req) => {
  const yol = new URL(req.url).pathname.split("/").pop(), o = req.headers.get("origin") ?? "";
  const h: Record<string, string> = { "content-type": "application/json", "cache-control": "no-store", vary: "origin" };
  if (SAYT.includes(o)) { h["access-control-allow-origin"] = o; h["access-control-allow-headers"] = "content-type"; }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  try {
    if (!TOKEN) return new Response('{"x":"token"}', { status: 503, headers: h });
    if (req.method !== "POST") return new Response("{}", { status: 405, headers: h });
    if (yol === "bot") return await bot(req);
    if (yol === "ulash") { // botni shu manzilga ulaydi; takror chaqirilsa hech narsa o'zgarmaydi
      const men = await tg("getMe"), w = await tg("getWebhookInfo");
      if (men.ok && (w.result?.url !== MANZIL + "/bot" || !w.result?.allowed_updates?.includes("callback_query"))) {
        await tg("setWebhook", { url: MANZIL + "/bot", secret_token: await imzo("webhook"), allowed_updates: ["message", "callback_query"] });
        await tg("setMyCommands", { commands: [{ command: "start", description: "Kirish kodini olish" }] });
      }
      return new Response(JSON.stringify({ ok: men.ok, bot: men.result?.username }), { headers: h });
    }
    const t = await req.text();
    if (t.length > ENG_KATTA) return new Response('{"x":"katta"}', { status: 413, headers: h });
    const { s, ...j } = await sorov(req, JSON.parse(t)) as { s: number };
    return new Response(JSON.stringify(j), { status: s, headers: h });
  } catch (e) {
    console.error((e as Error).message?.replaceAll(TOKEN || "\0", "***"));
    return new Response('{"x":"server"}', { status: 500, headers: h });
  }
});
