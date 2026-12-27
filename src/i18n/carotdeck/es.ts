/* CarotDeck page: Spanish. */
import type { DeckMetin } from "./tr";

const es: DeckMetin = {
  baslik: "CarotDeck | Un ordenador CarotOS portátil con batería",
  aciklama: "Un ordenador portátil con batería que diseñamos para aprender ciberseguridad. Gira el modelo 3D, abre la tapa y examina cada pieza.",
  ust: "Hardware · prototipo",
  giris: "Un ordenador con batería, diseñado para aulas sin sala de informática. Gíralo, abre la tapa y mira dentro.",
  sayilar: [
    {
      sayi: "8 GB",
      etiket: "de memoria en una Orange Pi 5"
    },
    {
      sayi: "7,4 V",
      etiket: "batería de iones de litio"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "tamaño de la carcasa"
    },
    {
      sayi: "24 s",
      etiket: "del botón de encendido al escritorio"
    }
  ],
  model: {
    bolge: "Modelo 3D de CarotDeck",
    yukleniyor: "Cargando el modelo…",
    hata: "Este navegador no pudo abrir el modelo 3D.",
    gorsel: "CarotDeck: carcasa gris claro con logotipo azul en el lateral e interruptor principal rojo delante",
    kipler: [
      "Cerrado",
      "Abrir la tapa",
      "Desmontar"
    ],
    kipAria: "Vista",
    yaklas: "Acercar",
    uzaklas: "Alejar",
    sola: "Girar a la izquierda",
    saga: "Girar a la derecha",
    sifirla: "Reiniciar",
    ipucu: "Arrastra para girar. Toca una pieza para ver qué es.",
    liste: "Piezas"
  },
  parcalar: {
    govde: {
      ad: "Carcasa",
      metin: "Diseñada para imprimirse en 3D con plástico PETG, con aberturas para los puertos y entradas de aire en la base."
    },
    kapak: {
      ad: "Tapa",
      metin: "Se cierra con cuatro tornillos. El aire caliente sale por las ranuras y en el centro está la tortuga de CarotOS."
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "El ordenador en sí: procesador de ocho núcleos y 8 GB de memoria. Ejecuta CarotOS AUL."
    },
    pil: {
      ad: "Batería",
      metin: "Batería de iones de litio de dos celdas, 7,4 V y 3200 mAh. El equipo funciona sin enchufe."
    },
    ssd: {
      ad: "SSD",
      metin: "El sistema arranca desde aquí y aquí se guardan los archivos. Se conecta a la placa por USB."
    },
    fan: {
      ad: "Ventilador y conducto de aire",
      metin: "El conducto lleva el aire del ventilador directamente sobre el procesador."
    },
    usb3: {
      ad: "Concentrador USB 3.0",
      metin: "Cuatro puertos USB rápidos en la pared lateral."
    },
    usb2: {
      ad: "Concentrador USB 2.0",
      metin: "Aloja los adaptadores inalámbricos y ofrece un puerto al exterior."
    },
    kablosuz: {
      ad: "Wi-Fi y Bluetooth",
      metin: "Wi-Fi de doble banda, Bluetooth y un módulo Wi-Fi aparte."
    },
    guc: {
      ad: "Circuito de alimentación",
      metin: "Reduce la tensión de la batería a 5 voltios. Tiene fusible y desconecta la batería cuando se apaga el sistema."
    },
    anahtar: {
      ad: "Interruptor principal",
      metin: "El interruptor grande que desconecta por completo la batería."
    },
    buton: {
      ad: "Botón de encendido",
      metin: "Mantenlo pulsado uno o dos segundos para encender el equipo."
    },
    gosterge: {
      ad: "Indicador de batería",
      metin: "Muestra la carga restante con cuatro barras."
    },
    jak: {
      ad: "Puerto de carga",
      metin: "La batería se carga por aquí."
    }
  },
  durum: {
    ust: "Proyecto",
    baslik: "Un prototipo, no un producto a la venta",
    kartlar: [
      {
        baslik: "Funciona con CarotOS AUL",
        metin: "CarotDeck usa la versión ligera de CarotOS hecha para placas ARM.",
        baglanti: "Ir a la página de AUL"
      },
      {
        baslik: "CarotOS no lo necesita",
        metin: "CarotOS también funciona en tu propio PC. CarotDeck es para lugares que no tienen uno.",
        baglanti: "Descargar CarotOS"
      },
      {
        baslik: "El diseño continúa",
        metin: "El modelo muestra el último diseño. El tamaño y la posición de algunas piezas pueden cambiar.",
        baglanti: "Recibir novedades"
      }
    ]
  },
  anaKart: {
    not: "Ordenador CarotOS portátil con batería. Gira su modelo 3D y mira dentro.",
    etiket: "Prototipo",
    baglanti: "Explorar CarotDeck"
  }
};

export default es;
