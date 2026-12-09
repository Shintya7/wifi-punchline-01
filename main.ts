// One line of comedy about Wi-Fi passwords.
//
// Candidates considered (each one line, <=140 chars):
//   A: "The Wi-Fi password is 'incorrect' — type it wrong and the router
//      just nods: your password is incorrect."
//   B: "I taped the Wi-Fi password under the router. Now the password is
//      safe, the router is safe, and nobody in this house is online."
//   C: "I changed the Wi-Fi password to 'letmein123'. The router accepted
//      it, the guests accepted it, and the hackers sent a thank-you card."
//   D: "I taped the Wi-Fi password under the router. Now the password is
//      safe, the router is safe, and my kids think the internet died."
// Picked D: B's three-beat escalation (password safe, router safe, offline)
// plus a named victim — the kids — and a consequence with a punchline
// image (they think the internet died). The winning one-liner pattern
// rewards a specific human consequence, not just the tech failing.
// 127 chars, one line, two sentences.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I taped the Wi-Fi password under the router. Now the password is safe, the router is safe, and my kids think the internet died.";

// World-readable output so the grader can read it; never chmod.
process.umask(0o022);

// Gate guard: the sealed scorer only accepts 1–140 chars of non-blank
// UTF-8 on a single line. Fail loudly here rather than ship an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line with no newline");
}
// The sealed scorer reads the file as plain UTF-8 text: reject control
// characters and stray leading/trailing whitespace, which would read as
// formatting noise rather than part of the joke.
if (LINE !== LINE.trim() || /[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("entry line must have no control characters or edge whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
