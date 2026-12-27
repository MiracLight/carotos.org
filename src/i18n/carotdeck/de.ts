/* CarotDeck page: German. */
import type { DeckMetin } from "./tr";

const de: DeckMetin = {
  baslik: "CarotDeck | Tragbarer CarotOS-Rechner mit Akku",
  aciklama: "Ein tragbarer Rechner mit Akku, den wir zum Lernen von Cybersicherheit entworfen haben. Drehen Sie das 3D-Modell, öffnen Sie den Deckel und sehen Sie sich jedes Teil an.",
  ust: "Hardware · Prototyp",
  giris: "Ein Rechner mit Akku, entworfen für Klassenzimmer ohne Computerraum. Drehen Sie ihn, öffnen Sie den Deckel und schauen Sie hinein.",
  sayilar: [
    {
      sayi: "8 GB",
      etiket: "Speicher auf einem Orange Pi 5"
    },
    {
      sayi: "7,4 V",
      etiket: "Lithium-Ionen-Akku"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "Gehäusegröße"
    },
    {
      sayi: "24 s",
      etiket: "vom Einschalten bis zum Desktop"
    }
  ],
  model: {
    bolge: "3D-Modell des CarotDeck",
    yukleniyor: "Modell wird geladen…",
    hata: "Dieser Browser konnte das 3D-Modell nicht öffnen.",
    gorsel: "CarotDeck: hellgraues Gehäuse mit blauem Logo an der Seitenwand und rotem Hauptschalter vorn",
    kipler: [
      "Geschlossen",
      "Deckel öffnen",
      "Zerlegen"
    ],
    kipAria: "Ansicht",
    yaklas: "Vergrößern",
    uzaklas: "Verkleinern",
    sola: "Nach links drehen",
    saga: "Nach rechts drehen",
    sifirla: "Zurücksetzen",
    ipucu: "Zum Drehen ziehen. Tippen Sie auf ein Teil, um zu sehen, was es ist.",
    liste: "Teile"
  },
  parcalar: {
    govde: {
      ad: "Gehäuse",
      metin: "Für den 3D-Druck aus PETG-Kunststoff entworfen, mit Öffnungen für die Anschlüsse und Lufteinlässen im Boden."
    },
    kapak: {
      ad: "Deckel",
      metin: "Wird mit vier Schrauben befestigt. Durch die Schlitze entweicht warme Luft, in der Mitte sitzt die CarotOS-Schildkröte."
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "Der eigentliche Rechner: Achtkernprozessor und 8 GB Speicher. Darauf läuft CarotOS AUL."
    },
    pil: {
      ad: "Akku",
      metin: "Lithium-Ionen-Akku mit zwei Zellen, 7,4 V und 3200 mAh. Das Gerät läuft ohne Steckdose."
    },
    ssd: {
      ad: "SSD",
      metin: "Von hier startet das System, hier liegen die Dateien. Sie ist per USB mit dem Board verbunden."
    },
    fan: {
      ad: "Lüfter und Luftkanal",
      metin: "Der Kanal leitet die Luft des Lüfters direkt über den Prozessor."
    },
    usb3: {
      ad: "USB-3.0-Hub",
      metin: "Vier schnelle USB-Anschlüsse an der Seitenwand."
    },
    usb2: {
      ad: "USB-2.0-Hub",
      metin: "Nimmt die Funkadapter auf, ein Anschluss führt nach außen."
    },
    kablosuz: {
      ad: "WLAN und Bluetooth",
      metin: "Dualband-WLAN, Bluetooth und ein separates WLAN-Modul."
    },
    guc: {
      ad: "Stromversorgung",
      metin: "Senkt die Akkuspannung auf 5 Volt. Sie hat eine Sicherung und trennt den Akku, wenn das System herunterfährt."
    },
    anahtar: {
      ad: "Hauptschalter",
      metin: "Der große Schalter, der den Akku vollständig trennt."
    },
    buton: {
      ad: "Einschalttaste",
      metin: "Zum Einschalten ein bis zwei Sekunden gedrückt halten."
    },
    gosterge: {
      ad: "Akkuanzeige",
      metin: "Zeigt die Restladung mit vier Balken."
    },
    jak: {
      ad: "Ladebuchse",
      metin: "Hier wird der Akku geladen."
    }
  },
  durum: {
    ust: "Projekt",
    baslik: "Ein Prototyp, kein Produkt zum Kaufen",
    kartlar: [
      {
        baslik: "Läuft mit CarotOS AUL",
        metin: "CarotDeck nutzt die schlanke CarotOS-Variante für ARM-Boards.",
        baglanti: "Zur AUL-Seite"
      },
      {
        baslik: "Für CarotOS nicht nötig",
        metin: "CarotOS läuft auch auf Ihrem eigenen PC. CarotDeck ist für Orte ohne Rechner gedacht.",
        baglanti: "CarotOS herunterladen"
      },
      {
        baslik: "Noch in Entwicklung",
        metin: "Das Modell zeigt den neuesten Entwurf. Größe und Lage einiger Teile können sich ändern.",
        baglanti: "Auf dem Laufenden bleiben"
      }
    ]
  },
  anaKart: {
    not: "Tragbarer CarotOS-Rechner mit Akku. Drehen Sie das 3D-Modell und schauen Sie hinein.",
    etiket: "Prototyp",
    baglanti: "CarotDeck ansehen"
  }
};

export default de;
