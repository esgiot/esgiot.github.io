import { useState } from "react";
import { motion } from "framer-motion";
import { mapProjects, mapRegions, projectTypes } from "@/data/hong-kong-map";
import { useInView } from "@/hooks/useScrollAnimation";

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
  project: typeof mapProjects[0];
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onClick: () => void;
}) => {
  const type = projectTypes[project.type as keyof typeof projectTypes];
  
  return (
    <g
      onMouseEnter={() => onHover(project.id)}
      onMouseLeave={() => onHover(null)}
      onClick={onClick}
      className="cursor-pointer"
    >
      {isHovered && (
        <motion.circle
          cx={project.x}
          cy={project.y}
          r="8"
          fill="none"
          stroke={type.color}
          strokeWidth="1"
          opacity="0.3"
          initial={{ r: 4, opacity: 0.5 }}
          animate={{ r: [4, 12, 4], opacity: [0.5, 0, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      
      <motion.circle
        cx={project.x}
        cy={project.y}
        r={isSelected ? 6 : isHovered ? 5 : 4}
        fill={type.color}
        stroke="white"
        strokeWidth={isSelected ? 2 : 1}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500 }}
        style={{ filter: `drop-shadow(0 0 6px ${type.color})` }}
      />
      
      <circle
        cx={project.x}
        cy={project.y}
        r={isSelected ? 3 : isHovered ? 2.5 : 2}
        fill="white"
        opacity="0.8"
      />
      
      {(isHovered || isSelected) && (
        <g>
          <rect
            x={project.x - 40}
            y={project.y - 30}
            width="80"
            height="50"
            rx="6"
            fill="rgba(0,0,0,0.9)"
            stroke={type.color}
            strokeWidth="1"
          />
          <text
            x={project.x}
            y={project.y - 18}
            textAnchor="middle"
            fill="white"
            fontSize="9"
            fontWeight="bold"
          >
            {project.name.length > 10 ? project.name.substring(0, 10) + "..." : project.name}
          </text>
          <text
            x={project.x}
            y={project.y - 5}
            textAnchor="middle"
            fill={type.color}
            fontSize="7"
          >
            {type.label}
          </text>
          <text
            x={project.x}
            y={project.y + 8}
            textAnchor="middle"
            fill="#B0B0B0"
            fontSize="6"
          >
            {project.customer}
          </text>
        </g>
      )}
    </g>
  );
};

const RegionLabel = ({ region }: { region: typeof mapRegions[0] }) => (
  <g>
    <path
      d={`M ${region.x - 20} ${region.y - 8} Q ${region.x - 25} ${region.y} ${region.x - 20} ${region.y + 8} Q ${region.x - 15} ${region.y + 15} ${region.x} ${region.y + 12} Q ${region.x + 15} ${region.y + 9} ${region.x + 20} ${region.y + 8} Q ${region.x + 25} ${region.y} ${region.x + 20} ${region.y - 8} Q ${region.x + 15} ${region.y - 15} ${region.x} ${region.y - 12} Q ${region.x - 15} ${region.y - 9} ${region.x - 20} ${region.y - 8}`}
      fill="rgba(255,255,255,0.1)"
      stroke="#4169E1"
      strokeWidth="1.5"
    />
    <text
      x={region.x}
      y={region.y + 4}
      textAnchor="middle"
      fill="#4169E1"
      fontSize="11"
      fontWeight="bold"
    >
      {region.name}
    </text>
  </g>
);

export default function HongKongMap() {
  const { ref, isInView } = useInView();
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filteredProjects = activeFilter === "all" 
    ? mapProjects 
    : mapProjects.filter(p => p.type === activeFilter);

  const selectedProjectData = mapProjects.find(p => p.id === selectedProject);

  const getTypeCount = (type: string) => mapProjects.filter(p => p.type === type).length;

  const featuredCount = mapProjects.filter(p => p.featured === "是").length;

  return (
    <section ref={ref as React.RefObject<HTMLElement>} className="py-20 bg-[#0A0A0A]">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">项目分布地图</h2>
            <p className="text-gray-400">香港地区重点项目可视化展示</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="bg-[#1A1A1A] rounded-2xl border border-[#333] p-6">
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-auto aspect-[4/3]"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <linearGradient id="mapBg" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1a1a2e" />
                      <stop offset="100%" stopColor="#16213e" />
                    </linearGradient>
                    <pattern id="gridPattern" width="5" height="5" patternUnits="userSpaceOnUse">
                      <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.1" />
                    </pattern>
                  </defs>

                  <rect width="100" height="100" fill="url(#mapBg)" />
                  <rect width="100" height="100" fill="url(#gridPattern)" />

                  <path
                    d="M 15 25 Q 20 20 30 18 Q 40 15 50 16 Q 60 18 68 22 Q 75 28 78 35 Q 80 42 78 50 Q 75 58 70 62 Q 65 65 58 68 Q 50 70 42 68 Q 35 65 30 60 Q 25 55 22 48 Q 20 40 22 32 Q 25 25 30 22 Q 28 28 25 30 Q 22 32 18 30 Q 15 28 15 25"
                    fill="rgba(255,255,255,0.08)"
                    stroke="#4169E1"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                  />
                  
                  <path
                    d="M 35 40 Q 45 38 55 40 Q 65 42 70 48 Q 72 55 68 60 Q 65 65 58 68 Q 50 70 42 68 Q 35 65 30 60"
                    fill="rgba(255,255,255,0.06)"
                    stroke="#4169E1"
                    strokeWidth="0.6"
                    strokeLinecap="round"
                  />

                  <path
                    d="M 25 50 Q 30 48 38 50 Q 45 52 50 55 Q 55 58 58 62"
                    stroke="#4169E1"
                    strokeWidth="0.5"
                    strokeDasharray="2,2"
                    opacity="0.6"
                  />
                  <path
                    d="M 50 25 Q 55 30 58 38 Q 62 45 65 52"
                    stroke="#4169E1"
                    strokeWidth="0.5"
                    strokeDasharray="2,2"
                    opacity="0.6"
                  />
                  <path
                    d="M 65 22 Q 70 28 72 35"
                    stroke="#4169E1"
                    strokeWidth="0.5"
                    strokeDasharray="2,2"
                    opacity="0.6"
                  />

                  {mapRegions.map(region => (
                    <RegionLabel key={region.id} region={region} />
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
                </svg>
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
                  {Object.entries(projectTypes).map(([key, value]) => {
                    const count = getTypeCount(key);
                    if (count === 0) return null;
                    return (
                      <MapLegendItem
                        key={key}
                        type={key}
                        color={value.color}
                        label={value.label}
                        labelEn={value.labelEn}
                        isActive={activeFilter === key}
                        onClick={() => setActiveFilter(key)}
                        count={count}
                      />
                    );
                  })}
                </div>
              </div>

              {selectedProjectData && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#1A1A1A] rounded-xl border border-[#333] p-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ 
                        backgroundColor: projectTypes[selectedProjectData.type as keyof typeof projectTypes].color,
                        boxShadow: `0 0 10px ${projectTypes[selectedProjectData.type as keyof typeof projectTypes].color}`
                      }}
                    />
                    <span className="text-gray-400 text-sm">
                      {projectTypes[selectedProjectData.type as keyof typeof projectTypes].label}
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
                    <div className="text-2xl font-bold text-[#9370DB]">4</div>
                    <div className="text-gray-400 text-xs">活跃类型</div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-[#4169E1]">{mapRegions.length}</div>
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
                          style={{ backgroundColor: projectTypes[project.type as keyof typeof projectTypes].color }}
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
