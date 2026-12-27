/* CarotOS AUL page: Simplified Chinese. */
import type { AulMetin } from "./tr";

const zh: AulMetin = {
  baslik: "CarotOS AUL | 适用于 Orange Pi 5 的轻量版 CarotOS",
  aciklama: "面向 ARM 单板计算机的轻量版 CarotOS。基于 Debian 13 和 IceWM，可在 Orange Pi 5 上运行。",
  ust: "Debian 13 · IceWM · arm64",
  giris: "在手掌大小的电脑上运行 CarotOS。这是面向 ARM 开发板的轻量版本，目前支持 Orange Pi 5。",
  durum: "准备中",
  yayinda: "已发布",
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
  olcum: {
    ust: "开发板实测",
    baslik: "在真实开发板上解决了三个问题",
    giris: "以下结果来自真实的 Orange Pi 5，而不是虚拟机。",
    once: "之前",
    sonra: "之后",
    kartlar: {
      takilma: {
        baslik: "拖动窗口不再卡顿",
        birim: "拖动窗口时的最长等待",
        metin: "显示驱动在每一帧都会等待，而这块开发板并不需要。我们编写的内核补丁去掉了这段等待。"
      },
      ssd: {
        baslik: "每次都能从 SSD 启动",
        birim: "通过 USB 3.0 接口成功启动的次数（共 4 次）",
        metin: "为了可靠启动，我们牺牲了速度：读取速度从 322 MB/s 降到 204 MB/s。仅用一款 SATA 转 USB 转接器测试过。"
      },
      guc: {
        baslik: "配置文件无法读取也能启动",
        birim: "测试方法：移除启动配置文件",
        metin: "突然断电可能损坏该文件，导致开发板无法启动。现在系统会自行找到启动时所在的分区。",
        once: "无法启动",
        sonra: "进入桌面"
      }
    },
    katki: "我们已将卡顿和断电问题的修复提交给 Armbian。两项均已获批准，等待合并："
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
