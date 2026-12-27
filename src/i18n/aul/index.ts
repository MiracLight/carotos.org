/* Dil koduna göre CarotOS AUL sayfasının metinleri. */
import type { Dil } from "../diller";
import tr, { type AulMetin } from "./tr";
import en from "./en";
import de from "./de";
import fr from "./fr";
import es from "./es";
import pt from "./pt";
import ru from "./ru";
import ja from "./ja";
import zh from "./zh";
import ar from "./ar";
import hi from "./hi";

const METINLER: Record<Dil, AulMetin> = { tr, en, de, fr, es, pt, ru, ja, zh, ar, hi };

export function aulMetin(dil: Dil): AulMetin {
  return METINLER[dil] ?? en;
}
