/* CarotOS AUL page: Portuguese (Brazil). */
import type { AulMetin } from "./tr";

const pt: AulMetin = {
  baslik: "CarotOS AUL | CarotOS leve para a Orange Pi 5",
  aciklama: "A versão leve do CarotOS para computadores ARM de placa única. Roda na Orange Pi 5 com Debian 13 e IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "O CarotOS em um computador que cabe na palma da mão. Uma versão leve para placas ARM que, por enquanto, roda na Orange Pi 5.",
  durum: "Em preparação",
  yayinda: "Disponível",
  haber: "Avise-me quando sair",
  indir: "Baixar",
  kaynak: "Código-fonte",
  cizim: "Desenho de uma placa Orange Pi 5 com a tartaruga do CarotOS no lugar do processador",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "memória em repouso (modo leve)"
    },
    {
      sayi: "8 GB",
      etiket: "memória da placa testada"
    },
    {
      sayi: "5",
      etiket: "ferramentas de segurança instaladas, mais na Loja"
    },
    {
      sayi: "GPL-3.0",
      etiket: "código aberto"
    }
  ],
  olcum: {
    ust: "Medido na placa",
    baslik: "Três problemas resolvidos em uma placa real",
    giris: "Os resultados são de uma Orange Pi 5 real, não de uma máquina virtual.",
    once: "Antes",
    sonra: "Depois",
    kartlar: {
      takilma: {
        baslik: "As janelas não travam mais",
        birim: "Maior espera ao arrastar uma janela",
        metin: "O driver de vídeo esperava a cada quadro, embora esta placa não precise disso. Nosso patch do kernel remove essa espera."
      },
      ssd: {
        baslik: "Iniciou pelo SSD em todas as tentativas",
        birim: "Inicializações bem-sucedidas pela USB 3.0, em 4 tentativas",
        metin: "Abrimos mão de velocidade para ter uma inicialização confiável: a leitura caiu de 322 para 204 MB/s. Testado com um único adaptador SATA-USB."
      },
      guc: {
        baslik: "Inicia mesmo sem conseguir ler o arquivo de configuração",
        birim: "Testado removendo o arquivo de configuração da inicialização",
        metin: "Uma queda de energia podia danificar esse arquivo e impedir a inicialização. Agora o próprio sistema encontra a partição de onde foi iniciado.",
        once: "Não inicia",
        sonra: "A área de trabalho aparece"
      }
    },
    katki: "Enviamos ao Armbian as correções dos travamentos e da queda de energia. As duas foram aprovadas e aguardam integração:"
  },
  secim: {
    ust: "Qual escolher?",
    baslik: "CarotOS para o seu PC, AUL para a sua placa",
    ozellik: "Recurso",
    satirlar: [
      [
        "Dispositivo",
        "PC de 64 bits (amd64)",
        "Orange Pi 5 (arm64)"
      ],
      [
        "Área de trabalho",
        "XFCE",
        "IceWM"
      ],
      [
        "Memória em repouso",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "Ferramentas instaladas",
        "Dez ferramentas de segurança",
        "nmap, tcpdump, ufw, nikto, ClamAV; as demais pela Loja"
      ]
    ],
    surum: "Versão",
    donanim: "O que funciona na Orange Pi 5?",
    gruplar: [
      {
        tur: "tamam",
        ad: "Verificado na placa",
        ogeler: [
          "Vídeo por HDMI",
          "Ethernet (1 Gb/s)",
          "USB 2.0 e USB 3.0",
          "Porta USB lateral"
        ]
      },
      {
        tur: "bekliyor",
        ad: "Ainda não verificado",
        ogeler: [
          "Adaptadores Wi-Fi USB",
          "Bluetooth",
          "Som",
          "Inicialização por microSD"
        ]
      },
      {
        tur: "yok",
        ad: "Sem suporte",
        ogeler: [
          "Orange Pi 5B, 5 Plus e 5 Pro",
          "Outras placas ARM"
        ]
      }
    ]
  },
  dl: {
    ust: "Download",
    baslik: "CarotOS AUL",
    giris: "A imagem só será publicada depois de testada do início ao fim em uma placa real. O link para baixar e os passos de instalação aparecerão aqui.",
    girisYayinda: "Grave a imagem em um pendrive ou SSD. Depois de baixar, compare o valor SHA-256.",
    kart: "Placa",
    dosya: "Arquivo",
    boyut: "Tamanho",
    yayin: "Lançamento",
    birim: "GB",
    masaustu: "Área de trabalho",
    bekle: "Ainda não lançado",
    dugme: "Baixar a imagem",
    adimBaslik: "O que falta antes do lançamento",
    adimlar: [
      "Testar a imagem final do início ao fim na placa",
      "Publicar o código-fonte atualizado com os patches",
      "Escrever um guia de instalação para iniciantes"
    ],
    gerekli: "Do que você precisa",
    gerekliler: [
      {
        ad: "Placa",
        deger: "Orange Pi 5"
      },
      {
        ad: "Energia",
        deger: "No mínimo 5 V, 4 A"
      },
      {
        ad: "Armazenamento",
        deger: "Pendrive ou SSD USB"
      },
      {
        ad: "Carregador de boot",
        deger: "U-Boot na memória SPI"
      }
    ],
    bilinen: "Bom saber",
    sorunlar: [
      "Testado apenas em uma Orange Pi 5 com 8 GB de memória.",
      "Discos USB podem se desconectar se a alimentação for fraca.",
      "Alguns adaptadores SATA-USB podem causar problemas na inicialização.",
      "O kernel fica na versão 6.18.56 porque uma mais nova quebrava o HDMI.",
      "Você define as senhas na primeira inicialização. Até concluir a configuração, não conecte a placa a uma rede em que não confia."
    ],
    hata: "Relatar um erro"
  },
  anaKart: {
    not: "Versão leve para a Orange Pi 5 (ARM Ultra Light). Usa o IceWM e cerca de 400 MB de memória em repouso.",
    baglanti: "Ir para a página do AUL"
  }
};

export default pt;
