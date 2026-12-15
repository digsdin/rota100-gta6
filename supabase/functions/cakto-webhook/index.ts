// Webhook da Cakto -> Rota 100%.
// Esta função só repassa: a assinatura (X-Cakto-Signature, HMAC-SHA256 de "{timestamp}.{corpo cru}"),
// a janela de tempo, a deduplicação e a liberação/revogação acontecem no banco, em
// public.vendas_processar_webhook, onde o segredo vive no Vault e nunca sai.
// Não registra corpo, e-mail nem headers em log.
import { createClient } from "jsr:@supabase/supabase-js@2";

const MAX = 256 * 1024;
const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});
const r = (status: number, txt: string) =>
  new Response(JSON.stringify({ r: txt }), { status, headers: { "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method !== "POST") return r(405, "metodo");
  const ts = req.headers.get("x-cakto-timestamp") ?? "";
  const sig = req.headers.get("x-cakto-signature") ?? "";
  if (!ts || !sig) return r(401, "rejeitado");
  const len = Number(req.headers.get("content-length") ?? "0");
  if (len > MAX) return r(413, "grande");
  const buf = new Uint8Array(await req.arrayBuffer());
  if (buf.length > MAX) return r(413, "grande");
  let corpo: string;
  try { corpo = new TextDecoder("utf-8", { fatal: true }).decode(buf); } catch { return r(400, "rejeitado"); }

  const { data, error } = await db.rpc("vendas_processar_webhook", { p_corpo: corpo, p_ts: ts, p_assinatura: sig });
  if (error) { console.error("vendas_rpc", error.code); return r(500, "erro"); }
  const res = String(data ?? "");
  // Rejeição não revela o motivo a quem chamou (o motivo fica só no retorno interno).
  if (res.startsWith("rejeitado")) { console.warn("webhook", res); return r(401, "rejeitado"); }
  return r(200, "ok");
});
