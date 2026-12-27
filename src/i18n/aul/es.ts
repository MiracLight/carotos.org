/* CarotOS AUL page: Spanish. */
import type { AulMetin } from "./tr";

const es: AulMetin = {
  baslik: "CarotOS AUL | CarotOS ligero para la Orange Pi 5",
  aciklama: "La versión ligera de CarotOS para ordenadores ARM de placa única. Funciona en la Orange Pi 5 con Debian 13 e IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS en un ordenador que cabe en la palma de la mano. Una versión ligera para placas ARM que, por ahora, funciona en la Orange Pi 5.",
  durum: "En preparación",
  yayinda: "Disponible",
  deneme: "Versión de prueba",
  haber: "Avísame cuando salga",
  indir: "Descargar",
  kaynak: "Código fuente",
  cizim: "Dibujo de una placa Orange Pi 5 con la tortuga de CarotOS en el lugar del procesador",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "memoria en reposo (modo ligero)"
    },
    {
      sayi: "8 GB",
      etiket: "memoria de la placa probada"
    },
    {
      sayi: "5",
      etiket: "herramientas de seguridad instaladas, más en la Tienda"
    },
    {
      sayi: "GPL-3.0",
      etiket: "código abierto"
    }
  ],
  icerik: {
    ust: "¿Qué incluye?",
    baslik: "Las aplicaciones de CarotOS, adaptadas a la placa",
    giris: "AUL arranca en modo ligero, con pocos servicios. Si quieres más, cambia al modo confort.",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Centro Carot",
        metin: "Abre todas las aplicaciones de CarotOS desde una sola ventana."
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "Panel de seguridad",
        metin: "Usa las herramientas de seguridad rellenando un formulario. También verás el comando que se ejecuta."
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "Practica con herramientas reales sobre objetivos simulados en tu propia placa."
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "Tienda de CarotOS",
        metin: "Instala otras aplicaciones y las herramientas de seguridad que no vienen incluidas."
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "Asistente de bienvenida",
        metin: "Presenta el sistema en el primer arranque. Aquí también eliges el idioma y el tema."
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "Salud del sistema",
        metin: "Revisa los ajustes de seguridad del sistema y muestra el resultado con una puntuación."
      }
    ]
  },
  secim: {
    ust: "¿Cuál elegir?",
    baslik: "CarotOS para tu PC, AUL para tu placa",
    ozellik: "Característica",
    satirlar: [
      [
        "Dispositivo",
        "PC de 64 bits (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "Escritorio",
        "XFCE",
        "IceWM"
      ],
      [
        "Memoria en reposo",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "Herramientas instaladas",
        "Diez herramientas de seguridad",
        "nmap, tcpdump, ufw, nikto, ClamAV; el resto desde la Tienda"
      ]
    ],
    surum: "Versión",
    donanim: "¿Qué funciona en la Orange Pi 5?",
    gruplar: [
      {
        tur: "tamam",
        ad: "Verificado en la placa",
        ogeler: [
          "Imagen por HDMI",
          "Ethernet (1 Gb/s)",
          "USB 2.0 y USB 3.0",
          "Puerto USB lateral"
        ]
      },
      {
        tur: "bekliyor",
        ad: "Aún sin verificar",
        ogeler: [
          "Adaptadores Wi-Fi USB",
          "Bluetooth",
          "Sonido",
          "Arranque desde microSD"
        ]
      },
      {
        tur: "yok",
        ad: "Sin soporte",
        ogeler: [
          "Orange Pi 5B, 5 Plus y 5 Pro",
          "Otras placas ARM"
        ]
      }
    ]
  },
  dl: {
    ust: "Descarga",
    baslik: "CarotOS AUL",
    giris: "No publicaremos la imagen hasta probarla de principio a fin en una placa real. El enlace de descarga y los pasos de instalación aparecerán aquí.",
    girisYayinda: "Graba la imagen en una memoria USB o un SSD. Después de descargarla, compara el valor SHA-256.",
    girisDeneme: "Esta es una versión de prueba. Las imágenes anteriores funcionaron en la Orange Pi 5, pero esta aún no se ha probado en una placa real. No la grabes en un disco con archivos importantes.",
    kurulum: "Instalación",
    kurulumAdim: [
      "Descarga el archivo y compara el valor SHA-256.",
      "Grábalo con balenaEtcher en una memoria USB, un SSD o una microSD vacíos. Se borrará todo su contenido.",
      "Para arrancar desde USB, la placa necesita U-Boot en la memoria SPI. Si está vacía, prueba con microSD; aún no hemos probado esa vía.",
      "Enciende la placa. Si pide iniciar sesión, escribe root / 1234 y después elige tus contraseñas y tu nombre de usuario.",
    ],
    kart: "Placa",
    dosya: "Archivo",
    boyut: "Tamaño",
    yayin: "Publicación",
    birim: "GB",
    masaustu: "Escritorio",
    bekle: "Aún no publicado",
    dugme: "Descargar la imagen",
    adimBaslik: "Pendiente antes de publicar",
    adimlar: [
      "Probar la imagen final de principio a fin en la placa",
      "Publicar el código fuente actualizado con sus parches",
      "Escribir una guía de instalación para principiantes"
    ],
    gerekli: "Qué necesitas",
    gerekliler: [
      {
        ad: "Placa",
        deger: "Orange Pi 5"
      },
      {
        ad: "Alimentación",
        deger: "Al menos 5 V, 4 A"
      },
      {
        ad: "Almacenamiento",
        deger: "Memoria USB o SSD USB"
      },
      {
        ad: "Gestor de arranque",
        deger: "U-Boot en la memoria SPI"
      }
    ],
    bilinen: "Conviene saber",
    sorunlar: [
      "Probado solo en una Orange Pi 5 con 8 GB de memoria.",
      "Los discos USB pueden desconectarse si la alimentación es débil.",
      "Algunos adaptadores SATA-USB pueden dar problemas al arrancar.",
      "El kernel se queda en 6.18.56 porque una versión más nueva estropeaba el HDMI.",
      "Las contraseñas se eligen en el primer arranque. Hasta terminar la configuración, no conectes la placa a una red en la que no confíes."
    ],
    hata: "Informar de un error"
  },
  anaKart: {
    not: "Versión ligera para la Orange Pi 5 (ARM Ultra Light). Usa IceWM y unos 400 MB de memoria en reposo.",
    baglanti: "Ir a la página de AUL"
  }
};

export default es;
