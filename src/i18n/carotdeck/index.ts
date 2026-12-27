/* Dil koduna göre CarotDeck sayfasının metinleri. */
import type { Dil } from "../diller";
import tr, { type DeckMetin } from "./tr";
import en from "./en";

const METINLER: Partial<Record<Dil, DeckMetin>> = { tr, en };

export function deckMetin(dil: Dil): DeckMetin {
  return METINLER[dil] ?? en;
}
