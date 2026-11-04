import { route, groups } from "./data.ts";
export type RideState = {
  phase: "gate" | "booking" | "arrival" | "driving" | "stopped" | "finale";
  index: number;
  previous: number | null;
  enteredAt: number;
  transitionAt: number;
  mode: "adventure" | "express";
  visited: string[];
  branch: string | null;
};
export const initialState: RideState = {
  phase: "gate",
  index: 0,
  previous: null,
  enteredAt: 0,
  transitionAt: -10000,
  mode: "adventure",
  visited: [],
  branch: null,
};
export type Event = {
  type:
    | "BOOK"
    | "ACCEPT"
    | "BOARD"
    | "STOP"
    | "NEXT"
    | "TICK"
    | "JUMP"
    | "BRANCH"
    | "RESET"
    | "RESUME";
  now: number;
  index?: number;
  branch?: string;
  mode?: RideState["mode"];
  visited?: string[];
};
export const duration = (s: RideState) => (s.mode === "express" ? 12000 : 5000);
export function reducer(s: RideState, e: Event): RideState {
  const seen = (id: string) => [...new Set([...s.visited, id])];
  const move = (index: number, phase: RideState["phase"]) => ({
    ...s,
    index,
    previous: s.index,
    phase,
    enteredAt: e.now,
    transitionAt: e.now,
    branch: null,
    visited: seen(route[index]),
  });
  switch (e.type) {
    case "BOOK":
      return {
        ...initialState,
        mode: e.mode || "adventure",
        phase: "booking",
        enteredAt: e.now,
        visited: s.visited,
      };
    case "ACCEPT":
      return s.phase === "booking"
        ? { ...s, phase: "arrival", enteredAt: e.now }
        : s;
    case "BOARD":
      return s.phase === "arrival" ? move(0, "driving") : s;
    case "RESET":
      return { ...initialState, enteredAt: e.now };
    case "RESUME":
      return {
        ...move(Math.max(0, Math.min(7, e.index || 0)), "stopped"),
        visited: e.visited || [],
      };
    case "STOP": {
      if (s.phase !== "driving") return s;
      // A completed dictation within 900ms of an automatic boundary reopens the passed scene.
      const late = s.previous !== null && e.now - s.enteredAt < 900;
      return {
        ...s,
        index: late ? s.previous! : s.index,
        phase: "stopped",
        branch: null,
        enteredAt: e.now,
      };
    }
    case "NEXT":
      if (
        !["driving", "stopped"].includes(s.phase) ||
        e.now - s.transitionAt < 500
      )
        return s;
      return move(
        Math.min(s.index + 1, route.length - 1),
        s.index + 1 >= route.length - 1 ? "finale" : "driving",
      );
    case "TICK":
      if (s.phase !== "driving" || e.now - s.enteredAt < duration(s)) return s;
      return move(
        Math.min(s.index + 1, route.length - 1),
        s.index + 1 >= route.length - 1 ? "finale" : "driving",
      );
    case "JUMP":
      return move(
        Math.max(0, Math.min(route.length - 1, e.index || 0)),
        e.index === route.length - 1 ? "finale" : "stopped",
      );
    case "BRANCH":
      return groups[route[s.index]]?.includes(e.branch || "")
        ? {
            ...s,
            phase: "stopped",
            branch: e.branch!,
            visited: seen(e.branch!),
          }
        : s;
    default:
      return s;
  }
}
export function normalize(input: string) {
  return input
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^\p{L}\p{M}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}
const commands: Record<string, string[]> = {
  diaryOpen: [
    "open diary",
    "open my diary",
    "open the diary",
    "take notes",
    "diary kholo",
    "डायरी खोलो",
    "डायरी खोलिए",
    "डायरी खोलें",
  ],
  diaryClose: [
    "close diary",
    "close my diary",
    "close the diary",
    "diary band karo",
    "डायरी बंद करो",
    "डायरी बंद करें",
  ],
  stop: [
    "pause",
    "pause here",
    "pause the ride",
    "stop the ride",
    "please stop",
    "please stop here",
    "रुक जा भैया",
    "रुको भैया",
    "इधर रुक जा भैया",
    "इधर रुको भैया",
    "रुक जाओ भैया",
    "ruk ja bhaiya",
    "ruko bhaiya",
    "idhar ruk ja bhaiya",
    "ruk jao bhaiya",
    "idhar ruko",
    "idhar rukho",
    "idar ruko",
    "idhar ruk jao",
    "yahan ruko",
    "ruko bhai",
    "stop here",
    "pull over",
    "stop",
    "इधर रुको",
  ],
  next: [
    "skip",
    "skip this event",
    "skip this memory",
    "next",
    "next event",
    "resume",
    "resume the ride",
    "go ahead",
    "keep going",
    "continue the ride",
    "please continue",
    "चलो भैया",
    "चलिए भैया",
    "chalo bhaiya",
    "chalo bhai",
    "chalo",
    "aage chalo",
    "lets go",
    "continue",
    "next act",
    "चलो",
  ],
  map: ["map", "map kholo", "city map", "idhar le chalo"],
  mirror: ["peeche kya hai", "peechhe kya hai", "rear view", "memory mirror"],
  story: [
    "aur batao",
    "kahani suna",
    "tell me more",
    "proof dikhao",
    "numbers dikhao",
  ],
  work: [
    "resume dikhao",
    "actual work",
    "seedha kaam dikhao",
    "portfolio",
    "resume",
  ],
  press: [
    "press conference chalo",
    "ask a question",
    "press conference",
    "next question",
  ],
  mute: ["mute", "awaaz band"],
  unmute: ["unmute", "music chalao"],
  book: ["find a ride", "ride book karo", "book a ride"],
  exit: ["finish the ride", "ghar chalo", "drop off"],
  speed: ["aryan bhaiya jaldi chalao", "jaldi", "full throttle"],
  japan: ["japan chalo", "japan ki kahani suna"],
  campus: [
    "college chalo",
    "college mein kya karte the",
    "mic wali kahani suna",
  ],
  innovation: ["innovation district", "mere projects batao"],
  contact: ["contact", "email", "connect"],
};
export function parseCommand(raw: string): string | null {
  const n = normalize(raw).replace(/^aryan (bhaiya|bhai) /, "");
  return Object.entries(commands).find(([, v]) => v.includes(n))?.[0] || null;
}
