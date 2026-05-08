/**
 * useMapProvider — 地图提供商选择钩子
 * 根据用户地区自动选择Google Maps或高德地图
 */

import { useState, useEffect } from "react";

export type MapProvider = "google" | "amap";

/**
 * 检测用户是否在中国大陆
 * 使用多种方法进行检测：
 * 1. 浏览器时区
 * 2. IP地址查询（可选）
 * 3. 用户手动设置
 */
export function useMapProvider(): MapProvider {
  const [provider, setProvider] = useState<MapProvider>("google");
  const [isChecked, setIsChecked] = useState(false);

  useEffect(() => {
    // 检查本地存储中是否有用户的手动设置
    const savedProvider = localStorage.getItem("mapProvider") as MapProvider | null;
    if (savedProvider) {
      setProvider(savedProvider);
      setIsChecked(true);
      return;
    }

    // 方法1：检查浏览器时区
    const detectByTimezone = () => {
      const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      // 中国大陆使用 Asia/Shanghai 时区
      return timezone === "Asia/Shanghai";
    };

    // 方法2：检查语言设置
    const detectByLanguage = () => {
      const lang = navigator.language || (navigator as any).userLanguage;
      return lang.startsWith("zh-CN") || lang.startsWith("zh_CN");
    };

    // 方法3：简单的IP检测（基于时区和语言的启发式方法）
    const shouldUseAmap = detectByTimezone() || detectByLanguage();

    setProvider(shouldUseAmap ? "amap" : "google");
    setIsChecked(true);
  }, []);

  return provider;
}

/**
 * 手动设置地图提供商
 */
export function setMapProvider(provider: MapProvider) {
  localStorage.setItem("mapProvider", provider);
}

/**
 * 清除地图提供商设置，恢复自动检测
 */
export function clearMapProvider() {
  localStorage.removeItem("mapProvider");
}
