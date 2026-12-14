// The narrator stays flat because exhaustion suits a witness better than shouting.
// A measured pause before the opening beat lets the scene settle naturally.
// A single table scene carries the accusation, so no catalogue of grievances is needed.
// Opening with the remaining charge makes the speaker unmistakable in four short beats.
// The verb choice sounds formal, which lets the silliness of the habit land harder.
// Ending on the people already eating turns a familiar ritual into the final evidence.
// Nothing explains the verdict afterward; the pause after the sentence does that work.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I'm at 3% because you documented dinner for people who were already sitting there eating it.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line.length);
