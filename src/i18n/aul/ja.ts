/* CarotOS AUL page: Japanese. */
import type { AulMetin } from "./tr";

const ja: AulMetin = {
  baslik: "CarotOS AUL | Orange Pi 5 向けの軽量 CarotOS",
  aciklama: "ARM シングルボードコンピューター向けの軽量版 CarotOS です。Debian 13 と IceWM により Orange Pi 5 で動作します。",
  ust: "Debian 13 · IceWM · arm64",
  giris: "手のひらサイズのコンピューターで動く CarotOS です。ARM ボード向けの軽量版で、現在は Orange Pi 5 に対応しています。",
  durum: "準備中",
  yayinda: "公開中",
  deneme: "テスト版",
  haber: "公開時に通知を受け取る",
  indir: "ダウンロード",
  kaynak: "ソースコード",
  cizim: "プロセッサーの位置に CarotOS のカメを描いた Orange Pi 5 ボードのイラスト",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "アイドル時のメモリー使用量（軽量モード）"
    },
    {
      sayi: "8 GB",
      etiket: "テストしたボードのメモリー"
    },
    {
      sayi: "5",
      etiket: "個のセキュリティツールを標準搭載、ほかはストアから"
    },
    {
      sayi: "GPL-3.0",
      etiket: "オープンソース"
    }
  ],
  icerik: {
    ust: "何が入っている？",
    baslik: "ボード向けに調整した CarotOS アプリ",
    giris: "AUL は、サービスを抑えた軽量モードで起動します。機能を増やしたいときは、コンフォートモードに切り替えられます。",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Carot センター",
        metin: "すべての CarotOS アプリを 1 つのウィンドウから開けます。"
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "セキュリティパネル",
        metin: "フォームに入力してセキュリティツールを使えます。実行されるコマンドも確認できます。"
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "自分のボード上で動く模擬ターゲットを相手に、本物のツールで練習できます。"
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "CarotOSストア",
        metin: "標準搭載されていないセキュリティツールやほかのアプリをインストールできます。"
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "ウェルカムウィザード",
        metin: "初回起動時にシステムを紹介します。言語とテーマもここで選べます。"
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "システムヘルス",
        metin: "システムのセキュリティ設定を点検し、結果をスコアで表示します。"
      }
    ]
  },
  secim: {
    ust: "どちらを選ぶ？",
    baslik: "PC には CarotOS、ボードには AUL",
    ozellik: "項目",
    satirlar: [
      [
        "デバイス",
        "64 ビット PC（amd64）",
        "Orange Pi 5（arm64）"
      ],
      [
        "デスクトップ",
        "XFCE",
        "IceWM"
      ],
      [
        "アイドル時のメモリー",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "標準搭載ツール",
        "10 個のセキュリティツール",
        "nmap、tcpdump、ufw、nikto、ClamAV。ほかはストアからインストール"
      ]
    ],
    surum: "リリース",
    donanim: "Orange Pi 5 で動くもの",
    gruplar: [
      {
        tur: "tamam",
        ad: "ボードで確認済み",
        ogeler: [
          "HDMI 出力",
          "イーサネット（1 Gb/s）",
          "USB 2.0 と USB 3.0",
          "側面の USB ポート"
        ]
      },
      {
        tur: "bekliyor",
        ad: "未確認",
        ogeler: [
          "USB Wi-Fi アダプター",
          "Bluetooth",
          "サウンド",
          "microSD からの起動"
        ]
      },
      {
        tur: "yok",
        ad: "非対応",
        ogeler: [
          "Orange Pi 5B、5 Plus、5 Pro",
          "その他の ARM ボード"
        ]
      }
    ]
  },
  dl: {
    ust: "ダウンロード",
    baslik: "CarotOS AUL",
    giris: "実機で最初から最後までテストするまで、イメージは公開しません。ダウンロードリンクとセットアップ手順は、このページに掲載します。",
    girisYayinda: "イメージを USB メモリーまたは SSD に書き込んでください。ダウンロード後は SHA-256 の値を照合してください。",
    girisDeneme: "これはテスト版です。以前のイメージは Orange Pi 5 で動作しましたが、このイメージは実機でまだテストしていません。大切なファイルが入ったドライブには書き込まないでください。",
    kurulum: "セットアップ",
    kurulumAdim: [
      "ファイルをダウンロードし、SHA-256 の値を照合します。",
      "balenaEtcher で、空の USB メモリー、SSD、microSD カードのいずれかに書き込みます。中のデータはすべて消去されます。",
      "USB から起動するには、ボードの SPI フラッシュに U-Boot が必要です。SPI フラッシュが空の場合は microSD をお試しください。この方法はまだテストしていません。",
      "ボードの電源を入れます。ログインを求められたら root / 1234 と入力し、続けて自分のパスワードとユーザー名を設定します。",
    ],
    kart: "ボード",
    dosya: "ファイル",
    boyut: "サイズ",
    yayin: "公開日",
    birim: "GB",
    masaustu: "デスクトップ",
    bekle: "未公開",
    dugme: "イメージをダウンロード",
    adimBaslik: "公開までに残っていること",
    adimlar: [
      "最終イメージを実機で最初から最後までテスト",
      "パッチを含む最新のソースコードを公開",
      "初心者向けのセットアップガイドを作成"
    ],
    gerekli: "必要なもの",
    gerekliler: [
      {
        ad: "ボード",
        deger: "Orange Pi 5"
      },
      {
        ad: "電源",
        deger: "5 V、4 A 以上"
      },
      {
        ad: "ストレージ",
        deger: "USB メモリーまたは USB SSD"
      },
      {
        ad: "ブートローダー",
        deger: "SPI フラッシュ内の U-Boot"
      }
    ],
    bilinen: "知っておきたいこと",
    sorunlar: [
      "テストしたのは 8 GB メモリーの Orange Pi 5 のみです。",
      "電源が弱いと、USB ドライブの接続が切れることがあります。",
      "一部の SATA-USB アダプターは、起動時に問題を起こすことがあります。",
      "新しいカーネルで HDMI が映らなくなったため、6.18.56 に固定しています。",
      "パスワードは初回起動時に設定します。設定が終わるまで、信頼できないネットワークにはつながないでください。"
    ],
    hata: "バグを報告"
  },
  anaKart: {
    not: "Orange Pi 5 向けの軽量版（ARM Ultra Light）です。IceWM で動作し、アイドル時のメモリー使用量は約 400 MB です。",
    baglanti: "AUL のページへ"
  }
};

export default ja;
