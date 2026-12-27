/* CarotDeck page: Japanese. */
import type { DeckMetin } from "./tr";

const ja: DeckMetin = {
  baslik: "CarotDeck | バッテリーで動く持ち運べる CarotOS コンピューター",
  aciklama: "サイバーセキュリティを学ぶために設計した、バッテリー駆動の持ち運べるコンピューターです。3D モデルを回し、ふたを開けて、部品を 1 つずつ確認できます。",
  ust: "ハードウェア · 試作機",
  giris: "コンピューター室のない教室のために設計した、バッテリーで動くコンピューターです。回して、ふたを開けて、中をのぞいてみてください。",
  sayilar: [
    {
      sayi: "8 GB",
      etiket: "Orange Pi 5 のメモリー"
    },
    {
      sayi: "7.4 V",
      etiket: "リチウムイオンバッテリー"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "ケースの大きさ"
    },
    {
      sayi: "24 秒",
      etiket: "電源ボタンからデスクトップまで"
    }
  ],
  model: {
    bolge: "CarotDeck の 3D モデル",
    yukleniyor: "モデルを読み込み中…",
    hata: "このブラウザーでは 3D モデルを開けませんでした。",
    gorsel: "CarotDeck：側面に青いロゴ、前面に赤いメインスイッチがある明るいグレーのケース",
    kipler: [
      "閉じる",
      "ふたを開ける",
      "分解する"
    ],
    kipAria: "表示",
    yaklas: "拡大",
    uzaklas: "縮小",
    sola: "左に回す",
    saga: "右に回す",
    sifirla: "最初に戻す",
    ipucu: "ドラッグすると回ります。部品をタップすると説明が表示されます。",
    liste: "部品"
  },
  parcalar: {
    govde: {
      ad: "ケース",
      metin: "PETG 樹脂で 3D プリントできるように設計しました。ポート用の開口部と、底面の吸気口があります。"
    },
    kapak: {
      ad: "ふた",
      metin: "4 本のねじで固定します。スリットから暖かい空気が抜け、中央には CarotOS のカメがいます。"
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "本体となるコンピューターです。8 コアプロセッサーと 8 GB メモリーを備え、CarotOS AUL が動きます。"
    },
    pil: {
      ad: "バッテリー",
      metin: "2 セルのリチウムイオンバッテリーで、7.4 V、3200 mAh です。コンセントがなくても動きます。"
    },
    ssd: {
      ad: "SSD",
      metin: "システムはここから起動し、ファイルもここに保存されます。ボードとは USB で接続します。"
    },
    fan: {
      ad: "ファンとエアダクト",
      metin: "ファンの風をダクトでプロセッサーの真上に送ります。"
    },
    usb3: {
      ad: "USB 3.0 ハブ",
      metin: "側面に 4 つの高速 USB ポートがあります。"
    },
    usb2: {
      ad: "USB 2.0 ハブ",
      metin: "無線アダプターを取り付けるハブです。ポートの 1 つは外側から使えます。"
    },
    kablosuz: {
      ad: "Wi-Fi と Bluetooth",
      metin: "デュアルバンド Wi-Fi、Bluetooth、独立した Wi-Fi モジュールを搭載しています。"
    },
    guc: {
      ad: "電源回路",
      metin: "バッテリーの電圧を 5 V に下げます。ヒューズを備え、システムを終了するとバッテリーを切り離します。"
    },
    anahtar: {
      ad: "メインスイッチ",
      metin: "バッテリーを完全に切り離す大きなスイッチです。"
    },
    buton: {
      ad: "電源ボタン",
      metin: "1～2 秒押すと電源が入ります。"
    },
    gosterge: {
      ad: "バッテリー残量計",
      metin: "残量を 4 本のバーで表示します。"
    },
    jak: {
      ad: "充電端子",
      metin: "ここからバッテリーを充電します。"
    }
  },
  durum: {
    ust: "プロジェクト",
    baslik: "販売品ではなく、試作機です",
    kartlar: [
      {
        baslik: "CarotOS AUL で動作",
        metin: "CarotDeck は、ARM ボード向けの軽量版 CarotOS を使います。",
        baglanti: "AUL のページへ"
      },
      {
        baslik: "CarotOS に必須ではありません",
        metin: "CarotOS はお手持ちの PC でも動きます。CarotDeck は、PC がない場所のためのものです。",
        baglanti: "CarotOS をダウンロード"
      },
      {
        baslik: "設計は続いています",
        metin: "モデルは最新の設計です。一部の部品は、大きさや位置が変わることがあります。",
        baglanti: "最新情報を受け取る"
      }
    ]
  },
  anaKart: {
    not: "バッテリーで動く持ち運べる CarotOS コンピューターです。3D モデルを回して中をのぞけます。",
    etiket: "試作機",
    baglanti: "CarotDeck を見る"
  }
};

export default ja;
