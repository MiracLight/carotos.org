/* CarotOS AUL page: Portuguese (Brazil). */
import type { AulMetin } from "./tr";

const pt: AulMetin = {
  baslik: "CarotOS AUL | CarotOS leve para a Orange Pi 5",
  aciklama: "A versão leve do CarotOS para computadores ARM de placa única. Roda na Orange Pi 5 com Debian 13 e IceWM.",
  ust: "Debian 13 · IceWM · arm64",
  giris: "O CarotOS em um computador que cabe na palma da mão. Uma versão leve para placas ARM que, por enquanto, roda na Orange Pi 5.",
  durum: "Em preparação",
  yayinda: "Disponível",
  deneme: "Versão de teste",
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
  icerik: {
    ust: "O que vem incluído?",
    baslik: "Os aplicativos do CarotOS, adaptados à placa",
    giris: "O AUL inicia no modo leve, com poucos serviços. Se quiser mais, mude para o modo conforto.",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Central Carot",
        metin: "Abra todos os aplicativos do CarotOS em uma única janela."
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "Painel de Segurança",
        metin: "Use as ferramentas de segurança preenchendo um formulário. Você também vê o comando executado."
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "Pratique com ferramentas reais em alvos simulados na sua própria placa."
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "Loja do CarotOS",
        metin: "Instale outros aplicativos e as ferramentas de segurança que não vêm instaladas."
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "Assistente de Boas-vindas",
        metin: "Apresenta o sistema na primeira inicialização. Aqui você também escolhe o idioma e o tema."
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "Saúde do Sistema",
        metin: "Verifica as configurações de segurança do sistema e mostra o resultado em pontos."
      }
    ]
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
    girisDeneme: "Esta é uma versão de teste. As imagens anteriores funcionaram na Orange Pi 5, mas esta ainda não foi testada em uma placa real. Não a grave em um disco com arquivos importantes.",
    kurulum: "Instalação",
    kurulumAdim: [
      "Baixe o arquivo e compare o valor SHA-256.",
      "Grave-o com o balenaEtcher em um pendrive, SSD ou cartão microSD vazio. Todo o conteúdo será apagado.",
      "Para iniciar pela USB, a placa precisa do U-Boot na memória SPI. Se ela estiver vazia, tente o microSD; ainda não testamos esse caminho.",
      "Ligue a placa. Se pedir login, digite root / 1234 e depois escolha suas senhas e seu nome de usuário.",
    ],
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
