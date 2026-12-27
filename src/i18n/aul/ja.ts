/* CarotOS AUL page: Japanese. */
import type { AulMetin } from "./tr";

const ja: AulMetin = {
  baslik: "CarotOS AUL | Orange Pi 5 向けの軽量 CarotOS",
  aciklama: "ARM シングルボードコンピューター向けの軽量版 CarotOS です。Debian 13 と IceWM により Orange Pi 5 で動作します。",
  ust: "Debian 13 · IceWM · arm64",
  giris: "手のひらサイズのコンピューターで動く CarotOS です。ARM ボード向けの軽量版で、現在は Orange Pi 5 に対応しています。",
  durum: "準備中",
  yayinda: "公開中",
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
  olcum: {
    ust: "ボードで測定",
    baslik: "実機で見つかった 3 つの問題を解決",
    giris: "仮想マシンではなく、実際の Orange Pi 5 で得た結果です。",
    once: "修正前",
    sonra: "修正後",
    kartlar: {
      takilma: {
        baslik: "ウィンドウがカクつかない",
        birim: "ウィンドウをドラッグしたときの最長の待ち時間",
        metin: "このボードには不要な待機を、ディスプレイドライバーが毎フレーム行っていました。カーネルパッチを作成し、この待機をなくしました。"
      },
      ssd: {
        baslik: "SSD から毎回起動",
        birim: "USB 3.0 ポートからの起動成功回数（4 回中）",
        metin: "確実な起動のために速度を犠牲にしました。読み込みは 322 MB/s から 204 MB/s に下がっています。テストした SATA-USB アダプターは 1 種類です。"
      },
      guc: {
        baslik: "設定ファイルが読めなくても起動",
        birim: "起動設定ファイルを取り除いてテスト",
        metin: "突然の電源断でこのファイルが壊れ、起動できなくなることがありました。今は、起動元のパーティションをシステムが自分で見つけます。",
        once: "起動しない",
        sonra: "デスクトップを表示"
      }
    },
    katki: "カクつきと電源断の修正を Armbian に送りました。どちらも承認済みで、マージ待ちです。"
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
