/* CarotOS AUL page: German. */
import type { AulMetin } from "./tr";

const de: AulMetin = {
  baslik: "CarotOS AUL | Schlankes CarotOS für den Orange Pi 5",
  aciklama: "Die schlanke CarotOS-Variante für ARM-Einplatinenrechner. Läuft mit Debian 13 und IceWM auf dem Orange Pi 5.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS auf einem Rechner, der in die Handfläche passt. Eine schlanke Variante für ARM-Boards, vorerst für den Orange Pi 5.",
  durum: "In Vorbereitung",
  yayinda: "Verfügbar",
  haber: "Bei Erscheinen benachrichtigen",
  indir: "Herunterladen",
  kaynak: "Quellcode",
  cizim: "Zeichnung eines Orange Pi 5 mit der CarotOS-Schildkröte anstelle des Prozessors",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "Speicherverbrauch im Leerlauf (Light-Modus)"
    },
    {
      sayi: "8 GB",
      etiket: "Speicher des getesteten Boards"
    },
    {
      sayi: "5",
      etiket: "Sicherheitstools vorinstalliert, weitere im Store"
    },
    {
      sayi: "GPL-3.0",
      etiket: "Open Source"
    }
  ],
  olcum: {
    ust: "Auf dem Board gemessen",
    baslik: "Drei Probleme auf dem echten Board gelöst",
    giris: "Die Ergebnisse stammen von einem echten Orange Pi 5, nicht aus einer virtuellen Maschine.",
    once: "Vorher",
    sonra: "Nachher",
    kartlar: {
      takilma: {
        baslik: "Fenster ruckeln nicht mehr",
        birim: "Längste Wartezeit beim Verschieben eines Fensters",
        metin: "Der Grafiktreiber wartete bei jedem Bild, obwohl dieses Board das nicht braucht. Unser Kernel-Patch entfernt diese Wartezeit."
      },
      ssd: {
        baslik: "Start von der SSD bei jedem Versuch",
        birim: "Erfolgreiche Starts über USB 3.0, von 4 Versuchen",
        metin: "Für einen zuverlässigen Start haben wir auf Tempo verzichtet: Die Leserate sank von 322 MB/s auf 204 MB/s. Getestet mit nur einem SATA-USB-Adapter."
      },
      guc: {
        baslik: "Startet auch bei unlesbarer Konfigurationsdatei",
        birim: "Getestet, indem die Startkonfiguration entfernt wurde",
        metin: "Ein plötzlicher Stromausfall konnte diese Datei beschädigen, und das Board startete nicht mehr. Jetzt findet das System selbst die Partition, von der es gestartet ist.",
        once: "Startet nicht",
        sonra: "Desktop erscheint"
      }
    },
    katki: "Die Korrekturen für das Ruckeln und den Stromausfall haben wir an Armbian geschickt. Beide sind genehmigt und warten auf die Übernahme:"
  },
  secim: {
    ust: "Welche Version?",
    baslik: "CarotOS für den PC, AUL für das Board",
    ozellik: "Merkmal",
    satirlar: [
      [
        "Gerät",
        "64-Bit-PC (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "Desktop",
        "XFCE",
        "IceWM"
      ],
      [
        "Speicher im Leerlauf",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "Vorinstallierte Tools",
        "Zehn Sicherheitstools",
        "nmap, tcpdump, ufw, nikto, ClamAV; weitere über den Store"
      ]
    ],
    surum: "Version",
    donanim: "Was funktioniert auf dem Orange Pi 5?",
    gruplar: [
      {
        tur: "tamam",
        ad: "Auf dem Board geprüft",
        ogeler: [
          "HDMI-Bild",
          "Ethernet (1 Gbit/s)",
          "USB 2.0 und USB 3.0",
          "Seitlicher USB-Anschluss"
        ]
      },
      {
        tur: "bekliyor",
        ad: "Noch nicht geprüft",
        ogeler: [
          "USB-WLAN-Adapter",
          "Bluetooth",
          "Ton",
          "Start von microSD"
        ]
      },
      {
        tur: "yok",
        ad: "Nicht unterstützt",
        ogeler: [
          "Orange Pi 5B, 5 Plus und 5 Pro",
          "Andere ARM-Boards"
        ]
      }
    ]
  },
  dl: {
    ust: "Herunterladen",
    baslik: "CarotOS AUL",
    giris: "Das Abbild erscheint erst, wenn es auf einem echten Board von Anfang bis Ende getestet wurde. Download-Link und Einrichtungsschritte finden Sie dann hier.",
    girisYayinda: "Schreiben Sie das Abbild auf einen USB-Stick oder eine SSD. Vergleichen Sie nach dem Herunterladen den SHA-256-Wert.",
    kart: "Board",
    dosya: "Datei",
    boyut: "Größe",
    yayin: "Erschienen",
    birim: "GB",
    masaustu: "Desktop",
    bekle: "Noch nicht erschienen",
    dugme: "Abbild herunterladen",
    adimBaslik: "Vor der Veröffentlichung noch offen",
    adimlar: [
      "Das endgültige Abbild auf dem Board vollständig testen",
      "Den aktuellen Quellcode mit allen Patches veröffentlichen",
      "Eine Anleitung für Einsteiger schreiben"
    ],
    gerekli: "Was Sie brauchen",
    gerekliler: [
      {
        ad: "Board",
        deger: "Orange Pi 5"
      },
      {
        ad: "Strom",
        deger: "Mindestens 5 V, 4 A"
      },
      {
        ad: "Speicher",
        deger: "USB-Stick oder USB-SSD"
      },
      {
        ad: "Bootloader",
        deger: "U-Boot im SPI-Flash"
      }
    ],
    bilinen: "Gut zu wissen",
    sorunlar: [
      "Nur auf einem Orange Pi 5 mit 8 GB Speicher getestet.",
      "Bei schwacher Stromversorgung können USB-Laufwerke die Verbindung verlieren.",
      "Einige SATA-USB-Adapter können beim Start Probleme machen.",
      "Der Kernel bleibt bei 6.18.56, weil eine neuere Version die HDMI-Ausgabe störte.",
      "Die Passwörter legen Sie beim ersten Start fest. Verbinden Sie das Board bis zum Ende der Einrichtung nicht mit einem Netzwerk, dem Sie nicht vertrauen."
    ],
    hata: "Fehler melden"
  },
  anaKart: {
    not: "Schlanke Variante für den Orange Pi 5 (ARM Ultra Light). Läuft mit IceWM und braucht im Leerlauf etwa 400 MB Speicher.",
    baglanti: "Zur AUL-Seite"
  }
};

export default de;
