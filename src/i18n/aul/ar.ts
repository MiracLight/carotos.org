/* CarotOS AUL page: Arabic. */
import type { AulMetin } from "./tr";

const ar: AulMetin = {
  baslik: "CarotOS AUL | نسخة خفيفة من CarotOS للوحة Orange Pi 5",
  aciklama: "النسخة الخفيفة من CarotOS للحواسيب أحادية اللوحة بمعالجات ARM. تعمل على Orange Pi 5 مع Debian 13 وIceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "نظام CarotOS على حاسوب بحجم راحة اليد. نسخة خفيفة للوحات ARM، تعمل حاليًا على Orange Pi 5.",
  durum: "قيد التحضير",
  yayinda: "متاحة",
  deneme: "إصدار تجريبي",
  haber: "أعلمني عند الإصدار",
  indir: "تحميل",
  kaynak: "الشيفرة المصدرية",
  cizim: "رسم للوحة Orange Pi 5 تظهر فيه سلحفاة CarotOS مكان المعالج",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "استهلاك الذاكرة في وضع الخمول (الوضع الخفيف)"
    },
    {
      sayi: "8 GB",
      etiket: "ذاكرة اللوحة التي اختُبر عليها"
    },
    {
      sayi: "5",
      etiket: "أدوات أمنية مثبتة، والبقية في المتجر"
    },
    {
      sayi: "GPL-3.0",
      etiket: "مفتوح المصدر"
    }
  ],
  icerik: {
    ust: "ماذا يتضمن؟",
    baslik: "تطبيقات CarotOS مُكيّفة للوحة",
    giris: "يبدأ AUL في الوضع الخفيف بعدد قليل من الخدمات. وإذا أردت المزيد يمكنك الانتقال إلى وضع الراحة.",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "مركز Carot",
        metin: "افتح جميع تطبيقات CarotOS من نافذة واحدة."
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "لوحة الأمان",
        metin: "استخدم الأدوات الأمنية بملء نموذج، وسترى أيضًا الأمر الذي يُنفَّذ."
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "تدرّب بأدوات حقيقية على أهداف وهمية تعمل على لوحتك."
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "متجر CarotOS",
        metin: "ثبّت التطبيقات الأخرى والأدوات الأمنية غير المثبتة مسبقًا."
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "معالج الترحيب",
        metin: "يعرّفك بالنظام عند التشغيل الأول، ومنه تختار اللغة والسمة أيضًا."
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "صحة النظام",
        metin: "يفحص إعدادات أمان النظام ويعرض النتيجة على شكل درجة."
      }
    ]
  },
  secim: {
    ust: "أيهما تختار؟",
    baslik: "CarotOS لحاسوبك، وAUL للوحتك",
    ozellik: "الميزة",
    satirlar: [
      [
        "الجهاز",
        "حاسوب 64 بت (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "سطح المكتب",
        "XFCE",
        "IceWM"
      ],
      [
        "الذاكرة في وضع الخمول",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "الأدوات المثبتة",
        "عشر أدوات أمنية",
        "nmap وtcpdump وufw وnikto وClamAV؛ وتُثبَّت البقية من المتجر"
      ]
    ],
    surum: "الإصدار",
    donanim: "ما الذي يعمل على Orange Pi 5؟",
    gruplar: [
      {
        tur: "tamam",
        ad: "تم التحقق منه على اللوحة",
        ogeler: [
          "العرض عبر HDMI",
          "إيثرنت (1 Gb/s)",
          "USB 2.0 وUSB 3.0",
          "منفذ USB الجانبي"
        ]
      },
      {
        tur: "bekliyor",
        ad: "لم يُتحقق منه بعد",
        ogeler: [
          "محوّلات Wi-Fi بمنفذ USB",
          "بلوتوث",
          "الصوت",
          "الإقلاع من microSD"
        ]
      },
      {
        tur: "yok",
        ad: "غير مدعوم",
        ogeler: [
          "Orange Pi 5B و5 Plus و5 Pro",
          "لوحات ARM الأخرى"
        ]
      }
    ]
  },
  dl: {
    ust: "التحميل",
    baslik: "CarotOS AUL",
    giris: "لن ننشر الصورة قبل اختبارها من البداية إلى النهاية على لوحة حقيقية. سيظهر رابط التحميل وخطوات التثبيت هنا.",
    girisYayinda: "اكتب الصورة على ذاكرة USB أو قرص SSD. بعد التحميل قارن قيمة SHA-256.",
    girisDeneme: "هذا إصدار تجريبي. عملت الصور السابقة على Orange Pi 5، لكن هذه الصورة لم تُختبر بعد على لوحة حقيقية. لا تكتبها على قرص فيه ملفات مهمة.",
    kurulum: "التثبيت",
    kurulumAdim: [
      "حمّل الملف وقارن قيمة SHA-256.",
      "اكتبه ببرنامج balenaEtcher على ذاكرة USB أو قرص SSD أو بطاقة microSD فارغة. سيُمحى كل ما عليها.",
      "للإقلاع من USB يجب أن يكون U-Boot موجودًا في ذاكرة SPI باللوحة. إذا كانت فارغة فجرّب microSD؛ لم نختبر هذه الطريقة بعد.",
      "شغّل اللوحة. إذا طُلب تسجيل الدخول فاكتب root / 1234، ثم اختر كلمات المرور واسم المستخدم الخاصة بك.",
    ],
    kart: "اللوحة",
    dosya: "الملف",
    boyut: "الحجم",
    yayin: "تاريخ الإصدار",
    birim: "GB",
    masaustu: "سطح المكتب",
    bekle: "لم تصدر بعد",
    dugme: "تحميل الصورة",
    adimBaslik: "ما تبقى قبل الإصدار",
    adimlar: [
      "اختبار الصورة النهائية بالكامل على اللوحة",
      "نشر أحدث شيفرة مصدرية مع الرقع",
      "كتابة دليل تثبيت للمبتدئين"
    ],
    gerekli: "ما تحتاج إليه",
    gerekliler: [
      {
        ad: "اللوحة",
        deger: "Orange Pi 5"
      },
      {
        ad: "الطاقة",
        deger: "5 فولت و4 أمبير على الأقل"
      },
      {
        ad: "التخزين",
        deger: "ذاكرة USB أو قرص SSD بمنفذ USB"
      },
      {
        ad: "محمّل الإقلاع",
        deger: "U-Boot في ذاكرة SPI"
      }
    ],
    bilinen: "معلومات تهمك",
    sorunlar: [
      "اختُبرت فقط على Orange Pi 5 بذاكرة 8 GB.",
      "قد تنفصل أقراص USB إذا كان مصدر الطاقة ضعيفًا.",
      "قد تسبب بعض محوّلات SATA-USB مشكلات عند الإقلاع.",
      "النواة ثابتة على 6.18.56 لأن إصدارًا أحدث عطّل خرج HDMI.",
      "تُحدَّد كلمات المرور عند التشغيل الأول. لا توصل اللوحة بشبكة لا تثق بها قبل انتهاء الإعداد."
    ],
    hata: "الإبلاغ عن خطأ"
  },
  anaKart: {
    not: "نسخة خفيفة للوحة Orange Pi 5 (ARM Ultra Light). تعمل مع IceWM وتستهلك نحو 400 ميجابايت من الذاكرة في وضع الخمول.",
    baglanti: "الانتقال إلى صفحة AUL"
  }
};

export default ar;
