/**
 * ProjectMapSection — ESGIOT LIMITED
 * 地图展示重点项目的地理位置
 * 支持Google Maps（国际）和高德地图（中国大陆）自动切换
 * 设计灵感来自 chaintechdev.com
 */

import { useState, useRef, useEffect, useMemo } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { MapView } from "@/components/Map";
import { AmapView } from "@/components/AmapView";
import { useMapProvider } from "@/hooks/useMapProvider";
import projectLocations, { type ProjectLocation } from "@/data/project-locations";
import { categoryLabels } from "@/data/projects";

type FilterKey = "all" | string;

export default function ProjectMapSection() {
  const { lang } = useLanguage();
  const mapProvider = useMapProvider();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [selectedLocation, setSelectedLocation] = useState<ProjectLocation | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const amapRef = useRef<any>(null);
  const markersRef = useRef<Map<string, google.maps.marker.AdvancedMarkerElement>>(new Map());
  const amapMarkersRef = useRef<Map<string, any>>(new Map());
  const infoWindowRef = useRef<google.maps.InfoWindow | null>(null);
  const amapInfoWindowRef = useRef<any>(null);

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

  // Google Maps 初始化完成后添加标记
  useEffect(() => {
    if (mapProvider !== "google" || !mapRef.current || !window.google) return;

    // 清除旧标记
    markersRef.current.forEach((marker) => {
      marker.map = null;
    });
    markersRef.current.clear();

    // 创建新标记
    filteredLocations.forEach((location) => {
      const marker = new window.google.maps.marker.AdvancedMarkerElement({
        map: mapRef.current,
        position: { lat: location.latitude, lng: location.longitude },
        title: getLocationName(location),
      });

      // 创建自定义内容
      const content = document.createElement("div");
      content.className = "p-4 bg-[#1A1A1A] border border-[#00D4FF] rounded-lg max-w-xs";
      content.innerHTML = `
        <h3 class="text-white font-bold text-sm mb-1">${getLocationName(location)}</h3>
        <p class="text-[#B0B0B0] text-xs mb-2">${getLocationDescription(location)}</p>
        <span class="inline-block text-xs font-semibold px-2 py-1 rounded" style="background: rgba(0,212,255,0.15); color: #00D4FF; border: 1px solid rgba(0,212,255,0.3);">
          ${getCategoryLabel(location.category)}
        </span>
      `;

      // 点击标记显示信息窗口
      marker.addListener("click", () => {
        if (infoWindowRef.current) {
          infoWindowRef.current.close();
        }
        infoWindowRef.current = new window.google.maps.InfoWindow({
          content: content,
          position: { lat: location.latitude, lng: location.longitude },
        });
        infoWindowRef.current.open(mapRef.current);
        setSelectedLocation(location);
      });

      markersRef.current.set(location.id, marker);
    });

    // 调整地图视图以显示所有标记
    if (filteredLocations.length > 0) {
      const bounds = new window.google.maps.LatLngBounds();
      filteredLocations.forEach((location) => {
        bounds.extend({ lat: location.latitude, lng: location.longitude });
      });
      mapRef.current.fitBounds(bounds, 100 as any);
    }
  }, [filteredLocations, lang, mapProvider]);

  // 高德地图初始化完成后添加标记
  useEffect(() => {
    if (mapProvider !== "amap" || !amapRef.current || !window.AMap) return;

    // 清除旧标记
    amapMarkersRef.current.forEach((marker) => {
      marker.remove();
    });
    amapMarkersRef.current.clear();

    // 创建新标记
    filteredLocations.forEach((location) => {
      const marker = new window.AMap.Marker({
        map: amapRef.current,
        position: [location.longitude, location.latitude],
        title: getLocationName(location),
        icon: "https://webapi.amap.com/theme/v1.3/markers/b/mark_bs.png",
      });

      // 点击标记显示信息窗口
      marker.on("click", () => {
        const infoContent = `
          <div style="padding: 8px; background: #1A1A1A; border: 1px solid #00D4FF; border-radius: 8px; color: white; font-size: 12px;">
            <h3 style="margin: 0 0 4px 0; font-weight: bold;">${getLocationName(location)}</h3>
            <p style="margin: 0 0 8px 0; color: #B0B0B0;">${getLocationDescription(location)}</p>
            <span style="display: inline-block; font-size: 10px; padding: 2px 6px; border-radius: 4px; background: rgba(0,212,255,0.15); color: #00D4FF; border: 1px solid rgba(0,212,255,0.3);">
              ${getCategoryLabel(location.category)}
            </span>
          </div>
        `;

        if (amapInfoWindowRef.current) {
          amapInfoWindowRef.current.close();
        }
        amapInfoWindowRef.current = new window.AMap.InfoWindow({
          content: infoContent,
          position: [location.longitude, location.latitude],
        });
        amapInfoWindowRef.current.open(amapRef.current, [location.longitude, location.latitude]);
        setSelectedLocation(location);
      });

      amapMarkersRef.current.set(location.id, marker);
    });

    // 调整地图视图以显示所有标记
    if (filteredLocations.length > 0) {
      const bounds = new window.AMap.Bounds(
        filteredLocations.map((loc) => [loc.longitude, loc.latitude])
      );
      amapRef.current.fitBounds(bounds);
    }
  }, [filteredLocations, lang, mapProvider]);

  // 处理Google Maps就绪
  const handleGoogleMapReady = (map: google.maps.Map) => {
    mapRef.current = map;
  };

  // 处理高德地图就绪
  const handleAmapReady = (map: any) => {
    amapRef.current = map;
  };

  return (
    <section className="w-full py-16 md:py-24 bg-[#0A0A0A]">
      <div className="container">
        {/* 标题 */}
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t("Global Project Distribution", "全球项目分布", "全球項目分佈")}
          </h2>
          <p className="text-lg text-[#B0B0B0] max-w-2xl">
            {t(
              "Explore our key projects across different regions and industries",
              "探索我们在不同地区和行业的重点项目",
              "探索我們在不同地區和行業的重點項目"
            )}
          </p>
        </div>

        {/* 筛选按钮 */}
        <div className="mb-8 flex flex-wrap gap-3">
          <motion.button
            key="all"
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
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
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                activeFilter === category
                  ? "bg-[#00D4FF] text-[#0A0A0A]"
                  : "bg-[#1A1A1A] text-white border border-[#333] hover:border-[#00D4FF]"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {getCategoryLabel(category)}
            </motion.button>
          ))}
        </div>

        {/* 地图容器 */}
        <div className="relative w-full rounded-xl overflow-hidden border border-[#333]">
          {mapProvider === "google" ? (
            <MapView
              initialCenter={{ lat: 22.3, lng: 114.15 }}
              initialZoom={11}
              onMapReady={handleGoogleMapReady}
              className="w-full h-[500px] md:h-[600px]"
            />
          ) : (
            <AmapView
              initialCenter={[114.15, 22.3]}
              initialZoom={11}
              onMapReady={handleAmapReady}
              className="w-full h-[500px] md:h-[600px]"
            />
          )}

          {/* 项目详情卡片（移动设备显示） */}
          {selectedLocation && (
            <motion.div
              className="absolute bottom-6 left-6 right-6 md:hidden bg-[#1A1A1A] border border-[#00D4FF] rounded-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-bold text-lg">
                    {getLocationName(selectedLocation)}
                  </h3>
                  <p className="text-[#B0B0B0] text-sm mt-1">
                    {getLocationDescription(selectedLocation)}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="text-[#B0B0B0] hover:text-[#00D4FF] transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* 类别标签 */}
              <div className="inline-block">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded uppercase tracking-wider"
                  style={{
                    background: "rgba(0,212,255,0.15)",
                    color: "#00D4FF",
                    border: "1px solid rgba(0,212,255,0.3)",
                  }}
                >
                  {getCategoryLabel(selectedLocation.category)}
                </span>
              </div>

              {/* 坐标信息 */}
              <div className="mt-4 pt-4 border-t border-[#333] text-xs text-[#B0B0B0]">
                <p>
                  Lat: {selectedLocation.latitude.toFixed(4)}, Lng:{" "}
                  {selectedLocation.longitude.toFixed(4)}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* 项目统计 */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#1A1A1A] border border-[#333] rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#00D4FF] mb-2">
              {filteredLocations.length}
            </div>
            <div className="text-[#B0B0B0] text-sm">
              {t("Projects", "项目", "項目")}
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#333] rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#FF6B35] mb-2">
              {categories.length}
            </div>
            <div className="text-[#B0B0B0] text-sm">
              {t("Categories", "类别", "類別")}
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#333] rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#00D4FF] mb-2">
              {new Set(projectLocations.map((p) => p.projectId)).size}
            </div>
            <div className="text-[#B0B0B0] text-sm">
              {t("Unique Projects", "独特项目", "獨特項目")}
            </div>
          </div>

          <div className="bg-[#1A1A1A] border border-[#333] rounded-lg p-6 text-center">
            <div className="text-3xl font-bold text-[#FF6B35] mb-2">
              2024
            </div>
            <div className="text-[#B0B0B0] text-sm">
              {t("Latest Year", "最新年份", "最新年份")}
            </div>
          </div>
        </div>

        {/* 使用说明 */}
        <div className="mt-12 bg-[#1A1A1A] border border-[#333] rounded-lg p-6">
          <p className="text-[#B0B0B0] text-sm">
            <span className="text-[#00D4FF] font-semibold">💡 {t("Tip", "提示", "提示")}:</span>{" "}
            {t(
              "Use the filter buttons to view projects by category. Click on any marker on the map to see project details. You can zoom, pan, and explore the map freely.",
              "使用筛选按钮按类别查看项目。点击地图上的任何标记以查看项目详情。您可以自由缩放、平移和探索地图。",
              "使用篩選按鈕按類別查看項目。點擊地圖上的任何標記以查看項目詳情。您可以自由縮放、平移和探索地圖。"
            )}
          </p>
          <p className="text-[#B0B0B0] text-xs mt-3 opacity-75">
            {t(
              "Map provider:",
              "地图提供商：",
              "地圖提供商："
            )}{" "}
            {mapProvider === "google" ? "Google Maps" : "高德地图 (Amap)"}
          </p>
        </div>
      </div>
    </section>
  );
}
