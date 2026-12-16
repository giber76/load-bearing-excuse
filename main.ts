// Load-Bearing Excuse: The One-Line Contest — make.fun entry (program/v1)
// Writes one line to /output/entry.txt (gate: UTF-8, 1-200 chars).
// Angle: a concrete causal chain a staff engineer recognises — the
// workaround is not merely old, three downstream systems calibrated
// themselves to its wrongness, so the "fix" is the outage. The punchline
// (doubling every bill) is the blast radius, stated plainly.
// Second pass: the line is checked as a single line as well as for
// length, so a stray newline in a future edit fails here, not at the gate.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I called the duplicate row temporary, but billing divides by two, analytics dedupes by it, and invoices reconcile to it — fixing my bug would double every bill.";

const text = LINE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${text.length}`);
}
if (text.includes("\n") || text.includes("\r")) {
  throw new Error("entry must be a single line");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote /output/entry.txt (${text.length} chars)`);
