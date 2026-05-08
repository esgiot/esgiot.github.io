/**
 * ============================================================
 * ESGIOT LIMITED — 專案案例數據文件
 * ============================================================
 *
 * 【如何新增案例】
 * 1. 在下方 projects 陣列末尾複製範例格式
 * 2. 修改 id（必須唯一）、title、titleZhCN、titleZhTW 等欄位
 * 3. 在 media 陣列中新增照片或影片（見格式說明）
 * 4. 儲存文件，網站會自動顯示新案例
 *
 * 【如何新增/更換照片或影片】
 * - 照片：{ type: "image", url: "https://cdn.../photo.jpg", caption: "說明" }
 * - 影片：{ type: "video", url: "https://cdn.../video.mp4", poster: "https://cdn.../thumb.jpg", caption: "說明" }
 * - 留空（日後上載）：保持 media: [] 即可，網站會顯示「照片即將更新」佔位符
 *
 * 【如何更改案例名稱】
 * - 修改 title（英文）、titleZhCN（简体中文）及 titleZhTW（繁體中文）欄位
 *
 * 【如何更改案例類別】
 * - 修改 category 欄位，可選值：
 *   "construction-4s" | "communication" | "super-wifi" | "iot-hardware" | "cctv" | "other"
 *
 * ============================================================
 */

export type ProjectCategory =
  | "construction-4s"
  | "communication"
  | "super-wifi"
  | "iot-hardware"
  | "cctv"
  | "other";

export type MediaType = "image" | "video";

export interface ProjectMedia {
  type: MediaType;
  url: string;
  /** 影片專用：預覽封面圖 URL（建議提供，否則顯示黑色預覽） */
  poster?: string;
  /** 可選說明文字（英文） */
  caption?: string;
  /** 可選說明文字（繁體中文） */
  captionZh?: string;
}

export interface Project {
  id: string;
  title: string;
  titleZhCN: string;  // 简体中文标题
  titleZhTW: string;  // 繁体中文标题
  description: string;
  descriptionZhCN: string;  // 简体中文描述
  descriptionZhTW: string;  // 繁体中文描述
  category: ProjectCategory;
  client?: string;
  year?: number;
  featured?: boolean;
  /** 媒體陣列：支援照片及影片，留空則顯示佔位符 */
  media: ProjectMedia[];
  /** 向後兼容：自動從 media 提取圖片 */
  images: { url: string; caption?: string; captionZhCN?: string; captionZhTW?: string }[];
  // 向后兼容字段
  titleZh?: string;
  descriptionZh?: string;
}

export const categoryLabels: Record<
  ProjectCategory,
  { en: string; zhCN: string; zhTW: string; color: string }
> = {
  "construction-4s": { en: "Construction 4S", zhCN: "地盘 4S",      zhTW: "地盤 4S",  color: "bg-amber-100 text-amber-800 border-amber-200" },
  "communication":   { en: "Communication",   zhCN: "通讯系统",    zhTW: "通訊系統", color: "bg-blue-100 text-blue-800 border-blue-200" },
  "super-wifi":      { en: "Super WiFi",       zhCN: "Super WiFi",    zhTW: "Super WiFi", color: "bg-cyan-100 text-cyan-800 border-cyan-200" },
  "iot-hardware":    { en: "IoT Hardware",     zhCN: "物联网硬件",  zhTW: "物聯網硬件", color: "bg-indigo-100 text-indigo-800 border-indigo-200" },
  "cctv":            { en: "CCTV System",      zhCN: "CCTV 系统",    zhTW: "CCTV 系統", color: "bg-slate-100 text-slate-800 border-slate-200" },
  "other":           { en: "Other",            zhCN: "其他",       zhTW: "其他",     color: "bg-gray-100 text-gray-800 border-gray-200" },
  "smart-fire":      { en: "Smart Fire",       zhCN: "消防系统",    zhTW: "消防系統", color: "bg-red-100 text-red-800 border-red-200" },
};

