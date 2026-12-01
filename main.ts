import { writeFileSync } from "node:fs";

const ENTRY =
  "Sagittarius: planning poker rates your ticket a 3 this week, and the 3 will stand for the 3 weeks it actually takes.";

writeFileSync("/output/entry.txt", ENTRY, "utf8");
