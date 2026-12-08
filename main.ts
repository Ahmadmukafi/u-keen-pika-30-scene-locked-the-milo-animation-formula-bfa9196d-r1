import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "LOCK: Milo=round orange tabby, cream muzzle/chest, teal scarf, amber eyes, nicked left ear; rain lantern=brass frame, warm paper glow; palette indigo/teal/amber, soft gouache, 16:9, 24fps, seed 4217. TEMPLATE: '[LOCK] + [scene action] + slow dolly, rain streaks, no text, same face/markings/scarf, negative: extra limbs, morphing, logo'. WORKFLOW: storyboard 6 beats (wet street, puddle clue, market awning, bridge gust, lantern relit, dawn home), keyframes first, image-to-video 4s/scene, reference sheet fixed, upscale last. TOOLS: Midjourney --cref/--sref, Runway/Kling motion brush low, Topaz; SOUND: rain bed -18dB, soft paw taps, lantern chime motif each scene, no dialogue. QC: reject any frame where ear/scarf/lantern changes; match LUT + grain across cuts.";
// Scene-locked formula: one fixed character, lantern, palette, and sound motif across all six beats.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, entry, "utf8");
