// TingLab: YouTube havolasidan inglizcha matnni oladi (Supadata, faqat tayyor subtitr) va saqlab qo'yadi.
// Bir marta olingan video uchun qayta so'ralmaydi. Kim qaysi videoni so'ragani yozilmaydi.
import postgres from "npm:postgres@3.4.5";
const TOKEN = Deno.env.get("TINGLAB_BOT_TOKEN") ?? "", SAYT = ["https://tinglab.uz", "http://tinglab.uz", "https://www.tinglab.uz"];
const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 2, idle_timeout: 20 });
const OYIGA = 95, KUNIGA = 2, API = "https://api.supadata.ai/v1/transcript";
const YT = /^[\w-]{11}$/;

async function imzo(matn: string) { // asosiy xizmatdagi sessiya imzosi bilan bir xil
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(TOKEN), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return [...new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("sessiya:" + matn)))].map((x) => x.toString(16).padStart(2, "0")).join("");
}
/* Javobdan [[boshlanish soniyasi, matn]] ro'yxati. Inglizcha bo'lmasa, null */
export function ajrat(j: any): [number, string][] | null {
  if (!Array.isArray(j?.content) || !/^en\b/i.test(String(j.lang ?? j.content[0]?.lang ?? ""))) return null;
  const B: Record<string, string> = { "&amp;": "&", "&#39;": "'", "&quot;": '"', "&lt;": "<", "&gt;": ">" };
  const r = j.content.slice(0, 6000).map((x: any) => [Math.round(Number(x?.offset) / 10) / 100, String(x?.text ?? "").replace(/&(amp|#39|quot|lt|gt);/g, (m) => B[m]).replace(/\s+/g, " ").trim().slice(0, 500)] as [number, string])
    .filter(([a, t]: [number, string]) => Number.isFinite(a) && a >= 0 && t);
  return r.length ? r.sort((x: [number, string], y: [number, string]) => x[0] - y[0]) : null;
}
type Natija = { en: [number, string][] | null } | { xato: string };
async function ol(yt: string, kalit: string): Promise<Natija> {
  const so = (u: string) => fetch(u, { headers: { "x-api-key": kalit }, signal: AbortSignal.timeout(20_000) });
  let r = await so(`${API}?url=${encodeURIComponent("https://www.youtube.com/watch?v=" + yt)}&lang=en&mode=native`), j = await r.json().catch(() => ({}));
  for (let i = 0; i < 8 && j.jobId && !j.content; i++) { // uzun videolarda javob navbat orqali keladi
    await new Promise((ok) => setTimeout(ok, 1500));
    r = await so(`${API}/${encodeURIComponent(j.jobId)}`);
    const k = await r.json().catch(() => ({}));
    if (k.status === "failed") return { en: null };
    if (k.content || k.result?.content) j = k.content ? k : k.result;
  }
  if (r.status === 206 || r.status === 404 || j.error === "transcript-unavailable") return { en: null };
  if (!r.ok || !j.content) return { xato: `${r.status} ${String(j.error ?? "").slice(0, 60)}` };
  return { en: ajrat(j) };
}

async function matn(b: Record<string, any>) {
  if (typeof b.yt !== "string" || !YT.test(b.yt)) return { x: "yt", s: 400 };
  const [m] = await sql`update tl.matn set soni = soni + 1 where yt = ${b.yt} and (en is not null or vaqt > now() - interval '30 days') returning en, uz`;
  if (m) return m.en ? { en: m.en, uz: m.uz, s: 200 } : { x: "yoq", s: 404 };
  const kalit = Deno.env.get("SUPADATA_KEY");
  if (!kalit) return { x: "yopiq", s: 503 };
  const [e] = typeof b.token === "string" && /^[0-9a-f]{64}$/.test(b.token) ? await sql`select s.odam, o.cheksiz from tl.sessiya s join tl.odam o on o.id = s.odam where s.xesh = ${await imzo(b.token)} and s.oxirgi > now() - interval '180 days'` : [];
  if (!e) return { x: "kirish", s: 401 };
  await sql`delete from tl.matn_kun where kun < (now() at time zone 'Asia/Tashkent')::date`;
  const [k] = await sql`insert into tl.matn_kun(odam, kun, n) values(${e.odam}, (now() at time zone 'Asia/Tashkent')::date, 1)
    on conflict(odam, kun) do update set n = tl.matn_kun.n + 1 where tl.matn_kun.n < ${KUNIGA} or ${e.cheksiz}::boolean returning n`; // cheksiz: sayt egasi, faqat oylik chegara qoladi
  if (!k) return { x: "kun", s: 429 };
  const kunQayt = () => sql`update tl.matn_kun set n = greatest(n - 1, 0) where odam = ${e.odam}`;
  const [o] = await sql`insert into tl.matn_oy(oy, n) values(date_trunc('month', now())::date, 1)
    on conflict(oy) do update set n = tl.matn_oy.n + 1 where tl.matn_oy.n < ${OYIGA} returning n`;
  if (!o) { await kunQayt(); return { x: "oy", s: 429 }; }
  const n = await ol(b.yt, kalit).catch((x) => ({ xato: String(x?.name ?? "tarmoq") }));
  if ("xato" in n) { // oylik hisob qaytarilmaydi: xizmat pulni yechgan bo'lishi mumkin
    console.error("supadata", n.xato); await kunQayt();
    return { x: /^(402|429)/.test(n.xato) ? "oy" : "xizmat", s: 502 };
  }
  await sql`insert into tl.matn(yt, en) values(${b.yt}, ${n.en ? sql.json(n.en) : null}) on conflict(yt) do update set en = excluded.en, vaqt = now()`;
  if (!n.en) { await kunQayt(); return { x: "yoq", s: 404 }; }
  return { en: n.en, uz: null, s: 200 };
}
/* Odam qurilmasidagi darslarga keyin qo'shilgan tarjimalar */
async function tarjima(b: Record<string, any>) {
  const yt = Array.isArray(b.yt) ? b.yt.filter((x: unknown) => typeof x === "string" && YT.test(x)).slice(0, 50) : [];
  if (!yt.length) return { q: [], s: 200 };
  return { q: [...await sql`select yt, en, uz from tl.matn where yt in ${sql(yt)} and uz is not null and en is not null`], s: 200 };
}

Deno.serve(async (req) => {
  const o = req.headers.get("origin") ?? "", h: Record<string, string> = { "content-type": "application/json", "cache-control": "no-store", vary: "origin" };
  if (SAYT.includes(o)) { h["access-control-allow-origin"] = o; h["access-control-allow-headers"] = "content-type"; }
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
  try {
    if (req.method !== "POST" || !TOKEN) return new Response("{}", { status: TOKEN ? 405 : 503, headers: h });
    const t = await req.text();
    if (t.length > 4000) return new Response('{"x":"katta"}', { status: 413, headers: h });
    const b = JSON.parse(t), { s, ...j } = (b.amal === "tarjima" ? await tarjima(b) : b.amal === "matn" ? await matn(b) : { x: "amal", s: 400 }) as { s: number };
    return new Response(JSON.stringify(j), { status: s, headers: h });
  } catch (e) {
    console.error((e as Error).message?.replaceAll(TOKEN || "\0", "***"));
    return new Response('{"x":"server"}', { status: 500, headers: h });
  }
});
