import { useState, useRef, useEffect } from "react";
import { BookOpen, Download, Mail, Plus, X } from "lucide-react";
import {
  diaryText,
  downloadDiary,
  isCloseDiaryInsertion,
  MAX_NOTE_CHARS,
  MAX_TOTAL_CHARS,
} from "./diary";
import type { DiaryNote } from "./diary";
export function Diary({
  notes,
  selectedId,
  select,
  update,
  add,
  close,
  hindi,
}: {
  notes: DiaryNote[];
  selectedId: string | null;
  select: (id: string) => void;
  update: (id: string, text: string) => void;
  add: () => void;
  close: () => void;
  hindi: boolean;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => field.current?.focus({ preventScroll: true }), [selectedId]);
  const note = notes.find((n) => n.id === selectedId),
    total = notes.reduce((n, v) => n + v.text.length, 0);
  return (
    <section className="travel-diary">
      <span className="eyebrow">YOUR TRAVEL DIARY · SAVED ON THIS BROWSER</span>
      <h2>{hindi ? "आपकी सफ़र की डायरी" : "What stayed with you?"}</h2>
      <p>
        {hindi
          ? "Wispr Flow से अपने विचार बोलिए। वापस जाने के लिए अलग से “डायरी बंद करो” कहिए।"
          : "Dictate your impressions with Wispr Flow. Say “Close diary” as a separate phrase to return to the ride."}
      </p>
      <p className="small-note">
        The ride continues while this diary is open. Your note stays attached to
        the memory where you began it. Notes remain in this browser until you
        clear them or choose to email/export them.
      </p>
      <div className="diary-tabs">
        {notes
          .filter((n) => n.text.trim() || n.id === selectedId)
          .map((n, i) => (
            <button
              key={n.id}
              aria-pressed={n.id === selectedId}
              onClick={() => select(n.id)}
            >
              {i + 1}. {n.stopTitle}
            </button>
          ))}
      </div>
      {note && (
        <>
          <label htmlFor="diary-thoughts">
            {note.stopTitle} · {hindi ? "आपके विचार" : "Your thoughts"}
          </label>
          <textarea
            data-voice-focus
            ref={field}
            id="diary-thoughts"
            autoFocus
            value={note.text}
            maxLength={Math.min(
              MAX_NOTE_CHARS,
              MAX_TOTAL_CHARS - total + note.text.length,
            )}
            onChange={(e) => {
              if (isCloseDiaryInsertion(note.text, e.target.value)) {
                close();
                return;
              }
              update(note.id, e.target.value);
            }}
            placeholder={
              hindi
                ? "इस अनुभव के बारे में आपको क्या अच्छा लगा? Wispr Flow से बोलिए…"
                : "What stood out? What would you ask Aryan? Dictate with your Wispr Flow shortcut…"
            }
          />
          <div className="diary-count">
            <span>
              {note.text.length} / {MAX_NOTE_CHARS}
            </span>
            <span>
              {hindi
                ? "अपने आप सेव होता है"
                : "Saved automatically on this browser"}
            </span>
          </div>
        </>
      )}
      <div className="diary-actions">
        <button className="secondary" onClick={add}>
          <Plus size={16} />
          New note for this stop
        </button>
        <button
          className="secondary"
          onClick={() => downloadDiary(notes)}
          disabled={!notes.some((n) => n.text.trim())}
        >
          <Download size={16} />
          Download notes
        </button>
        <button className="primary" onClick={close}>
          <X size={16} />
          {hindi ? "डायरी बंद करो" : "Close diary"}
        </button>
      </div>
      <p className="small-note">
        At the end, you can enter your email and request your complete diary.
        Your notes are never shared with Aryan automatically.
      </p>
    </section>
  );
}
export function DiaryDelivery({ notes }: { notes: DiaryNote[] }) {
  const [recipient, setRecipient] = useState(""),
    [consent, setConsent] = useState(false),
    [status, setStatus] = useState(""),
    [sending, setSending] = useState(false),
    [accepted, setAccepted] = useState(false);
  const filled = notes.filter((n) => n.text.trim()),
    configured = (import.meta as any).env.VITE_DIARY_DELIVERY === "server";
  async function send() {
    if (sending || !consent || !filled.length) return;
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/diary-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientEmail: recipient,
          notes: filled.map((n) => ({ stopTitle: n.stopTitle, text: n.text })),
          consent,
          website: "",
        }),
      });
      if (!response.ok)
        throw Error(
          response.status === 503
            ? "Diary email delivery is not configured yet. Download your notes below."
            : response.status === 429
              ? "Please wait before requesting another diary email."
              : "Delivery could not be confirmed. Your notes are still saved here.",
        );
      const data = await response.json();
      if (data.status !== "accepted")
        throw Error("Delivery could not be confirmed.");
      setStatus(
        "The email provider accepted your diary for delivery. Please check your inbox.",
      );
      setAccepted(true);
    } catch (e) {
      setStatus((e as Error).message);
    } finally {
      setSending(false);
    }
  }
  return (
    <section className="diary-delivery">
      <span className="eyebrow">
        <BookOpen size={14} /> YOUR TAKEAWAYS
      </span>
      <h3>Take your memories with you.</h3>
      <p>
        {filled.length
          ? `${filled.length} personal ${filled.length === 1 ? "note" : "notes"} from the ride. Send them to yourself to remember what you thought of Aryan’s work.`
          : "Your diary is empty. You can still open it and jot down your final impressions."}
      </p>
      {!!filled.length && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send();
          }}
        >
          <label htmlFor="diary-email">Your email address</label>
          <input
            id="diary-email"
            type="email"
            required
            maxLength={254}
            value={recipient}
            onChange={(e) => {
              setRecipient(e.target.value);
              setAccepted(false);
            }}
            placeholder="you@example.com"
          />
          <label className="check-label">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
            />
            Send my notes and email address to the email provider to deliver my
            diary to me. No newsletter or marketing.
          </label>
          {configured ? (
            <button
              className="primary"
              type="submit"
              disabled={!consent || sending || accepted}
            >
              <Mail size={16} />
              {sending
                ? "Sending…"
                : accepted
                  ? "Accepted for delivery"
                  : "Email my diary"}
            </button>
          ) : (
            <>
              <p className="small-note">
                Direct delivery will be enabled when the owner connects the
                email integration. You can download your diary now
                {diaryText(filled).length < 1500
                  ? " or prepare an email draft"
                  : ""}
                .
              </p>
              {consent &&
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient) &&
                diaryText(filled).length < 1500 && (
                  <a
                    className="secondary"
                    href={`mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent("My D’aM City travel diary")}&body=${encodeURIComponent(diaryText(filled))}`}
                  >
                    Open diary email draft <Mail size={16} />
                  </a>
                )}
            </>
          )}
          <p role="status">{status}</p>
        </form>
      )}
      <button
        className="text-button"
        onClick={() => downloadDiary(filled)}
        disabled={!filled.length}
      >
        <Download size={16} />
        Download my complete diary
      </button>
      <small>
        Your diary goes only to the address you enter. Provider acceptance does
        not guarantee inbox arrival.
      </small>
    </section>
  );
}
