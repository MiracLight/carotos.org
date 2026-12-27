/* CarotDeck page: Simplified Chinese. */
import type { DeckMetin } from "./tr";

const zh: DeckMetin = {
  baslik: "CarotDeck | 电池供电的便携式 CarotOS 电脑",
  aciklama: "我们为学习网络安全而设计的便携式电脑，由电池供电。您可以旋转 3D 模型、打开盖子，查看每个部件。",
  ust: "硬件 · 原型机",
  giris: "为没有计算机教室的班级设计的电池供电电脑。转一转，打开盖子，看看里面。",
  sayilar: [
    {
      sayi: "8 GB",
      etiket: "Orange Pi 5 的内存"
    },
    {
      sayi: "7.4 V",
      etiket: "锂离子电池"
    },
    {
      sayi: "28 × 16 cm",
      etiket: "机箱尺寸"
    },
    {
      sayi: "24 秒",
      etiket: "从按下电源键到进入桌面"
    }
  ],
  model: {
    bolge: "CarotDeck 3D 模型",
    yukleniyor: "正在加载模型…",
    hata: "此浏览器无法打开 3D 模型。",
    gorsel: "CarotDeck：浅灰色机箱，侧面有蓝色标志，前部有红色总开关",
    kipler: [
      "合上",
      "打开盖子",
      "拆开"
    ],
    kipAria: "视图",
    yaklas: "放大",
    uzaklas: "缩小",
    sola: "向左旋转",
    saga: "向右旋转",
    sifirla: "重置",
    ipucu: "拖动即可旋转。点按部件可查看说明。",
    liste: "部件"
  },
  parcalar: {
    govde: {
      ad: "机箱",
      metin: "按 PETG 塑料 3D 打印设计，留有接口开孔，底部有进气口。"
    },
    kapak: {
      ad: "盖子",
      metin: "用四颗螺丝固定。热空气从缝隙排出，中间是 CarotOS 海龟。"
    },
    kart: {
      ad: "Orange Pi 5",
      metin: "设备的主机：八核处理器和 8 GB 内存，运行 CarotOS AUL。"
    },
    pil: {
      ad: "电池",
      metin: "两节锂离子电池，7.4 V、3200 mAh。不接电源插座也能工作。"
    },
    ssd: {
      ad: "SSD",
      metin: "系统从这里启动，文件也保存在这里。通过 USB 与开发板相连。"
    },
    fan: {
      ad: "风扇和风道",
      metin: "风道把风扇的气流直接送到处理器上方。"
    },
    usb3: {
      ad: "USB 3.0 集线器",
      metin: "侧面的四个高速 USB 接口。"
    },
    usb2: {
      ad: "USB 2.0 集线器",
      metin: "用来插无线适配器，其中一个接口朝外开放。"
    },
    kablosuz: {
      ad: "Wi-Fi 和蓝牙",
      metin: "双频 Wi-Fi、蓝牙，以及一个独立的 Wi-Fi 模块。"
    },
    guc: {
      ad: "电源电路",
      metin: "将电池电压降到 5 伏。带有保险丝，系统关机后会自动断开电池。"
    },
    anahtar: {
      ad: "总开关",
      metin: "可完全断开电池的大开关。"
    },
    buton: {
      ad: "电源键",
      metin: "按住一到两秒即可开机。"
    },
    gosterge: {
      ad: "电量指示器",
      metin: "用四格显示剩余电量。"
    },
    jak: {
      ad: "充电接口",
      metin: "电池从这里充电。"
    }
  },
  durum: {
    ust: "项目",
    baslik: "这是原型机，不是在售产品",
    kartlar: [
      {
        baslik: "运行 CarotOS AUL",
        metin: "CarotDeck 使用面向 ARM 开发板的轻量版 CarotOS。",
        baglanti: "前往 AUL 页面"
      },
      {
        baslik: "使用 CarotOS 不需要它",
        metin: "CarotOS 也能在您自己的电脑上运行。CarotDeck 适合没有电脑的地方。",
        baglanti: "下载 CarotOS"
      },
      {
        baslik: "设计仍在进行",
        metin: "模型展示的是最新设计，部分部件的尺寸和位置可能会变化。",
        baglanti: "获取最新消息"
      }
    ]
  },
  anaKart: {
    not: "电池供电的便携式 CarotOS 电脑。旋转 3D 模型，看看里面。",
    etiket: "原型机",
    baglanti: "查看 CarotDeck"
  }
};

export default zh;
