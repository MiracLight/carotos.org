/* CarotDeck: dilden bağımsız bilgiler. Parça kodları public/3b/carotdeck.glb içindeki düğüm adlarıdır. */
export const PARCALAR = [
  { kod: "govde", dugumler: ["govde", "tus", "maske"] },
  { kod: "kapak", dugumler: ["kapak"] },
  { kod: "kart", dugumler: ["kart"] },
  { kod: "pil", dugumler: ["pil"] },
  { kod: "ssd", dugumler: ["ssd"] },
  { kod: "fan", dugumler: ["fan", "kanal", "fankati"] },
  { kod: "usb3", dugumler: ["usb3"] },
  { kod: "usb2", dugumler: ["usb2", "usbkati"] },
  { kod: "kablosuz", dugumler: ["wifi", "bt", "rt", "rtfis", "anten"] },
  { kod: "guc", dugumler: ["kilit", "dc1", "dc2", "sigorta", "xt60"] },
  { kod: "anahtar", dugumler: ["anahtar", "oncumba"] },
  { kod: "buton", dugumler: ["buton"] },
  { kod: "gosterge", dugumler: ["gosterge", "arkacumba"] },
  { kod: "jak", dugumler: ["jak"] },
] as const;

export type ParcaKodu = (typeof PARCALAR)[number]["kod"];
