/**
 * 项目地理位置数据
 * 用于地图展示和项目筛选
 */

export interface ProjectLocation {
  id: string;
  projectId: string;  // 对应projects.ts中的项目ID
  name: string;
  nameZhCN: string;
  nameZhTW: string;
  latitude: number;
  longitude: number;
  category: string;
  description: string;
  descriptionZhCN: string;
  descriptionZhTW: string;
}

export const projectLocations: ProjectLocation[] = [
  // 1. EDP Chai Wan - 香港柴湾
  {
    id: "loc-edp-chai-wan",
    projectId: "edp-chai-wan",
    name: "EDP Chai Wan",
    nameZhCN: "EDP 柴湾",
    nameZhTW: "EDP 柴灣",
    latitude: 22.2845,
    longitude: 114.2237,
    category: "communication",
    description: "Communication Infrastructure",
    descriptionZhCN: "通讯基础设施",
    descriptionZhTW: "通訊基礎設施",
  },

  // 2. EDP Stonecutter - 香港昂船洲
  {
    id: "loc-edp-stonecutter",
    projectId: "edp-stonecutter",
    name: "EDP Stonecutter",
    nameZhCN: "EDP 昂船洲",
    nameZhTW: "EDP 昂船洲",
    latitude: 22.3078,
    longitude: 114.1325,
    category: "communication",
    description: "Network System",
    descriptionZhCN: "网络系统",
    descriptionZhTW: "網絡系統",
  },

  // 3. WSD Siu Ho Wan - 香港小蠔湾
  {
    id: "loc-wsd-siu-ho-wan",
    projectId: "wsd-siu-ho-wan",
    name: "WSD Siu Ho Wan",
    nameZhCN: "水务署小蠔湾",
    nameZhTW: "水務署小蠔灣",
    latitude: 22.3012,
    longitude: 114.0325,
    category: "super-wifi",
    description: "Super WiFi & Solar Power",
    descriptionZhCN: "Super WiFi 及太阳能供电",
    descriptionZhTW: "Super WiFi 及太陽能供電",
  },

  // 4. HKSOS - 香港
  {
    id: "loc-hksos",
    projectId: "hksos",
    name: "HKSOS",
    nameZhCN: "HKSOS",
    nameZhTW: "HKSOS",
    latitude: 22.3193,
    longitude: 114.1694,
    category: "communication",
    description: "Emergency Communication System",
    descriptionZhCN: "紧急通讯系统",
    descriptionZhTW: "緊急通訊系統",
  },

  // 5. MTR Tung Chung East - 香港东涌
  {
    id: "loc-mtr-tung-chung",
    projectId: "mtr-tung-chung-east",
    name: "MTR Tung Chung East",
    nameZhCN: "港铁东涌东站",
    nameZhTW: "港鐵東涌東站",
    latitude: 22.3078,
    longitude: 113.9425,
    category: "iot-hardware",
    description: "IoT & Communication Tower",
    descriptionZhCN: "IoT 及通讯塔",
    descriptionZhTW: "IoT 及通訊塔",
  },

  // 6. CAD Radar Station - 香港
  {
    id: "loc-cad-radar",
    projectId: "cad-radar-station",
    name: "CAD Radar Station",
    nameZhCN: "民航处雷达站",
    nameZhTW: "民航處雷達站",
    latitude: 22.3089,
    longitude: 114.1717,
    category: "communication",
    description: "Communication Equipment",
    descriptionZhCN: "通讯设备",
    descriptionZhTW: "通訊設備",
  },

  // 7. Portable CCTV - 香港多个地点
  {
    id: "loc-portable-cctv",
    projectId: "portable-cctv",
    name: "Portable CCTV System",
    nameZhCN: "便携式 CCTV 监控系统",
    nameZhTW: "便攜式 CCTV 監控系統",
    latitude: 22.2987,
    longitude: 114.1850,
    category: "cctv",
    description: "Monitoring System",
    descriptionZhCN: "监控系统",
    descriptionZhTW: "監控系統",
  },

  // 8. HKE Robot - 香港
  {
    id: "loc-hke-robot",
    projectId: "hke-robot",
    name: "HKE Robot",
    nameZhCN: "港灯机器人",
    nameZhTW: "港燈機器人",
    latitude: 22.2856,
    longitude: 114.1589,
    category: "iot-hardware",
    description: "Tunnel Inspection Communication",
    descriptionZhCN: "隧道巡查通讯",
    descriptionZhTW: "隧道巡查通訊",
  },
];

export default projectLocations;
