// Famous Last Words: The Funniest Epitaph
// Writes one tombstone epitaph (a single line, at most 150 characters)
// to /output/entry.txt.
//
// The joke: a dying man's last words are not wisdom or a farewell, but
// the one secret his family actually needs from him — delivered with
// the twist that it is also the only way to get them to visit his grave.

// The gate refuses anything over 150 characters, so the line is checked
// before it is carved.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 150;

const EPITAPH =
  "The Wi-Fi password is on the fridge. Tell my family — it is the only way they will ever visit.";

function carve(line: string): void {
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(`epitaph must be 1..${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("an epitaph is one line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
}

carve(EPITAPH);
