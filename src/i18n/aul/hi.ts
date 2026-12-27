/* CarotOS AUL page: Hindi. */
import type { AulMetin } from "./tr";

const hi: AulMetin = {
  baslik: "CarotOS AUL | Orange Pi 5 के लिए हल्का CarotOS",
  aciklama: "ARM सिंगल-बोर्ड कंप्यूटरों के लिए CarotOS का हल्का संस्करण। Debian 13 और IceWM के साथ Orange Pi 5 पर चलता है।",
  ust: "Debian 13 · IceWM · arm64",
  giris: "हथेली में समा जाने वाले कंप्यूटर पर CarotOS। ARM बोर्डों के लिए हल्का संस्करण, जो फ़िलहाल Orange Pi 5 पर चलता है।",
  durum: "तैयारी में",
  yayinda: "उपलब्ध",
  haber: "रिलीज़ होने पर सूचना पाएँ",
  indir: "डाउनलोड करें",
  kaynak: "सोर्स कोड",
  cizim: "Orange Pi 5 बोर्ड का चित्र, जिसमें प्रोसेसर की जगह CarotOS का कछुआ है",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "खाली समय में मेमोरी उपयोग (लाइट मोड)"
    },
    {
      sayi: "8 GB",
      etiket: "जिस बोर्ड पर जाँचा गया उसकी मेमोरी"
    },
    {
      sayi: "5",
      etiket: "सुरक्षा टूल पहले से इंस्टॉल, बाकी स्टोर में"
    },
    {
      sayi: "GPL-3.0",
      etiket: "ओपन सोर्स"
    }
  ],
  icerik: {
    ust: "इसमें क्या है?",
    baslik: "CarotOS ऐप्लिकेशन, बोर्ड के हिसाब से ढाले गए",
    giris: "AUL कम सेवाओं के साथ लाइट मोड में शुरू होता है। ज़्यादा सुविधाएँ चाहिए, तो कम्फ़र्ट मोड पर जाएँ।",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Carot सेंटर",
        metin: "CarotOS के सभी ऐप्लिकेशन एक ही विंडो से खोलें।"
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "सुरक्षा पैनल",
        metin: "फ़ॉर्म भरकर सुरक्षा टूल चलाएँ। चलने वाली कमांड भी दिखती है।"
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "अपने ही बोर्ड पर चलने वाले नकली लक्ष्यों पर असली टूल से अभ्यास करें।"
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "CarotOS स्टोर",
        metin: "जो सुरक्षा टूल पहले से इंस्टॉल नहीं हैं, वे और दूसरे ऐप्लिकेशन यहाँ से इंस्टॉल करें।"
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "स्वागत विज़ार्ड",
        metin: "पहली बार चालू करने पर सिस्टम से परिचय कराता है। भाषा और थीम भी यहीं चुनें।"
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "सिस्टम हेल्थ",
        metin: "सिस्टम की सुरक्षा सेटिंग जाँचता है और नतीजा अंक के रूप में दिखाता है।"
      }
    ]
  },
  secim: {
    ust: "कौन-सा चुनें?",
    baslik: "कंप्यूटर के लिए CarotOS, बोर्ड के लिए AUL",
    ozellik: "विशेषता",
    satirlar: [
      [
        "डिवाइस",
        "64-बिट कंप्यूटर (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "डेस्कटॉप",
        "XFCE",
        "IceWM"
      ],
      [
        "खाली समय में मेमोरी",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "इंस्टॉल किए गए टूल",
        "दस सुरक्षा टूल",
        "nmap, tcpdump, ufw, nikto, ClamAV; बाकी स्टोर से इंस्टॉल करें"
      ]
    ],
    surum: "रिलीज़",
    donanim: "Orange Pi 5 पर क्या काम करता है?",
    gruplar: [
      {
        tur: "tamam",
        ad: "बोर्ड पर जाँचा गया",
        ogeler: [
          "HDMI डिस्प्ले",
          "ईथरनेट (1 Gb/s)",
          "USB 2.0 और USB 3.0",
          "साइड वाला USB पोर्ट"
        ]
      },
      {
        tur: "bekliyor",
        ad: "अभी जाँचा नहीं गया",
        ogeler: [
          "USB Wi-Fi अडैप्टर",
          "ब्लूटूथ",
          "ऑडियो",
          "microSD से बूट"
        ]
      },
      {
        tur: "yok",
        ad: "समर्थित नहीं",
        ogeler: [
          "Orange Pi 5B, 5 Plus और 5 Pro",
          "दूसरे ARM बोर्ड"
        ]
      }
    ]
  },
  dl: {
    ust: "डाउनलोड",
    baslik: "CarotOS AUL",
    giris: "असली बोर्ड पर शुरू से अंत तक जाँचे बिना हम इमेज जारी नहीं करेंगे। डाउनलोड लिंक और सेटअप के चरण यहीं मिलेंगे।",
    girisYayinda: "इमेज को USB ड्राइव या SSD पर लिखें। डाउनलोड के बाद SHA-256 मान मिलाएँ।",
    kart: "बोर्ड",
    dosya: "फ़ाइल",
    boyut: "आकार",
    yayin: "रिलीज़ की तारीख़",
    birim: "GB",
    masaustu: "डेस्कटॉप",
    bekle: "अभी जारी नहीं हुआ",
    dugme: "इमेज डाउनलोड करें",
    adimBaslik: "रिलीज़ से पहले बाकी काम",
    adimlar: [
      "अंतिम इमेज को बोर्ड पर शुरू से अंत तक जाँचना",
      "पैच समेत नया सोर्स कोड प्रकाशित करना",
      "शुरुआती लोगों के लिए सेटअप गाइड लिखना"
    ],
    gerekli: "क्या चाहिए",
    gerekliler: [
      {
        ad: "बोर्ड",
        deger: "Orange Pi 5"
      },
      {
        ad: "बिजली",
        deger: "कम से कम 5 V, 4 A"
      },
      {
        ad: "स्टोरेज",
        deger: "USB ड्राइव या USB SSD"
      },
      {
        ad: "बूटलोडर",
        deger: "SPI मेमोरी में U-Boot"
      }
    ],
    bilinen: "ध्यान रखें",
    sorunlar: [
      "सिर्फ़ 8 GB मेमोरी वाले Orange Pi 5 पर जाँचा गया है।",
      "बिजली की आपूर्ति कमज़ोर हो तो USB डिस्क का कनेक्शन टूट सकता है।",
      "कुछ SATA-USB अडैप्टर बूट के समय दिक़्क़त दे सकते हैं।",
      "कर्नेल 6.18.56 पर ही रहेगा, क्योंकि नए संस्करण से HDMI काम नहीं करता था।",
      "पासवर्ड पहली बार चालू करने पर तय होते हैं। सेटअप पूरा होने तक बोर्ड को ऐसे नेटवर्क से न जोड़ें जिस पर भरोसा न हो।"
    ],
    hata: "गड़बड़ी की सूचना दें"
  },
  anaKart: {
    not: "Orange Pi 5 के लिए हल्का संस्करण (ARM Ultra Light)। IceWM पर चलता है और खाली समय में क़रीब 400 MB मेमोरी लेता है।",
    baglanti: "AUL पेज पर जाएँ"
  }
};

export default hi;
