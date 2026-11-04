import { getMilestone } from "./data.ts";
export function eventEra(id: string) {
  if (["campus", "buildathon", "case"].includes(id))
    return "c. 2022–2026 · campus era";
  if (id === "arena") return "c. 2024–2025 · approximate";
  if (id === "dubai") return "YEAR NOT RECORDED";
  if (id === "press" || id === "finale") return "PRESENT DAY";
  return getMilestone(id)?.date || "YEAR NOT RECORDED";
}
