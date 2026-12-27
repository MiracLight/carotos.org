/* CarotDeck page: Portuguese (Brazil). */
import type { DeckMetin } from "./tr";

const pt: DeckMetin = {
  baslik: "CarotDeck | Um computador CarotOS portátil a bateria",
  aciklama: "Um computador portátil a bateria que projetamos para aprender segurança cibernética. Gire o modelo 3D, abra a tampa e veja cada peça.",
  ust: "Hardware · protótipo",
  giris: "Um computador a bateria, projetado para salas de aula sem laboratório de informática. Gire, abra a tampa e olhe por dentro.",
  sayilar: [
    {
      sayi: "8 GB",
      etiket: "de memória em uma Orange Pi 5"
    },
    {
      sayi: "7,4 V",
      etiket: "bateria de íons de lítio"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "tamanho do gabinete"
    },
    {
      sayi: "24 s",
      etiket: "do botão de ligar à área de trabalho"
    }
  ],
  model: {
    bolge: "Modelo 3D do CarotDeck",
    yukleniyor: "Carregando o modelo…",
    hata: "Este navegador não conseguiu abrir o modelo 3D.",
    gorsel: "CarotDeck: gabinete cinza-claro com logotipo azul na lateral e chave geral vermelha na frente",
    kipler: [
      "Fechado",
      "Abrir a tampa",
      "Desmontar"
    ],
    kipAria: "Visualização",
    yaklas: "Aproximar",
    uzaklas: "Afastar",
    sola: "Girar para a esquerda",
    saga: "Girar para a direita",
    sifirla: "Recomeçar",
    ipucu: "Arraste para girar. Toque em uma peça para ver o que é.",
    liste: "Peças"
  },
  parcalar: {
    govde: {
      ad: "Gabinete",
      metin: "Projetado para impressão 3D em plástico PETG, com aberturas para as portas e entradas de ar na base."
    },
    kapak: {
      ad: "Tampa",
      metin: "Presa por quatro parafusos. O ar quente sai pelas ranhuras, e a tartaruga do CarotOS fica no centro."
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "O computador em si: processador de oito núcleos e 8 GB de memória. Roda o CarotOS AUL."
    },
    pil: {
      ad: "Bateria",
      metin: "Bateria de íons de lítio com duas células, 7,4 V e 3200 mAh. O aparelho funciona sem tomada."
    },
    ssd: {
      ad: "SSD",
      metin: "O sistema inicia daqui e os arquivos ficam aqui. É ligado à placa por USB."
    },
    fan: {
      ad: "Ventoinha e duto de ar",
      metin: "O duto leva o ar da ventoinha direto para cima do processador."
    },
    usb3: {
      ad: "Hub USB 3.0",
      metin: "Quatro portas USB rápidas na parede lateral."
    },
    usb2: {
      ad: "Hub USB 2.0",
      metin: "Abriga os adaptadores sem fio e oferece uma porta externa."
    },
    kablosuz: {
      ad: "Wi-Fi e Bluetooth",
      metin: "Wi-Fi de banda dupla, Bluetooth e um módulo Wi-Fi separado."
    },
    guc: {
      ad: "Circuito de energia",
      metin: "Reduz a tensão da bateria para 5 volts. Tem fusível e desconecta a bateria quando o sistema é desligado."
    },
    anahtar: {
      ad: "Chave geral",
      metin: "A chave grande que desconecta totalmente a bateria."
    },
    buton: {
      ad: "Botão de ligar",
      metin: "Segure por um ou dois segundos para ligar o aparelho."
    },
    gosterge: {
      ad: "Indicador de bateria",
      metin: "Mostra a carga restante com quatro barras."
    },
    jak: {
      ad: "Entrada de carga",
      metin: "A bateria é carregada por aqui."
    }
  },
  durum: {
    ust: "Projeto",
    baslik: "Um protótipo, não um produto à venda",
    kartlar: [
      {
        baslik: "Roda o CarotOS AUL",
        metin: "O CarotDeck usa a versão leve do CarotOS feita para placas ARM.",
        baglanti: "Ir para a página do AUL"
      },
      {
        baslik: "O CarotOS não precisa dele",
        metin: "O CarotOS também roda no seu próprio PC. O CarotDeck é para lugares que não têm um.",
        baglanti: "Baixar o CarotOS"
      },
      {
        baslik: "Projeto em andamento",
        metin: "O modelo mostra o projeto mais recente. O tamanho e a posição de algumas peças podem mudar.",
        baglanti: "Receber novidades"
      }
    ]
  },
  anaKart: {
    not: "Computador CarotOS portátil a bateria. Gire o modelo 3D e olhe por dentro.",
    etiket: "Protótipo",
    baglanti: "Conhecer o CarotDeck"
  }
};

export default pt;
