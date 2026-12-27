/* ------------------------------------------------------------------
   CarotOS AUL sürüm bilgisi: bütün dillerin TEK kaynağı.

   Yayın günü: alanları doldur, yayinda: true yap. İndirme kartı bütün
   dillerde açılır. Eksik alan varsa derleme durur, yarım bağlantı yayına çıkmaz.
   ------------------------------------------------------------------ */
export const AUL = {
  yayinda: false,
  etiket: "1.1",
  /** Yayın tarihi, YYYY-AA-GG */
  tarih: "",
  dosya: "",
  /** İndirilen dosyanın boyutu (bayt) */
  bayt: 0,
  sha256: "",
  url: "",
  shaUrl: "",
  kaynak: "https://github.com/MiracLight/CarotOS-AUL",
};

if (AUL.yayinda) {
  const eksik = (["tarih", "dosya", "bayt", "url", "shaUrl"] as const).filter((a) => !AUL[a]);
  if (!/^[0-9a-f]{64}$/.test(AUL.sha256)) eksik.push("sha256" as never);
  if (eksik.length) throw new Error(`AUL yayinda: true ama eksik alan var: ${eksik.join(", ")}`);
}
