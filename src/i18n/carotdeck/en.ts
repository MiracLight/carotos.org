/* CarotDeck page: English. */
import type { DeckMetin } from "./tr";

const en: DeckMetin = {
  baslik: "CarotDeck | A portable, battery-powered CarotOS computer",
  aciklama: "A portable, battery-powered computer we designed for learning cyber security. Turn the 3D model, open the lid and look at every part.",
  ust: "Hardware · prototype",
  giris: "A battery-powered computer we designed for classrooms without a computer lab. Turn it around, open the lid and look inside.",
  sayilar: [
    { sayi: "8 GB", etiket: "of memory on an Orange Pi 5" },
    { sayi: "7.4 V", etiket: "lithium-ion battery" },
    { sayi: "28 × 16 cm", etiket: "case size" },
    { sayi: "24 s", etiket: "from power button to desktop" },
  ],
  model: {
    bolge: "CarotDeck 3D model",
    yukleniyor: "Loading the model…",
    hata: "This browser could not open the 3D model.",
    gorsel: "CarotDeck: light grey case with a blue logo on the side wall and a red main switch at the front",
    kipler: ["Closed", "Open the lid", "Take it apart"],
    kipAria: "View",
    yaklas: "Zoom in",
    uzaklas: "Zoom out",
    sola: "Turn left",
    saga: "Turn right",
    sifirla: "Start over",
    ipucu: "Drag to turn. Tap a part to see what it is.",
    liste: "Parts",
  },
  parcalar: {
    govde: { ad: "Case", metin: "Designed to be 3D printed in PETG plastic, with openings for the ports and air intakes in the base." },
    kapak: { ad: "Lid", metin: "Held by four screws. Warm air leaves through the slots, and the CarotOS turtle sits in the middle." },
    kart: { ad: "Orange Pi 5", metin: "The computer itself: an eight-core processor and 8 GB of memory. It runs CarotOS AUL." },
    pil: { ad: "Battery", metin: "A two-cell lithium-ion battery, 7.4 V and 3200 mAh. The device runs without a wall socket." },
    ssd: { ad: "SSD", metin: "The system starts from here and your files live here. It connects to the board over USB." },
    fan: { ad: "Fan and air duct", metin: "The duct carries air from the fan straight over the processor." },
    usb3: { ad: "USB 3.0 hub", metin: "Four fast USB ports on the side wall." },
    usb2: { ad: "USB 2.0 hub", metin: "Holds the wireless adapters and opens one port to the outside." },
    kablosuz: { ad: "Wi-Fi and Bluetooth", metin: "Dual-band Wi-Fi, Bluetooth and a separate Wi-Fi module." },
    guc: { ad: "Power circuit", metin: "Lowers the battery voltage to 5 volts. It has a fuse and disconnects the battery when the system shuts down." },
    anahtar: { ad: "Main switch", metin: "The large switch that fully disconnects the battery." },
    buton: { ad: "Power button", metin: "Hold it for a second or two to turn the device on." },
    gosterge: { ad: "Battery gauge", metin: "Shows the remaining charge with four bars." },
    jak: { ad: "Charging port", metin: "The battery charges through here." },
  },
  durum: {
    ust: "Project",
    baslik: "A prototype, not a product for sale",
    kartlar: [
      { baslik: "Runs CarotOS AUL", metin: "CarotDeck uses the lightweight CarotOS build made for ARM boards.", baglanti: "Go to the AUL page" },
      { baslik: "Not required for CarotOS", metin: "CarotOS also runs on your own PC. CarotDeck is for places that don't have one.", baglanti: "Download CarotOS" },
      { baslik: "Still being designed", metin: "The model shows the latest design. The size and position of some parts may change.", baglanti: "Get updates" },
    ],
  },
  anaKart: { not: "A portable, battery-powered CarotOS computer. Turn its 3D model around and look inside.", etiket: "Prototype", baglanti: "Explore CarotDeck" },
};

export default en;
