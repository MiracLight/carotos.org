/* CarotDeck page: French. */
import type { DeckMetin } from "./tr";

const fr: DeckMetin = {
  baslik: "CarotDeck | Un ordinateur CarotOS portable sur batterie",
  aciklama: "Un ordinateur portable sur batterie que nous avons conçu pour apprendre la cybersécurité. Faites tourner le modèle 3D, ouvrez le couvercle et examinez chaque pièce.",
  ust: "Matériel · prototype",
  giris: "Un ordinateur sur batterie, conçu pour les classes sans salle informatique. Faites-le tourner, ouvrez le couvercle et regardez à l’intérieur.",
  sayilar: [
    {
      sayi: "8 Go",
      etiket: "de mémoire sur un Orange Pi 5"
    },
    {
      sayi: "7,4 V",
      etiket: "batterie lithium-ion"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "taille du boîtier"
    },
    {
      sayi: "24 s",
      etiket: "du bouton d’alimentation au bureau"
    }
  ],
  model: {
    bolge: "Modèle 3D du CarotDeck",
    yukleniyor: "Chargement du modèle…",
    hata: "Ce navigateur n’a pas pu ouvrir le modèle 3D.",
    gorsel: "CarotDeck : boîtier gris clair, logo bleu sur le côté et interrupteur principal rouge à l’avant",
    kipler: [
      "Fermé",
      "Ouvrir le couvercle",
      "Démonter"
    ],
    kipAria: "Vue",
    yaklas: "Zoom avant",
    uzaklas: "Zoom arrière",
    sola: "Tourner à gauche",
    saga: "Tourner à droite",
    sifirla: "Réinitialiser",
    ipucu: "Faites glisser pour tourner. Touchez une pièce pour savoir ce que c’est.",
    liste: "Pièces"
  },
  parcalar: {
    govde: {
      ad: "Boîtier",
      metin: "Conçu pour être imprimé en 3D en plastique PETG, avec des ouvertures pour les ports et des entrées d’air dans le fond."
    },
    kapak: {
      ad: "Couvercle",
      metin: "Fixé par quatre vis. L’air chaud sort par les fentes, et la tortue CarotOS occupe le centre."
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "L’ordinateur lui-même : processeur à huit cœurs et 8 Go de mémoire. Il fait tourner CarotOS AUL."
    },
    pil: {
      ad: "Batterie",
      metin: "Batterie lithium-ion à deux cellules, 7,4 V et 3200 mAh. L’appareil fonctionne sans prise de courant."
    },
    ssd: {
      ad: "SSD",
      metin: "Le système démarre d’ici et vos fichiers y sont stockés. Il est relié à la carte en USB."
    },
    fan: {
      ad: "Ventilateur et conduit d’air",
      metin: "Le conduit amène l’air du ventilateur directement au-dessus du processeur."
    },
    usb3: {
      ad: "Hub USB 3.0",
      metin: "Quatre ports USB rapides sur la paroi latérale."
    },
    usb2: {
      ad: "Hub USB 2.0",
      metin: "Accueille les adaptateurs sans fil et offre un port vers l’extérieur."
    },
    kablosuz: {
      ad: "Wi-Fi et Bluetooth",
      metin: "Wi-Fi double bande, Bluetooth et un module Wi-Fi séparé."
    },
    guc: {
      ad: "Circuit d’alimentation",
      metin: "Abaisse la tension de la batterie à 5 volts. Il possède un fusible et déconnecte la batterie à l’arrêt du système."
    },
    anahtar: {
      ad: "Interrupteur principal",
      metin: "Le grand interrupteur qui coupe complètement la batterie."
    },
    buton: {
      ad: "Bouton d’alimentation",
      metin: "Maintenez-le une à deux secondes pour allumer l’appareil."
    },
    gosterge: {
      ad: "Jauge de batterie",
      metin: "Affiche la charge restante avec quatre barres."
    },
    jak: {
      ad: "Port de charge",
      metin: "La batterie se recharge par ici."
    }
  },
  durum: {
    ust: "Projet",
    baslik: "Un prototype, pas un produit à vendre",
    kartlar: [
      {
        baslik: "Fonctionne avec CarotOS AUL",
        metin: "CarotDeck utilise la version légère de CarotOS conçue pour les cartes ARM.",
        baglanti: "Voir la page AUL"
      },
      {
        baslik: "Pas nécessaire pour CarotOS",
        metin: "CarotOS fonctionne aussi sur votre propre PC. CarotDeck est destiné aux lieux qui n’en ont pas.",
        baglanti: "Télécharger CarotOS"
      },
      {
        baslik: "Conception en cours",
        metin: "Le modèle montre la dernière version. La taille et la position de certaines pièces peuvent changer.",
        baglanti: "Être informé"
      }
    ]
  },
  anaKart: {
    not: "Ordinateur CarotOS portable sur batterie. Faites tourner son modèle 3D et regardez à l’intérieur.",
    etiket: "Prototype",
    baglanti: "Découvrir CarotDeck"
  }
};

export default fr;
