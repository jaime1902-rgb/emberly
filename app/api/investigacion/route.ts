// Recibe el formulario de /investigacion y lo pasa al workflow de n8n
// «Organ-IA · Lead Intelligence + Market Insights» (rama 4), que lo guarda en Supabase.

const N8N_WEBHOOK =
  process.env.N8N_INVESTIGACION_WEBHOOK ??
  "https://vps-1ec39cc0.vps.ovh.net/webhook/organia-investigacion";

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Solicitud no válida" }, { status: 400 });
  }

  const answers = body.answers;
  if (!answers || typeof answers !== "object" || JSON.stringify(answers).length > 50_000) {
    return Response.json({ error: "Respuestas no válidas" }, { status: 400 });
  }
  const t = typeof body.t === "string" && /^[0-9a-f-]{36}$/i.test(body.t) ? body.t : "";
  const username = typeof body.username === "string" ? body.username.trim().slice(0, 100) : "";
  if (!t && !username) return Response.json({ error: "Falta tu usuario de Instagram" }, { status: 400 });

  try {
    const res = await fetch(N8N_WEBHOOK, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ t, username, answers }),
      signal: AbortSignal.timeout(20_000),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data?.ok === false) {
      console.error("investigacion: n8n respondió", res.status, data);
      return Response.json({ error: "No se pudo guardar" }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("investigacion: n8n no disponible", err);
    return Response.json({ error: "No se pudo guardar" }, { status: 502 });
  }
}
