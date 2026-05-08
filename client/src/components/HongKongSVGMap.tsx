import React, { useState, useEffect } from "react";
import { MapContainer, GeoJSON, Marker } from "react-leaflet";
import { motion } from "framer-motion";
import { useInView } from "@/hooks/useScrollAnimation";
import { Radio, Wifi, Cpu, Video, Flame } from "lucide-react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

interface MapProject {
  id: string;
  name: string;
  nameEn: string;
  nameZh: string;
  lat: number;
  lng: number;
  type: string;
  year: number;
}

interface ProjectType {
  color: string;
  label: string;
  labelEn: string;
  icon: React.ReactNode;
}

const projectTypes: Record<string, ProjectType> = {
  comm: { color: "#FF6B35", label: "通讯系统", labelEn: "Communication", icon: <Radio size={20} /> },
  iot: { color: "#9370DB", label: "物联网硬件", labelEn: "IoT Hardware", icon: <Cpu size={20} /> },
  cctv: { color: "#32CD32", label: "CCTV 系统", labelEn: "CCTV System", icon: <Video size={20} /> },
  superwifi: { color: "#FFD700", label: "Super WiFi", labelEn: "Super WiFi", icon: <Wifi size={20} /> },
  smartfire: { color: "#FF4444", label: "消防系统", labelEn: "Smart Fire", icon: <Flame size={20} /> },
};

const generateFirePoints = (count: number): MapProject[] => {
  const points: MapProject[] = [];
  
  const hongKongLandAreas = [
    { minLat: 22.26, maxLat: 22.32, minLng: 114.15, maxLng: 114.22 },
    { minLat: 22.28, maxLat: 22.35, minLng: 114.08, maxLng: 114.18 },
    { minLat: 22.32, maxLat: 22.40, minLng: 113.98, maxLng: 114.12 },
    { minLat: 22.36, maxLat: 22.44, minLng: 114.05, maxLng: 114.20 },
    { minLat: 22.40, maxLat: 22.48, minLng: 114.00, maxLng: 114.15 },
  ];

  for (let i = 0; i < count; i++) {
    const area = hongKongLandAreas[Math.floor(Math.random() * hongKongLandAreas.length)];
    const lat = area.minLat + Math.random() * (area.maxLat - area.minLat);
    const lng = area.minLng + Math.random() * (area.maxLng - area.minLng);
    points.push({
      id: `fire-${i + 1}`,
      name: `消防监测点 ${i + 1}`,
      nameEn: `Fire Monitor ${i + 1}`,
      nameZh: `监测点 ${i + 1}`,
      lat,
      lng,
      type: "smartfire",
      year: 2024,
    });
  }
  return points;
};

const mapProjects: MapProject[] = [
  { id: "proj-1", name: "柴湾通讯基础设施", nameEn: "Chai Wan Communication", nameZh: "柴湾", lat: 22.2847, lng: 114.2215, type: "comm", year: 2024 },
  { id: "proj-2", name: "昂船洲网络系统", nameEn: "Stonecutter Island Network", nameZh: "昂船洲", lat: 22.3250, lng: 114.1250, type: "comm", year: 2024 },
  { id: "proj-3", name: "小蠔湾 Super WiFi", nameEn: "Siu Ho Wan Super WiFi", nameZh: "小蠔湾", lat: 22.2614, lng: 113.9464, type: "superwifi", year: 2024 },
  { id: "proj-4", name: "紧急通讯系统", nameEn: "Emergency Communication", nameZh: "香港各处", lat: 22.3193, lng: 114.1694, type: "comm", year: 2024 },
  { id: "proj-5", name: "东涌东站 IoT", nameEn: "Tung Chung East IoT", nameZh: "东涌", lat: 22.2500, lng: 113.9500, type: "iot", year: 2024 },
  { id: "proj-6", name: "雷达站通讯设备", nameEn: "Radar Station Communication", nameZh: "赤鱲角", lat: 22.3080, lng: 113.9185, type: "comm", year: 2024 },
  { id: "proj-7", name: "便携式 CCTV", nameEn: "Portable CCTV", nameZh: "工地", lat: 22.3200, lng: 114.1800, type: "cctv", year: 2024 },
  { id: "proj-8", name: "隧道巡查通讯", nameEn: "Tunnel Inspection", nameZh: "隧道", lat: 22.3400, lng: 114.1000, type: "iot", year: 2024 },
  ...generateFirePoints(30),
];

