/**
 * AmapView — Amap (高德地图) Integration for China Mainland
 * 用于在中国大陆使用高德地图替代Google Maps
 */

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

declare global {
  interface Window {
    AMap?: any;
  }
}

const AMAP_KEY = "a7f33e3a6bfe4b3e8d5c6f7a8b9c0d1e"; // 示例密钥，需要替换为真实密钥

function loadAmapScript() {
  return new Promise((resolve) => {
    if (window.AMap) {
      resolve(null);
      return;
    }

    const script = document.createElement("script");
    script.src = `https://webapi.amap.com/maps?v=2.0&key=${AMAP_KEY}`;
    script.async = true;
    script.onload = () => {
      resolve(null);
    };
    script.onerror = () => {
      console.error("Failed to load Amap script");
    };
    document.head.appendChild(script);
  });
}

interface AmapViewProps {
  className?: string;
  initialCenter?: [number, number]; // [lng, lat]
  initialZoom?: number;
  onMapReady?: (map: any) => void;
}

export function AmapView({
  className,
  initialCenter = [114.15, 22.3], // Hong Kong [lng, lat]
  initialZoom = 11,
  onMapReady,
}: AmapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<any>(null);

  useEffect(() => {
    const init = async () => {
      await loadAmapScript();
      if (!mapContainer.current || !window.AMap) {
        console.error("Amap container or AMap library not found");
        return;
      }

      map.current = new window.AMap.Map(mapContainer.current, {
        zoom: initialZoom,
        center: initialCenter,
        mapStyle: "amap://styles/darkblue", // 深色主题
      });

      if (onMapReady) {
        onMapReady(map.current);
      }
    };

    init();
  }, [initialCenter, initialZoom, onMapReady]);

  return (
    <div ref={mapContainer} className={cn("w-full h-[500px]", className)} />
  );
}
