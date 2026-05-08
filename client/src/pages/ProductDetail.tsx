/**
 * ProductDetail — ESGIOT LIMITED
 * Design: Detailed product showcase page
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useParams } from "wouter";
import { Link } from "wouter";

interface Product {
  id: string;
  name: string;
  description: string;
  features: string[];
  images: string[];
  details: {
    en: string;
    zhCN: string;
    zhTW: string;
  };
  specifications: { label: string; value: string }[];
}

export default function ProductDetail() {
  const { t } = useLanguage();
  const params = useParams();
  const productId = params?.id;

  const products: Record<string, Product> = {
    "elb-box": {
      id: "elb-box",
      name: t("4S-ELB Waterproof Box", "4S-ELB防雨水弱电箱", "4S-ELB防雨水弱電箱"),
      description: t(
        "Waterproof electrical enclosure for outdoor IoT installations",
        "用于户外物联网安装的防水电气箱",
        "用於戶外物聯網安裝的防水電氣箱"
      ),
      features: [
        t("IP67 waterproof rating", "IP67防水等级", "IP67防水等級"),
        t("Rust-resistant material", "防锈材料", "防銹材料"),
        t("Easy installation", "易于安装", "易於安裝"),
        t("Cable management", "线缆管理", "線纜管理"),
      ],
      images: ["/公司产品/4S-ELB防雨水弱电箱/4S-ELB-252320.png", "/公司产品/4S-ELB防雨水弱电箱/4S-ELB-403020.png"],
      details: {
        en: "Our 4S-ELB waterproof enclosure provides reliable protection for outdoor IoT devices. With IP67 rating, it ensures complete protection against dust and water immersion up to 1 meter depth. Made from durable PC-ABS material, it offers excellent resistance to UV rays and extreme temperatures.",
        zhCN: "我们的4S-ELB防水外壳为户外物联网设备提供可靠保护。采用IP67防护等级，可完全防止灰尘侵入并在1米水深下防水。采用耐用的PC-ABS材料制成，具有出色的抗紫外线和极端温度能力。",
        zhTW: "我們的4S-ELB防水外殼為戶外物聯網設備提供可靠保護。採用IP67防護等級，可完全防止灰塵侵入並在1米水深下防水。採用耐用的PC-ABS材料製成，具有出色的抗紫外線和極端溫度能力。",
      },
      specifications: [
        { label: t("Material", "材质", "材質"), value: "PC-ABS" },
        { label: t("Protection", "防护等级", "防護等級"), value: "IP67" },
        { label: t("Operating Temp", "工作温度", "工作溫度"), value: "-40°C ~ 85°C" },
        { label: t("Dimensions", "尺寸", "尺寸"), value: "250 x 230 x 200 mm" },
      ],
    },
    "emergency-alarm": {
      id: "emergency-alarm",
      name: t("Emergency Alarm Button", "紧急警报手掣", "緊急警報手掣"),
      description: t(
        "Emergency alert system for rapid response and safety",
        "用于快速响应和安全的紧急警报系统",
        "用於快速響應和安全的緊急警報系統"
      ),
      features: [
        t("One-touch activation", "一键激活", "一鍵激活"),
        t("Real-time notification", "实时通知", "實時通知"),
        t("Tamper-proof design", "防拆设计", "防拆設計"),
        t("Long battery life", "长电池寿命", "長電池壽命"),
      ],
      images: ["/公司产品/紧急警报手掣/CTS-BRGL-LORA（LoRaWAN）.png"],
      details: {
        en: "CTS-BRGL-LORA is based on LoRaWAN wireless communication protocol. When the button is pressed, it triggers remote alarm notification function, uploads to AIoT platform via LoRaWAN network and pushes remote alarms. Users can monitor device trigger status, battery level, signal strength and other device information on the cloud platform. The product has stable performance, high reliability, long communication distance, low power consumption, uses battery power, supports integration with standard LoRaWAN network and cloud platform, enabling remote data monitoring and management. Suitable for emergency channels, emergency alarms and other scenarios.",
        zhCN: "CTS-BRGL-LORA 基于 LoRaWAN 无线通讯协议，当按下按板，触发远程警报通知功能，通过 LoRaWAN 网关上报 AIoT 平台并推送远程警报，用户可在云平台监控设备触发状态、设备电池电量、讯号强度等等设备信息。CTS-BRGL-LORA 性能稳定，可靠性高，通讯距离远，功耗低，采用电池供电，支持与标准 LoRaWAN 网关及云平台结合，实现远程数据监控和管理。可用于紧急通道、紧急警报等场景的开关触发手掣。",
        zhTW: "CTS-BRGL-LORA 基於 LoRaWAN 無線通訊協議，當按下按板，觸發遠程警報通知功能，通過 LoRaWAN 網關上報 AIoT 平台並推送遠程警報，用戶可在雲平台監控設備觸發狀態、設備電池電量、訊號強度等等設備信息。CTS-BRGL-LORA 性能穩定，可靠性高，通訊距離遠，功耗低，採用電池供電，支持與標準 LoRaWAN 網關及雲平台結合，實現遠程數據監控和管理。可用於緊急通道、緊急警報等場景的開關觸發手掣。",
      },
      specifications: [
        { label: t("Protocol", "协议", "協議"), value: "LoRaWAN" },
        { label: t("Battery Life", "电池寿命", "電池壽命"), value: "5 years" },
        { label: t("Operating Temp", "工作温度", "工作溫度"), value: "-20°C ~ 60°C" },
        { label: t("Waterproof", "防水等级", "防水等級"), value: "IP65" },
      ],
    },
    "door-magnet": {
      id: "door-magnet",
      name: t("CTS-DCT-LORA Door Magnet", "CTS-DCT-LORA门磁", "CTS-DCT-LORA門磁"),
      description: t(
        "Smart door magnetic sensor based on LoRaWAN protocol for remote monitoring",
        "基于LoRaWAN协议的智能门磁传感器，用于远程监测",
        "基於LoRaWAN協議的智能門磁傳感器，用於遠程監測"
      ),
      features: [
        t("LoRaWAN Protocol", "LoRaWAN协议", "LoRaWAN協議"),
        t("Remote Alarm Notification", "远程警报通知", "遠程警報通知"),
        t("Long Battery Life", "长电池寿命（1年以上）", "長電池壽命（1年以上）"),
        t("Long Transmission Range", "长传输距离（5公里以上）", "長傳輸距離（5公里以上）"),
        t("Real-time Monitoring", "实时监测", "實時監測"),
        t("Easy Installation", "易于安装", "易於安裝"),
      ],
      images: ["/公司产品/门磁/CTS-DCT-LORA（LoRaWAN）.png", "/公司产品/门磁/门磁--侧放.jfif"],
      details: {
        en: "CTS-DCT-LORA is a smart door magnetic sensor based on LoRaWAN wireless communication protocol. It enables remote monitoring of door and window opening/closing status. When the door/window is opened and the magnet installed on the door/window is separated from the main body beyond a certain distance, it triggers the alarm notification function. It uploads to the AIoT platform via LoRaWAN gateway and pushes remote alarms. Users can remotely view door/window status, device battery level, signal strength and other device information on the platform. Features: high sensitivity, high security, compact size, stable performance, low power consumption. The product uses battery power, supports integration with standard LoRaWAN gateways and cloud platforms, enabling remote data monitoring and management. Suitable for home security, isolation monitoring, communication rooms, workshops, logistics warehouses, archives, museums and other scenarios.",
        zhCN: "CTS-DCT-LORA 是一款基于 LoRaWAN 无线通讯协议，能够远程监测门窗开关状态的智能门磁传感器。当门窗打开时，安装在门窗上的磁体与主体分离超过一定距离时，触发警报通知功能，通过 LoRaWAN 网关上报 AIoT 平台并推送远程警报，用户可在平台远程查看门窗状态、设备电池电量、信号强度等设备信息。CTS-DCT-LORA 具有高灵敏度，高安全性，体积小，性能稳定，功耗低等特点，产品采用电池供电，支持与标准 LoRaWAN 网关及云平台结合，实现远程数据监控和管理。可广泛用于家庭防盗，隔离监控，通信机房，车间，物流仓库，档案馆，博物馆等场景的实时监测。",
        zhTW: "CTS-DCT-LORA 是一款基於 LoRaWAN 無線通訊協議，能夠遠程監測門窗開關狀態的智慧門磁感測器。當門窗打開時，安裝在門窗上的磁體與主體分離超過一定距離時，觸發警報通知功能，通過 LoRaWAN 網關上報 AIoT 平台並推送遠程警報，用戶可在平台遠程查看門窗狀態、設備電池電量、訊號強度等設備信息。CTS-DCT-LORA 具有高靈敏度，高安全性，體積小，性能穩定，功耗低等特點，產品採用電池供電，支持與標準 LoRaWAN 網關及雲平台結合，實現遠程數據監控和管理。可廣泛用於家庭防盜，隔離監控，通信機房，車間，物流倉庫，檔案館，博物館等場景的實時監測。",
      },
      specifications: [
        { label: t("Model", "型号", "型號"), value: "CTS-DCT-LORA" },
        { label: t("Alarm Method", "警报方式", "警報方式"), value: t("Remote Alarm Notification", "远程警报通知", "遠程警報通知") },
        { label: t("Input Voltage", "输入电压", "輸入電壓"), value: "DC 3V" },
        { label: t("Standby Current", "待机电流", "待機電流"), value: "≤0.08 mA" },
        { label: t("Communication Protocol", "通信协议", "通信協議"), value: "LoRaWAN (AS923)" },
        { label: t("Transmission Range", "通讯距离", "通訊距離"), value: t("≥5000m (open area)", "空旷环境下≥5000m", "空曠環境下≥5000m") },
        { label: t("Transmit Power", "发射功率", "發射功率"), value: "21 dBm" },
        { label: t("Power Supply", "供电方式", "供電方式"), value: t("2 x AAA batteries", "2节7号锂电池", "2節7號鋰電池") },
        { label: t("Heartbeat Period", "心跳周期", "心跳週期"), value: t("Every 24 hours (configurable)", "无异常每24小时上报1次", "無異常每24小時上報1次") },
        { label: t("Operating Temperature", "工作温度", "工作溫度"), value: "-10°C ~ +55°C" },
        { label: t("Operating Humidity", "工作湿度", "工作濕度"), value: "10% ~ 95% RH" },
        { label: t("Dimensions", "产品尺寸", "產品尺寸"), value: t("Main: 70.3×24.4×20.3mm", "门磁主体:70.3×24.4×20.3mm", "門磁主體:70.3×24.4×20.3mm") },
        { label: t("Magnet Dimensions", "永磁体尺寸", "永磁體尺寸"), value: "44×11×15.2 mm" },
        { label: t("Installation", "安装方式", "安裝方式"), value: t("Screws or 3M adhesive", "螺丝或3M胶固定", "螺絲或3M膠固定") },
      ],
    },
    "gas-sensors": {
      id: "gas-sensors",
      name: t("Gas Sensors", "气体传感器", "氣體傳感器"),
      description: t(
        "Advanced gas detection systems for environmental monitoring",
        "用于环境监测的先进气体检测系统",
        "用於環境監測的先進氣體檢測系統"
      ),
      features: [
        t("Multi-gas detection", "多气体检测", "多氣體檢測"),
        t("Real-time monitoring", "实时监测", "實時監測"),
        t("Industrial-grade", "工业级", "工業級"),
        t("Wireless connectivity", "无线连接", "無線連接"),
      ],
      images: ["/公司产品/气体传感器/无显示款防爆气体传感器矢量图.png"],
      details: {
        en: "Our industrial-grade gas sensors provide comprehensive environmental monitoring solutions. Capable of detecting multiple gas types including methane, propane, and toxic gases, these sensors ensure workplace safety and compliance with industry standards.",
        zhCN: "我们的工业级气体传感器提供全面的环境监测解决方案。能够检测包括甲烷、丙烷和有毒气体在内的多种气体类型，确保工作场所安全并符合行业标准。",
        zhTW: "我們的工業級氣體傳感器提供全面的環境監測解決方案。能夠檢測包括甲烷、丙烷和有毒氣體在內的多種氣體類型，確保工作場所安全並符合行業標準。",
      },
      specifications: [
        { label: t("Gas Types", "检测气体", "檢測氣體"), value: t("Methane, CO, Hydrogen", "甲烷、一氧化碳、氢气", "甲烷、一氧化碳、氫氣") },
        { label: t("Accuracy", "精度", "精度"), value: "±5% FS" },
        { label: t("Operating Temp", "工作温度", "工作溫度"), value: "-40°C ~ 70°C" },
        { label: t("Explosion-proof", "防爆等级", "防爆等級"), value: "Exd IIB T6" },
      ],
    },
    "wifi-cart": {
      id: "wifi-cart",
      name: t("Mobile WiFi Cart", "移动无线WiFi小车", "移動無線WiFi小車"),
      description: t(
        "Portable WiFi deployment solution for temporary connectivity",
        "用于临时连接的便携式WiFi部署解决方案",
        "用於臨時連接的便攜式WiFi部署解決方案"
      ),
      features: [
        t("High-speed WiFi", "高速WiFi", "高速WiFi"),
        t("Battery-powered", "电池供电", "電池供電"),
        t("Easy mobility", "易于移动", "易於移動"),
        t("Multiple SSIDs", "多SSID", "多SSID"),
      ],
      images: ["/公司产品/移动无线WIFI小车/移动无线WiFi小车.png", "/公司产品/移动无线WIFI小车/移动WIFI小车.png"],
      details: {
        en: "Our mobile WiFi cart provides instant connectivity for temporary events, construction sites, and emergency situations. With high-capacity battery and multiple SSID support, it offers flexible networking solutions without requiring wired infrastructure.",
        zhCN: "我们的移动WiFi小车为临时活动、建筑工地和紧急情况提供即时连接。配备大容量电池和多SSID支持，无需有线基础设施即可提供灵活的网络解决方案。",
        zhTW: "我們的移動WiFi小車為臨時活動、建築工地和緊急情況提供即時連接。配備大容量電池和多SSID支持，無需有線基礎設施即可提供靈活的網絡解決方案。",
      },
      specifications: [
        { label: t("WiFi Standard", "WiFi标准", "WiFi標準"), value: "802.11ac/b/g/n" },
        { label: t("Battery Capacity", "电池容量", "電池容量"), value: "48V 20Ah" },
        { label: t("Operating Time", "工作时间", "工作時間"), value: "8-12 hours" },
        { label: t("SSIDs", "SSID数量", "SSID數量"), value: "Up to 8" },
      ],
    },
    "smart-sentry": {
      id: "smart-sentry",
      name: t("Smart Mobile Sentry", "智能移动哨兵", "智能移動哨兵"),
      description: t(
        "AI-powered mobile robot for PPE detection and facial recognition",
        "用于PPE检测和人脸识别的AI驱动移动机器人",
        "用於PPE檢測和人臉識別的AI驅動移動機器人"
      ),
      features: [
        t("PPE detection", "PPE检测", "PPE檢測"),
        t("Facial recognition", "人脸识别", "人臉識別"),
        t("Autonomous navigation", "自主导航", "自主導航"),
        t("AI analytics", "AI分析", "AI分析"),
      ],
      images: ["/公司产品/智能移动哨兵（PPE检测、人脸识别等等）/智能移动哨兵系统.png"],
      details: {
        en: "Our AI-powered smart sentry robot provides intelligent security and safety monitoring. Equipped with advanced computer vision, it can detect PPE compliance, identify individuals, and navigate autonomously. Real-time AI analytics enable proactive security measures.",
        zhCN: "我们的AI驱动智能哨兵机器人提供智能安全监控。配备先进的计算机视觉技术，能够检测PPE合规性、识别人脸并自主导航。实时AI分析实现主动安全措施。",
        zhTW: "我們的AI驅動智能哨兵機器人提供智能安全監控。配備先進的計算機視覺技術，能夠檢測PPE合規性、識別人面並自主導航。實時AI分析實現主動安全措施。",
      },
      specifications: [
        { label: t("AI Capabilities", "AI功能", "AI功能"), value: "PPE Detection, Facial Recognition" },
        { label: t("Navigation", "导航方式", "導航方式"), value: "Autonomous SLAM" },
        { label: t("Operating Time", "工作时间", "工作時間"), value: "8 hours" },
        { label: t("Camera Resolution", "摄像头分辨率", "攝像頭分辨率"), value: "4K" },
      ],
    },
  };

  const product = products[productId || "elb-box"];

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <div className="pt-32 pb-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {t("Product Not Found", "产品未找到", "產品未找到")}
            </h1>
            <p className="text-gray-600">
              {t("The requested product could not be found.", "请求的产品未找到。", "請求的產品未找到。")}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const lang = t("en", "zh-CN", "zh-TW") === "English" ? "en" : t("en", "zh-CN", "zh-TW") === "简体" ? "zh-CN" : "zh-TW";

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors group"
            >
              <svg
                className="w-5 h-5 group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="text-sm font-medium">{t("Back to Product Center", "返回产品中心", "返回產品中心")}</span>
            </Link>
          </div>
          
          {/* Product Title */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mb-4 text-gray-900">
              {product.name}
            </h1>
            <p className="text-gray-600">
              {product.description}
            </p>
          </div>
        </div>
      </section>

      {/* Product Images */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.images.map((image, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-lg p-8 flex items-center justify-center"
              >
                <img
                  src={image}
                  alt={`${product.name} ${idx + 1}`}
                  className="max-h-64 object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Details */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Features */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-bold mb-4 text-gray-900 pb-2 border-b border-gray-200">
                {t("Key Features", "主要功能", "主要功能")}
              </h2>
              <ul className="space-y-3 mt-4">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <span className="text-blue-500 text-sm">✓</span>
                    <span className="text-gray-600 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Description & Specifications */}
            <div className="lg:col-span-2">
              {/* Product Details */}
              <h2 className="text-xl font-bold mb-4 text-gray-900 pb-2 border-b border-gray-200">
                {t("Product Details", "产品详情", "產品詳情")}
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6 mt-4">
                {lang === "en" ? product.details.en : lang === "zh-CN" ? product.details.zhCN : product.details.zhTW}
              </p>

              {/* Specifications */}
              <h3 className="text-lg font-semibold mb-4 text-gray-900 pb-2 border-b border-gray-200">
                {t("Specifications", "技术规格", "技術規格")}
              </h3>
              <div className="mt-4">
                <div className="bg-gray-50 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <tbody>
                      {product.specifications.map((spec, idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                          <td className="px-4 py-3 text-gray-500 w-1/2">{spec.label}</td>
                          <td className="px-4 py-3 text-gray-900">{spec.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
