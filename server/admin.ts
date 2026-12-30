// TingLab admin paneli: faqat tl.odam.admin = true bo'lgan hisobga odamlar ro'yxati va sonlarni beradi (Telegram ID, username va profil rasmi bilan). Telegram rasmi saqlanmaydi. Saytga qo'yilgan rasm va video nomlari berilmaydi.
import postgres from "npm:postgres@3.4.5";
const TOKEN = Deno.env.get("TINGLAB_BOT_TOKEN") ?? "";
const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 1, idle_timeout: 20 });
const SAYT = ["https://tinglab.uz", "http://tinglab.uz", "https://www.tinglab.uz"];
const KUN = 86_400_000;
// Sessiya izi kirish tizimidagi (tinglab) bilan bir xil hisoblanadi
async function imzo(turi: string, matn: string) {
  const e = new TextEncoder(), k = await crypto.subtle.importKey("raw", e.encode(TOKEN), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, e.encode(turi + ":" + matn)))].map((x) => x.toString(16).padStart(2, "0")).join("");
}
const ob = (x: unknown): Record<string, any> => x && typeof x === "object" && !Array.isArray(x) ? x as Record<string, any> : {};
const sana = (n = 0) => new Date(Date.now() + 5 * 3_600_000 - n * KUN).toISOString().slice(0, 10); // Toshkent vaqti

async function hisobot(men: string) {
  const Q = await sql`select o.id::text as id, o.ism, o.tgnom, o.yaratilgan, o.kirgan, (select max(oxirgi) from tl.sessiya s where s.odam = o.id) as oxirgi,
    o.malumot->'tt'->'vq' as vq, o.malumot->'tt'->'kun' as kun, o.malumot->'tt'->'dr' as dr, o.malumot->'tt'->'b' as b, o.malumot->'tt'->'prof'->>'n' as pn, o.malumot->'tt'->'prof'->>'l' as pl,
    case when jsonb_typeof(o.malumot->'lug') = 'array' then jsonb_array_length(o.malumot->'lug') else 0 end as lug
    from tl.odam o order by o.yaratilgan desc limit 2000`;
  const [m] = await sql`select coalesce((select n from tl.matn_oy where oy = date_trunc('month', now())::date), 0)::int as oy, (select count(*)::int from tl.matn) as matn, (select count(*)::int from tl.matn where uz is null) as tarjimasiz`;
  const kunlar = Array.from({ length: 60 }, (_, i) => sana(59 - i)); // 30 kun va undan oldingi 30 kun: taqqoslash uchun
  const odamlar = Q.map((o) => {
    const v = ob(o.vq), daq = (k: string) => Object.values(ob(v[k])).reduce((a: number, x) => a + Math.min(86400, Math.max(0, Number(x) || 0)), 0) / 60;
    const dr = Object.values(ob(o.dr)).map(ob).filter((x) => !x.x), hafta = Array.from({ length: 7 }, (_, i) => sana(i));
    const daqK: Record<string, number> = {}, videoK: Record<string, number> = {};
    for (const k of kunlar) { const n = Math.round(daq(k) * 10) / 10; if (n > 0) daqK[k] = n; }
    for (const x of dr) { const t = Number(x.v) + 5 * 3_600_000; if (t > 0 && t < 4e12) { const k = new Date(t).toISOString().slice(0, 10); if (k >= kunlar[0]) videoK[k] = (videoK[k] ?? 0) + 1; } }
    return {
      ism: String(o.pn || o.ism || "Ismsiz").slice(0, 64), men: o.id === men, id: o.id, tg: o.tgnom ?? "", daraja: /^[ABC][12]$/.test(o.pl ?? "") ? o.pl : "", sana: o.yaratilgan, kirgan: o.kirgan, oxirgi: o.oxirgi,
      video: dr.length, videoHafta: dr.filter((x) => Number(x.v) > Date.now() - 7 * KUN).length,
      bugun: Math.round(daq(sana())), hafta: Math.round(hafta.reduce((a, k) => a + daq(k), 0)), jami: Math.round(Object.keys(v).reduce((a, k) => a + daq(k), 0)),
      kunlar: Object.keys(v).filter((k) => daq(k) > 0).length, soz: o.lug, gap: Object.keys(ob(o.b)).length, daqK, videoK,
    };
  });
  return { odamlar, kunlar, oy: m.oy, oyChek: 95, matn: m.matn, tarjimasiz: m.tarjimasiz, s: 200 };
}

// Telegram'dagi profil rasmi: bot orqali o'sha payt olinadi, bazaga yozilmaydi. Manzilida bot kaliti bor, shuning uchun faqat rasmning o'zi qaytadi
async function rasm(id: string) {
  const tg = async (usul: string, tana: unknown) => (await (await fetch(`https://api.telegram.org/bot${TOKEN}/${usul}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(tana), signal: AbortSignal.timeout(8000) })).json()).result;
  const p = (await tg("getUserProfilePhotos", { user_id: Number(id), limit: 1 }))?.photos?.[0] as { file_id: string; width: number }[] | undefined;
  if (!p?.length) return null;
  const f = await tg("getFile", { file_id: (p.find((x) => x.width >= 100) ?? p[p.length - 1]).file_id });
  if (!f?.file_path || f.file_size > 500_000) return null;
  const r = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.file_path}`, { signal: AbortSignal.timeout(8000) });
  return r.ok ? await r.arrayBuffer() : null;
}

Deno.serve(async (req) => {
  const o = req.headers.get("origin") ?? "", h: Record<string, string> = { "content-type": "application/json", "cache-control": "no-store", vary: "origin" };
  if (SAYT.includes(o)) { h["access-control-allow-origin"] = o; h["access-control-allow-headers"] = "content-type"; }
  const jav = (x: unknown, s: number) => new Response(JSON.stringify(x), { status: s, headers: h });
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  try {
    if (!TOKEN) return jav({ x: "token" }, 503);
    if (req.method !== "POST") return jav({}, 405);
    const t = await req.text();
    if (t.length > 1000) return jav({ x: "katta" }, 413);
    const b = JSON.parse(t);
    if (typeof b?.token !== "string" || !/^[0-9a-f]{64}$/.test(b.token)) return jav({ x: "sessiya" }, 401);
    const [e] = await sql`select s.odam::text as odam, o.admin from tl.sessiya s join tl.odam o on o.id = s.odam where s.xesh = ${await imzo("sessiya", b.token)} and s.oxirgi > now() - interval '180 days'`;
    if (!e) return jav({ x: "sessiya" }, 401);
    if (e.admin !== true) return jav({ x: "ruxsat" }, 403);
    if (b.amal === "men") return jav({ admin: true }, 200);
    if (b.amal === "rasm") {
      if (typeof b.id !== "string" || !/^\d{1,16}$/.test(b.id)) return jav({ x: "id" }, 400);
      const [bor] = await sql`select 1 from tl.odam where id = ${b.id}`, r = bor ? await rasm(b.id) : null;
      return r ? new Response(r, { headers: { ...h, "content-type": "image/jpeg", "x-content-type-options": "nosniff" } }) : new Response(null, { status: 204, headers: h });
    }
    const { s, ...j } = await hisobot(e.odam);
    return jav(j, s);
  } catch (e) {
    console.error((e as Error).message?.replaceAll(TOKEN || "\0", "***"));
    return jav({ x: "server" }, 500);
  }
});
