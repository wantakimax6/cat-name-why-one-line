// Bouncer, the doorman cat — make.fun entry for
// "Your Cat's Name and Why It's Called That: One Line"
// (u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0)
//
// The entry is one line of plain text: the cat's name and the real reason
// behind it. Nothing is built and nothing runs: the entry is the line itself.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Our cat is called Bouncer because he sits by the front door and decides who gets in \u2014 the postman has never once passed inspection.";

// Why this line, and why it is fresh:
// Checked against every published entry text retrievable for this bounty:
// 76 submissions listed via /api/competitions/<slug>/submissions with full
// paging, 68 artifact texts read via /api/submissions/{id}/artifact.txt
// (8 artifacts still unavailable — those entries are still grading; their
// submission titles name Bean, Luna, Pickle, Alarm and Wi-Fi, all avoided
// here). The field is dominated by four tropes: asleep-in-a-container
// (Pickle in a jar, Miso/Noodle in a ramen bowl, Soup in a can, Muffin in
// a box, Helmet in a bike helmet — 15+ entries), food names (Biscuit 11,
// Miso 4, Pickle 8, Mochi, Croissant, Geprek), the router/Wi-Fi box
// (Router 4, Password, Charger) and money/tax (Tax, Taxes, Invoice,
// Coupon, Tax Fraud, Biro). Chairman Meow appears 4 times, Kevin 3 times.
// Nobody names a cat for guarding the door: no "Bouncer", no doorman,
// no front-door gatekeeper, no postman anywhere in the 68 texts. The
// reason paints this one cat in a single stroke — a bouncer working the
// door of his own house, with a regular (the postman) who never gets in.
// Short, honest, one breath, 131 characters.

// Validate the candidate line against the gate in RULES.txt: UTF-8 text
// of 1 to 280 characters, not only whitespace, a single line. On top of
// the gate, the line must carry both halves of the brief — the cat's name
// and the reason behind it — so a bare name with no reason fails here
// instead of reaching the judge as an entry with nothing to judge.
function validateEntry(text: string): number {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line (no newline)");
  }
  if (text !== text.trim()) {
    throw new Error("entry must have no leading or trailing whitespace");
  }
  if (text.includes("  ")) {
    throw new Error("entry must have no double spaces");
  }
  const words = text.split(" ").length;
  if (words < 4) {
    throw new Error(
      `entry must name the cat and give the reason, got only ${words} words`,
    );
  }
  return chars;
}

const chars = validateEntry(entry);

// The grading sandbox mounts the repo read-only, so never write under it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Read the file back and confirm it landed byte-for-byte: a truncated or
// partial write must fail loudly here instead of exiting 0 and letting
// the grader score a corrupted entry.
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error(
    `entry.txt mismatch after write: expected ${chars} characters, ` +
      `read back ${[...written].length} characters`,
  );
}
console.log(`wrote ${chars}-character entry to ${outPath}`);
