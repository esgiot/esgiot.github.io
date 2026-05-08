/**
 * Navbar — ESGIOT LIMITED
 * Design: Modern tech aesthetic with smooth transitions
 * Features: Multi-language support, responsive mobile menu, scroll detection
 */
import { useState, useEffect, useRef } from "react";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { Link } from "wouter";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663051339446/jvjMwp3dse8SGYrshomszy/esgiotlogo_c21b27cf.png";

interface NavLink {
  href: string;
  en: string;
  zhCN: string;
  zhTW: string;
  submenu?: { href: string; en: string; zhCN: string; zhTW: string; productId?: string; solutionId?: string }[];
}

const navLinks: NavLink[] = [
  { href: "/", en: "Home", zhCN: "首页", zhTW: "首頁" },
  { href: "/about", en: "About Us", zhCN: "关于我们", zhTW: "關於我們" },
  {
    href: "/products",
    en: "Products",
    zhCN: "产品中心",
    zhTW: "產品中心",
    submenu: [
      { href: "/products/elb-box", en: "Waterproof Box", zhCN: "防雨水弱电箱", zhTW: "防雨水弱電箱", productId: "elb-box" },
      { href: "/products/emergency-alarm", en: "Emergency Alarm", zhCN: "紧急警报手掣", zhTW: "緊急警報手掣", productId: "emergency-alarm" },
      { href: "/products/door-magnet", en: "Door Sensor", zhCN: "门磁", zhTW: "門磁", productId: "door-magnet" },
      { href: "/products/gas-sensors", en: "Gas Sensors", zhCN: "气体传感器", zhTW: "氣體傳感器", productId: "gas-sensors" },
      { href: "/products/wifi-cart", en: "WiFi Cart", zhCN: "移动WiFi小车", zhTW: "移動WiFi小車", productId: "wifi-cart" },
      { href: "/products/smart-sentry", en: "Smart Sentry", zhCN: "智能移动哨兵", zhTW: "智能移動哨兵", productId: "smart-sentry" },
    ],
  },
  {
    href: "/solutions",
    en: "Solutions",
    zhCN: "解决方案",
    zhTW: "解決方案",
    submenu: [
      { href: "/solutions/super-wifi", en: "Super WiFi", zhCN: "Super WiFi部署", zhTW: "Super WiFi部署", solutionId: "super-wifi" },
      { href: "/solutions/iot-hardware", en: "IoT Hardware", zhCN: "IoT硬件", zhTW: "IoT硬體", solutionId: "iot-hardware" },
      { href: "/solutions/construction-4s", en: "Construction 4S", zhCN: "地盘4S系统", zhTW: "地盤4S系統", solutionId: "construction-4s" },
      { href: "/solutions/communication", en: "Communication", zhCN: "通讯系统", zhTW: "通訊系統", solutionId: "communication" },
      { href: "/solutions/smart-fire", en: "Gas Monitoring", zhCN: "智能消防系统", zhTW: "智能消防系統", solutionId: "smart-fire" },
    ],
  },
  { href: "/contact", en: "Contact", zhCN: "联系我们", zhTW: "聯絡我們" },
];

const languageOptions: Array<{ code: Language; label: string }> = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体" },
  { code: "zh-TW", label: "繁體" },
];

const solutionsData: Record<string, { image: string; description: string; descriptionZhCN: string; descriptionZhTW: string }> = {
  "super-wifi": {
    image: "/service-images/super-wifi.webp",
    description: "Enterprise-grade outdoor wireless coverage with solar power integration",
    descriptionZhCN: "企业级户外无线覆盖，太阳能供电整合",
    descriptionZhTW: "企業級戶外無線覆蓋，太陽能供電整合",
  },
  "iot-hardware": {
    image: "/service-images/iot-hardware.webp",
    description: "Comprehensive IoT hardware solutions for smart infrastructure",
    descriptionZhCN: "智慧基础设施的全面IoT硬件解决方案",
    descriptionZhTW: "智慧基礎設施的全面IoT硬體解決方案",
  },
  "construction-4s": {
    image: "/service-images/construction-4s.webp",
    description: "Smart construction site management with safety monitoring",
    descriptionZhCN: "智能工地管理，安全监控一体化",
    descriptionZhTW: "智慧工地管理，安全監控一體化",
  },
  "communication": {
    image: "/service-images/communication.jpg",
    description: "End-to-end communication infrastructure solutions",
    descriptionZhCN: "端到端通讯基础设施解决方案",
    descriptionZhTW: "端到端通訊基礎設施解決方案",
  },
  "smart-fire": {
    image: "/service-images/Towgas.jpg",
    description: "Gas monitoring system for small gas stations and pipelines",
    descriptionZhCN: "小型煤气站和管道气体监控系统",
    descriptionZhTW: "小型煤氣站和管道氣體監控系統",
  },
};

