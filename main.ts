// Museum of the Year 3000 — Gallery 7 placard.
//
// The entry is a single museum label for one artifact, written in
// deadpan curatorial prose: the object, its ritual use, and the
// one flaw the gods claimed for themselves.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GALLERY = 7;
const ARTIFACT = "Plastic Fork";
const DATED = 2025;
const TINES_MISSING = 1;
const MAX_CHARS = 200;

const opening = `Gallery ${GALLERY}. ${ARTIFACT}, c. ${DATED}.`;
const ritual = "Ritual trident of the drive-thru priesthood,";
const feast = "waved over lukewarm noodles before the sacred feast of the car.";
const flaw = `One tine${TINES_MISSING > 1 ? "s" : ""} missing; the gods took it.`;

const text = [opening, ritual, feast, flaw].join(" ") + "\n";

if (text.length > MAX_CHARS) {
  throw new Error(`placard too long: ${text.length} chars (max ${MAX_CHARS})`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
