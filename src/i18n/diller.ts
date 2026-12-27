/* ------------------------------------------------------------------
   Sitenin dilleri. CarotOS arayüzüyle aynı 11 dil.
   Yeni dil: buraya bir satır, src/i18n/metin/<kod>.ts ve
   src/pages/<kod>/{index,changelog,aul,carotdeck}.astro, src/scripts/ipuclari/<kod>.js.
   ------------------------------------------------------------------ */

export const DILLER = ["tr", "en", "de", "fr", "es", "pt", "ru", "ja", "zh", "ar", "hi"] as const;
export type Dil = (typeof DILLER)[number];

/** Sayfa türleri: her dilde aynı sayfanın karşılığı vardır. */
export type Sayfa = "ana" | "notlar" | "aul" | "deck";

interface DilBilgisi {
  /** Dil seçicide görünen ad (dilin kendi adıyla) */
  ad: string;
  /** <html lang> ve hreflang değeri */
  hreflang: string;
  /** og:locale */
  og: string;
  /** Ana sayfa yolu */
  ana: string;
  /** Sürüm notları yolu */
  notlar: string;
  /** CarotOS AUL (arm64) sayfasının yolu */
  aul: string;
  /** CarotDeck sayfasının yolu */
  deck: string;
  /** İndirme bölümünün çapası (ana sayfadaki id) */
  indir: string;
  /** Yaklaşım ve uygulamalar bölümlerinin çapaları */
  felsefe: string;
  icinde: string;
}

export const DIL_BILGI: Record<Dil, DilBilgisi> = {
  tr: { ad: "Türkçe", hreflang: "tr", og: "tr_TR", ana: "/", notlar: "/surum-notlari", aul: "/aul", deck: "/carotdeck", indir: "indir", felsefe: "felsefe", icinde: "icinde" },
  en: { ad: "English", hreflang: "en", og: "en_US", ana: "/en", notlar: "/en/changelog", aul: "/en/aul", deck: "/en/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  de: { ad: "Deutsch", hreflang: "de", og: "de_DE", ana: "/de", notlar: "/de/changelog", aul: "/de/aul", deck: "/de/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  fr: { ad: "Français", hreflang: "fr", og: "fr_FR", ana: "/fr", notlar: "/fr/changelog", aul: "/fr/aul", deck: "/fr/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  es: { ad: "Español", hreflang: "es", og: "es_ES", ana: "/es", notlar: "/es/changelog", aul: "/es/aul", deck: "/es/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  pt: { ad: "Português", hreflang: "pt-BR", og: "pt_BR", ana: "/pt", notlar: "/pt/changelog", aul: "/pt/aul", deck: "/pt/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  ru: { ad: "Русский", hreflang: "ru", og: "ru_RU", ana: "/ru", notlar: "/ru/changelog", aul: "/ru/aul", deck: "/ru/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  ja: { ad: "日本語", hreflang: "ja", og: "ja_JP", ana: "/ja", notlar: "/ja/changelog", aul: "/ja/aul", deck: "/ja/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  zh: { ad: "简体中文", hreflang: "zh-Hans", og: "zh_CN", ana: "/zh", notlar: "/zh/changelog", aul: "/zh/aul", deck: "/zh/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  ar: { ad: "العربية", hreflang: "ar", og: "ar_EG", ana: "/ar", notlar: "/ar/changelog", aul: "/ar/aul", deck: "/ar/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
  hi: { ad: "हिन्दी", hreflang: "hi", og: "hi_IN", ana: "/hi", notlar: "/hi/changelog", aul: "/hi/aul", deck: "/hi/carotdeck", indir: "download", felsefe: "philosophy", icinde: "inside" },
};

/** Bir dildeki sayfanın yolu. */
export function sayfaYolu(dil: Dil, sayfa: Sayfa): string {
  return DIL_BILGI[dil][sayfa];
}

/** Ana sayfadaki bir bölüme bağlantı ("/#indir", "/de#download"). */
export function bolumYolu(dil: Dil, bolum: "indir" | "felsefe" | "icinde"): string {
  const b = DIL_BILGI[dil];
  return `${b.ana === "/" ? "/" : b.ana}#${b[bolum]}`;
}

/** Yoldan sayfa türünü bulur (dil seçici için). Bilinmeyen yol: ana sayfa. */
export function yoldanSayfa(yol: string): Sayfa {
  const temiz = yol.replace(/\/+$/, "") || "/";
  for (const d of DILLER) {
    if (DIL_BILGI[d].notlar === temiz) return "notlar";
    if (DIL_BILGI[d].aul === temiz) return "aul";
    if (DIL_BILGI[d].deck === temiz) return "deck";
  }
  return "ana";
}
