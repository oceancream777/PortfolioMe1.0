# Latest visual requirements — 4 November 2026

The owner reviewed the first build and requested five concrete changes. These supersede the earlier warm clay/pastel city art direction.

1. Modern cyberpunk night city: dark architecture/sky, cyan and magenta emissive street lines, illuminated signs, tall perimeter skyline and moving hover traffic. Keep readable contrast and browser performance; do not add a GPU service or paid asset generator.
2. Every memory must visibly act: Aryan walks between marks, greets, works with a carried mic/tablet/document, and presents; supporting people react, work objects move, and the street caption changes through the three acts. Keep shared identity. Reduced motion must be visibly identified and provide an explicit animation opt-in.
3. Explain the actual episode: name the organisation/event, Aryan's role, what he worked on and the outcome/source context. src/data.ts now expands the roadside summaries; all original evidence/source variants remain. Use those facts when improving the choreography rather than vague motivational text.
4. Year board at every event: src/era.ts supplies source years/ranges and approximate campus era. Where no year was supplied, the Dubai board honestly says YEAR NOT RECORDED; do not invent an exact date. An approximate era must be visibly marked c./approximate.
5. During travel, the visitor is a backseat passenger looking forward over Aryan's back as he rides. The camera follows behind the rider on the rear saddle; no steering or visitor avatar. A stop can use the roadside cinematic view; resume returns to the backseat view.

The code implements these changes. Emergent should inspect the preview and perform a bounded visual pass if a scene still reads weakly. Upgrade scene-specific physical choreography (for example, Japan greeting → laptop collaboration → pitch, bank document review → approval → dashboard) before adding decoration. Do not describe the former idle swaying as completed cinematic action. Preserve Wispr language choice, diary, mail routes, 5s/15s pacing and the 300-credit ceiling.
