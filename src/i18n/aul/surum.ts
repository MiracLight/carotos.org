/* ------------------------------------------------------------------
   CarotOS AUL sürüm bilgisi: bütün dillerin TEK kaynağı.

   Yayın günü: alanları doldur, yayinda: true yap. İndirme kartı bütün
   dillerde açılır. Eksik alan varsa derleme durur, yarım bağlantı yayına çıkmaz.
   ------------------------------------------------------------------ */
export const AUL = {
  yayinda: true,
  /** Kartta baştan sona denenmemiş imaj: her yerde "deneme sürümü" yazar. Denenince false yap. */
  deneme: false,
  etiket: "1.1",
  /** Karşılaştırma tablosundaki masaüstü CarotOS sürümü */
  carotos: "1.4",
  /** Yayın tarihi, YYYY-AA-GG */
  tarih: "2026-12-27",
  dosya: "carotos-aul-1.1-orangepi5.img.xz",
  /** İndirilen dosyanın boyutu (bayt) */
  bayt: 842133588,
  sha256: "aee150ab1209e9fc01a82b287962713e7088b6911c13a4dc638d9f1c58dac7e8",
  url: "https://download.carotos.org/carotos-aul-1.1-orangepi5.img.xz",
  shaUrl: "https://download.carotos.org/carotos-aul-1.1-orangepi5.img.xz.sha256",
  kaynak: "https://github.com/MiracLight/CarotOS-AUL",
};

if (AUL.yayinda) {
  const eksik = (["tarih", "dosya", "bayt", "url", "shaUrl"] as const).filter((a) => !AUL[a]);
  if (!/^[0-9a-f]{64}$/.test(AUL.sha256)) eksik.push("sha256" as never);
  if (eksik.length) throw new Error(`AUL yayinda: true ama eksik alan var: ${eksik.join(", ")}`);
}
