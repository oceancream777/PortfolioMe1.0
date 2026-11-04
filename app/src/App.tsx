import { useEffect, useReducer, useRef, useState, lazy, Suspense } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Map,
  Volume2,
  VolumeX,
  BriefcaseBusiness,
  MoveRight,
  ChevronLeft,
  Pause,
  Play,
  Mic,
  X,
  BookOpen,
  Compass,
  Ticket,
  Menu,
  Mail,
  Check,
  RotateCcw,
  Download,
  Send,
  Camera,
  Settings,
  Clock3,
  Search,
  ExternalLink,
} from "lucide-react";
import {
  milestones,
  route,
  groups,
  getMilestone,
  sources,
  links,
  email,
  skills,
} from "./data";
import { initialState, reducer, duration, parseCommand } from "./engine";
import type { RideState } from "./engine";
import type { Milestone } from "./types";
import { Scene, Avatar, Experiment } from "./Scene";
import { faqs, matchFAQ } from "./faq";
import type { FAQ } from "./faq";
import { submitQuestion } from "./question-client";
import { CityAudio } from "./audio";
import { eventEra } from "./era";
import { Diary, DiaryDelivery } from "./TravelDiary";
import { DIARY_KEY, readDiary, MAX_NOTES, MAX_TOTAL_CHARS } from "./diary";
import type { DiaryNote } from "./diary";
import { parseLanguageReply, driverLines } from "./language";
import type { ConversationLanguage } from "./language";
const audio = new CityAudio();
const groupNames: Record<string, string> = {
  business: "Business Junction",
  innovation: "Innovation Square",
  press: "The Press Conference",
  finale: "The road ahead",
};
const storageKey = "dam-city-progress-v2";
function readSave() {
  try {
    const p = JSON.parse(localStorage.getItem(storageKey) || "null");
    return p &&
      Number.isInteger(p.index) &&
      p.index >= 0 &&
      p.index < route.length &&
      Array.isArray(p.visited)
      ? {
          index: p.index,
          stopId:
            typeof p.stopId === "string" && itinerary.includes(p.stopId)
              ? p.stopId
              : "campus",
          visited: p.visited.filter(
            (x: unknown) =>
              typeof x === "string" && (route.includes(x) || !!getMilestone(x)),
          ),
        }
      : null;
  } catch {
    return null;
  }
}
function SafeImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={"image-fallback " + className}>{alt}</div>
  ) : (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
function Dialog({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement;
    ref.current?.showModal();
    const frame = requestAnimationFrame(() =>
      ref.current
        ?.querySelector<HTMLElement>("[data-voice-focus]")
        ?.focus({ preventScroll: true }),
    );
    return () => {
      cancelAnimationFrame(frame);
      ref.current?.close();
      prev?.focus?.();
    };
  }, []);
  return (
    <dialog
      data-panel={title.toLowerCase()}
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-top">
        <span className="eyebrow">D’aM CITY / {title}</span>
        <button
          className="icon-button"
          aria-label="Close dialog"
          onClick={close}
        >
          <X size={20} />
        </button>
      </div>
      <div className="dialog-body">{children}</div>
    </dialog>
  );
}
function Proof({
  m,
  onCollect,
}: {
  m: Milestone;
  onCollect: (id: string) => void;
}) {
  useEffect(() => onCollect(m.id), [m.id]);
  return (
    <article className="proof">
      <span className="eyebrow">
        {m.category} · {m.date}
      </span>
      <h2>{m.title}</h2>
      <p className="lead">{m.summary}</p>
      <p className="role">{m.role}</p>
      <div className="proof-grid">
        <section>
          <h3>The problem</h3>
          <p>{m.problem}</p>
          <h3>My contribution</h3>
          <ul>
            {m.actions.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </section>
        <section>
          <h3>What the sources report</h3>
          <ul>
            {m.outcomes.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="source-note">
            <strong>Context & source differences</strong>
            <p>{m.caveat}</p>
          </div>
        </section>
      </div>
      <div className="tags">
        {m.tools.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <Experiment id={m.id} />
      <h3>Follow the evidence</h3>
      <div className="evidence-links">
        {m.sources.map((s) => (
          <a key={s} href={sources[s].file} target="_blank" rel="noreferrer">
            {sources[s].label}
            <ArrowUpRight size={16} />
          </a>
        ))}
        {m.links?.map((l) => (
          <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
            {l.label}
            <ArrowUpRight size={16} />
          </a>
        ))}
        <a href={`/case-studies/${m.id}.html`} target="_blank" rel="noreferrer">
          Full case study / shareable page <ExternalLink size={16} />
        </a>
      </div>
      {m.photos.length > 0 && (
        <>
          <h3>From the archive</h3>
          <div className="photo-grid">
            {m.photos.map((p) => (
              <a href={"/assets/" + p} key={p} target="_blank" rel="noreferrer">
                <SafeImage
                  src={"/assets/" + p}
                  alt={
                    p.includes("certificate") ||
                    p === "oracle.webp" ||
                    p === "nism.webp"
                      ? "Owner-supplied credential image"
                      : p.startsWith("difc")
                        ? "Owner-supplied DIFC / Tabby memory; role and date not supplied"
                        : `${m.district} — owner-supplied reference photograph`
                  }
                />
              </a>
            ))}
          </div>
        </>
      )}
    </article>
  );
}
function Work({ openProof }: { openProof: (id: string) => void }) {
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All");
  const list = milestones.filter(
    (m) =>
      (filter === "All" || m.category === filter) &&
      `${m.title} ${m.role} ${m.summary} ${m.tools.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="work-view">
      <div className="work-heading">
        <span className="eyebrow">
          ARYAN MAHANTA · ASSAM, INDIA · OPEN TO RELOCATE
        </span>
        <h2>Work, without the detour.</h2>
        <p className="lead">
          Product judgement. Financial depth. Systems that work.
        </p>
        <div className="evidence-links">
          <a href={links.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={16} />
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={16} />
          </a>
          <a href={`mailto:${email}`}>
            Get in touch <Mail size={16} />
          </a>
          <a href="/work.html" target="_blank" rel="noreferrer">
            Accessible text edition <BookOpen size={16} />
          </a>
        </div>
      </div>
      <div className="search-bar">
        <Search size={18} />
        <input
          aria-label="Search work"
          placeholder="Search projects, skills or organisations…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="chips">
        {[
          "All",
          "Product",
          "Finance",
          "AI / ML",
          "Growth",
          "Strategy",
          "Leadership",
        ].map((f) => (
          <button
            key={f}
            className={filter === f ? "selected" : ""}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {list.map((m, i) => (
          <button
            className="work-card"
            key={m.id}
            onClick={() => openProof(m.id)}
          >
            <div className="work-card-top">
              <span className="eyebrow">{m.category}</span>
              <ArrowUpRight size={20} />
            </div>
            <h3>{m.title}</h3>
            <p>{m.summary}</p>
            <span className="work-card-foot">
              {m.date} <span>Read the story →</span>
            </span>
          </button>
        ))}
      </div>
      {!list.length && (
        <p>No matches. Try “Python”, “finance”, or clear the filters.</p>
      )}
      <section className="resume-shelf">
        <h3>Three lenses. The original sources.</h3>
        <p>
          Product, hybrid and consulting resumes are preserved in full.
          Differing dates, titles and claims are attributed inside each story.
        </p>
        <div className="evidence-links">
          {Object.entries(sources)
            .filter(([k]) => k !== "vision")
            .map(([k, s]) => (
              <a key={k} href={s.file} target="_blank" rel="noreferrer">
                {s.label} <Download size={16} />
              </a>
            ))}
          <a href="/sources.html" target="_blank" rel="noreferrer">
            Read all resume text <BookOpen size={16} />
          </a>
        </div>
      </section>
      <h3>Skills & tools across the resumes</h3>
      <div className="skills-grid">
        {Object.entries(skills).map(([k, v]) => (
          <section key={k}>
            <h4>{k}</h4>
            <p>{v.join(" · ")}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
function Press({ openProof }: { openProof: (id: string) => void }) {
  const [q, setQ] = useState(""),
    [answer, setAnswer] = useState<FAQ | null>(null),
    [unknown, setUnknown] = useState(false),
    [consent, setConsent] = useState(false),
    [replyEmail, setReplyEmail] = useState(""),
    [delivery, setDelivery] = useState(""),
    [sending, setSending] = useState(false);
  const serverDelivery =
    (import.meta as any).env.VITE_QUESTION_DELIVERY === "server";
  async function send() {
    if (sending) return;
    setSending(true);
    setDelivery("");
    try {
      await submitQuestion({ question: q, replyEmail, consent, website: "" });
      setDelivery(
        "The email connector accepted your question. A reply is not guaranteed.",
      );
    } catch (e) {
      setDelivery((e as Error).message);
    } finally {
      setSending(false);
    }
  }
  function ask() {
    setConsent(false);
    setDelivery("");
    const a = matchFAQ(q);
    setAnswer(a);
    setUnknown(!a);
  }
  return (
    <div className="press-view">
      <div className="press-intro">
        <div>
          <span className="eyebrow">THE PRESS CONFERENCE</span>
          <h2>
            Good questions.
            <br />
            Grounded answers.
          </h2>
          <p>Ask about the work. Every answer leads back to its source.</p>
        </div>
      </div>
      <form
        className="question-form"
        onSubmit={(e) => {
          e.preventDefault();
          ask();
        }}
      >
        <label htmlFor="question">
          Your question · type or dictate with Wispr Flow
        </label>
        <div className="input-row">
          <input
            id="question"
            data-voice-focus
            autoFocus
            maxLength={1000}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Why not just retry every payment?"
            required
          />
          <button className="primary" type="submit" aria-label="Ask question">
            <ArrowRight size={20} />
          </button>
        </div>
      </form>
      {answer && (
        <section className="answer" aria-live="polite">
          <span className="eyebrow">FROM THE PORTFOLIO SOURCES</span>
          <h3>{answer.q}</h3>
          <p>{answer.a}</p>
          <button
            className="text-button"
            onClick={() => openProof(answer.proof)}
          >
            Open supporting story <ArrowUpRight size={16} />
          </button>
        </section>
      )}
      {unknown && (
        <section className="answer" aria-live="polite">
          <h3>I don’t have a confident sourced answer to that.</h3>
          <p>
            Write your question for Aryan. Choose email below if the answer is
            not in the portfolio sources. Nothing is sent automatically.
          </p>
          {!serverDelivery && (
            <label className="check-label">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
              Include this question in a draft in my email app.
            </label>
          )}
          {!serverDelivery && consent && (
            <a
              className="primary"
              href={`mailto:${email}?subject=${encodeURIComponent("A question from D’aM City")}&body=${encodeURIComponent(q)}`}
            >
              Open email draft <Mail size={16} />
            </a>
          )}
          {serverDelivery && (
            <div className="email-connector-form">
              <label>
                Reply email (optional)
                <input
                  type="email"
                  value={replyEmail}
                  onChange={(e) => setReplyEmail(e.target.value)}
                  maxLength={254}
                />
              </label>
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                />
                I consent to sending this question and reply address to Aryan
                through the configured email provider.
              </label>
              <button
                className="secondary"
                disabled={!consent || sending}
                onClick={send}
              >
                {sending ? "Sending…" : "Send question to Aryan"}
              </button>
              <p role="status">{delivery}</p>
            </div>
          )}
          {serverDelivery && consent && (
            <a
              className="text-button"
              href={`mailto:${email}?subject=${encodeURIComponent("A question from D’aM City")}&body=${encodeURIComponent(q)}`}
            >
              Use my email app instead <Mail size={15} />
            </a>
          )}
          <small>
            {serverDelivery
              ? "The configured provider receives the question and optional reply address only after you consent and send."
              : "Your email app handles delivery. Review the recipient and message, then choose Send there."}
          </small>
        </section>
      )}
      <div className="faq-list">
        {faqs.map((f) => (
          <button
            key={f.q}
            onClick={() => {
              setAnswer(f);
              setUnknown(false);
              setQ(f.q);
            }}
          >
            {f.q}
            <ArrowUpRight size={16} />
          </button>
        ))}
      </div>
      <p className="small-note">
        Curated answers from the supplied resumes and story. Answers are matched
        locally. Audio is never uploaded to this portfolio. Email delivery is
        optional and consent-based.
      </p>
    </div>
  );
}

const Game = lazy(() => import("./Game").then((m) => ({ default: m.Game })));
import { worldStops } from "./world";
const itinerary = [
  "campus",
  "buildathon",
  "case",
  "arena",
  "princeton",
  "japan",
  "bank",
  "growth",
  "loan",
  "merchant",
  "recovery",
  "risk",
  "dubai",
  "convention",
  "credentials",
  "press",
  "finale",
];
export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [panel, setPanel] = useState<string | null>(null),
    [proof, setProof] = useState<string | null>(null),
    [purpose, setPurpose] = useState("exploring"),
    [command, setCommand] = useState(""),
    [voiceLanguage, setVoiceLanguage] = useState("en-IN"),
    [conversationLanguage, setConversationLanguage] =
      useState<ConversationLanguage | null>(null),
    [languageReply, setLanguageReply] = useState(""),
    [languageNotice, setLanguageNotice] = useState(""),
    [notes, setNotes] = useState<DiaryNote[]>(() => {
      try {
        return readDiary(localStorage);
      } catch {
        return [];
      }
    }),
    [selectedNote, setSelectedNote] = useState<string | null>(null),
    [notice, setNotice] = useState("Aao, pura sheher dikhata hoon."),
    [sound, setSound] = useState(true),
    [musicPlaying, setMusicPlaying] = useState(true),
    [musicManual, setMusicManual] = useState(false),
    [reduced, setReduced] = useState(
      () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (navigator as any).connection?.saveData === true,
    ),
    [paused, setPaused] = useState(false),
    [hidden, setHidden] = useState(document.hidden),
    [captions, setCaptions] = useState(true),
    [saved, setSaved] = useState(readSave),
    [collected, setCollected] = useState<string[]>([]),
    [rating, setRating] = useState(0),
    [listening, setListening] = useState(false),
    [ready, setReady] = useState(false),
    [nearby, setNearby] = useState<string | null>(null),
    [current, setCurrent] = useState<string | null>(null),
    [rideMode, setRideMode] = useState<"travelling" | "preview" | "stopped">(
      "travelling",
    ),
    [target, setTarget] = useState<{ id: string; serial: number } | null>(null),
    [tourIndex, setTourIndex] = useState(0),
    [previewLeft, setPreviewLeft] = useState(5),
    [mapOpen, setMapOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null),
    audioUnlocked = useRef(false),
    languageRef = useRef<HTMLInputElement>(null),
    resumeDestination = useRef<string | null>(null),
    recognitionRef = useRef<any>(null),
    nextLock = useRef({ time: 0, id: "" }),
    previewEnd = useRef(0),
    lastMemory = useRef<{ id: string; time: number } | null>(null),
    returnStop = useRef(false),
    pauseStart = useRef<number | null>(null);
  const now = () => performance.now();
  const event = (
    type: Parameters<typeof reducer>[1]["type"],
    extra: Partial<Parameters<typeof reducer>[1]> = {},
  ) => dispatch({ type, now: now(), ...extra });
  const active = ["driving", "stopped", "finale"].includes(state.phase),
    inRide = active && state.phase !== "finale",
    m = getMilestone(current || ""),
    id = current || "campus";
  const hindi = conversationLanguage === "hi";
  const say = (en: string, hi: string) => (hindi ? hi : en);
  const collect = (id: string) =>
    setCollected((c) => (c.includes(id) ? c : [...c, id]));
  function newDiaryNote() {
    if (
      notes.filter((n) => n.text.trim()).length >= MAX_NOTES ||
      notes.reduce((n, v) => n + v.text.length, 0) >= MAX_TOTAL_CHARS
    ) {
      setNotice("Your diary is full. Download it or edit an existing note.");
      return;
    }
    const stopId = current || target?.id || "gate";
    const note = {
      id: crypto.randomUUID(),
      stopId,
      stopTitle:
        worldStops.find((s) => s.id === stopId)?.name || "First impressions",
      text: "",
      createdAt: new Date().toISOString(),
    };
    setNotes((old) => [...old.filter((n) => n.text.trim()), note]);
    setSelectedNote(note.id);
  }
  function openDiary() {
    if (!selectedNote || !notes.some((n) => n.id === selectedNote))
      newDiaryNote();
    setPanel("diary");
  }
  function updateDiaryNote(id: string, text: string) {
    setNotes((old) => old.map((n) => (n.id === id ? { ...n, text } : n)));
  }
  useEffect(() => {
    try {
      localStorage.setItem(DIARY_KEY, JSON.stringify(notes));
    } catch {
      setNotice(
        "This browser could not save your diary. Download a copy before leaving.",
      );
    }
  }, [notes]);
  function openProof(id: string) {
    setProof(id);
    setPanel("proof");
    history.replaceState(null, "", `#story/${id}`);
  }
  function closePanel() {
    setPanel(null);
    setProof(null);
    history.replaceState(null, "", location.pathname);
  }
  function travel(dest: string) {
    setCurrent(null);
    setRideMode("travelling");
    setTarget({ id: dest, serial: Date.now() });
    setTourIndex(itinerary.indexOf(dest as any));
    setNotice(
      say(
        `Next stop: ${worldStops.find((s) => s.id === dest)?.name}. Sit back and enjoy the ride.`,
        `अगला पड़ाव: ${worldStops.find((s) => s.id === dest)?.name}। आराम से बैठिए, यादों की सैर करते हैं।`,
      ),
    );
    if (!active) event("JUMP", { index: 0 });
    if (panel !== "diary") closePanel();
    setPaused(false);
  }
  function jump(dest: string) {
    if (dest === "innovation") dest = "loan";
    if (dest === "business") dest = "bank";
    travel(dest);
  }
  function arrive(dest: string) {
    setCurrent(dest);
    setRideMode(returnStop.current ? "stopped" : "preview");
    returnStop.current = false;
    pauseStart.current = null;
    previewEnd.current = now() + 5000;
    setPreviewLeft(5);
    const group = Object.keys(groups).find((g) => groups[g].includes(dest));
    const index = route.indexOf(group || dest);
    if (index >= 0) {
      event("JUMP", { index });
      if (group) event("BRANCH", { branch: dest });
    }
    if (dest === "finale") {
      setRideMode("stopped");
      if (panel !== "diary") setPanel(null);
    } else if (dest === "press") {
      setRideMode("stopped");
      if (panel !== "diary") setPanel("press");
      setNotice(
        say(
          "Welcome to the press conference. The floor is yours.",
          "प्रेस कॉन्फ़्रेंस में आपका स्वागत है। अब आपके सवालों की बारी है।",
        ),
      );
    } else {
      setNotice(
        say(
          "A memory up ahead. Say “Stop here” to stay, or “Skip this event” to move on.",
          "सामने एक याद है। ठहरने के लिए ‘रुको भैया’, आगे जाने के लिए ‘चलो भैया’ कहिए।",
        ),
      );
    }
  }
  function next() {
    const time = now(),
      key = current || target?.id || "";
    if (time - nextLock.current.time < 650 && nextLock.current.id === key)
      return;
    nextLock.current = { time, id: key };
    if (current) lastMemory.current = { id: current, time };
    if (panel !== "diary") closePanel();
    const i = current ? itinerary.indexOf(current as any) : tourIndex;
    travel(itinerary[Math.min(i + 1, itinerary.length - 1)]);
  }
  function stop() {
    if (current) {
      setRideMode("stopped");
      setNotice(
        say(
          "Let’s stop here. Say Continue whenever you are ready.",
          "यहीं रुकते हैं। तैयार हों तो ‘चलो भैया’ कहिए।",
        ),
      );
      collect(current);
    } else if (lastMemory.current && now() - lastMemory.current.time < 1200) {
      returnStop.current = true;
      travel(lastMemory.current.id);
      collect(lastMemory.current.id);
    } else {
      setPaused(true);
      setNotice(
        say(
          "Ride paused. Say “Continue” to resume the journey.",
          "सफ़र रुका है। आगे बढ़ने के लिए ‘चलो भैया’ कहिए।",
        ),
      );
    }
  }
  function board() {
    if (!conversationLanguage) return;
    unlockMusic();
    event("BOARD");
    travel(resumeDestination.current || "campus");
    resumeDestination.current = null;
  }
  function chooseLanguage(raw: string) {
    const choice = parseLanguageReply(raw);
    if (!choice) {
      setLanguageNotice(
        "Please say “English” or “Hindi”. कृपया “English” या “हिंदी” कहिए।",
      );
      return;
    }
    setConversationLanguage(choice);
    setVoiceLanguage(choice === "hi" ? "hi-IN" : "en-IN");
    setLanguageReply("");
    setLanguageNotice(
      choice === "hi"
        ? "बिलकुल! हिंदी में बात करेंगे। चलिए, सफ़र शुरू करते हैं।"
        : "Perfect! We’ll speak English. Hop in—let’s begin.",
    );
  }
  useEffect(() => {
    if (
      state.phase !== "arrival" ||
      conversationLanguage ||
      !parseLanguageReply(languageReply)
    )
      return;
    const timer = setTimeout(() => chooseLanguage(languageReply), 650);
    return () => clearTimeout(timer);
  }, [languageReply, state.phase, conversationLanguage]);
  useEffect(() => {
    if (state.phase !== "arrival" || hidden || panel) return;
    if (!conversationLanguage) {
      languageRef.current?.focus();
      return;
    }
    const timer = setTimeout(board, 1600);
    return () => clearTimeout(timer);
  }, [state.phase, conversationLanguage, hidden, panel]);
  useEffect(() => {
    const onHash = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      if (hash === "work") setPanel("work");
      else if (hash === "contact") setPanel("contact");
      else if (hash === "map") setPanel("map");
      else if (hash.startsWith("story/") && getMilestone(hash.slice(6))) {
        setProof(hash.slice(6));
        setPanel("proof");
      } else if (!hash) {
        setPanel(null);
        setProof(null);
      }
    };
    onHash();
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  useEffect(() => {
    const fn = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", fn);
    return () => document.removeEventListener("visibilitychange", fn);
  }, []);
  useEffect(() => {
    if (state.phase === "booking") {
      const t = setTimeout(() => event("ACCEPT"), 1800);
      return () => clearTimeout(t);
    }
  }, [state.phase]);
  useEffect(() => {
    if (rideMode !== "preview" || reduced) return;
    const blocked = paused || hidden || (!!panel && panel !== "diary");
    if (blocked) {
      if (pauseStart.current === null) pauseStart.current = now();
      return;
    }
    if (pauseStart.current !== null) {
      previewEnd.current += now() - pauseStart.current;
      pauseStart.current = null;
    }
    const t = setInterval(() => {
      const left = previewEnd.current - now();
      setPreviewLeft(Math.max(0, Math.ceil(left / 1000)));
      if (left <= 0) next();
    }, 100);
    return () => clearInterval(t);
  }, [rideMode, paused, hidden, panel, current, reduced]);
  useEffect(() => {
    if (inRide) {
      const value = {
        index: state.index,
        stopId: current || target?.id || "campus",
        visited: [...new Set([...state.visited, ...collected])],
      };
      try {
        localStorage.setItem(storageKey, JSON.stringify(value));
        setSaved(value);
      } catch {}
    }
  }, [state.index, state.visited, collected, inRide, current, target]);
  const musicAudible =
    sound &&
    musicPlaying &&
    !hidden &&
    !paused &&
    ((inRide && rideMode !== "stopped") || musicManual);
  function unlockMusic() {
    audioUnlocked.current = true;
    void audio
      .unlock()
      .catch(() =>
        setNotice("Use Play to enable the original city soundtrack."),
      );
  }
  useEffect(() => {
    if (audioUnlocked.current && musicAudible)
      void audio.start().catch(() => {
        setMusicPlaying(false);
        setNotice("Use Play to enable the original city soundtrack.");
      });
    else audio.stop();
    return () => audio.stop();
  }, [musicAudible]);
  useEffect(() => () => recognitionRef.current?.abort(), []);
  function submitCommand(raw: string) {
    const c = parseCommand(raw);
    if (c === "diaryOpen") {
      setCommand("");
      openDiary();
      return;
    }
    if (c === "diaryClose") {
      setCommand("");
      if (panel === "diary") closePanel();
      return;
    }
    if (c !== "stop" && c !== "next") {
      setNotice(
        "Say “Stop here” or “Pause” to stop; “Continue” or “Skip this event” to move on. Say Open diary to jot down thoughts, or Close diary to return. Ruko / Chalo also work.",
      );
      return;
    }
    setCommand("");
    if (c === "stop") stop();
    else if (paused) {
      setPaused(false);
      setNotice(
        say("Let’s go. Continuing the ride.", "चलो! सफ़र आगे बढ़ाते हैं।"),
      );
    } else next();
    inputRef.current?.focus();
  }
  useEffect(() => {
    if (
      !active ||
      hidden ||
      panel ||
      !["stop", "next", "diaryOpen", "diaryClose"].includes(
        parseCommand(command) || "",
      )
    )
      return;
    const timer = setTimeout(() => submitCommand(command), 650);
    return () => clearTimeout(timer);
  }, [command, active, hidden, panel]);
  useEffect(() => {
    if (inRide && !panel && !hidden) {
      const frame = requestAnimationFrame(() =>
        inputRef.current?.focus({ preventScroll: true }),
      );
      return () => cancelAnimationFrame(frame);
    }
  }, [inRide, panel, hidden]);
  function nativeMic() {
    if (listening) {
      recognitionRef.current?.abort();
      setListening(false);
      return;
    }
    const SR =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    if (!SR) {
      setNotice(
        "Browser dictation is unavailable. Use Wispr Flow in the command field or type.",
      );
      inputRef.current?.focus();
      return;
    }
    const r = new SR();
    recognitionRef.current = r;
    r.lang = voiceLanguage;
    r.continuous = false;
    r.interimResults = false;
    r.onstart = () => setListening(true);
    r.onend = () => setListening(false);
    r.onerror = () => {
      setListening(false);
      setNotice(
        "Dictation did not complete. Text and Wispr Flow input remain available.",
      );
    };
    r.onresult = (e: any) => {
      setCommand(e.results[0][0].transcript);
      setNotice(
        "Exact Stop / Continue phrases run after a short pause; Go is also available.",
      );
      inputRef.current?.focus();
    };
    try {
      r.start();
    } catch {
      setListening(false);
      setNotice("Microphone could not start. Text controls are ready.");
    }
  }
  function postcard() {
    const names = milestones
      .filter((m) => collected.includes(m.id))
      .map((m) => m.district);
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 780;
    const c = canvas.getContext("2d");
    if (!c) return;
    c.fillStyle = "#f7f4ed";
    c.fillRect(0, 0, 1200, 780);
    c.fillStyle = "#1f5e51";
    c.fillRect(50, 50, 1100, 680);
    c.fillStyle = "#f7efda";
    c.font = "bold 72px Georgia";
    c.fillText("D’aM City", 100, 170);
    c.font = "28px sans-serif";
    c.fillText("A little ride. A bigger story.", 100, 230);
    c.font = "22px sans-serif";
    names
      .slice(0, 11)
      .forEach((name, i) =>
        c.fillText("↗ " + name, 100 + (i > 5 ? 520 : 0), 310 + (i % 6) * 48),
      );
    c.font = "20px sans-serif";
    c.fillText("Aryan Mahanta · Under permanent construction", 100, 680);
    const a = document.createElement("a");
    a.download = "dam-city-postcard.png";
    a.href = canvas.toDataURL();
    a.click();
  }
  const commandBar = (
    <form
      className="command-box"
      onSubmit={(e) => {
        e.preventDefault();
        submitCommand(command);
      }}
    >
      <button
        type="button"
        className="icon-button"
        aria-label="Wispr Flow and voice help"
        onClick={() => setPanel("voice")}
      >
        <Mic size={18} />
      </button>
      <input
        ref={inputRef}
        aria-label="Command the driver"
        value={command}
        onChange={(e) => setCommand(e.target.value)}
        placeholder={say(
          "Say “Stop here”, “Continue” or “Open diary”…",
          "कहिए ‘रुको भैया’, ‘चलो भैया’ या ‘डायरी खोलो’…",
        )}
        maxLength={200}
      />
      <button type="submit" aria-label="Send command">
        Go <ArrowRight size={15} />
      </button>
    </form>
  );
  return (
    <div
      className={`game-app ${reduced ? "reduced-motion" : ""} ${paused || hidden || (panel && panel !== "press" && panel !== "diary") ? "motion-paused" : ""}`}
    >
      <a className="skip-link" href="/work.html">
        Skip to accessible portfolio
      </a>
      <Suspense
        fallback={
          <div className="world-loading">
            Building the view… <a href="/work.html">Open the work</a>
          </div>
        }
      >
        <Game
          active={active}
          paused={
            paused ||
            hidden ||
            (!!panel && panel !== "press" && panel !== "diary") ||
            state.phase === "finale"
          }
          reduced={reduced}
          target={target}
          focusStop={current}
          preview={rideMode === "preview"}
          onNearby={setNearby}
          onVisit={arrive}
          onReady={() => setReady(true)}
        />
      </Suspense>
      <header className="game-topbar">
        <button
          className="game-logo"
          onClick={() => {
            setPanel("about");
          }}
        >
          <span className="brand-mark">
            d<span>’</span>
          </span>
          <span>
            D’aM CITY<small>UNDER PERMANENT CONSTRUCTION</small>
          </span>
        </button>
        <nav aria-label="Main navigation">
          <button onClick={() => setPanel("map")} aria-label="City map">
            <Map size={17} />
            <span>Map</span>
          </button>
          <button onClick={() => setPanel("work")} aria-label="Actual work">
            <BriefcaseBusiness size={17} />
            <span>Work</span>
          </button>
          <button
            onClick={() => setPanel("contact")}
            aria-label="Contact Aryan"
          >
            <Mail size={17} />
            <span>Contact</span>
          </button>
          <button
            aria-label={musicAudible ? "Pause music" : "Play music"}
            title="City After Dark · original 90s-inspired synthwave"
            onClick={() => {
              unlockMusic();
              if (musicAudible) setMusicPlaying(false);
              else {
                setMusicPlaying(true);
                setMusicManual(true);
              }
            }}
          >
            {musicAudible ? <Pause size={18} /> : <Play size={18} />}
            <span>{musicAudible ? "Pause" : "Play"}</span>
          </button>
          <button
            aria-label={sound ? "Mute sound" : "Enable original music"}
            onClick={() => {
              unlockMusic();
              setSound((s) => !s);
            }}
          >
            {sound ? <Volume2 size={18} /> : <VolumeX size={18} />}
          </button>
          <button
            aria-label="Accessibility and settings"
            onClick={() => setPanel("settings")}
          >
            <Settings size={18} />
          </button>
        </nav>
      </header>
      {state.phase === "gate" && (
        <section className="checkpoint">
          <span className="checkpoint-stamp">CITY CHECKPOINT / 01</span>
          <h1>
            Welcome to
            <br />
            <em>D’aM City.</em>
          </h1>
          <p>
            A city of turning points.
            <br />A ride through my story.
            <br />A seat with your name on it.
          </p>
          <div className="gate-dialogue">
            <span>THE GATE OFFICER</span>
            <p>“First time here? You’ll need a driver.”</p>
          </div>
          <div className="purpose-game" aria-label="Purpose of visit">
            {[
              ["recruiting", "Recruiting"],
              ["exploring", "Exploring"],
              ["collaborating", "Collaborating"],
            ].map(([v, l]) => (
              <button
                key={v}
                aria-pressed={purpose === v}
                className={purpose === v ? "selected" : ""}
                onClick={() => setPurpose(v)}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            className="primary book-game"
            onClick={() => {
              unlockMusic();
              event("BOOK");
            }}
          >
            Book the ride <ArrowRight size={20} />
          </button>
          <button className="text-button" onClick={() => setPanel("work")}>
            Here for the work? Take the shortcut <ArrowUpRight size={15} />
          </button>
          {saved && (
            <button
              className="text-button"
              onClick={() => {
                setCollected(saved.visited);
                resumeDestination.current = saved.stopId;
                unlockMusic();
                event("BOOK");
              }}
            >
              Resume your previous visit <ArrowRight size={14} />
            </button>
          )}
          <small>FICTIONAL RIDE · NO FARE · NO SIGNUP</small>
        </section>
      )}
      {(state.phase === "booking" || state.phase === "arrival") && (
        <section className="game-booking">
          <img
            src="/assets/driver.webp"
            alt="Aryan arrives in his original motorcycle-sidecar"
          />
          <span className="eyebrow">D’aM CITY EXPRESS</span>
          <h2>
            {state.phase === "booking"
              ? "Finding your driver…"
              : "Aryan has arrived."}
          </h2>
          <p>
            {state.phase === "booking"
              ? "One driver declined. Apparently, the whole city was too far."
              : "“Hi, I’m Aryan. Welcome to my city!”"}
          </p>
          {state.phase === "arrival" && (
            <div
              className="language-dialogue"
              role="region"
              aria-label="Aryan asks your language preference"
            >
              <span className="eyebrow">ARYAN · YOUR DRIVER</span>
              <p>
                “Before we begin, are you more comfortable conversing in English
                or Hindi?”
                <br />
                <span lang="hi">
                  “शुरू करने से पहले—आप English में बात करना चाहेंगे या हिंदी
                  में?”
                </span>
              </p>
              {!conversationLanguage && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    chooseLanguage(languageReply);
                  }}
                >
                  <label htmlFor="language-reply">Reply using Wispr Flow</label>
                  <div className="input-row">
                    <input
                      id="language-reply"
                      ref={languageRef}
                      value={languageReply}
                      onChange={(e) => setLanguageReply(e.target.value)}
                      placeholder="Say English or Hindi…"
                      maxLength={150}
                      autoComplete="off"
                    />
                    <button
                      className="secondary"
                      aria-label="Confirm language"
                      type="submit"
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <small>
                    This field is ready. Use your Wispr Flow shortcut and say
                    your preference. During the ride, say “Open diary” to
                    dictate notes and “Close diary” to return.
                  </small>
                </form>
              )}
              <p role="status" className="language-status">
                {languageNotice}
              </p>
            </div>
          )}
          <button
            className="primary"
            disabled={state.phase === "arrival" && !conversationLanguage}
            onClick={() =>
              state.phase === "booking" ? event("ACCEPT") : board()
            }
          >
            {state.phase === "booking" ? "Skip to pickup" : "Hop in"}{" "}
            <ArrowRight size={18} />
          </button>
          <small>
            You’re the passenger. Aryan drives. Stop or skip any memory.
          </small>
        </section>
      )}
      {inRide && reduced && (
        <button className="enable-memories" onClick={() => setReduced(false)}>
          Reduced motion is on · Enable animated memories
        </button>
      )}
      {inRide && (
        <>
          <div className="journey-chip">
            <span className="tiny-dot" />
            <span>
              {rideMode === "travelling"
                ? "ON THE WAY TO"
                : rideMode === "preview"
                  ? "A MEMORY OUTSIDE YOUR WINDOW"
                  : "PULLED OVER · TAKE YOUR TIME"}
              <strong>
                {worldStops.find((s) => s.id === (current || target?.id))
                  ?.name || "Campus Boulevard"}
              </strong>
            </span>
            <span className="journey-number">
              {String(tourIndex + 1).padStart(2, "0")}
              <small> / {itinerary.length}</small>
            </span>
          </div>
          {current === "press" && !panel && (
            <aside className="moment-popup">
              <span className="eyebrow">THE PRESS CONFERENCE</span>
              <h2>The floor is yours.</h2>
              <button className="primary" onClick={() => setPanel("press")}>
                Ask Aryan <Mic size={16} />
              </button>
            </aside>
          )}
          {(rideMode === "preview" || rideMode === "stopped") && m && (
            <aside
              key={`${current}-${rideMode}`}
              className={`moment-popup ${rideMode}`}
            >
              <span className="eyebrow">
                {m.category} ·{" "}
                {rideMode === "preview"
                  ? reduced
                    ? "AT YOUR PACE"
                    : `${previewLeft}s GLIMPSE`
                  : "15s LIVING MEMORY"}
              </span>
              <div className="event-year">{eventEra(m.id)}</div>
              <h2>{m.title}</h2>
              <p>{m.summary}</p>
              {rideMode === "stopped" && (
                <>
                  <div className="moment-beat">
                    <span>{m.beats[0]}</span>
                    <span>{m.beats[1]}</span>
                    <span>{m.beats[2]}</span>
                  </div>
                  <button className="secondary" onClick={() => openProof(m.id)}>
                    Explore the evidence <ArrowUpRight size={17} />
                  </button>
                </>
              )}
              <span className="moment-tag">
                STYLISED DRAMATIZATION · SOURCE-BACKED STORY
              </span>
            </aside>
          )}
          {captions && (
            <div className="driver-caption">
              <span>ARYAN</span>
              <p>
                {rideMode === "stopped" && m
                  ? driverLines[m.id]?.[hindi ? "hi" : "en"] || m.quote
                  : notice}
              </p>
            </div>
          )}
          <div className="passenger-console">
            <button className="console-stop" onClick={stop}>
              <MapPin size={19} />
              <span>
                {say("Stop here", "रुको भैया")}
                <small>
                  {say("Stay with this memory", "इस याद को करीब से देखिए")}
                </small>
              </span>
            </button>
            {commandBar}
            <button
              className="console-go"
              onClick={() => (paused ? setPaused(false) : next())}
            >
              <span>
                {say("Continue", "चलो भैया")}
                <small>{say("Continue the journey", "सफ़र आगे बढ़ाएँ")}</small>
              </span>
              <ArrowRight size={20} />
            </button>
          </div>
          <button className="diary-pocket" onClick={openDiary}>
            <BookOpen size={17} />
            <span>
              {hindi ? "मेरी डायरी" : "My travel diary"}
              <small>
                {notes.filter((n) => n.text.trim()).length} notes ·{" "}
                {hindi ? "कहिए ‘डायरी खोलो’" : "say Open diary"}
              </small>
            </span>
          </button>
          <div className="game-bottom-meta">
            <button onClick={() => setPaused((p) => !p)}>
              {paused ? <Play size={13} /> : <Pause size={13} />}{" "}
              {paused ? "Resume" : "Pause ride"}
            </button>
            <button onClick={() => setPanel("mirror")}>
              <Camera size={13} /> Rear-view memories
            </button>
            <button onClick={() => setPanel("bag")}>
              <BookOpen size={13} /> Discoveries {collected.length}
            </button>
            <span>PASSENGER POV · {ready ? "LIVE 3D" : "LOADING CITY"}</span>
          </div>
        </>
      )}
      {state.phase === "finale" && (
        <section className="game-finale">
          <div>
            <span className="eyebrow">THE ROAD AHEAD</span>
            <h1>Where next?</h1>
            <p>“Pata nahi bhai. Abhi bana raha hoon.”</p>
            <button className="primary" onClick={() => setPanel("contact")}>
              Build the next district together <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="receipt">
            <span className="receipt-icon">
              <Check size={25} />
            </span>
            <span className="eyebrow">SUCCESSFULLY IMAGINARY</span>
            <h2>Thanks for the ride.</h2>
            <div className="receipt-line">
              <span>Your fare</span>
              <strong>₹0.00</strong>
            </div>
            <p>Fictional receipt. No payment or transaction.</p>
            <button className="secondary" onClick={postcard}>
              <Download size={16} /> Save your postcard
            </button>
            <button className="text-button" onClick={openDiary}>
              <BookOpen size={16} />
              Open my travel diary
            </button>
            <DiaryDelivery notes={notes} />
            <div className="rating">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  aria-label={`Rate ${n} stars`}
                  aria-pressed={rating === n}
                  onClick={() => setRating(n)}
                >
                  {n <= rating ? "★" : "☆"}
                </button>
              ))}
            </div>
            <small>
              {rating
                ? "Thanks! This rating stays in your visit."
                : "Rate the ride, just between us."}
            </small>
            <button className="text-button" onClick={() => travel("campus")}>
              Ride again <RotateCcw size={15} />
            </button>
          </div>
        </section>
      )}
      {panel && (
        <Dialog
          title={panel === "proof" ? "THE EVIDENCE" : panel.toUpperCase()}
          close={closePanel}
        >
          {panel === "proof" && proof && getMilestone(proof) ? (
            <Proof m={getMilestone(proof)!} onCollect={collect} />
          ) : panel === "diary" ? (
            <Diary
              notes={notes}
              selectedId={selectedNote}
              select={setSelectedNote}
              update={updateDiaryNote}
              add={newDiaryNote}
              close={closePanel}
              hindi={hindi}
            />
          ) : panel === "work" ? (
            <Work openProof={openProof} />
          ) : panel === "press" ? (
            <Press openProof={openProof} />
          ) : panel === "map" || panel === "mirror" || panel === "bag" ? (
            <div>
              <span className="eyebrow">
                A PREDETERMINED ROUTE · EXPLORE THE STORIES
              </span>
              <h2>
                {panel === "map"
                  ? "Your memory-lane itinerary."
                  : panel === "mirror"
                    ? "A look in the rear-view."
                    : "Your discoveries."}
              </h2>
              <p>
                {panel === "bag"
                  ? "Stories you opened during this visit. No account or completion score."
                  : "The route is a narrative memory map. Resume dates and differences live inside the evidence cards."}
              </p>
              <div className="map-list">
                {milestones
                  .filter((mm) =>
                    panel === "bag"
                      ? collected.includes(mm.id)
                      : panel === "mirror"
                        ? state.visited.includes(mm.id) ||
                          collected.includes(mm.id) ||
                          Object.entries(groups).some(
                            ([g, ids]) =>
                              state.visited.includes(g) && ids.includes(mm.id),
                          )
                        : true,
                  )
                  .map((mm, i) => (
                    <div className="map-row" key={mm.id}>
                      <span className="map-number">
                        {String(milestones.indexOf(mm) + 1).padStart(2, "0")}
                      </span>
                      <button onClick={() => openProof(mm.id)}>
                        <strong>{mm.district}</strong>
                        <small>{mm.title}</small>
                      </button>
                      <button
                        className="icon-button"
                        aria-label={`Evidence for ${mm.title}`}
                        onClick={() => openProof(mm.id)}
                      >
                        <BookOpen size={18} />
                      </button>
                    </div>
                  ))}
              </div>
              {panel !== "map" && (
                <button className="secondary" onClick={() => setPanel("map")}>
                  Open the whole city <Map size={16} />
                </button>
              )}
              <div className="hero-actions">
                <p className="small-note">
                  The press conference follows the final memory. Close this
                  panel to return to your seat.
                </p>
              </div>
            </div>
          ) : panel === "contact" ? (
            <div className="contact-view">
              <span className="eyebrow">THE NEXT GOOD CONVERSATION</span>
              <h2>
                Want to build the
                <br />
                next district together?
              </h2>
              <p className="lead">
                Product, finance, applied AI—or an interesting problem that
                needs all three.
              </p>
              <a className="primary" href={`mailto:${email}`}>
                Email Aryan <Mail size={18} />
              </a>
              <p>
                <a href={`mailto:${email}`}>{email}</a>
              </p>
              <div className="evidence-links">
                <a href={links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={16} />
                </a>
                <a href={links.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={16} />
                </a>
                <a href="tel:+919365604400">+91 9365604400</a>
              </div>
              <p>Assam, India · Open to relocate</p>
              <p className="small-note">
                Email opens your mail app. Nothing is sent by this website.
              </p>
            </div>
          ) : panel === "voice" ? (
            <div>
              <h2>Your voice. Your pace.</h2>
              <p>
                Already use Wispr Flow? Sign in to the Flow app, focus “Command
                the driver”, dictate with your configured shortcut. An exact
                “Stop here”, “Pause”, “Continue” or “Skip this event” phrase
                runs after a short pause. Go is also available.
              </p>
              <p>
                You choose English or Hindi when Aryan meets you. English is the
                initial default. Set the same preferred dictation language in
                your Flow app; Hindi and Hinglish ride phrases remain supported.
                There is no website account connection required for text
                dictation. The Flow meeting-notes connector is a different
                feature.
              </p>
              <div className="chips">
                {[
                  "Stop here",
                  "Pause",
                  "Continue",
                  "Skip this event",
                  "Open diary",
                  "Close diary",
                  "इधर रुक जा भैया",
                  "चलो भैया",
                  "Ruko bhaiya",
                  "Chalo bhaiya",
                ].map((c) => (
                  <button
                    key={c}
                    onClick={() => {
                      closePanel();
                      setCommand(c);
                      setTimeout(() => inputRef.current?.focus(), 0);
                    }}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <a
                className="text-button"
                href="https://docs.wisprflow.ai/articles/6409258247-flow-bubble-requirements"
                target="_blank"
                rel="noreferrer"
              >
                Wispr Flow dictation setup <ArrowUpRight size={16} />
              </a>
              <hr />
              <h3>Optional browser dictation</h3>
              <label className="voice-language">
                Dictation language{" "}
                <select
                  value={voiceLanguage}
                  onChange={(e) => setVoiceLanguage(e.target.value)}
                >
                  <option value="en-IN">English (default)</option>
                  <option value="hi-IN">Hindi</option>
                </select>
              </label>
              <p>
                Where supported, your browser may send audio to its speech
                provider. Nothing is uploaded to this site. Permission is
                requested only when you choose the button below. Exact ride
                phrases run automatically after a short pause; other speech
                never controls the bike.
              </p>
              <button
                className="secondary"
                onClick={() => {
                  closePanel();
                  nativeMic();
                }}
              >
                {listening ? "Cancel microphone" : "Use browser microphone"}{" "}
                <Mic size={17} />
              </button>
            </div>
          ) : panel === "settings" ? (
            <div>
              <h2>Make yourself comfortable.</h2>
              <div className="settings-list">
                <label>
                  <span>
                    Reduced motion
                    <small>Static scenes. Advance at your own pace.</small>
                  </span>
                  <input
                    type="checkbox"
                    checked={reduced}
                    onChange={(e) => setReduced(e.target.checked)}
                  />
                </label>
                <label>
                  <span>
                    Story captions
                    <small>Keep the driver’s written dialogue visible.</small>
                  </span>
                  <input
                    type="checkbox"
                    checked={captions}
                    onChange={(e) => setCaptions(e.target.checked)}
                  />
                </label>
                <label>
                  <span>
                    Original background music
                    <small>A quiet, locally synthesised theme.</small>
                  </span>
                  <input
                    type="checkbox"
                    checked={sound}
                    onChange={(e) => setSound(e.target.checked)}
                  />
                </label>
              </div>
              <button
                className="secondary"
                onClick={() => {
                  try {
                    localStorage.removeItem(storageKey);
                  } catch {}
                  setSaved(null);
                  setCollected([]);
                  event("RESET");
                  setNotice("Local progress cleared.");
                  closePanel();
                }}
              >
                Clear saved visit <RotateCcw size={16} />
              </button>
              <button
                className="secondary"
                onClick={() => {
                  setNotes([]);
                  setSelectedNote(null);
                  try {
                    localStorage.removeItem(DIARY_KEY);
                  } catch {}
                }}
              >
                Clear my diary <BookOpen size={16} />
              </button>
              <p className="small-note">
                Route progress and personal diary notes are saved in this
                browser. Press-conference questions, microphone audio, ratings
                and email drafts are not stored by this site.
              </p>
            </div>
          ) : (
            <div>
              <span className="eyebrow">THE CITY OF ARYAN MAHANTA</span>
              <h2>Every road has a story.</h2>
              <p className="lead">
                D’aM City is a fictional memory map—a way to explore the many
                sides of Aryan’s professional journey.
              </p>
              <p>
                Original avatars and animated scenes are stylised
                dramatizations, not historical recordings. Real organisations
                are described as they appear in the supplied resumes, without
                implying endorsement.
              </p>
              <h3>The evidence comes with context</h3>
              <p>
                All three resume versions are retained. Conflicting dates, roles
                and placements are shown with source labels. Metrics are
                resume-reported; simulations and projections are explicitly
                distinguished from achieved outcomes.
              </p>
              <h3>Privacy, in plain language</h3>
              <p>
                No login, analytics, tracking cookies, payment processing or
                visitor database. Route progress and personal diary notes stay
                in local storage and can be cleared in Settings. At the end,
                diary delivery sends your notes only to the address you enter,
                after explicit consent. Wispr Flow processes dictation under its
                own policies. Optional browser dictation uses your browser’s
                speech service. The portfolio receives text only.
              </p>
              <p>
                For unanswered questions, the default opens an email draft. If
                the owner enables the email connector, a consent form allows
                delivery through that provider. Nothing is sent automatically.
                Source photos may include other people; the accompanying
                animation uses fictional composites.
              </p>
              <div className="evidence-links">
                <a href="/sources.html" target="_blank" rel="noreferrer">
                  Full source library <BookOpen size={16} />
                </a>
                <a href="/story.html" target="_blank" rel="noreferrer">
                  Story & source notes <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          )}
          {inRide && (
            <div className="dialog-ride-actions">
              <button className="secondary" onClick={closePanel}>
                Back to the ride
              </button>
              <button className="primary" onClick={next}>
                {say("Continue", "चलो भैया")} <ArrowRight size={16} />
              </button>
            </div>
          )}
        </Dialog>
      )}{" "}
      {listening && (
        <button className="mic-active" onClick={nativeMic}>
          Listening · Cancel <X size={16} />
        </button>
      )}
    </div>
  );
}