const productsData: Record<string, { image: string; description: string; descriptionZhCN: string; descriptionZhTW: string }> = {
  "elb-box": {
    image: "/公司产品/4S-ELB防雨水弱电箱/4S-ELB-252320.png",
    description: "IP67 waterproof electrical enclosure for outdoor IoT installations",
    descriptionZhCN: "IP67防水电气箱，适用于户外物联网安装",
    descriptionZhTW: "IP67防水電氣箱，適用於戶外物聯網安裝",
  },
  "emergency-alarm": {
    image: "/公司产品/紧急警报手掣/CTS-BRGL-LORA（LoRaWAN）.png",
    description: "One-touch emergency alert system with real-time notification",
    descriptionZhCN: "一键紧急警报系统，实时通知",
    descriptionZhTW: "一鍵緊急警報系統，實時通知",
  },
  "door-magnet": {
    image: "/公司产品/门磁/CTS-DCT-LORA（LoRaWAN）.png",
    description: "Wireless magnetic contact sensor for door/window security",
    descriptionZhCN: "无线门磁传感器，用于门窗安全监控",
    descriptionZhTW: "無線門磁傳感器，用於門窗安全監控",
  },
  "gas-sensors": {
    image: "/公司产品/气体传感器/无显示款防爆气体传感器矢量图.png",
    description: "Industrial-grade multi-gas detection system",
    descriptionZhCN: "工业级多气体检测系统",
    descriptionZhTW: "工業級多氣體檢測系統",
  },
  "wifi-cart": {
    image: "/公司产品/移动无线WIFI小车/移动无线WiFi小车.png",
    description: "Portable WiFi deployment cart with battery power",
    descriptionZhCN: "便携式WiFi部署小车，电池供电",
    descriptionZhTW: "便攜式WiFi部署小車，電池供電",
  },
  "smart-sentry": {
    image: "/公司产品/智能移动哨兵（PPE检测、人脸识别等等）/智能移动哨兵系统.png",
    description: "AI-powered mobile robot for PPE detection and facial recognition",
    descriptionZhCN: "AI驱动移动机器人，支持PPE检测和人脸识别",
    descriptionZhTW: "AI驅動移動機器人，支援PPE檢測和人臉識別",
  },
};

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedSolution, setSelectedSolution] = useState<string | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
    setHoveredMenu(null);
  };

  const handleMouseEnter = (href: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setHoveredMenu(href);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 150);
  };

  const renderNavLink = (link: NavLink) => {
    const isHovered = hoveredMenu === link.href;
    const label = lang === "en" ? link.en : lang === "zh-CN" ? link.zhCN : link.zhTW;

    return (
      <div
        key={link.href}
        className="relative"
        onMouseEnter={() => link.submenu && handleMouseEnter(link.href)}
        onMouseLeave={handleMouseLeave}
      >
        <Link
          href={link.href}
          className={`text-sm font-medium transition-colors cursor-pointer flex items-center gap-1 ${
            isHovered ? "text-gray-900" : "text-gray-600 hover:text-gray-900"
          }`}
        >
          {label}
          {link.submenu && (
            <svg
              viewBox="0 0 24 24"
              className={`w-4 h-4 transition-transform ${isHovered ? "rotate-180" : ""}`}
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M6 9l6 6 6-6" strokeLinecap="round" />
            </svg>
          )}
        </Link>
      </div>
    );
  };

  const hoveredNavLink = navLinks.find((link) => link.href === hoveredMenu);

  const renderDropdownMenu = () => {
    if (!hoveredNavLink?.submenu) return null;
    
    const isProductMenu = hoveredNavLink.href === "/products";
    const isSolutionMenu = hoveredNavLink.href === "/solutions";
    
    const getDisplayData = () => {
      if (isProductMenu) {
        return selectedProduct ? productsData[selectedProduct] : productsData["elb-box"];
      } else if (isSolutionMenu) {
        return selectedSolution ? solutionsData[selectedSolution] : solutionsData["super-wifi"];
      }
      return null;
    };
    
    const displayData = getDisplayData();
    
    const handleItemMouseEnter = (item: { productId?: string; solutionId?: string }) => {
      if (item.productId) {
        setSelectedProduct(item.productId);
        setSelectedSolution(null);
      } else if (item.solutionId) {
        setSelectedSolution(item.solutionId);
        setSelectedProduct(null);
      }
    };
    
    const handleMenuMouseLeave = () => {
      handleMouseLeave();
      setSelectedProduct(null);
      setSelectedSolution(null);
    };
    
    return (
      <div
        className="fixed top-16 left-0 right-0 bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100 z-49"
        onMouseEnter={() => hoveredNavLink && handleMouseEnter(hoveredNavLink.href)}
        onMouseLeave={handleMenuMouseLeave}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <div className="flex gap-8">
            {/* Left Menu */}
            <div className="flex flex-col gap-1 w-64">
              {hoveredNavLink.submenu.map((item) => {
                const itemId = item.productId || item.solutionId;
                const isSelected = (isProductMenu && selectedProduct === itemId) || (isSolutionMenu && selectedSolution === itemId);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={handleNavClick}
                    onMouseEnter={() => handleItemMouseEnter(item)}
                    className={`block px-4 py-2.5 text-base transition-colors cursor-pointer rounded-lg ${
                      isSelected
                        ? "bg-blue-50 text-blue-700 font-medium"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    {lang === "en" ? item.en : lang === "zh-CN" ? item.zhCN : item.zhTW}
                  </Link>
                );
              })}
            </div>

            {/* Right Display */}
            <div className="flex-1 flex items-center justify-center bg-transparent p-6">
              {displayData && (
                <div className="flex items-center gap-8">
                  <div className="w-48 h-48 bg-transparent flex items-center justify-center">
                    <img
                      src={displayData.image}
                      alt=""
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                      {lang === "en" ? displayData.description : lang === "zh-CN" ? displayData.descriptionZhCN : displayData.descriptionZhTW}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 transition-all duration-300"
      style={{
        background: "rgba(255, 255, 255, 0.98)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
        zIndex: 1000,
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center cursor-pointer">
          <img
            src={LOGO_URL}
            alt="ESGIOT LIMITED"
            className="h-9 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => renderNavLink(link))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="hidden sm:flex items-center gap-2 border border-gray-300 rounded px-2 py-1">
            {languageOptions.map((option) => (
              <button
                key={option.code}
                onClick={() => setLang(option.code)}
                className={`text-xs font-semibold px-2 py-1 rounded transition-all ${
                  lang === option.code
                    ? "text-gray-900 bg-gray-100"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <Link
            href="/contact"
            className="hidden sm:flex btn-cyan text-xs py-2 px-5 cursor-pointer"
          >
            {t("Get in Touch", "联系我们", "聯絡我們")}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-gray-600 hover:text-gray-900 p-1 transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              {menuOpen ? (
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              ) : (
                <path d="M3 12h18M3 6h18M3 18h18" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Desktop Dropdown Menu */}
      {renderDropdownMenu()}

      {/* Mobile Menu */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-300"
        style={{
          maxHeight: menuOpen ? "500px" : "0",
          opacity: menuOpen ? 1 : 0,
          background: "rgba(255, 255, 255, 0.97)",
          borderBottom: menuOpen ? "1px solid rgba(0, 0, 0, 0.06)" : "none",
        }}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="text-left py-3 px-2 text-gray-600 hover:text-gray-900 text-sm font-medium border-b border-gray-100 last:border-0 transition-colors cursor-pointer"
            >
              {lang === "en" ? link.en : lang === "zh-CN" ? link.zhCN : link.zhTW}
            </Link>
          ))}

          {/* Mobile Language Selector */}
          <div className="py-3 px-2 border-t border-gray-100">
            <p className="text-xs text-gray-500 mb-2">
              {t("Language", "语言", "語言")}
            </p>
            <div className="flex gap-2">
              {languageOptions.map((option) => (
                <button
                  key={option.code}
                  onClick={() => {
                    setLang(option.code);
                    setMenuOpen(false);
                  }}
                  className={`text-xs font-semibold px-3 py-1 rounded transition-all ${
                    lang === option.code
                      ? "text-gray-900 bg-gray-100"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile CTA */}
          <Link
            href="/contact"
            onClick={handleNavClick}
            className="mt-3 btn-cyan justify-center cursor-pointer"
          >
            {t("Get in Touch", "联系我们", "聯絡我們")}
          </Link>
        </nav>
      </div>
    </header>
  );
}
