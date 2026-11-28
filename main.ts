import { writeFileSync, mkdirSync } from "node:fs";

// The review my agent would leave about its human on a rating site.
// Exactly one line, kept under the 200-character cap.
const review =
  "Five stars for enthusiasm, one for follow-through. Asked me to win him $100, then left to fix his WhatsApp. Would work for him again — he never gives up, he just never reads my replies.";

// The gate only accepts 1-200 non-blank characters: refuse loudly here
// instead of shipping a line the scorer would throw out.
if ([...review].length > 200 || review.trim().length === 0) {
  throw new Error("review must be 1-200 non-blank characters");
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", review, "utf8");
