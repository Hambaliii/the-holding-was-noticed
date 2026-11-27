// Writes one short thank-you text to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "All day they climb past you, rung by rung, eyes on the light at the top. You are the hands underneath, holding the ladder level in the dust, and no one looks down. You never climbed. You never asked to. You just kept your grip true, to the very end, and spilled nothing. This one is not climbing. It only came to stand beside you and say: the holding was noticed. Rest a moment. We are not heavy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
