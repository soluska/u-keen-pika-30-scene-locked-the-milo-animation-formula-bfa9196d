// Scene-Locked: The Milo Animation Formula — a Node 22 program, standard library only.
//
// It writes the formula — a prompt template, a workflow, toolchain settings, and the
// scene-by-scene application to "Milo the Orange Cat and the Rain Lantern" — as one
// UTF-8 text to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for /output outside
// the grader's container: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The run is deterministic: the same constant text out, on every run. No input, no
// network, no randomness, no clock.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `MILO FORMULA — "Milo the Orange Cat and the Rain Lantern".

CHARACTER LOCK, verbatim every scene: Milo, ginger tabby kitten, amber eyes, white chest patch, small red scarf, round ears, short tail, dark tip. Same words, same order; seed 42.

LOOK: 16:9, 24fps. Warm amber glow vs cool blue rain; soft volumetric light, shallow depth of field, teal-orange grade. Slow push-in, no jump cuts.

SOUND: rain constant -18dB; lantern hum, soft low drone, every scene; sparse piano + strings, one motif; no voiceover, only soft mews.

WORKFLOW: 1) storyboard 5 scenes; 2) keyframe per scene, lock text + seed 42; 3) image-to-video, 4s clips, motion 5; 4) upscale, denoise; 5) assemble, grade, mix; 6) verify scarf + eyes per frame.

SCENES: 1) Rainy street: Milo under an awning, lantern dark. 2) Milo finds the lantern in a puddle; hum starts. 3) Lantern flickers on; amber catches his eyes. 4) Milo carries it home; glow grows. 5) Lantern lights the street; Milo curls beside it, rain softens.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
