import { writeFile } from "node:fs/promises";
import { milestones } from "../src/data.ts";
const order = [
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
];
const wardrobe = {
  campus: "Navy kurta, cream trousers, lanyard",
  buildathon: "Dark competition shirt and blue lanyard",
  case: "Dark competition shirt and blue lanyard",
  arena: "Dark competition shirt and blue lanyard",
  princeton: "Dark competition shirt and blue lanyard",
  japan: "Cream waistcoat, white shirt, burgundy tie, grey trousers",
  dubai: "White shirt, pale tie, grey trousers",
  convention: "Navy conference jacket, white shirt and lanyard",
};
const scenes = order.map((id) => {
  const m = milestones.find((m) => m.id === id);
  return {
    id,
    title: m.title,
    district: m.district,
    previewSeconds: 5,
    loopSeconds: 15,
    mainCharacter:
      "Aryan — identical shared face/hair rig in every scene and on the bike",
    wardrobe: wardrobe[id] || "Warm orange shirt, dark trousers",
    beats: m.beats.map((caption, i) => ({
      startSeconds: i * 5,
      endSeconds: (i + 1) * 5,
      caption,
    })),
    driverDialogue: m.quote,
    sourcePages: m.sources,
    referenceImages: m.photos,
    fiction:
      "Gestures, supporting cast and illustrative dialogue are staged; supplied roles/metrics remain source-attributed.",
    optionalOfflinePrompt: `Original stylised 3D memory diorama for ${m.district}. Keep Aryan's identity consistent with the supplied portrait reference and the approved driver. ${wardrobe[id] || "Warm orange shirt, dark trousers"}. Three acts: ${m.beats.join(" Then: ")}. Fictional supporting people, warm afternoon light, expressive but restrained gestures, fixed passenger-facing view, no text rendered into the image, no added achievements or institution endorsement. Seamless 15-second loop returning to the opening pose.`,
  };
});
await writeFile(
  "docs/scene-manifest.json",
  JSON.stringify(scenes, null, 2) + "\n",
);
console.log(`Exported ${scenes.length} scene directions.`);
