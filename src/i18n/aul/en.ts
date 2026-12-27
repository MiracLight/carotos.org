/* CarotOS AUL page: English. */
import type { AulMetin } from "./tr";

const en: AulMetin = {
  baslik: "CarotOS AUL | Lightweight CarotOS for the Orange Pi 5",
  aciklama: "The lightweight CarotOS build for ARM single-board computers. Runs on the Orange Pi 5 with Debian 13 and IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "CarotOS on a computer that fits in your palm. A lightweight build for ARM boards, running on the Orange Pi 5 for now.",
  durum: "In preparation",
  yayinda: "Available",
  haber: "Tell me when it's out",
  indir: "Download",
  kaynak: "Source code",
  cizim: "Drawing of an Orange Pi 5 board with the CarotOS turtle in place of the processor",
  sayilar: [
    { sayi: "≈ 400 MB", etiket: "memory use when idle (Light Mode)" },
    { sayi: "8 GB", etiket: "memory of the board we tested" },
    { sayi: "5", etiket: "security tools installed, more in the Store" },
    { sayi: "GPL-3.0", etiket: "open source" },
  ],
  olcum: {
    ust: "Measured on the board",
    baslik: "Three problems from the real board, solved",
    giris: "These results come from an actual Orange Pi 5, not a virtual machine.",
    once: "Before",
    sonra: "After",
    kartlar: {
      takilma: {
        baslik: "Windows no longer stutter",
        birim: "Longest wait while dragging a window",
        metin: "The display driver waited on every frame, although this board does not need it. Our kernel patch removes that wait.",
      },
      ssd: {
        baslik: "Booted from SSD on every try",
        birim: "Successful boots from the USB 3.0 port, out of 4",
        metin: "We gave up speed for a reliable boot: reads dropped from 322 MB/s to 204 MB/s. Tested with a single SATA-to-USB adapter.",
      },
      guc: {
        baslik: "Boots even if the settings file is unreadable",
        birim: "Tested by removing the boot settings file",
        metin: "A sudden power cut could damage this file and stop the board from booting. The system now finds the partition it started from.",
        once: "Does not boot",
        sonra: "Desktop loads",
      },
    },
    katki: "We sent the stutter and power-cut fixes to Armbian. Both are approved and waiting to be merged:",
  },
  secim: {
    ust: "Which one?",
    baslik: "CarotOS for your PC, AUL for your board",
    ozellik: "Feature",
    satirlar: [
      ["Device", "64-bit PC (amd64)", "Orange Pi 5 (arm64)"],
      ["Desktop", "XFCE", "IceWM"],
      ["Idle memory", "≈ 550 MB", "≈ 400 MB"],
      ["Installed tools", "Ten security tools", "nmap, tcpdump, ufw, nikto, ClamAV; install the rest from the Store"],
    ],
    surum: "Release",
    donanim: "What works on the Orange Pi 5?",
    gruplar: [
      { tur: "tamam", ad: "Verified on the board", ogeler: ["HDMI video", "Ethernet (1 Gb/s)", "USB 2.0 and USB 3.0", "Side USB port"] },
      { tur: "bekliyor", ad: "Not verified yet", ogeler: ["USB Wi-Fi adapters", "Bluetooth", "Audio", "Booting from microSD"] },
      { tur: "yok", ad: "Not supported", ogeler: ["Orange Pi 5B, 5 Plus and 5 Pro", "Other ARM boards"] },
    ],
  },
  dl: {
    ust: "Download",
    baslik: "CarotOS AUL",
    giris: "We won't release the image until it has been tested from start to finish on a real board. The download link and setup steps will appear here.",
    girisYayinda: "Write the image to a USB drive or SSD. Compare the SHA-256 value after downloading.",
    kart: "Board",
    dosya: "File",
    boyut: "Size",
    yayin: "Released",
    birim: "GB",
    masaustu: "Desktop",
    bekle: "Not released yet",
    dugme: "Download the image",
    adimBaslik: "Left before release",
    adimlar: ["Testing the final image from start to finish on the board", "Publishing the current source code with its patches", "A setup guide for beginners"],
    gerekli: "What you need",
    gerekliler: [
      { ad: "Board", deger: "Orange Pi 5" },
      { ad: "Power", deger: "At least 5 V, 4 A" },
      { ad: "Storage", deger: "USB drive or USB SSD" },
      { ad: "Bootloader", deger: "U-Boot in SPI flash" },
    ],
    bilinen: "Good to know",
    sorunlar: [
      "Tested only on an Orange Pi 5 with 8 GB of memory.",
      "USB drives may disconnect if the power supply is weak.",
      "Some SATA-to-USB adapters may cause boot problems.",
      "The kernel stays at 6.18.56 because a newer one broke HDMI.",
      "You set the passwords on first boot. Until setup is finished, don't connect the board to a network you don't trust.",
    ],
    hata: "Report a bug",
  },
  anaKart: {
    not: "A lightweight build for the Orange Pi 5 (ARM Ultra Light). Runs IceWM and uses about 400 MB of memory when idle.",
    baglanti: "Go to the AUL page",
  },
};

export default en;
