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

async function bot(req: Request) {
  if (req.headers.get("x-telegram-bot-api-secret-token") !== await imzo("webhook")) return new Response("yo'q", { status: 401 });
  const m = (await req.json()).message;
  if (!m?.from || m.from.is_bot || m.chat?.type !== "private") return new Response("ok");
  const id = m.from.id, ism = String(m.from.first_name ?? "").slice(0, 64);
  await sql`insert into tl.odam(id, ism) values(${id}, ${ism}) on conflict(id) do update set ism = excluded.ism`;
  let kod = "";
  for (let i = 0; i < 5 && !kod; i++) {
    const k = yangiKod(), x = await imzo("kod", k);
    await sql`delete from tl.kod where muddat < now()`;
    const r = await sql`insert into tl.kod(odam, xesh, muddat) values(${id}, ${x}, now() + ${DAQIQA + " minutes"}::interval)
      on conflict(odam) do update set xesh = excluded.xesh, muddat = excluded.muddat returning 1`.catch(() => []);
    if (r.length) kod = k;
  }
  await tg("sendMessage", {
    chat_id: id, parse_mode: "HTML", protect_content: true,
    text: kod
      ? `TingLab'ga kirish kodingiz:\n\n<code>${kod}</code>\n\nKod ${DAQIQA} daqiqa ishlaydi. Uni faqat tinglab.uz saytiga yozing, hech kimga bermang.\n\nYangi kod kerak bo'lsa, /start yozing.`
      : "Kod berib bo'lmadi. Birozdan keyin yana /start yozing.",
  });
  return new Response("ok");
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
  await sql`insert into tl.sessiya(xesh, odam) values(${await imzo("sessiya", token)}, ${k.odam})`;
  const [o] = await sql`select ism, malumot, versiya from tl.odam where id = ${k.odam}`;
  return { token, ism: o.ism, malumot: o.malumot, versiya: o.versiya, s: 200 };
}

async function sorov(req: Request, b: Record<string, any>) {
  if (b.amal === "kirish") return await kirish(req, b.kod);
  if (typeof b.token !== "string" || !/^[0-9a-f]{64}$/.test(b.token)) return { x: "sessiya", s: 401 };
  const x = await imzo("sessiya", b.token);
  const [e] = await sql`update tl.sessiya set oxirgi = now() where xesh = ${x} and oxirgi > now() - interval '180 days' returning odam`;
  if (!e) return { x: "sessiya", s: 401 };
  if (b.amal === "ol") {
    const [o] = await sql`select ism, malumot, versiya from tl.odam where id = ${e.odam}`;
    return { ...o, s: 200 };
  }
  if (b.amal === "saqla") {
    const m = b.malumot;
    if (!m || !Array.isArray(m.lug) || typeof m.tt !== "object" || !m.tt) return { x: "malumot", s: 400 };
    // Boshqa qurilma orada saqlagan bo'lsa, ustidan yozilmaydi: sayt avval birlashtiradi
    const [o] = await sql`update tl.odam set malumot = ${sql.json({ lug: m.lug, tt: m.tt })}, versiya = versiya + 1
      where id = ${e.odam} and versiya = ${Number(b.versiya) | 0} returning versiya`;
    return o ? { versiya: o.versiya, s: 200 } : { x: "eski", s: 409 };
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
      if (men.ok && w.result?.url !== MANZIL + "/bot") {
        await tg("setWebhook", { url: MANZIL + "/bot", secret_token: await imzo("webhook"), allowed_updates: ["message"], drop_pending_updates: true });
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
