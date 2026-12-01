import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Pack, One Seriously Upgraded Bowl — entry text (979 chars, UTF-8).
// Written verbatim to /output/entry.txt. No files are deleted anywhere.
const ENTRY = `Miso-Peanut Tuna Noodles (1 pack)
Boost: sachet oil, 2 garlic cloves, 1 tsp chilli flakes, 1 tsp white miso, 1 tbsp peanut butter, 1/4 lime. Protein: 100g canned tuna, drained. Veg: 1 spring onion, a handful of frozen peas. Egg: 1 jammy egg. Top: 1 tbsp crushed peanuts.
1. Heat the sachet oil in a small pan on medium. Fry garlic and chilli 60 sec, stirring.
2. Add 450ml water + flavour sachet; bring to a boil on high.
3. Lower in the egg; boil 6.5 min. Lift out, cool in cold water, peel, halve.
4. Add noodles + peas; cook 3 min on medium, loosening with a fork.
5. Off the heat, whisk in miso and peanut butter, then tuna and lime. Bowl up; top with egg, peanuts, spring onion.
Variations: swap tuna for 100g shredded chicken + 1 tsp curry powder; or tahini for peanut butter, skip the peanuts.
Tips: the egg boils in the broth, so its white picks up flavour; miso goes in off the boil; cook noodles 30 sec short and eat at once — they finish in the hot broth, never soggy.`;

const outDir = "/output";
const outFile = "/output/entry.txt";

try {
  mkdirSync(outDir, { recursive: true });
} catch {
  // /output may already exist; never fatal.
}

try {
  writeFileSync(outFile, ENTRY, "utf8");
} catch (err) {
  console.error("failed to write entry:", err);
  process.exit(1);
}

// Self-check: the gate needs 1-1000 UTF-8 characters, not only whitespace.
try {
  const written = readFileSync(outFile, "utf8");
  if (written.length < 1 || written.length > 1000 || written.trim().length === 0) {
    console.error("entry failed gate: length", written.length);
    process.exit(1);
  }
  console.log("wrote", outFile, "-", written.length, "characters");
} catch (err) {
  console.error("failed to verify entry:", err);
  process.exit(1);
}
