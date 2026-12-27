/* CarotOS AUL page: French. */
import type { AulMetin } from "./tr";

const fr: AulMetin = {
  baslik: "CarotOS AUL | CarotOS léger pour l’Orange Pi 5",
  aciklama: "La version légère de CarotOS pour les ordinateurs monocartes ARM. Elle fonctionne sur l’Orange Pi 5 avec Debian 13 et IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS sur un ordinateur qui tient dans la main. Une version légère pour les cartes ARM, disponible pour l’instant sur l’Orange Pi 5.",
  durum: "En préparation",
  yayinda: "Disponible",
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
  olcum: {
    ust: "Mesuré sur la carte",
    baslik: "Trois problèmes résolus sur une vraie carte",
    giris: "Ces résultats viennent d’un véritable Orange Pi 5, pas d’une machine virtuelle.",
    once: "Avant",
    sonra: "Après",
    kartlar: {
      takilma: {
        baslik: "Les fenêtres ne saccadent plus",
        birim: "Attente la plus longue en déplaçant une fenêtre",
        metin: "Le pilote d’affichage attendait à chaque image, alors que cette carte n’en a pas besoin. Notre correctif du noyau supprime cette attente."
      },
      ssd: {
        baslik: "Démarrage depuis le SSD à chaque essai",
        birim: "Démarrages réussis sur le port USB 3.0, sur 4 essais",
        metin: "Nous avons sacrifié la vitesse pour un démarrage fiable : la lecture est passée de 322 à 204 Mo/s. Testé avec un seul adaptateur SATA-USB."
      },
      guc: {
        baslik: "Démarre même si le fichier de configuration est illisible",
        birim: "Testé en retirant le fichier de configuration du démarrage",
        metin: "Une coupure de courant pouvait endommager ce fichier et empêcher le démarrage. Le système retrouve désormais lui-même la partition d’où il a démarré.",
        once: "Ne démarre pas",
        sonra: "Le bureau s’affiche"
      }
    },
    katki: "Nous avons envoyé à Armbian les correctifs des saccades et de la coupure de courant. Les deux sont approuvés et attendent d’être intégrés :"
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
