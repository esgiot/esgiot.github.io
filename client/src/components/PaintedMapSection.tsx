/**
 * PaintedMapSection — ESGIOT LIMITED
 * 使用SVG绘制的自定义地图，展示项目点位
 * 支持交互、筛选和多语言
 */

import { useState, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import projectLocations, { type ProjectLocation } from "@/data/project-locations";
import { categoryLabels } from "@/data/projects";

type FilterKey = "all" | string;

export default function PaintedMapSection() {
  const { lang } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedLocation, setSelectedLocation] = useState<ProjectLocation | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // 获取所有唯一的类别
  const categories = useMemo(() => {
    const cats = new Set(projectLocations.map((loc) => loc.category));
    return Array.from(cats);
  }, []);

  // 筛选项目
  const filteredLocations = useMemo(() => {
    if (activeFilter === "all") return projectLocations;
    return projectLocations.filter((loc) => loc.category === activeFilter);
  }, [activeFilter]);

  // 获取类别标签
  const getCategoryLabel = (category: string) => {
    const label = categoryLabels[category as keyof typeof categoryLabels];
    if (!label) return category;
    return lang === "en" ? label.en : lang === "zh-TW" ? label.zhTW : label.zhCN;
  };

  // 获取地名标签
  const getLocationName = (location: ProjectLocation) => {
    return lang === "en" ? location.name : lang === "zh-TW" ? location.nameZhTW : location.nameZhCN;
  };

  const getLocationDescription = (location: ProjectLocation) => {
    return lang === "en" ? location.description : lang === "zh-TW" ? location.descriptionZhTW : location.descriptionZhCN;
  };

  const t = (en: string, zhCN: string, zhTW: string) => {
    if (lang === "en") return en;
    if (lang === "zh-TW") return zhTW;
    return zhCN;
  };

  // 将经纬度转换为SVG坐标
  // 香港范围：约 22.2°N - 22.6°N, 113.8°E - 114.4°E
  const latToY = (lat: number) => {
    const minLat = 22.15;
    const maxLat = 22.65;
    return ((maxLat - lat) / (maxLat - minLat)) * 100;
  };

  const lngToX = (lng: number) => {
    const minLng = 113.75;
    const maxLng = 114.45;
    return ((lng - minLng) / (maxLng - minLng)) * 100;
  };

  return (
    <section className="py-20 bg-[#0A0A0A]">
      <div className="container">
        {/* 标题 */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-[#00D4FF]" />
            <span className="text-[#00D4FF] font-semibold text-sm tracking-wide">
              {t("Global Distribution", "全球项目分布", "全球項目分佈")}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("Explore Our Projects", "探索我们的项目", "探索我們的項目")}
          </h2>
          <p className="text-[#B0B0B0] text-lg max-w-2xl">
            {t(
              "Discover our key projects across different regions and industries",
              "发现我们在不同地区和行业的重点项目",
              "發現我們在不同地區和行業的重點項目"
            )}
          </p>
        </div>

        {/* 筛选按钮 */}
        <div className="flex flex-wrap gap-3 mb-8">
          <motion.button
            key="all"
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
              activeFilter === "all"
                ? "bg-[#00D4FF] text-[#0A0A0A]"
                : "bg-[#1A1A1A] text-white border border-[#333] hover:border-[#00D4FF]"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {t("All Projects", "全部项目", "全部項目")}
          </motion.button>

          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all ${
                activeFilter === category
                  ? "bg-[#FF6B35] text-white"
                  : "bg-[#1A1A1A] text-white border border-[#333] hover:border-[#FF6B35]"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {getCategoryLabel(category)}
            </motion.button>
          ))}
        </div>

        {/* 地图容器 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* SVG地图 */}
          <div className="lg:col-span-2">
            <div className="bg-[#1A1A1A] border border-[#333] rounded-xl overflow-hidden">
              <svg
                viewBox="0 0 100 100"
                className="w-full h-auto aspect-square bg-gradient-to-br from-[#0F3A5F] to-[#051F2E]"
              >
                {/* 背景网格 */}
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,212,255,0.05)" strokeWidth="0.1" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />

                {/* 海岸线（简化的香港轮廓） */}
                <path
                  d="M 30 20 Q 40 15 50 18 Q 60 20 70 25 L 75 35 Q 78 45 75 55 Q 70 65 60 70 Q 50 72 40 70 Q 30 68 25 60 Q 20 50 22 40 Q 25 30 30 20 Z"
                  fill="rgba(0,212,255,0.1)"
                  stroke="#00D4FF"
                  strokeWidth="0.5"
                  opacity="0.6"
                />

                {/* 项目点 */}
                {filteredLocations.map((location) => {
                  const x = lngToX(location.longitude);
                  const y = latToY(location.latitude);
                  const isHovered = hoveredId === location.id;
                  const isSelected = selectedLocation?.id === location.id;

                  return (
                    <g key={location.id}>
                      {/* 外圈脉冲 */}
                      {isHovered && (
                        <circle
                          cx={x}
                          cy={y}
                          r="3"
                          fill="none"
                          stroke="#FF6B35"
                          strokeWidth="0.3"
                          opacity="0.5"
                        >
                          <animate attributeName="r" from="3" to="6" dur="1.5s" repeatCount="indefinite" />
                          <animate attributeName="opacity" from="0.5" to="0" dur="1.5s" repeatCount="indefinite" />
                        </circle>
                      )}

                      {/* 主点 */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? "1.2" : isHovered ? "1" : "0.8"}
                        fill={isSelected ? "#FF6B35" : "#00D4FF"}
                        stroke="white"
                        strokeWidth="0.2"
                        className="cursor-pointer transition-all"
                        onMouseEnter={() => setHoveredId(location.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onClick={() => setSelectedLocation(location)}
                      />

                      {/* 标签 */}
                      {(isHovered || isSelected) && (
                        <text
                          x={x}
                          y={y - 2}
                          textAnchor="middle"
                          className="text-[1.5px] fill-white font-bold pointer-events-none"
                          style={{ textShadow: "0 0 2px rgba(0,0,0,0.8)" }}
                        >
                          {getLocationName(location).substring(0, 8)}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* 地图提示 */}
            <div className="mt-4 p-4 bg-[#1A1A1A] border border-[#333] rounded-lg">
              <p className="text-[#B0B0B0] text-sm">
                💡 {t(
                  "Hover or click on any point to see project details",
                  "将鼠标悬停或点击任何点以查看项目详情",
                  "將鼠標懸停或點擊任何點以查看項目詳情"
                )}
              </p>
            </div>
          </div>

          {/* 项目详情面板 */}
          <div className="lg:col-span-1">
            <div className="sticky top-20 space-y-4">
              {/* 统计信息 */}
              <div className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#333] rounded-xl p-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-3xl font-bold text-[#00D4FF]">{filteredLocations.length}</div>
                    <div className="text-[#B0B0B0] text-sm">{t("Projects", "项目", "項目")}</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-[#FF6B35]">{categories.length}</div>
                    <div className="text-[#B0B0B0] text-sm">{t("Categories", "类别", "類別")}</div>
                  </div>
                </div>
              </div>

              {/* 项目详情 */}
              <AnimatePresence mode="wait">
                {selectedLocation ? (
                  <motion.div
                    key={selectedLocation.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#333] rounded-xl p-6"
                  >
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-white font-bold text-lg mb-1">
                          {getLocationName(selectedLocation)}
                        </h3>
                        <p className="text-[#B0B0B0] text-sm">
                          {getLocationDescription(selectedLocation)}
                        </p>
                      </div>

                      <div>
                        <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full" style={{
                          background: "rgba(0,212,255,0.15)",
                          color: "#00D4FF",
                          border: "1px solid rgba(0,212,255,0.3)"
                        }}>
                          {getCategoryLabel(selectedLocation.category)}
                        </span>
                      </div>

                      <div className="pt-4 border-t border-[#333]">
                        <div className="text-xs text-[#999]">
                          <div>📍 {selectedLocation.latitude.toFixed(4)}, {selectedLocation.longitude.toFixed(4)}</div>
                        </div>
                      </div>

                      <motion.button
                        onClick={() => setSelectedLocation(null)}
                        className="w-full py-2 px-4 bg-[#333] hover:bg-[#444] text-white rounded-lg text-sm font-semibold transition-colors"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {t("Close", "关闭", "關閉")}
                      </motion.button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] border border-[#333] rounded-xl p-6 text-center"
                  >
                    <p className="text-[#B0B0B0] text-sm">
                      {t(
                        "Select a project on the map to view details",
                        "在地图上选择一个项目以查看详情",
                        "在地圖上選擇一個項目以查看詳情"
                      )}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
