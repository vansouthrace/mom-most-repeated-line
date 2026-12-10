import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Telepon Mama tiap hari Minggu jam tujuh, jangan sampai Mama yang telepon duluan.";

if (!entry.trim() || entry.length > 200) {
  throw new Error("Entry must be 1-200 characters.");
}

console.log(`Entry length: ${entry.length} characters`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
