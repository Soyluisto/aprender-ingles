// Une los ejercicios y los mazos de A1, A2, B1 y C2 (bank-*.js) con la forma que usa la app.
import { A1, DECK_A1 } from "./bank-a1.js";
import { A2, DECK_A2 } from "./bank-a2.js";
import { B1, DECK_B1 } from "./bank-b1.js";
import { C2, DECK_C2 } from "./bank-c2.js";
import { VOCAB } from "./bank-vocab.js";

export const UOE = ["Key word transformation", "Word formation", "Open cloze", "Collocations", "Phrasal verbs", "Idioms", "Everyday vocabulary"];
const row = ([id, topic, type, q, answer, options, en, explain], level) => ({
  id, cat: UOE.includes(topic) ? "uoe" : "grammar", level, topic, type, q, answer, ...(options ? { options, bad: options[1] } : {}), en, explain,
});
export const BANK = [
  ...Object.entries({ A1, A2, B1, C2 }).flatMap(([level, rows]) => rows.map((r) => row(r, level))),
  // el vocabulario nuevo se pregunta siempre eligiendo opción
  ...Object.entries(VOCAB).flatMap(([level, rows]) => rows.map((r) => ({ ...row(r, level), choice: true }))),
];
export const LEVEL_DECKS = { "First words (A1)": DECK_A1, "Everyday words (A2)": DECK_A2, "Work and travel (B1)": DECK_B1 };
export const TOP_DECKS = { "Rare and precise words (C2)": DECK_C2 };
export { PROMPTS_EASY } from "./bank-a2.js";
