// Optional server-only relay. Connect to Emergent's email integration in the final handoff.
// In-memory limits are suitable for one instance; a multi-instance host needs a shared limiter.
const limits = new Map();
export function validateQuestion(body) {
  if (
    !body ||
    typeof body.question !== "string" ||
    body.question.trim().length < 3 ||
    body.question.length > 1000
  )
    return "Question must be 3–1000 characters.";
  if (body.consent !== true) return "Consent is required.";
  if (body.website) return "Submission rejected.";
  if (
    body.replyEmail &&
    (typeof body.replyEmail !== "string" ||
      body.replyEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.replyEmail))
  )
    return "Invalid reply email.";
  return null;
}
export async function handleQuestion(
  req,
  res,
  { env = process.env, fetcher = fetch, clock = Date.now } = {},
) {
  const json = (status, data) => {
    res.writeHead(status, {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    });
    res.end(JSON.stringify(data));
  };
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });
  if (
    env.QUESTIONS_ENABLED !== "true" ||
    !env.QUESTION_WEBHOOK_URL ||
    !env.QUESTION_WEBHOOK_TOKEN ||
    !env.PUBLIC_ORIGIN
  )
    return json(503, { error: "Email delivery is not configured." });
  if (req.headers.origin !== env.PUBLIC_ORIGIN)
    return json(403, { error: "Origin not allowed" });
  if (!(req.headers["content-type"] || "").startsWith("application/json"))
    return json(415, { error: "JSON required" });
  const key = req.socket.remoteAddress || "unknown";
  const now = clock();
  for (const [k, v] of limits) if (now - v.time > 3600000) limits.delete(k);
  const limit = limits.get(key) || { time: now, count: 0 };
  if (limit.count >= 3) return json(429, { error: "Please try again later" });
  let text = "";
  try {
    for await (const chunk of req) {
      text += chunk;
      if (Buffer.byteLength(text) > 8192)
        return json(413, { error: "Request too large" });
    }
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      return json(400, { error: "Invalid JSON" });
    }
    const error = validateQuestion(data);
    if (error) return json(400, { error });
    let endpoint;
    try {
      endpoint = new URL(env.QUESTION_WEBHOOK_URL);
    } catch {
      return json(503, { error: "Delivery configuration invalid" });
    }
    if (endpoint.protocol !== "https:")
      return json(503, { error: "Delivery configuration invalid" });
    limit.count++;
    limits.set(key, limit);
    const r = await fetcher(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.QUESTION_WEBHOOK_TOKEN}`,
      },
      body: JSON.stringify({
        to: env.QUESTION_RECIPIENT || "aryanyatreekmahanta@gmail.com",
        subject: "Question from D’aM City",
        question: data.question.trim(),
        replyEmail: data.replyEmail || null,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!r.ok)
      return json(502, { error: "Email connector did not accept the request" });
    return json(202, { status: "accepted" });
  } catch {
    return json(502, { error: "Delivery could not be confirmed" });
  }
}
