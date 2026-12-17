// A late-morning excuse, delivered in one short text.
const fs = require("node:fs");
const entry = "Boss, sorry: I set five alarms, dreamed I got up for every one, and my brain marked me present.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
