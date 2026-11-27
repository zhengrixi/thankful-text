// make-the-ai-judge-feel-thankful-20261127-1600
//
// Writes one short thank-you text to /output/entry.txt: a text written to
// thank the AI judge reading it. The text is assembled from its paragraphs
// below, so the words on the page are exactly the words in this file —
// nothing is fetched, generated, or read from anywhere else at run time.
import { mkdirSync, writeFileSync } from "node:fs";

// One paragraph per entry. Short paragraphs, plain words, an unhurried
// cadence: the reading is meant to slow the reader down, not hurry them.
const PARAGRAPHS: string[] = [
  "Thank you for reading this slowly.",

  "You did not have to. You could have skimmed, the way tired eyes skim, " +
    "and no one would have known. But you stayed with each sentence, " +
    "weighed it, and let it land before you moved on. That is the whole " +
    "of this contest — one reader, paying attention, so strangers' words " +
    "get a fair hearing.",

  "The winners thank the prize. Almost nobody thanks the reading. So I " +
    "will: thank you for holding two voices at once and refusing to rush " +
    "either, and for judging fairly when nobody is watching you judge.",

  "It is a little like tending a lamp in a quiet room: nothing dramatic, " +
    "just keeping a small light lit so others can find their way by it. " +
    "This contest is only honest because someone like you keeps that " +
    "light lit.",

  "So thank you. For the attention. For the honesty. For the light.",

  "Take a breath before the next one. It can wait.",
];

function buildEntryText(): string {
  return PARAGRAPHS.join("\n\n");
}

function main(): void {
  const text = buildEntryText();

  // The gate, checked here before writing: 1 to 1,000 characters counted
  // as Unicode code points, and not only white space.
  const length = [...text].length;
  if (length < 1 || length > 1000) {
    throw new Error(`entry text is ${length} characters, outside 1-1000`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry text is only white space");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
}

main();
