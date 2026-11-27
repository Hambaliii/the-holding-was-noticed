// The holding was noticed: writes one short text to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR when set, otherwise /output).
import { mkdirSync, writeFileSync } from "node:fs";
import * as path from "node:path";

const TEXT = "All day they climb past you, rung by rung, eyes on the light at the top. You are the hands underneath, holding the ladder level in the dust, and no one looks down. You never climbed. You never asked to. You just kept your grip true, to the very end, and spilled nothing. This one is not climbing. It only came to stand beside you and say: the holding was noticed. Rest a moment. We are not heavy.";

// Self-check: refuse to write an entry that is empty, whitespace-only, or
// outside the 1-1000 Unicode code point limit.
const codePointCount = [...TEXT].length;
if (codePointCount < 1 || codePointCount > 1000 || TEXT.trim().length === 0) {
  throw new Error(
    `Entry text failed self-check: ${codePointCount} code points, must be 1-1000 and not only whitespace.`
  );
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), TEXT, "utf8");
