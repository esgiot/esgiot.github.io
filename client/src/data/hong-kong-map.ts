export interface MapProject {
  id: string;
  name: string;
  nameEn: string;
  x: number;
  y: number;
  type: string;
  customer: string;
  year: number;
  featured: string;
}

export interface MapRegion {
  id: string;
  name: string;
  nameEn: string;
  x: number;
  y: number;
}

export const projectTypes = {
  airport: { color: "#00D4FF", label: "机场建设及管理", labelEn: "Airport Construction" },
  building: { color: "#FFA500", label: "建筑物", labelEn: "Buildings" },
  civil: { color: "#00FF00", label: "土木工程", labelEn: "Civil Engineering" },
  railway: { color: "#FF1493", label: "新铁路项目", labelEn: "Railway Projects" },
  road: { color: "#DC143C", label: "道路和排水工程", labelEn: "Road & Drainage" },
  service: { color: "#87CEEB", label: "服务工程", labelEn: "Service Engineering" },
  facility: { color: "#9400D3", label: "通用无障碍设施", labelEn: "Universal Facilities" },
  water: { color: "#4169E1", label: "水务工程", labelEn: "Water Engineering" },
  comm: { color: "#FF6B35", label: "通讯系统", labelEn: "Communication" },
  iot: { color: "#9370DB", label: "IoT 硬件", labelEn: "IoT Hardware" },
  cctv: { color: "#32CD32", label: "CCTV 系统", labelEn: "CCTV System" },
  superwifi: { color: "#FFD700", label: "Super WiFi", labelEn: "Super WiFi" },
};

export const mapProjects: MapProject[] = [
  { id: "edp-chai-wan", name: "EDP 柴灣 — 通訊基礎設施", nameEn: "EDP Chai Wan — Communication Infrastructure", x: 75, y: 62, type: "comm", customer: "EDP", year: 2024, featured: "是" },
  { id: "edp-stonecutter", name: "EDP 昂船洲 — 網絡系統", nameEn: "EDP Stonecutter — Network System", x: 50, y: 58, type: "comm", customer: "EDP", year: 2024, featured: "否" },
  { id: "wsd-siu-ho-wan", name: "水務署小蠔灣 — Super WiFi", nameEn: "WSD Siu Ho Wan — Super WiFi", x: 32, y: 55, type: "superwifi", customer: "Water Supplies Department (WSD)", year: 2024, featured: "是" },
  { id: "hksos", name: "HKSOS — 緊急通訊系統", nameEn: "HKSOS — Emergency Communication System", x: 68, y: 50, type: "comm", customer: "HKT", year: 2024, featured: "是" },
  { id: "mtr-tung-chung-east", name: "港鐵東涌東站 — IoT 及通訊塔", nameEn: "MTR Tung Chung East — IoT & Communication Tower", x: 30, y: 60, type: "iot", customer: "MTR Corporation", year: 2024, featured: "是" },
  { id: "cad-radar-station", name: "民航處雷達站 — 通訊設備", nameEn: "CAD Radar Station — Communication Equipment", x: 22, y: 48, type: "comm", customer: "Civil Aviation Department (CAD)", year: 2024, featured: "否" },
  { id: "portable-cctv", name: "便攜式 CCTV 監控系統", nameEn: "Portable CCTV Monitoring System", x: 65, y: 55, type: "cctv", customer: "-", year: 2024, featured: "否" },
  { id: "hke-robot", name: "港燈機器人 — 隧道巡查通訊", nameEn: "HKE Robot — Tunnel Inspection Communication", x: 35, y: 52, type: "iot", customer: "HK Electric (HKE)", year: 2024, featured: "否" },
];

export const mapRegions: MapRegion[] = [
  { id: "nt-east", name: "新界東區", nameEn: "NT East", x: 82, y: 15 },
  { id: "nt-west", name: "新界西區", nameEn: "NT West", x: 22, y: 48 },
  { id: "kowloon", name: "九龍區", nameEn: "Kowloon", x: 60, y: 55 },
  { id: "hk-islands", name: "香港及離島區", nameEn: "HK & Islands", x: 45, y: 85 },
];
