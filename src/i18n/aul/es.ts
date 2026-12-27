/* CarotOS AUL page: Spanish. */
import type { AulMetin } from "./tr";

const es: AulMetin = {
  baslik: "CarotOS AUL | CarotOS ligero para la Orange Pi 5",
  aciklama: "La versión ligera de CarotOS para ordenadores ARM de placa única. Funciona en la Orange Pi 5 con Debian 13 e IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS en un ordenador que cabe en la palma de la mano. Una versión ligera para placas ARM que, por ahora, funciona en la Orange Pi 5.",
  durum: "En preparación",
  yayinda: "Disponible",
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
  olcum: {
    ust: "Medido en la placa",
    baslik: "Tres problemas resueltos en una placa real",
    giris: "Estos resultados son de una Orange Pi 5 real, no de una máquina virtual.",
    once: "Antes",
    sonra: "Después",
    kartlar: {
      takilma: {
        baslik: "Las ventanas ya no se atascan",
        birim: "Espera más larga al arrastrar una ventana",
        metin: "El controlador de pantalla esperaba en cada fotograma, aunque esta placa no lo necesita. Nuestro parche del kernel elimina esa espera."
      },
      ssd: {
        baslik: "Arrancó desde el SSD en todos los intentos",
        birim: "Arranques correctos por USB 3.0, de 4 intentos",
        metin: "Renunciamos a velocidad por un arranque fiable: la lectura bajó de 322 a 204 MB/s. Probado con un solo adaptador SATA-USB."
      },
      guc: {
        baslik: "Arranca aunque no se pueda leer el archivo de ajustes",
        birim: "Probado quitando el archivo de ajustes de arranque",
        metin: "Un corte de luz podía dañar este archivo e impedir el arranque. Ahora el sistema encuentra por sí mismo la partición desde la que arrancó.",
        once: "No arranca",
        sonra: "Aparece el escritorio"
      }
    },
    katki: "Enviamos a Armbian las correcciones de los atascos y del corte de luz. Ambas están aprobadas y pendientes de integrarse:"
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
