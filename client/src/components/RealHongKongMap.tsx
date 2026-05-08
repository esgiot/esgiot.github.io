import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "@/hooks/useScrollAnimation";

interface MapProject {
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

interface ProjectType {
  color: string;
  label: string;
  labelEn: string;
}

const projectTypes: Record<string, ProjectType> = {
  comm: { color: "#FF6B35", label: "通讯系统", labelEn: "Communication" },
  iot: { color: "#9370DB", label: "IoT 硬件", labelEn: "IoT Hardware" },
  cctv: { color: "#32CD32", label: "CCTV 系统", labelEn: "CCTV System" },
  superwifi: { color: "#FFD700", label: "Super WiFi", labelEn: "Super WiFi" },
};

const mapProjects: MapProject[] = [
  { id: "edp-chai-wan", name: "EDP 柴灣 — 通訊基礎設施", nameEn: "EDP Chai Wan", x: 78, y: 58, type: "comm", customer: "EDP", year: 2024, featured: "是" },
  { id: "edp-stonecutter", name: "EDP 昂船洲 — 網絡系統", nameEn: "EDP Stonecutter", x: 55, y: 52, type: "comm", customer: "EDP", year: 2024, featured: "否" },
  { id: "wsd-siu-ho-wan", name: "水務署小蠔灣 — Super WiFi", nameEn: "WSD Siu Ho Wan", x: 35, y: 48, type: "superwifi", customer: "WSD", year: 2024, featured: "是" },
  { id: "hksos", name: "HKSOS — 緊急通訊系統", nameEn: "HKSOS", x: 65, y: 45, type: "comm", customer: "HKT", year: 2024, featured: "是" },
  { id: "mtr-tung-chung-east", name: "港鐵東涌東站 — IoT", nameEn: "MTR Tung Chung", x: 32, y: 55, type: "iot", customer: "MTR", year: 2024, featured: "是" },
  { id: "cad-radar-station", name: "民航處雷達站 — 通訊設備", nameEn: "CAD Radar", x: 25, y: 45, type: "comm", customer: "CAD", year: 2024, featured: "否" },
  { id: "portable-cctv", name: "便攜式 CCTV 監控系統", nameEn: "Portable CCTV", x: 68, y: 50, type: "cctv", customer: "-", year: 2024, featured: "否" },
  { id: "hke-robot", name: "港燈機器人 — 隧道巡查", nameEn: "HKE Robot", x: 48, y: 50, type: "iot", customer: "HKE", year: 2024, featured: "否" },
];

const regionLabels = [
  { name: "新界東區", nameEn: "NT East", x: 85, y: 20 },
  { name: "新界西區", nameEn: "NT West", x: 20, y: 40 },
  { name: "九龍區", nameEn: "Kowloon", x: 62, y: 48 },
  { name: "香港島", nameEn: "Hong Kong Island", x: 72, y: 65 },
];

const MapLegendItem = ({ type, color, label, labelEn, isActive, onClick, count }: {
  type: string;
  color: string;
  label: string;
  labelEn: string;
  isActive: boolean;
  onClick: () => void;
  count: number;
}) => (
  <motion.button
    onClick={onClick}
    className={`flex items-center justify-between w-full px-4 py-2 rounded-lg transition-all ${
      isActive ? "bg-white/10" : ""
    }`}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="flex items-center gap-3">
      <div
        className="w-6 h-6 rounded-full border-2 border-white/30 flex items-center justify-center"
        style={{ backgroundColor: color }}
      >
        <div className="w-2 h-2 rounded-full bg-white/80" />
      </div>
      <div className="text-left">
        <div className="text-white text-sm font-medium">{label}</div>
        <div className="text-gray-400 text-xs">{labelEn}</div>
      </div>
    </div>
    <span className="text-gray-400 text-sm bg-white/5 px-2 py-0.5 rounded-full">{count}</span>
  </motion.button>
);

const ProjectMarker = ({ project, isHovered, isSelected, onHover, onClick }: {
  project: MapProject;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onClick: () => void;
}) => {
  const type = projectTypes[project.type];
  
  return (
    <motion.div
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onClick={onClick}
      className="absolute cursor-pointer"
      style={{ left: `${project.x}%`, top: `${project.y}%`, transform: "translate(-50%, -50%)" }}
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 500 }}
    >
      {isHovered && (
        <motion.div
          className="absolute rounded-full border-2"
          style={{ 
            width: "32px", 
            height: "32px", 
            left: "50%", 
            top: "50%", 
            transform: "translate(-50%, -50%)",
            borderColor: type.color,
          }}
          initial={{ scale: 0.5, opacity: 0.5 }}
          animate={{ scale: [0.5, 1.5, 0.5], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      <motion.div
        className="relative rounded-full flex items-center justify-center border-2"
        style={{ 
          width: isSelected ? "24px" : isHovered ? "20px" : "16px", 
          height: isSelected ? "24px" : isHovered ? "20px" : "16px",
          backgroundColor: type.color,
          borderColor: "white",
          boxShadow: `0 0 12px ${type.color}`,
        }}
        whileHover={{ scale: 1.2 }}
        whileTap={{ scale: 0.9 }}
      >
        <div 
          className="rounded-full bg-white/80"
          style={{ 
            width: isSelected ? "10px" : isHovered ? "8px" : "6px", 
            height: isSelected ? "10px" : isHovered ? "8px" : "6px",
          }}
        />
      </motion.div>
      
      {(isHovered || isSelected) && (
        <motion.div
          className="absolute bg-[#0A0A0A]/95 backdrop-blur-sm border rounded-lg p-3 z-10"
          style={{ 
            left: "50%", 
            top: "calc(100% + 8px)", 
            transform: "translateX(-50%)",
            minWidth: "180px",
            borderColor: type.color,
            boxShadow: `0 0 15px ${type.color}40`,
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-2 mb-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: type.color }}
            />
            <span className="text-xs text-gray-400">{type.label}</span>
          </div>
          <h4 className="text-white font-bold text-sm mb-1">{project.name}</h4>
          <p className="text-gray-400 text-xs mb-2">{project.nameEn}</p>
          <div className="flex items-center justify-between text-xs">
            <span className="text-gray-500">客户:</span>
            <span className="text-white">{project.customer}</span>
          </div>
          <div className="flex items-center justify-between text-xs mt-1">
            <span className="text-gray-500">年份:</span>
            <span className="text-white">{project.year}</span>
          </div>
          {project.featured === "是" && (
            <div className="mt-2 pt-2 border-t border-gray-700">
              <span className="text-xs text-[#00D4FF]">✓ 精选项目</span>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
};

const RegionLabel = ({ name, nameEn, x, y }: { name: string; nameEn: string; x: number; y: number }) => (
  <div 
    className="absolute pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
  >
    <div className="bg-[#1A1A1A]/80 backdrop-blur-sm border border-[#4169E1]/50 rounded-lg px-3 py-1">
      <div className="text-[#4169E1] font-bold text-xs text-center">{name}</div>
      <div className="text-gray-500 text-[10px] text-center">{nameEn}</div>
    </div>
  </div>
);

export default function RealHongKongMap() {
  const { ref, isInView } = useInView();
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const getTypeCount = (type: string) => mapProjects.filter(p => p.type === type).length;
  const featuredCount = mapProjects.filter(p => p.featured === "是").length;

  const filteredProjects = activeFilter === "all" 
    ? mapProjects 
    : mapProjects.filter(p => p.type === activeFilter);

  const selectedProjectData = mapProjects.find(p => p.id === selectedProject);

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">香港项目分布地图</h2>
            <p className="text-gray-400">基于真实地图的项目可视化展示</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-[#1A1A1A] rounded-2xl border border-[#333] overflow-hidden">
                <div className="relative w-full aspect-[4/3]">
                  <img
                    src="https://neeko-copilot.bytedance.net/api/text_to_image?prompt=Hong%20Kong%20map%20satellite%20view%20detailed%20geographic%20map%20with%20regions%20clear%20labels%20dark%20background%20professional&image_size=landscape_16_9"
                    alt="香港地图"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/20" />
                  
                  {regionLabels.map((region, index) => (
                    <RegionLabel key={index} {...region} />
                  ))}

                  {filteredProjects.map(project => (
                    <ProjectMarker
                      key={project.id}
                      project={project}
                      isHovered={hoveredProject === project.id}
                      isSelected={selectedProject === project.id}
                      onHover={setHoveredProject}
                      onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#1A1A1A] rounded-xl border border-[#333] p-6">
                <h3 className="text-white font-bold mb-4 text-lg">项目类型</h3>
                <div className="space-y-2">
                  <motion.button
                    onClick={() => setActiveFilter("all")}
                    className={`flex items-center justify-between w-full px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeFilter === "all" ? "bg-[#00D4FF] text-black" : "text-white hover:bg-white/10"
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>全部项目</span>
                    <span className="bg-white/5 px-2 py-0.5 rounded-full">{mapProjects.length}</span>
                  </motion.button>
                  {Object.entries(projectTypes).map(([key, value]) => (
                    <MapLegendItem
                      key={key}
                      type={key}
                      color={value.color}
                      label={value.label}
                      labelEn={value.labelEn}
                      isActive={activeFilter === key}
                      onClick={() => setActiveFilter(key)}
                      count={getTypeCount(key)}
                    />
                  ))}
                </div>
              </div>

              <AnimatePresence>
                {selectedProjectData && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="bg-[#1A1A1A] rounded-xl border border-[#333] p-6"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ 
                          backgroundColor: projectTypes[selectedProjectData.type].color,
                          boxShadow: `0 0 10px ${projectTypes[selectedProjectData.type].color}`
                        }}
                      />
                      <span className="text-gray-400 text-sm">
                        {projectTypes[selectedProjectData.type].label}
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{selectedProjectData.name}</h3>
                    <p className="text-gray-400 text-sm mb-3">{selectedProjectData.nameEn}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-500">客户</span>
                        <span className="text-white">{selectedProjectData.customer}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">年份</span>
                        <span className="text-white">{selectedProjectData.year}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">精选项目</span>
                        <span className={selectedProjectData.featured === "是" ? "text-[#00D4FF]" : "text-gray-400"}>
                          {selectedProjectData.featured === "是" ? "✓ 是" : "否"}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="mt-4 text-[#00D4FF] text-sm hover:underline"
                    >
                      关闭详情
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-xl border border-[#333] p-6">
                <h3 className="text-white font-bold mb-4">统计信息</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#00D4FF]">{mapProjects.length}</div>
                    <div className="text-gray-400 text-xs">项目总数</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#FF6B35]">{featuredCount}</div>
                    <div className="text-gray-400 text-xs">精选项目</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#9370DB]">{Object.keys(projectTypes).length}</div>
                    <div className="text-gray-400 text-xs">项目类型</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#4169E1]">4</div>
                    <div className="text-gray-400 text-xs">覆盖区域</div>
                  </div>
                </div>
              </div>

              <div className="bg-[#1A1A1A] rounded-xl border border-[#333] p-6">
                <h3 className="text-white font-bold mb-4">项目列表</h3>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {filteredProjects.map(project => (
                    <motion.button
                      key={project.id}
                      onClick={() => setSelectedProject(project.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                        selectedProject === project.id ? "bg-[#00D4FF]/20 border border-[#00D4FF]/50" : "hover:bg-white/5"
                      }`}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: projectTypes[project.type].color }}
                        />
                        <span className="text-white truncate">{project.name}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
