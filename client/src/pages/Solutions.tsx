/**
 * Solutions — ESGIOT LIMITED
 * Design: Solution showcase with industry focus and customer case studies
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetaTags from "@/components/MetaTags";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

export default function Solutions() {
  const { t } = useLanguage();

  const solutions = [
    {
      id: "super-wifi",
      title: t("SUPER WiFi Deployment", "SUPER WIFI部署", "SUPER WIFI部署"),
      description: t(
        "ESGIOT LIMITED provides enterprise-grade Super WiFi networks for the most demanding outdoor environments, covering construction sites, water facilities, government infrastructure and remote areas. Our solutions seamlessly integrate with solar power systems for completely wireless deployment, ensuring continuous connectivity even in densely populated urban areas.",
        "ESGIOT LIMITED 为要求最高的户外环境提供企业级 Super WiFi 网络，涵盖建筑工地、水设施、政府基础建设及偏远地。我们的解决方案可与太阳能供电系统无缝整合，实现完全无线部署，确保在都市密集的地区也能持续连线。",
        "ESGIOT LIMITED 為要求最高的戶外環境提供企業級 Super WiFi 網絡，涵蓋建築工地、水設施、政府基礎建設及偏遠地。我們的解決方案可與太陽能供電系統無縫整合，實現完全無線部署，確保在都市密集的地區也能持續連線。"
      ),
      image: "/service-images/super-wifi.webp",
    },
    {
      id: "iot-hardware",
      title: t("IoT Hardware", "IOT硬件", "IoT硬體"),
      description: t(
        "ESGIOT LIMITED supplies, integrates and maintains comprehensive IoT hardware for smart infrastructure projects. From network switches, communication modules to sensors and edge computing devices, we provide end-to-end hardware solutions that form the backbone of modern intelligent systems.",
        "ESGIOT LIMITED 为智慧基础设施项目供应、整合及维护全面的 IoT 硬件。从网络交换机、通讯模组到传感器及边缘运算设备，我们提供端到端硬件解决方案，构成现代智能系统的骨干。",
        "ESGIOT LIMITED 為智慧基礎設施項目供應、整合及維護全面的 IoT 硬體。從網絡交換機、通訊模組到傳感器及邊緣運算設備，我們提供端到端硬體解決方案，構成現代智能系統的骨幹。"
      ),
      image: "/service-images/iot-hardware.webp",
    },
    {
      id: "construction-4s",
      title: t("Construction 4S System", "地盘4S系统", "地盤4S系統"),
      description: t(
        "ESGIOT LIMITED provides comprehensive Construction 4S solutions, transforming traditional construction sites into intelligent smart environments. Our integrated system covers safety monitoring, site management, inspection and smart communication, enabling project managers to maintain comprehensive situational awareness and operational control.",
        "ESGIOT LIMITED 提供全面的地盘 4S 解决方案，将传统建筑工地转化为智能化智慧环境。我们的整合系统涵盖安全监控、工地管理、监察及智慧通讯，让项目管理人员保持全面的态势感知及运营控制。",
        "ESGIOT LIMITED 提供全面的地盤 4S 解決方案，將傳統建築工地轉化為智能化智慧環境。我們的整合系統涵蓋安全監控、工地管理、監察及智慧通訊，讓項目管理人員保持全面的態勢感知及運營控制。"
      ),
      image: "/service-images/construction-4s.webp",
    },
    {
      id: "communication",
      title: t("Communication Systems", "通讯系统", "通訊系統"),
      description: t(
        "ESGIOT LIMITED designs, supplies, installs and maintains comprehensive communication infrastructure for industrial facilities, government departments and public utilities. From structured cabling and network integration to emergency SOS systems, we provide reliable mission-critical communication solutions tailored to each client's specific needs.",
        "ESGIOT LIMITED 为工业设施、政府部门及公共事业设计、供应、安装及维护全面的通信基础设施。从结构化布线及网络整合到紧急 SOS 系统，我们提供可靠的关键任务通信解决方案，针对每位客户的具体需求量身定制。",
        "ESGIOT LIMITED 為工業設施、政府部門及公共事業設計、供應、安裝及維護全面的通信基礎設施。從結構化佈線及網絡整合到緊急 SOS 系統，我們提供可靠的關鍵任務通信解決方案，針對每位客戶的具體需求量身定制。"
      ),
      image: "/service-images/communication.jpg",
    },
    {
      id: "smart-fire",
      title: t("Smart Fire Safety Systems", "智能消防系统", "智能消防系統"),
      description: t(
        "Comprehensive fire safety solutions including Smart Pressure Regulation Stations and Compact Gas Monitors for gas stations and underground pipelines.",
        "全面的消防安全解决方案，包括智能调压站和小型气体监测器，适用于煤气站和地下管道。",
        "全面的消防安全解決方案，包括智能調壓站和小型的氣體監測器，適用於煤氣站和地下管道。"
      ),
      image: "/service-images/Towgas.jpg",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <MetaTags
        title="解决方案 | ESGIOT LIMITED | 物联网解决方案"
        description="ESGIOT提供专业的物联网解决方案：Super WiFi部署、IoT硬件、地盘4S系统、通讯系统、智能消防系统"
        keywords="物联网解决方案,Super WiFi,IoT硬件,地盘4S,通讯系统,智能消防系统"
        url="https://www.esgiot.com/solutions"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-gray-900">
            {t("Industry Solutions", "行业解决方案", "行業解決方案")}
          </h1>
          <div className="divider-accent w-24 mx-auto mb-6" />
          <p className="text-xl text-gray-600">
            {t(
              "Tailored IoT solutions designed for specific industry challenges and requirements",
              "为特定行业挑战和需求设计的定制物联网解决方案",
              "為特定行業挑戰和需求設計的定制物聯網解決方案"
            )}
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {solutions.map((solution) => (
              <div
                key={solution.id}
                className="relative rounded-lg overflow-hidden bg-white border border-gray-200 shadow-lg hover:shadow-xl transition-shadow group"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={solution.image}
                    alt={solution.title}
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/40 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative p-6">
                  <h3 className="text-xl font-bold text-white mb-4">{solution.title}</h3>
                  <p className="text-gray-200 text-sm leading-relaxed mb-4">{solution.description}</p>
                  <Link href={`/solutions/${solution.id}`} className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold flex items-center gap-2 cursor-pointer">
                    {t("Learn More", "了解更多", "了解更多")} →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
