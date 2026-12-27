/* CarotOS AUL page: Simplified Chinese. */
import type { AulMetin } from "./tr";

const zh: AulMetin = {
  baslik: "CarotOS AUL | 适用于 Orange Pi 5 的轻量版 CarotOS",
  aciklama: "面向 ARM 单板计算机的轻量版 CarotOS。基于 Debian 13 和 IceWM，可在 Orange Pi 5 上运行。",
  ust: "Debian 13 · IceWM · arm64",
  giris: "在手掌大小的电脑上运行 CarotOS。这是面向 ARM 开发板的轻量版本，目前支持 Orange Pi 5。",
  durum: "准备中",
  yayinda: "已发布",
  deneme: "测试版",
  haber: "发布时通知我",
  indir: "下载",
  kaynak: "源代码",
  cizim: "Orange Pi 5 开发板示意图，处理器的位置是 CarotOS 海龟",
  sayilar: [
    {
      sayi: "≈ 400 MB",
      etiket: "空闲内存占用（轻量模式）"
    },
    {
      sayi: "8 GB",
      etiket: "测试所用开发板的内存"
    },
    {
      sayi: "5",
      etiket: "款预装安全工具，其余可在商店安装"
    },
    {
      sayi: "GPL-3.0",
      etiket: "开源"
    }
  ],
  icerik: {
    ust: "包含哪些内容？",
    baslik: "为开发板适配的 CarotOS 应用",
    giris: "AUL 默认以轻量模式启动，只运行少量服务。需要更多功能时，可以切换到舒适模式。",
    kartlar: [
      {
        ikon: "/carotos-amblem.svg",
        baslik: "Carot 中心",
        metin: "在一个窗口中打开所有 CarotOS 应用。"
      },
      {
        ikon: "/ikonlar/ikon-guvenlik-paneli.webp",
        baslik: "安全面板",
        metin: "填写表单即可使用安全工具，同时可以看到实际执行的命令。"
      },
      {
        ikon: "/ikonlar/ikon-poligon-ogrenci.webp",
        baslik: "CarotOS Poligon",
        metin: "使用真实工具，在自己开发板上的模拟目标中练习。"
      },
      {
        ikon: "/ikonlar/ikon-magaza.webp",
        baslik: "CarotOS 商店",
        metin: "安装未预装的安全工具和其他应用。"
      },
      {
        ikon: "/ikonlar/ikon-karsilama.webp",
        baslik: "欢迎向导",
        metin: "首次启动时介绍系统，也可以在这里选择语言和主题。"
      },
      {
        ikon: "/ikonlar/ikon-sistem-sagligi.webp",
        baslik: "系统健康",
        metin: "检查系统的安全设置，并以分数显示结果。"
      }
    ]
  },
  secim: {
    ust: "选哪个？",
    baslik: "电脑用 CarotOS，开发板用 AUL",
    ozellik: "项目",
    satirlar: [
      [
        "设备",
        "64 位电脑（amd64）",
        "Orange Pi 5（arm64）"
      ],
      [
        "桌面",
        "XFCE",
        "IceWM"
      ],
      [
        "空闲内存",
        "≈ 550 MB",
        "≈ 400 MB"
      ],
      [
        "预装工具",
        "十款安全工具",
        "nmap、tcpdump、ufw、nikto、ClamAV；其余从商店安装"
      ]
    ],
    surum: "版本",
    donanim: "Orange Pi 5 上哪些功能可用？",
    gruplar: [
      {
        tur: "tamam",
        ad: "已在开发板上验证",
        ogeler: [
          "HDMI 显示",
          "以太网（1 Gb/s）",
          "USB 2.0 和 USB 3.0",
          "侧面 USB 接口"
        ]
      },
      {
        tur: "bekliyor",
        ad: "尚未验证",
        ogeler: [
          "USB Wi-Fi 适配器",
          "蓝牙",
          "音频",
          "从 microSD 启动"
        ]
      },
      {
        tur: "yok",
        ad: "不支持",
        ogeler: [
          "Orange Pi 5B、5 Plus 和 5 Pro",
          "其他 ARM 开发板"
        ]
      }
    ]
  },
  dl: {
    ust: "下载",
    baslik: "CarotOS AUL",
    giris: "在真实开发板上完成全流程测试之前，我们不会发布镜像。下载链接和安装步骤届时会出现在这里。",
    girisYayinda: "将镜像写入 U 盘或 SSD。下载后请核对 SHA-256 值。",
    girisDeneme: "这是测试版。之前的镜像可在 Orange Pi 5 上运行，但此镜像尚未在真实开发板上测试。请勿写入存有重要文件的磁盘。",
    kurulum: "安装",
    kurulumAdim: [
      "下载文件并核对 SHA-256 值。",
      "用 balenaEtcher 写入空的 U 盘、SSD 或 microSD 卡。其中的所有数据都会被清除。",
      "从 USB 启动需要开发板的 SPI 闪存中有 U-Boot。如果 SPI 闪存为空，请尝试 microSD；我们尚未测试这种方式。",
      "打开开发板电源。如果要求登录，请输入 root / 1234，然后设置自己的密码和用户名。",
    ],
    kart: "开发板",
    dosya: "文件",
    boyut: "大小",
    yayin: "发布日期",
    birim: "GB",
    masaustu: "桌面",
    bekle: "尚未发布",
    dugme: "下载镜像",
    adimBaslik: "发布前还需完成",
    adimlar: [
      "在开发板上完整测试最终镜像",
      "发布包含补丁的最新源代码",
      "编写面向新手的安装指南"
    ],
    gerekli: "所需设备",
    gerekliler: [
      {
        ad: "开发板",
        deger: "Orange Pi 5"
      },
      {
        ad: "电源",
        deger: "至少 5 V、4 A"
      },
      {
        ad: "存储",
        deger: "U 盘或 USB SSD"
      },
      {
        ad: "引导程序",
        deger: "SPI 闪存中的 U-Boot"
      }
    ],
    bilinen: "使用须知",
    sorunlar: [
      "仅在 8 GB 内存的 Orange Pi 5 上测试过。",
      "供电不足时，USB 硬盘可能会断开。",
      "部分 SATA 转 USB 转接器可能导致启动问题。",
      "内核固定在 6.18.56，因为更新的版本会导致 HDMI 无法显示。",
      "密码在首次启动时设置。设置完成前，请勿将开发板接入不受信任的网络。"
    ],
    hata: "报告问题"
  },
  anaKart: {
    not: "适用于 Orange Pi 5 的轻量版本（ARM Ultra Light）。使用 IceWM，空闲时约占用 400 MB 内存。",
    baglanti: "前往 AUL 页面"
  }
};

export default zh;
