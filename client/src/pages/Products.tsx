/**
 * Products — ESGIOT LIMITED
 * Design: Product showcase with detailed information
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetaTags from "@/components/MetaTags";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

export default function Products() {
  const { t } = useLanguage();

  const products = [
    {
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
      color: "from-gray-500/20 to-slate-500/20",
    },
    {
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
      color: "from-red-500/20 to-orange-500/20",
    },
    {
      id: "door-magnet",
      name: t("Door Magnetic Sensor", "门磁", "門磁"),
      description: t(
        "Magnetic contact sensor for door/window security monitoring",
        "用于门窗安全监控的磁接触传感器",
        "用於門窗安全監控的磁接觸傳感器"
      ),
      features: [
        t("Contactless detection", "非接触检测", "非接觸檢測"),
        t("Low power consumption", "低功耗", "低功耗"),
        t("Wireless transmission", "无线传输", "無線傳輸"),
        t("Easy installation", "易于安装", "易於安裝"),
      ],
      images: ["/公司产品/门磁/CTS-DCT-LORA（LoRaWAN）.png", "/公司产品/门磁/门磁--侧放.jfif"],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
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
      color: "from-orange-500/20 to-red-500/20",
    },
    {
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
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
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
      color: "from-purple-500/20 to-pink-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <MetaTags
        title="产品中心 | ESGIOT LIMITED | IoT硬件产品"
        description="ESGIOT产品中心：提供防雨水弱电箱、气体传感器、门磁传感器、移动WiFi小车、智能哨兵、紧急警报手掣等物联网硬件产品"
        keywords="IoT硬件,防雨水弱电箱,气体传感器,门磁传感器,移动WiFi小车,智能哨兵,紧急警报手掣"
        url="https://www.esgiot.com/products"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            {t("Our Products", "我们的产品", "我們的產品")}
          </h1>
          <p className="text-lg text-gray-600">
            {t(
              "Comprehensive IoT and smart infrastructure solutions designed for enterprise needs",
              "为企业需求设计的全面物联网和智能基础设施解决方案",
              "為企業需求設計的全面物聯網和智能基礎設施解決方案"
            )}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                id={product.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow flex flex-col sm:flex-row"
              >
                {/* Product Info */}
                <div className="p-6 flex-1">
                  {/* Product Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold mb-2 text-gray-900">{product.name}</h3>
                    <p className="text-gray-600 text-sm">{product.description}</p>
                  </div>

                  {/* Product Features */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-500 mb-3 uppercase">
                      {t("Key Features", "主要功能", "主要功能")}
                    </h4>
                    <ul className="grid grid-cols-2 gap-2">
                      {product.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <span className="text-blue-500 text-xs">✓</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-gray-100">
                    <Link
                      href={`/products/${product.id}`}
                      className="text-blue-600 hover:text-orange-500 transition-colors text-sm font-semibold cursor-pointer"
                    >
                      {t("Learn More →", "了解更多 →", "了解更多 →")}
                    </Link>
                  </div>
                </div>

                {/* Product Image */}
                <div className="sm:w-48 h-48 bg-gradient-to-br bg-gray-100 flex items-center justify-center p-4 flex-shrink-0">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6 text-gray-900">
            {t("Need Custom Solutions?", "需要定制解决方案？", "需要定制解決方案？")}
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            {t(
              "Contact our team to discuss your specific requirements and find the perfect solution",
              "联系我们的团队讨论您的具体需求，找到完美的解决方案",
              "聯絡我們的團隊討論您的具體需求，找到完美的解決方案"
            )}
          </p>
          <Link
            href="/contact"
            className="btn-cyan px-8 py-3 inline-block cursor-pointer"
          >
            {t("Contact Us", "联系我们", "聯絡我們")}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
