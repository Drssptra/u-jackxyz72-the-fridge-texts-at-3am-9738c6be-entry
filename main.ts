// The Fridge Texts at 3AM — one short line, written to /output/entry.txt.
// Dry, slightly needy, oddly observant: the fridge has seen this visit before,
// knows the water bottle is a prop, and only asks to be closed gently.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "3:07 a.m., third visit. you stared like new food might spawn, then ate shredded cheese from the bag and called it water. i saw nothing. close me gently.";

for (const target of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, line + "\n", "utf8");
  } catch {
    // Fall through to the next target; stdout below always carries the line.
  }
}

console.log(line);
