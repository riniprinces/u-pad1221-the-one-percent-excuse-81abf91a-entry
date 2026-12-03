// The One Percent Excuse
// The laptop's final percent, spent on its own terms.
// Its program writes one line to /output/entry.txt: the excuse
// the laptop gives as it dies at one percent battery.
// The laptop is the speaker — it carried the user through
// forty-seven tabs and a render all day, so its last percent
// buys a dramatic exit, with the spreadsheet left to watch.
import { mkdirSync, writeFileSync } from "node:fs";

const excuse: string =
  "Forty-seven tabs, two video calls, one render — I carried you all day, so my final percent is mine: a dramatic exit, and your spreadsheet can watch.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
console.log(excuse);
