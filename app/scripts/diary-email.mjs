// Server-only diary delivery. No visitor notes are logged or stored by this adapter.
const limits = new Map();
export function validateDiary(body) {
  if (!body || body.consent !== true) return "Consent is required.";
  if (body.website) return "Submission rejected.";
  if (
    typeof body.recipientEmail !== "string" ||
    body.recipientEmail.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.recipientEmail)
  )
    return "A valid recipient email is required.";
  if (
    !Array.isArray(body.notes) ||
    body.notes.length < 1 ||
    body.notes.length > 40
  )
    return "Supply 1–40 notes.";
  let total = 0;
  for (const note of body.notes) {
    if (
      !note ||
      typeof note.text !== "string" ||
      !note.text.trim() ||
      note.text.length > 2000 ||
      typeof note.stopTitle !== "string" ||
      note.stopTitle.length > 160
    )
      return "Invalid diary note.";
    total += note.text.length;
  }
  if (total > 20000) return "The diary exceeds 20,000 characters.";
  return null;
}
export async function handleDiaryEmail(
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
    env.DIARY_EMAIL_ENABLED !== "true" ||
    !env.QUESTION_WEBHOOK_URL ||
    !env.QUESTION_WEBHOOK_TOKEN ||
    !env.PUBLIC_ORIGIN
  )
    return json(503, { error: "Diary delivery is not configured." });
  if (req.headers.origin !== env.PUBLIC_ORIGIN)
    return json(403, { error: "Origin not allowed" });
  if (!(req.headers["content-type"] || "").startsWith("application/json"))
    return json(415, { error: "JSON required" });
  const now = clock(),
    ip = "ip:" + (req.socket.remoteAddress || "unknown");
  for (const [k, v] of limits) if (now - v.time >= 3600000) limits.delete(k);
  let raw = "";
  try {
    for await (const chunk of req) {
      raw += chunk;
      if (Buffer.byteLength(raw) > 98304)
        return json(413, { error: "Request too large" });
    }
    let body;
    try {
      body = JSON.parse(raw);
    } catch {
      return json(400, { error: "Invalid JSON" });
    }
    const error = validateDiary(body);
    if (error) return json(400, { error });
    const recipient = body.recipientEmail.trim().toLowerCase(),
      recipientKey = "recipient:" + recipient;
    for (const key of [ip, recipientKey])
      if ((limits.get(key)?.count || 0) >= (key === ip ? 3 : 2))
        return json(429, { error: "Please try again later." });
    const endpoint = new URL(env.QUESTION_WEBHOOK_URL);
    if (endpoint.protocol !== "https:")
      return json(503, { error: "Delivery configuration invalid" });
    for (const key of [ip, recipientKey]) {
      const entry = limits.get(key) || { count: 0, time: now };
      entry.count++;
      limits.set(key, entry);
    }
    const text =
      "My D’aM City travel diary\nAryan Mahanta — a portfolio through my eyes\n\n" +
      body.notes
        .map((n, i) => `${i + 1}. ${n.stopTitle}\n${n.text.trim()}`)
        .join("\n\n") +
      "\n\nThese are your own notes and impressions. You requested this one-time diary email; you have not joined a mailing list.\n";
    const reply = await fetcher(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${env.QUESTION_WEBHOOK_TOKEN}`,
      },
      body: JSON.stringify({
        kind: "visitor-diary",
        to: recipient,
        subject: "My D’aM City travel diary",
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!reply.ok)
      return json(502, { error: "Email connector did not accept the diary" });
    return json(202, { status: "accepted" });
  } catch {
    return json(502, { error: "Delivery could not be confirmed" });
  }
}
