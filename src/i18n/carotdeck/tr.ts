/* CarotDeck sayfası: Türkçe. Biçimi bu dosya belirler. */
import type { ParcaKodu } from "./veri";

type Parca = { ad: string; metin: string };

const tr = {
  baslik: "CarotDeck | Pille çalışan taşınabilir CarotOS bilgisayarı",
  aciklama: "Siber güvenlik çalışmak için tasarladığımız, pille çalışan taşınabilir bilgisayar. Modeli 3B olarak çevirin, kapağını açın, parçalarını inceleyin.",
  ust: "Donanım · prototip",
  giris: "Laboratuvarı olmayan sınıflar için tasarladığımız, pille çalışan bilgisayar. Çevirin, kapağını açın, içine bakın.",
  sayilar: [
    { sayi: "8 GB", etiket: "bellekli Orange Pi 5" },
    { sayi: "7,4 V", etiket: "lityum iyon pil" },
    { sayi: "28 × 16 cm", etiket: "kasa boyutu" },
    { sayi: "24 sn", etiket: "güç tuşundan masaüstüne" },
  ],
  model: {
    bolge: "CarotDeck 3B modeli",
    yukleniyor: "Model yükleniyor…",
    hata: "3B model bu tarayıcıda açılamadı.",
    gorsel: "CarotDeck: açık gri kasa, yan duvarında mavi logo, önde kırmızı ana anahtar",
    kipler: ["Kapalı", "Kapağı aç", "Parçalara ayır"],
    kipAria: "Görünüm",
    yaklas: "Yakınlaştır",
    uzaklas: "Uzaklaştır",
    sola: "Sola çevir",
    saga: "Sağa çevir",
    sifirla: "Başa dön",
    ipucu: "Çevirmek için sürükleyin. Bir parçaya dokunun, ne olduğunu görün.",
    liste: "Parçalar",
  },
  parcalar: {
    govde: { ad: "Kasa", metin: "3B yazıcıda PETG plastikle basılacak şekilde tasarlandı. Portlar için açıklıkları, tabanında hava girişleri var." },
    kapak: { ad: "Kapak", metin: "Dört vidayla kapanır. Yarıklardan sıcak hava çıkar, ortasında CarotOS kaplumbağası var." },
    kart: { ad: "Orange Pi 5", metin: "Cihazın bilgisayarı: sekiz çekirdekli işlemci ve 8 GB bellek. CarotOS AUL bu kartta çalışır." },
    pil: { ad: "Pil", metin: "İki hücreli lityum iyon pil, 7,4 V ve 3200 mAh. Cihaz prize bağlı olmadan çalışır." },
    ssd: { ad: "SSD", metin: "Sistem buradan açılır, dosyalar burada durur. Karta USB ile bağlanır." },
    fan: { ad: "Fan ve hava kanalı", metin: "Fanın havasını kanal doğrudan işlemcinin üstüne taşır." },
    usb3: { ad: "USB 3.0 çoklayıcı", metin: "Yan duvardaki dört hızlı USB girişi." },
    usb2: { ad: "USB 2.0 çoklayıcı", metin: "Kablosuz bağdaştırıcılar buraya takılır, bir girişi dışarı açılır." },
    kablosuz: { ad: "Wi-Fi ve Bluetooth", metin: "Çift bantlı Wi-Fi, Bluetooth ve ayrı bir Wi-Fi modülü." },
    guc: { ad: "Güç devresi", metin: "Pilin gerilimini 5 volta düşürür. Sigortası var, sistem kapanınca pili kendiliğinden ayırır." },
    anahtar: { ad: "Ana anahtar", metin: "Pili devreden tamamen ayıran büyük anahtar." },
    buton: { ad: "Güç butonu", metin: "Cihazı açmak için bir iki saniye basılır." },
    gosterge: { ad: "Pil göstergesi", metin: "Kalan pili dört çizgiyle gösterir." },
    jak: { ad: "Şarj girişi", metin: "Pil buradan şarj edilir." },
  } as Record<ParcaKodu, Parca>,
  durum: {
    ust: "Proje",
    baslik: "Satılan bir ürün değil, bir prototip",
    kartlar: [
      { baslik: "Yazılımı CarotOS AUL", metin: "CarotDeck, CarotOS'un ARM kartlar için hazırlanan hafif sürümüyle çalışır.", baglanti: "AUL sayfasına git" },
      { baslik: "CarotOS için şart değil", metin: "CarotOS kendi bilgisayarınızda da çalışır. CarotDeck, bilgisayarı olmayan yerler için.", baglanti: "CarotOS'u indir" },
      { baslik: "Tasarım sürüyor", metin: "Model son tasarımı gösterir. Bazı parçaların ölçüsü ve yeri değişebilir.", baglanti: "Haber al" },
    ],
  },
  anaKart: { not: "Pille çalışan, taşınabilir CarotOS bilgisayarı. 3B modelini çevirip içine bakabilirsiniz.", etiket: "Prototip", baglanti: "CarotDeck'i incele" },
};

export default tr;
export type DeckMetin = typeof tr;
