/* CarotOS AUL page: French. */
import type { AulMetin } from "./tr";

const fr: AulMetin = {
  baslik: "CarotOS AUL | CarotOS léger pour l’Orange Pi 5",
  aciklama: "La version légère de CarotOS pour les ordinateurs monocartes ARM. Elle fonctionne sur l’Orange Pi 5 avec Debian 13 et IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS sur un ordinateur qui tient dans la main. Une version légère pour les cartes ARM, disponible pour l’instant sur l’Orange Pi 5.",
  durum: "En préparation",
  yayinda: "Disponible",
  deneme: "Version de test",
  haber: "Me prévenir à la sortie",
  indir: "Télécharger",
  kaynak: "Code source",
  cizim: "Dessin d’une carte Orange Pi 5 avec la tortue CarotOS à la place du processeur",
  sayilar: [
    {
      sayi: "≈ 400 Mo",
      etiket: "mémoire utilisée au repos (mode léger)"
    },
    {
      sayi: "8 Go",
      etiket: "mémoire de la carte testée"
    },
    {
      sayi: "5",
      etiket: "outils de sécurité installés, d’autres dans la Boutique"
    },
    {
      sayi: "GPL-3.0",
      etiket: "open source"
    }
  ],
  icerik: {
    ust: "Que contient-il ?",
    baslik: "Les applications CarotOS, adaptées à la carte",
    giris: "AUL démarre en mode léger, avec peu de services. Passez au mode confort si vous en voulez plus.",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Centre Carot",
        metin: "Ouvrez toutes les applications CarotOS depuis une seule fenêtre."
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "Panneau de sécurité",
        metin: "Utilisez les outils de sécurité en remplissant un formulaire. La commande exécutée reste visible."
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "Entraînez-vous avec de vrais outils sur des cibles fictives, sur votre propre carte."
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "Boutique CarotOS",
        metin: "Installez d’autres applications et les outils de sécurité qui ne sont pas fournis d’origine."
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "Assistant de bienvenue",
        metin: "Présente le système au premier démarrage. Vous y choisissez aussi la langue et le thème."
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "Santé du système",
        metin: "Vérifie les réglages de sécurité du système et affiche le résultat sous forme de note."
      }
    ]
  },
  secim: {
    ust: "Laquelle ?",
    baslik: "CarotOS pour votre PC, AUL pour votre carte",
    ozellik: "Caractéristique",
    satirlar: [
      [
        "Appareil",
        "PC 64 bits (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "Bureau",
        "XFCE",
        "IceWM"
      ],
      [
        "Mémoire au repos",
        "≈ 550 Mo",
        "≈ 400 Mo"
      ],
      [
        "Outils installés",
        "Dix outils de sécurité",
        "nmap, tcpdump, ufw, nikto, ClamAV ; les autres depuis la Boutique"
      ]
    ],
    surum: "Version",
    donanim: "Qu’est-ce qui fonctionne sur l’Orange Pi 5 ?",
    gruplar: [
      {
        tur: "tamam",
        ad: "Vérifié sur la carte",
        ogeler: [
          "Affichage HDMI",
          "Ethernet (1 Gbit/s)",
          "USB 2.0 et USB 3.0",
          "Port USB latéral"
        ]
      },
      {
        tur: "bekliyor",
        ad: "Pas encore vérifié",
        ogeler: [
          "Adaptateurs Wi-Fi USB",
          "Bluetooth",
          "Son",
          "Démarrage depuis une microSD"
        ]
      },
      {
        tur: "yok",
        ad: "Non pris en charge",
        ogeler: [
          "Orange Pi 5B, 5 Plus et 5 Pro",
          "Autres cartes ARM"
        ]
      }
    ]
  },
  dl: {
    ust: "Téléchargement",
    baslik: "CarotOS AUL",
    giris: "L’image ne sera publiée qu’après un test complet sur une vraie carte. Le lien de téléchargement et les étapes d’installation apparaîtront ici.",
    girisYayinda: "Écrivez l’image sur une clé USB ou un SSD. Après le téléchargement, comparez la valeur SHA-256.",
    girisDeneme: "Ceci est une version de test. Les images précédentes ont fonctionné sur l’Orange Pi 5, mais celle-ci n’a pas encore été testée sur une vraie carte. Ne l’écrivez pas sur un disque contenant des fichiers importants.",
    kurulum: "Installation",
    kurulumAdim: [
      "Téléchargez le fichier et comparez la valeur SHA-256.",
      "Avec balenaEtcher, écrivez-le sur une clé USB, un SSD ou une carte microSD vide. Tout son contenu sera effacé.",
      "Pour démarrer en USB, la carte doit avoir U-Boot dans sa mémoire SPI. Si celle-ci est vide, essayez une microSD ; nous n’avons pas encore testé cette méthode.",
      "Allumez la carte. Si une connexion est demandée, saisissez root / 1234, puis choisissez vos mots de passe et votre nom d’utilisateur.",
    ],
    kart: "Carte",
    dosya: "Fichier",
    boyut: "Taille",
    yayin: "Publication",
    birim: "Go",
    masaustu: "Bureau",
    bekle: "Pas encore publié",
    dugme: "Télécharger l’image",
    adimBaslik: "Reste à faire avant la sortie",
    adimlar: [
      "Tester l’image finale de bout en bout sur la carte",
      "Publier le code source à jour avec ses correctifs",
      "Rédiger un guide d’installation pour débutants"
    ],
    gerekli: "Ce qu’il vous faut",
    gerekliler: [
      {
        ad: "Carte",
        deger: "Orange Pi 5"
      },
      {
        ad: "Alimentation",
        deger: "Au moins 5 V, 4 A"
      },
      {
        ad: "Stockage",
        deger: "Clé USB ou SSD USB"
      },
      {
        ad: "Chargeur d’amorçage",
        deger: "U-Boot dans la mémoire SPI"
      }
    ],
    bilinen: "Bon à savoir",
    sorunlar: [
      "Testé uniquement sur un Orange Pi 5 avec 8 Go de mémoire.",
      "Les disques USB peuvent se déconnecter si l’alimentation est trop faible.",
      "Certains adaptateurs SATA-USB peuvent poser problème au démarrage.",
      "Le noyau reste en 6.18.56, car une version plus récente cassait la sortie HDMI.",
      "Vous choisissez les mots de passe au premier démarrage. D’ici la fin de l’installation, ne connectez pas la carte à un réseau auquel vous ne faites pas confiance."
    ],
    hata: "Signaler un bug"
  },
  anaKart: {
    not: "Version légère pour l’Orange Pi 5 (ARM Ultra Light). Elle utilise IceWM et environ 400 Mo de mémoire au repos.",
    baglanti: "Voir la page AUL"
  }
};

export default fr;
