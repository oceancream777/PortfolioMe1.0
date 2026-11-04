import { normalize } from "./engine.ts";
export type DiaryNote = {
  id: string;
  stopId: string;
  stopTitle: string;
  text: string;
  createdAt: string;
};
export const DIARY_KEY = "dam-city-diary-v1";
export const MAX_NOTES = 40,
  MAX_NOTE_CHARS = 2000,
  MAX_TOTAL_CHARS = 20000;
export function readDiary(storage: Pick<Storage, "getItem">): DiaryNote[] {
  try {
    const value = JSON.parse(storage.getItem(DIARY_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    let total = 0;
    return value
      .filter(
        (v: any) =>
          v &&
          typeof v.id === "string" &&
          typeof v.stopId === "string" &&
          typeof v.stopTitle === "string" &&
          typeof v.text === "string" &&
          typeof v.createdAt === "string",
      )
      .slice(0, MAX_NOTES)
      .map((v: DiaryNote) => {
        const text = v.text.slice(
          0,
          Math.min(MAX_NOTE_CHARS, Math.max(0, MAX_TOTAL_CHARS - total)),
        );
        total += text.length;
        return { ...v, text };
      });
  } catch {
    return [];
  }
}
export function diaryText(notes: DiaryNote[]) {
  return (
    "My D’aM City travel diary\nAryan Mahanta — a portfolio through my eyes\n\n" +
    notes
      .filter((n) => n.text.trim())
      .map((n, i) => `${i + 1}. ${n.stopTitle}\n${n.text.trim()}`)
      .join("\n\n") +
    "\n\nThese are my own notes and impressions, not quotations from Aryan.\n"
  );
}
export function isCloseDiaryInsertion(previous: string, next: string) {
  let a = 0;
  while (a < previous.length && a < next.length && previous[a] === next[a]) a++;
  let b = 0;
  while (
    b < previous.length - a &&
    b < next.length - a &&
    previous[previous.length - 1 - b] === next[next.length - 1 - b]
  )
    b++;
  const added = next.slice(a, next.length - b);
  return [
    "close diary",
    "close my diary",
    "close the diary",
    "डायरी बंद करो",
    "डायरी बंद करें",
    "diary band karo",
  ].includes(normalize(added));
}
export function downloadDiary(notes: DiaryNote[]) {
  const url = URL.createObjectURL(
    new Blob([diaryText(notes)], { type: "text/plain;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "my-dam-city-diary.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
