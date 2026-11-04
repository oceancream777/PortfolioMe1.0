export const worldStops = [
  {
    id: "campus",
    name: "Campus Boulevard",
    x: -16,
    z: 28,
    color: "#d99562",
    sign: "VIT / E-CELL",
    kind: "campus",
  },
  {
    id: "buildathon",
    name: "Buildathon Street",
    x: 16,
    z: 28,
    color: "#d4ac55",
    sign: "BUILDATHON",
    kind: "garage",
  },
  {
    id: "arena",
    name: "Entrepreneurship Arena",
    x: -16,
    z: 0,
    color: "#ca7451",
    sign: "THE ARENA",
    kind: "arena",
  },
  {
    id: "japan",
    name: "Japan Pavilion",
    x: 16,
    z: 0,
    color: "#bd7d88",
    sign: "JAPAN PAVILION",
    kind: "japan",
  },
  {
    id: "bank",
    name: "Euro Exim / Trade Finance",
    x: -16,
    z: -28,
    color: "#7d9fba",
    sign: "TRADE FINANCE",
    kind: "tower",
  },
  {
    id: "growth",
    name: "OneLab / Growth Lab",
    x: 16,
    z: -28,
    color: "#6aab97",
    sign: "GROWTH LAB",
    kind: "tower",
  },
  {
    id: "loan",
    name: "Loan Sakhi House",
    x: -48,
    z: 28,
    color: "#ae94bd",
    sign: "LOAN SAKHI",
    kind: "house",
  },
  {
    id: "merchant",
    name: "Merchant Credit Bazaar",
    x: -48,
    z: 0,
    color: "#c8a85c",
    sign: "MERCHANT BAZAAR",
    kind: "market",
  },
  {
    id: "recovery",
    name: "RecovPilot Garage",
    x: -48,
    z: -28,
    color: "#5ca6a5",
    sign: "RECOVPILOT",
    kind: "garage",
  },
  {
    id: "risk",
    name: "Risk Observatory",
    x: 48,
    z: 0,
    color: "#7d8eaf",
    sign: "RISK OBSERVATORY",
    kind: "observatory",
  },
  {
    id: "convention",
    name: "Global Convention Centre",
    x: 48,
    z: -28,
    color: "#c5aa6b",
    sign: "GLOBAL CONVENTION",
    kind: "arena",
  },
  {
    id: "case",
    name: "Case Study Carnival",
    x: 16,
    z: -56,
    color: "#ca9b6b",
    sign: "CASE STUDY CARNIVAL",
    kind: "arena",
  },
  {
    id: "dubai",
    name: "DIFC Dubai · Company Project",
    x: -48,
    z: -56,
    color: "#bba679",
    sign: "DIFC / COMPANY PROJECT",
    kind: "tower",
  },
  {
    id: "princeton",
    name: "Princeton Case Forum",
    x: 48,
    z: -56,
    color: "#ba886d",
    sign: "IMPACT CASE FORUM",
    kind: "press",
  },
  {
    id: "credentials",
    name: "Learning & Credentials Gallery",
    x: -16,
    z: -56,
    color: "#9eae82",
    sign: "KEEP LEARNING",
    kind: "campus",
  },
  {
    id: "press",
    name: "The Press Conference",
    x: 0,
    z: -85,
    color: "#b96e62",
    sign: "PRESS CONFERENCE",
    kind: "press",
  },
  {
    id: "finale",
    name: "The Road Ahead",
    x: 48,
    z: 28,
    color: "#9caa76",
    sign: "UNDER CONSTRUCTION",
    kind: "construction",
  },
] as const;
export type WorldStop = (typeof worldStops)[number];
export const roadsX = [-32, 0, 32];
export const roadsZ = [-70, -42, -14, 14, 42];
export function nearestStop(x: number, z: number) {
  return worldStops
    .map((s) => ({ stop: s, distance: Math.hypot(s.x - x, s.z - z) }))
    .sort((a, b) => a.distance - b.distance)[0];
}
// Entrances are on the nearest north/south boulevard, outside each building footprint.
export function entrance(id: string) {
  const s = worldStops.find((s) => s.id === id)!;
  return {
    x: s.x - 1.2,
    z: roadsZ.reduce((a, b) =>
      Math.abs(s.z + 11 - b) < Math.abs(s.z + 11 - a) ? b : a,
    ),
  };
}
export function roadPath(x: number, z: number, id: string) {
  const end = entrance(id);
  const nearest = (n: number, list: number[]) =>
    list.reduce((a, b) => (Math.abs(n - b) < Math.abs(n - a) ? b : a));
  const rx = nearest(x, roadsX),
    ez = nearest(end.z, roadsZ);
  return [
    { x: rx, z },
    { x: rx, z: ez },
    { x: end.x, z: ez },
    { x: end.x, z: end.z },
  ];
}
