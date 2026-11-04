export async function submitQuestion(
  payload: {
    question: string;
    replyEmail: string;
    consent: boolean;
    website: string;
  },
  fetcher: typeof fetch = fetch,
) {
  const response = await fetcher("/api/questions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok)
    throw new Error(
      response.status === 503
        ? "Email delivery is not configured yet. Please use the email draft option."
        : response.status === 429
          ? "Please wait before sending another question."
          : "Delivery could not be confirmed. Your question is still here; use the email draft option.",
    );
  const data = await response.json();
  if (data.status !== "accepted")
    throw new Error("Delivery could not be confirmed.");
  return data;
}