const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `<svg width="24" height="30" viewBox="0 0 24 30" fill="none">
      <ellipse cx="12" cy="28" rx="8" ry="2" fill="${color}" opacity="0.3"/>
      <path d="M12 3C8.686 3 6 5.686 6 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.314-2.686-6-6-6zm0 6c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z" fill="${color}"/>
    </svg>`,
    iconSize: [24, 30],
    iconAnchor: [12, 30],
  });
};

const GeoJSONLayer = () => {
  const [geoJsonData, setGeoJsonData] = useState<any>(null);

  useEffect(() => {
    fetch("/hongkong.geojson")
      .then((res) => res.json())
      .then((data) => {
        setGeoJsonData(data);
      })
      .catch((err) => console.error("Failed to load GeoJSON:", err));
  }, []);

  if (!geoJsonData) return null;

  return (
    <GeoJSON
      data={geoJsonData}
      style={{
        fillColor: "#E5E7EB",
        fillOpacity: 1,
        color: "#E5E7EB",
        weight: 0,
      }}
    />
  );
};

const TypeFilterButton = ({ type, color, label, icon, isActive, onClick }: {
  type: string;
  color: string;
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}) => (
  <motion.button
    onClick={onClick}
    className={`flex flex-col items-center gap-2 p-4 rounded-full transition-all ${
      isActive ? "ring-2 ring-offset-2" : ""
    }`}
    style={{ backgroundColor: color, ringColor: color, ringOffsetColor: "#fff" }}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
  >
    <div className="text-white">{icon}</div>
    <span className="text-white text-xs font-medium">{label}</span>
  </motion.button>
);

export default function HongKongSVGMap() {
  const { ref, isInView } = useInView();
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const getTypeCount = (type: string) => mapProjects.filter((p) => p.type === type).length;

  const filteredProjects =
    activeFilter === "all" ? mapProjects : mapProjects.filter((p) => p.type === activeFilter);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-8 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center mb-6">
            <h2 className="text-xl font-bold text-blue-600">重点项目部署地</h2>
          </div>

          <div className="w-full h-[700px] relative" style={{ zIndex: 1 }}>
            <MapContainer
              center={[22.35, 114.1]}
              zoom={9.5}
              style={{ height: "100%", width: "100%" }}
              zoomControl={false}
              attributionControl={false}
              dragging={false}
              scrollWheelZoom={false}
              doubleClickZoom={false}
              touchZoom={false}
              keyboard={false}
              boxZoom={false}
              tap={false}
              crs={L.CRS.EPSG4326}
            >
              <GeoJSONLayer />
              {filteredProjects.map((project) => (
                <Marker
                  key={project.id}
                  position={[project.lat, project.lng]}
                  icon={createCustomIcon(projectTypes[project.type].color)}
                />
              ))}
            </MapContainer>
          </div>

          <div className="mt-4">
            <h3 className="text-base font-semibold text-gray-700 mb-3 tracking-wide">项目类型</h3>
            <div className="flex justify-center gap-4 flex-wrap">
              <motion.button
                onClick={() => setActiveFilter("all")}
                className={`flex flex-col items-center gap-2 p-4 rounded-full transition-all ${
                  activeFilter === "all" ? "ring-2 ring-offset-2 ring-gray-800" : ""
                }`}
                style={{ backgroundColor: "#666", ringOffsetColor: "#fff" }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-white text-xs font-medium">全部</span>
              </motion.button>
              {Object.entries(projectTypes).map(([key, value]) => (
                <TypeFilterButton
                  key={key}
                  type={key}
                  color={value.color}
                  label={value.label}
                  icon={value.icon}
                  isActive={activeFilter === key}
                  onClick={() => setActiveFilter(key)}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        .leaflet-container {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
        }
        .custom-marker {
          background: transparent;
        }
        .leaflet-map-pane {
          background: transparent !important;
        }
        .leaflet-control-container {
          display: none !important;
        }
        .leaflet-tile-container {
          display: none !important;
        }
        .leaflet-overlay-pane svg {
          overflow: visible !important;
        }
        .leaflet-pane {
          background: transparent !important;
        }
        .leaflet-top, .leaflet-bottom {
          display: none !important;
        }
        .leaflet-zoom-box, .leaflet-bar, .leaflet-control {
          display: none !important;
        }
        .leaflet-popup {
          display: none !important;
        }
      `}</style>
    </section>
  );
}