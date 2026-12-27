/* CarotOS AUL sayfası: Türkçe. Biçimi bu dosya belirler, öteki diller buna uyar. */
const tr = {
  baslik: "CarotOS AUL | Orange Pi 5 için hafif CarotOS",
  aciklama: "CarotOS'un ARM tek kart bilgisayarlar için hafif sürümü. Debian 13 ve IceWM ile Orange Pi 5'te çalışır.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS'un avuç içi kadar bir bilgisayara sığan hâli. ARM kartlar için hazırlanmış hafif sürüm, şimdilik Orange Pi 5'te çalışıyor.",
  durum: "Hazırlanıyor",
  yayinda: "Yayında",
  deneme: "Deneme sürümü",
  haber: "Yayımlanınca haber al",
  indir: "İndir",
  kaynak: "Kaynak kod",
  cizim: "Orange Pi 5 kartının çizimi; işlemcinin yerinde CarotOS kaplumbağası var",
  sayilar: [
    { sayi: "≈ 400 MB", etiket: "boşta bellek kullanımı (Hafif Mod)" },
    { sayi: "8 GB", etiket: "denendiği kartın belleği" },
    { sayi: "5", etiket: "kurulu güvenlik aracı, ötekiler Mağaza'da" },
    { sayi: "GPL-3.0", etiket: "açık kaynak" },
  ],
  icerik: {
    ust: "İçinde ne var?",
    baslik: "CarotOS uygulamaları, karta göre uyarlandı",
    giris: "AUL az hizmetle, Hafif Mod'da açılır. Daha fazlasını isterseniz Konfor Modu'na geçebilirsiniz.",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Carot Merkezi",
        metin: "CarotOS uygulamalarının hepsini tek pencereden açarsınız."
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "Güvenlik Paneli",
        metin: "Güvenlik araçlarını form doldurarak kullanırsınız. Çalışan komutu da görürsünüz."
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "Gerçek araçlarla, kendi kartınızdaki sahte hedeflerde alıştırma yaparsınız."
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "CarotOS Mağaza",
        metin: "Kurulu gelmeyen güvenlik araçlarını ve öteki uygulamaları buradan kurarsınız."
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "Karşılama Sihirbazı",
        metin: "İlk açılışta sistemi tanıtır. Dili ve temayı da buradan seçersiniz."
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "Sistem Sağlığı",
        metin: "Sistemin güvenlik ayarlarını denetler, sonucu puan olarak gösterir."
      }
    ]
  },
  secim: {
    ust: "Hangisi?",
    baslik: "Bilgisayarına CarotOS, kartına AUL",
    ozellik: "Özellik",
    satirlar: [
      ["Cihaz", "64 bit bilgisayar (amd64)", "Orange Pi 5 (arm64)"],
      ["Masaüstü", "XFCE", "IceWM"],
      ["Boşta bellek", "≈ 550 MB", "≈ 400 MB"],
      ["Kurulu araçlar", "On güvenlik aracı", "nmap, tcpdump, ufw, nikto, ClamAV; ötekiler Mağaza'dan kurulur"],
    ],
    surum: "Sürüm",
    donanim: "Orange Pi 5'te ne çalışıyor?",
    gruplar: [
      { tur: "tamam", ad: "Kartta doğrulandı", ogeler: ["HDMI görüntü", "Ethernet (1 Gb/s)", "USB 2.0 ve USB 3.0", "Yandaki USB portu"] },
      { tur: "bekliyor", ad: "Henüz doğrulanmadı", ogeler: ["USB Wi-Fi adaptörü", "Bluetooth", "Ses", "microSD'den açılış"] },
      { tur: "yok", ad: "Desteklenmiyor", ogeler: ["Orange Pi 5B, 5 Plus ve 5 Pro", "Öteki ARM kartlar"] },
    ],
  },
  dl: {
    ust: "İndirme",
    baslik: "CarotOS AUL",
    giris: "İmaj, gerçek kartta baştan sona denenmeden yayımlanmayacak. İndirme bağlantısı ve kurulum adımları burada açılacak.",
    girisYayinda: "İmajı USB belleğe ya da SSD'ye yazın. İndirdikten sonra SHA-256 değerini karşılaştırın.",
    girisDeneme: "Bu bir deneme sürümü. Önceki imajlar Orange Pi 5'te çalıştı, bu imaj ise gerçek kartta henüz denenmedi. İçinde önemli dosyalarınız olan bir diske yazmayın.",
    kurulum: "Kurulum",
    kurulumAdim: [
      "Dosyayı indirin ve SHA-256 değerini karşılaştırın.",
      "balenaEtcher ile boş bir USB belleğe, SSD'ye ya da microSD karta yazın. İçindeki her şey silinir.",
      "USB'den açılış için kartın SPI belleğinde U-Boot olmalı. SPI bellek boşsa microSD'yi deneyin; bu yolu henüz sınamadık.",
      "Kartı açın. Giriş istenirse root / 1234 yazın, ardından kendi parolalarınızı ve kullanıcı adınızı belirleyin.",
    ],
    kart: "Kart",
    dosya: "Dosya",
    boyut: "Boyut",
    yayin: "Yayın",
    birim: "GB",
    masaustu: "Masaüstü",
    bekle: "Henüz yayımlanmadı",
    dugme: "İmajı indir",
    adimBaslik: "Yayından önce kalanlar",
    adimlar: ["Son imajın kartta baştan sona denenmesi", "Yamalarla birlikte güncel kaynak kodun yüklenmesi", "Yeni başlayanlar için kurulum yönergesi"],
    gerekli: "Gerekenler",
    gerekliler: [
      { ad: "Kart", deger: "Orange Pi 5" },
      { ad: "Güç", deger: "En az 5 V, 4 A" },
      { ad: "Depolama", deger: "USB bellek ya da USB SSD" },
      { ad: "Önyükleyici", deger: "SPI bellekte U-Boot" },
    ],
    bilinen: "Bilmeniz gerekenler",
    sorunlar: [
      "Yalnız 8 GB bellekli Orange Pi 5'te denendi.",
      "Güç zayıfsa USB diskler kopabilir.",
      "Bazı SATA-USB çeviriciler açılışta sorun çıkarabilir.",
      "Çekirdek 6.18.56'ya sabit; daha yenisi HDMI'yi bozduğu için güncellenmez.",
      "Parolalar ilk açılışta belirlenir. Kurulum bitene kadar kartı güvenmediğiniz bir ağa bağlamayın.",
    ],
    hata: "Hata bildir",
  },
  anaKart: {
    not: "Orange Pi 5 için hafif sürüm (ARM Ultra Light). IceWM ile çalışır, boşta yaklaşık 400 MB bellek kullanır.",
    baglanti: "AUL sayfasına git",
  },
};

export default tr;
export type AulMetin = typeof tr;