// ============================================================
// 專案案例列表
// ============================================================
const projectsRaw: Omit<Project, "images">[] = [

  // ── 1. EDP Chai Wan ─────────────────────────────────────────
  {
    id: "edp-chai-wan",
    title: "Communication Infrastructure",
    titleZhCN: "通讯基础设施",
    titleZhTW: "通訊基礎設施",
    description: "Deployment of comprehensive communication infrastructure at industrial facility.",
    descriptionZhCN: "柴湾工业设施部署全面通讯基础设施。",
    descriptionZhTW: "柴灣工業設施部署全面通訊基礎設施。",
    category: "communication",
    client: "EDP",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/ChaWan.jpg",
        caption: "Communication infrastructure at Chai Wan industrial facility",
        captionZh: "柴灣工業設施通訊基礎設施"
      },
    ],
  },

  // ── 2. EDP Stonecutter ──────────────────────────────────────
  {
    id: "edp-stonecutter",
    title: "Network System",
    titleZhCN: "网络系统",
    titleZhTW: "網絡系統",
    description: "Installation of structured cabling and network switching infrastructure.",
    descriptionZhCN: "昂船洲设施安装结构化布线及网络交换基础设施。",
    descriptionZhTW: "昂船洲設施安裝結構化佈線及網絡交換基礎設施。",
    category: "communication",
    client: "EDP",
    year: 2024,
    featured: false,
    media: [
      {
        type: "image",
        url: "/images/昂船洲.jpg",
        caption: "Network system at Stonecutter Island facility",
        captionZh: "昂船洲設施網絡系統"
      },
    ],
  },

  // ── 3. WSD Siu Ho Wan ──────────────────────────────────────
  {
    id: "wsd-siu-ho-wan",
    title: "Super WiFi & Solar Power",
    titleZhCN: "Super WiFi 及太阳能供电",
    titleZhTW: "Super WiFi 及太陽能供電",
    description: "Super WiFi network with solar-powered communication systems.",
    descriptionZhCN: "小蠔湾设施部署 Super WiFi 网络及太阳能供电通讯系统。",
    descriptionZhTW: "小蠔灣設施部署 Super WiFi 網絡及太陽能供電通訊系統。",
    category: "super-wifi",
    client: "Water Supplies Department (WSD)",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/WIFI.jpg",
        caption: "Super WiFi network with solar-powered communication systems",
        captionZh: "Super WiFi 網絡及太陽能供電通訊系統"
      },
    ],
  },

  // ── 4. HKSOS ────────────────────────────────────────────────
  {
    id: "hksos",
    title: "Emergency Communication System",
    titleZhCN: "紧急通讯系统",
    titleZhTW: "緊急通訊系統",
    description: "Installation of HKT SOS emergency communication devices for public safety.",
    descriptionZhCN: "户外地点安装 HKT SOS 紧急通讯装置，保障公众安全。",
    descriptionZhTW: "戶外地點安裝 HKT SOS 緊急通訊裝置，保障公眾安全。",
    category: "communication",
    client: "HKT",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/HKSOS.jpg",
        caption: "HKT SOS emergency communication system",
        captionZh: "HKT SOS 緊急通訊系統"
      },
    ],
  },

  // ── 5. MTR Tung Chung East Station ─────────────────────────
  {
    id: "mtr-tung-chung-east",
    title: "IoT & Communication Tower",
    titleZhCN: "IoT 及通讯塔",
    titleZhTW: "IoT 及通訊塔",
    description: "Communication tower installation and IoT infrastructure at construction site.",
    descriptionZhCN: "东涌东站建筑工地安装通讯塔及 IoT 基础设施。",
    descriptionZhTW: "東涌東站建築工地安裝通訊塔及 IoT 基礎設施。",
    category: "iot-hardware",
    client: "MTR Corporation",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/港鐵東涌東站.jpg",
        caption: "IoT & Communication Tower at Tung Chung East Station",
        captionZh: "東涌東站 IoT 及通訊塔"
      },
    ],
  },

  // ── 6. CAD Radar Station ────────────────────────────────────
  {
    id: "cad-radar-station",
    title: "Radar Station Communication Equipment",
    titleZhCN: "雷达站通讯设备",
    titleZhTW: "雷達站通訊設備",
    description: "Installation and maintenance of communication equipment at radar station, ensuring uninterrupted aviation communication support.",
    descriptionZhCN: "雷达站安装及维护通讯设备，确保航空通讯支援不间断。",
    descriptionZhTW: "雷達站安裝及維護通訊設備，確保航空通訊支援不間斷。",
    category: "communication",
    client: "Civil Aviation Department (CAD)",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/民航處雷達站.jpg",
        caption: "Radar station communication equipment installation",
        captionZh: "雷達站通訊設備安裝"
      },
    ],
  },

  // ── 7. Portable CCTV System ─────────────────────────────────
  {
    id: "portable-cctv",
    title: "Portable CCTV Monitoring System",
    titleZhCN: "便携式 CCTV 监控系统",
    titleZhTW: "便攜式 CCTV 監控系統",
    description: "Portable CCTV monitoring systems for temporary surveillance at construction sites and public events.",
    descriptionZhCN: "建筑工地及公众活动设计及部署便携式 CCTV 监控系统。",
    descriptionZhTW: "建築工地及公眾活動設計及部署便攜式 CCTV 監控系統。",
    category: "cctv",
    year: 2024,
    featured: false,
    media: [
      {
        type: "image",
        url: "/images/CCTV.jpg",
        caption: "Portable CCTV monitoring system",
        captionZh: "便攜式 CCTV 監控系統"
      },
    ],
  },

  // ── 8. HKE Robot ────────────────────────────────────────────
  {
    id: "hke-robot",
    title: "Tunnel Inspection Communication",
    titleZhCN: "隧道巡查通讯",
    titleZhTW: "隧道巡查通訊",
    description: "Communication systems for robotic tunnel inspection vehicles, enabling real-time data transmission in underground environments.",
    descriptionZhCN: "机器人隧道巡查车辆整合通讯系统，在地下环境中实现实时数据传输。",
    descriptionZhTW: "機器人隧道巡查車輛整合通訊系統，在地下環境中實現實時數據傳輸。",
    category: "iot-hardware",
    client: "HK Electric (HKE)",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/images/Robot.jpg",
        caption: "Tunnel inspection robot communication system",
        captionZh: "隧道巡查机器人通讯系统"
      },
    ],
  },

  // ── 9. Smart Fire MGS ────────────────────────────────────────
  {
    id: "smart-fire-mgs",
    title: "Multi-Gas Detection System",
    titleZhCN: "多气体检测系统",
    titleZhTW: "多氣體檢測系統",
    description: "Advanced multi-gas detection system for monitoring methane, hydrogen, carbon monoxide and other hazardous gases.",
    descriptionZhCN: "先进的多气体检测系统，可监测甲烷、氢气、一氧化碳等多种危险气体。",
    descriptionZhTW: "先進的多氣體檢測系統，可監測甲烷、氫氣、一氧化碳等多種危險氣體。",
    category: "smart-fire",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/SmartFire/MGS/IMG_20250919_162557.jpg",
        caption: "Multi-Gas Detection System (MGS)",
        captionZh: "多氣體檢測系統 (MGS)"
      },
      {
        type: "image",
        url: "/SmartFire/MGS/IMG_20250919_160315.jpg",
        caption: "MGS Installation",
        captionZh: "MGS 安裝"
      },
    ],
  },

  // ── 10. Smart Fire SPS ────────────────────────────────────────
  {
    id: "smart-fire-sps",
    title: "Smart Pressure Regulation Station",
    titleZhCN: "智能调压站",
    titleZhTW: "智慧調壓站",
    description: "Intelligent pressure regulation system with real-time monitoring and automatic adjustment for gas safety.",
    descriptionZhCN: "智能调压系统，实时监控和自动调节，确保燃气安全输送。",
    descriptionZhTW: "智慧調壓系統，實時監控和自動調節，確保燃氣安全輸送。",
    category: "smart-fire",
    year: 2024,
    featured: true,
    media: [
      {
        type: "image",
        url: "/SmartFire/SPS/IMG_20250922_123251.jpg",
        caption: "Smart Pressure Regulation Station (SPS)",
        captionZh: "智慧調壓站 (SPS)"
      },
      {
        type: "image",
        url: "/SmartFire/SPS/IMG_20250813_115948.jpg",
        caption: "SPS Control System",
        captionZh: "SPS 控制系統"
      },
      {
        type: "image",
        url: "/SmartFire/SPS/IMG_20250813_115936.jpg",
        caption: "SPS Equipment",
        captionZh: "SPS 設備"
      },
    ],
  },

];

// Auto-generate legacy images[] from media[] for backward compatibility
const projects: Project[] = projectsRaw.map((p) => ({
  ...p,
  // 向后兼容字段
  titleZh: p.titleZhTW,
  descriptionZh: p.descriptionZhTW,
  images: p.media
    .filter((m) => m.type === "image")
    .map((m) => ({ url: m.url, caption: m.caption, captionZhCN: m.caption, captionZhTW: m.captionZh })),
}));

export default projects;