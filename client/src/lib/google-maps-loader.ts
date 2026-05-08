/**
 * Google Maps Loader — 全局Google Maps加载器
 * 确保Google Maps JavaScript API只被加载一次
 */

let loadingPromise: Promise<void> | null = null;

export function loadGoogleMapsScript(): Promise<void> {
  // 如果Google Maps已经加载，直接返回
  if (window.google?.maps) {
    return Promise.resolve();
  }

  // 如果正在加载中，返回现有的Promise
  if (loadingPromise) {
    return loadingPromise;
  }

  // 创建新的加载Promise
  loadingPromise = new Promise((resolve, reject) => {
    // 检查脚本是否已经存在于DOM中
    const existingScript = document.querySelector(
      'script[src*="maps.googleapis.com"]'
    );
    if (existingScript) {
      // 脚本已在加载中或已加载，等待其完成
      const checkInterval = setInterval(() => {
        if (window.google?.maps) {
          clearInterval(checkInterval);
          resolve();
        }
      }, 100);
      // 设置超时以防止无限等待
      setTimeout(() => {
        clearInterval(checkInterval);
        reject(new Error("Google Maps loading timeout"));
      }, 30000);
      return;
    }

    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${
      import.meta.env.VITE_GOOGLE_MAPS_API_KEY || "AIzaSyDummyKey"
    }&libraries=marker`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      resolve();
    };

    script.onerror = () => {
      loadingPromise = null;
      reject(new Error("Failed to load Google Maps script"));
    };

    document.head.appendChild(script);
  });

  return loadingPromise;
}

/**
 * 重置加载状态（用于测试或特殊场景）
 */
export function resetGoogleMapsLoader() {
  loadingPromise = null;
}
