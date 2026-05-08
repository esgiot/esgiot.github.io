/**
 * Solution Detail Page — ESGIOT LIMITED
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { useParams } from "wouter";
import { Link } from "wouter";
import projects from "@/data/projects";
import { categoryLabels } from "@/data/projects";

export default function SolutionDetail() {
  const { t, lang } = useLanguage();
  const params = useParams();
  const solutionId = params.id || "construction-4s";

  const solutionCategoryMap: Record<string, string[]> = {
    "super-wifi": ["super-wifi"],
    "iot-hardware": ["iot-hardware"],
    "construction-4s": ["construction-4s"],
    "communication": ["communication"],
    "smart-fire": ["smart-fire"],
  };

  const relatedProjects = projects.filter(
    (project) => solutionCategoryMap[solutionId]?.includes(project.category)
  );

  const solutions = {
    "super-wifi": {
      title: t("SUPER WiFi Deployment", "SUPER WiFi部署", "SUPER WiFi部署"),
      subtitle: t("High-Performance Outdoor Wireless Coverage Solution", "高性能户外无线覆盖解决方案", "高性能戶外無線覆蓋解決方案"),
      description: t(
        "Provides enterprise-grade Super WiFi networks for demanding outdoor environments, covering construction sites, water treatment facilities, government infrastructure and remote locations. Seamlessly integrates with solar power systems for completely off-grid deployment.",
        "为要求严苛的户外环境提供企业级 Super WiFi 网络，涵盖建筑工地、水处理设施、政府基础设施及偏远地点。可与太阳能供电系统无缝整合，实现完全离网部署。",
        "為要求嚴苛的戶外環境提供企業級 Super WiFi 網絡，涵蓋建築工地、水處理設施、政府基礎設施及偏遠地點。可與太陽能供電系統無縫整合，實現完全離網部署。"
      ),
      image: "/service-images/super-wifi.webp",
      features: [
        {
          id: 1,
          title: t("Long-Range Coverage", "远距离覆盖", "遠距離覆蓋"),
          description: t(
            "Covers several kilometers range for wide-area wireless connectivity.",
            "数公里范围覆盖，实现广域无线连接。",
            "數公里範圍覆蓋，實現廣域無線連接。"
          ),
        },
        {
          id: 2,
          title: t("Solar Power Integration", "太阳能供电整合", "太陽能供電整合"),
          description: t(
            "Seamlessly integrates with solar power systems for off-grid deployment.",
            "与太阳能供电系统无缝整合，实现离网部署。",
            "與太陽能供電系統無縫整合，實現離網部署。"
          ),
        },
        {
          id: 3,
          title: t("Industrial-Grade Hardware", "工业级硬件", "工業級硬件"),
          description: t(
            "IP67 protection rating for harsh outdoor environments.",
            "IP67防护等级，适用于恶劣户外环境。",
            "IP67防護等級，適用於惡劣戶外環境。"
          ),
        },
        {
          id: 4,
          title: t("Cloud Management Platform", "云端集中管理平台", "雲端集中管理平台"),
          description: t(
            "Centralized cloud platform for network management and monitoring.",
            "云端集中管理平台，实现网络管理与监控。",
            "雲端集中管理平台，實現網絡管理與監控。"
          ),
        },
        {
          id: 5,
          title: t("Smart Seamless Roaming", "智能无缝漫游", "智能無縫漫遊"),
          description: t(
            "Intelligent roaming technology ensures uninterrupted connectivity.",
            "智能漫游技术，确保连接不中断。",
            "智能漫遊技術，確保連接不中斷。"
          ),
        },
        {
          id: 6,
          title: t("Scalable Architecture", "可扩展架构", "可擴展架構"),
          description: t(
            "Flexible architecture supporting network expansion.",
            "灵活架构，支持网络扩展。",
            "靈活架構，支持網絡擴展。"
          ),
        },
      ],
      applications: t(
        "Construction sites, water and utilities, government infrastructure",
        "建筑工地、水务及公用设施、政府基础设施",
        "建築工地、水務及公用設施、政府基礎設施"
      ),
    },
    "iot-hardware": {
      title: t("IoT Hardware", "IoT硬件", "IoT硬體"),
      subtitle: t("Smart Devices for Intelligent Infrastructure", "智慧基础设施的智能设备", "智慧基礎設施的智能設備"),
      description: t(
        "Supplies, integrates and maintains comprehensive IoT hardware for smart infrastructure projects. From network switches, communication cabinets to sensors and edge computing devices, provides end-to-end hardware solutions.",
        "为智慧基础设施项目供应、整合及维护全面的 IoT 硬件，从网络交换机、通讯机箱到传感器及边缘运算设备，提供端到端硬件解决方案。",
        "為智慧基礎設施項目供應、整合及維護全面的 IoT 硬體，從網絡交換機、通訊機箱到傳感器及邊緣運算設備，提供端到端硬件解決方案。"
      ),
      image: "/service-images/iot-hardware.webp",
      features: [
        {
          id: 1,
          title: t("Network Switching & Routing", "网络交换及路由", "網絡交換及路由"),
          description: t(
            "High-performance network switches and routing equipment.",
            "高性能网络交换及路由设备。",
            "高性能網絡交換及路由設備。"
          ),
        },
        {
          id: 2,
          title: t("Outdoor Communication Cabinets", "户外通讯机箱", "戶外通訊機箱"),
          description: t(
            "Weatherproof enclosures for outdoor equipment installation.",
            "户外设备安装的防水机箱。",
            "戶外設備安裝的防水機箱。"
          ),
        },
        {
          id: 3,
          title: t("Sensor Integration", "传感器整合", "傳感器整合"),
          description: t(
            "Comprehensive sensor solutions for environmental monitoring.",
            "全面的传感器解决方案，用于环境监测。",
            "全面的傳感器解決方案，用於環境監測。"
          ),
        },
        {
          id: 4,
          title: t("Edge Computing Devices", "边缘运算设备", "邊緣運算設備"),
          description: t(
            "Localized data processing and intelligent analysis at the edge.",
            "边缘端本地化数据处理及智能分析。",
            "邊緣端本地化數據處理及智能分析。"
          ),
        },
        {
          id: 5,
          title: t("Power over Ethernet (PoE)", "以太网供电(PoE)", "以太網供電(PoE)"),
          description: t(
            "Power and data transmission over single Ethernet cable.",
            "通过单根以太网线实现电力和数据传输。",
            "通過單根以太網線實現電力和數據傳輸。"
          ),
        },
        {
          id: 6,
          title: t("Fiber Optic Connectivity", "光纤连接", "光纖連接"),
          description: t(
            "High-speed fiber optic network connections.",
            "高速光纤网络连接。",
            "高速光纖網絡連接。"
          ),
        },
      ],
      applications: t(
        "Railway and transportation infrastructure, industrial facilities, robotics integration",
        "铁路及交通基础设施、工业设施、机器人系统整合",
        "鐵路及交通基礎設施、工業設施、機器人系統整合"
      ),
    },
    "construction-4s": {
      title: t("Construction 4S System", "地盘4S系统", "地盤4S系統"),
      subtitle: t("Smart, Safe, Sustainable Site Management", "智慧、安全、可持续的工地管理", "智慧、安全、可持續的工地管理"),
      description: t(
        "Provides comprehensive Construction 4S solutions, transforming traditional construction sites into smart interconnected environments. Integrated systems cover safety monitoring, site management, inspection and intelligent communication.",
        "提供全面的地盘 4S 解决方案，将传统建筑工地转化为智能互联环境。整合安全监控、工地管理、监察及智慧通讯系统。",
        "提供全面的地盤 4S 解決方案，將傳統建築工地轉化為智能互聯環境。整合安全監控、工地管理、監察及智慧通訊系統。"
      ),
      image: "/service-images/construction-4s.webp",
      features: [
        {
          id: 1,
          title: t("Safety Monitoring", "安全监控", "安全監控"),
          description: t(
            "Real-time monitoring of construction site safety conditions.",
            "实时监测工地安全状况。",
            "實時監測工地安全狀況。"
          ),
        },
        {
          id: 2,
          title: t("Site Management System", "工地管理系统", "工地管理系統"),
          description: t(
            "Digital platform for worker attendance, equipment tracking and logistics.",
            "数字化平台管理工人出勤、设备追踪及物流。",
            "數字化平台管理工人出勤、設備追蹤及物流。"
          ),
        },
        {
          id: 3,
          title: t("AI Smart Inspection", "AI智慧监察", "AI智慧監察"),
          description: t(
            "AI-powered monitoring with intelligent event detection.",
            "AI驱动的监控系统，具备智能事件侦测。",
            "AI驅動的監控系統，具備智能事件偵測。"
          ),
        },
        {
          id: 4,
          title: t("Integrated Communication Infrastructure", "整合通讯基础设施", "整合通訊基礎設施"),
          description: t(
            "Integrated wired and wireless communication networks.",
            "整合有线及无线通讯网络。",
            "整合有線及無線通訊網絡。"
          ),
        },
        {
          id: 5,
          title: t("Environmental Monitoring", "环境监测", "環境監測"),
          description: t(
            "Sensors measure noise, dust and air quality.",
            "传感器测量噪音、灰尘、空气质量。",
            "傳感器測量噪音、灰塵、空氣質量。"
          ),
        },
        {
          id: 6,
          title: t("Data Analytics Dashboard", "数据分析仪表板", "數據分析儀表板"),
          description: t(
            "Centralized dashboard for data aggregation and reporting.",
            "集中仪表板汇聚数据并生成报告。",
            "集中儀表板匯聚數據並生成報告。"
          ),
        },
      ],
      applications: t(
        "Large-scale civil engineering, high-rise building projects, government and public works",
        "大型土木工程、高层建筑工程、政府及公共工程",
        "大型土木工程、高層建築工程、政府及公共工程"
      ),
    },
    "communication": {
      title: t("Communication Systems", "通讯系统", "通訊系統"),
      subtitle: t("End-to-End Communication Infrastructure", "端到端通讯基础设施", "端到端通訊基礎設施"),
      description: t(
        "Designs, supplies, installs and maintains comprehensive communication infrastructure for industrial facilities, government departments and public utilities. Provides reliable mission-critical communication solutions.",
        "为工业设施、政府部门及公共事业设计、供应、安装及维护全面的通讯基础设施，提供可靠的关键任务通讯解决方案。",
        "為工業設施、政府部門及公共事業設計、供應、安裝及維護全面的通訊基礎設施，提供可靠的關鍵任務通訊解決方案。"
      ),
      image: "/service-images/communication.jpg",
      features: [
        {
          id: 1,
          title: t("Structured Cabling", "结构化布线", "結構化佈線"),
          description: t(
            "Cat6A and fiber optic cabling solutions.",
            "Cat6A及光纤布线解决方案。",
            "Cat6A及光纖佈線解決方案。"
          ),
        },
        {
          id: 2,
          title: t("Emergency SOS System", "紧急SOS系统", "緊急SOS系統"),
          description: t(
            "Integrated emergency call system for personnel safety.",
            "整合紧急求救系统，保障人员安全。",
            "整合緊急救救系統，保障人員安全。"
          ),
        },
        {
          id: 3,
          title: t("Network Integration", "网络整合", "網絡整合"),
          description: t(
            "Comprehensive network integration services.",
            "全面的网络整合服务。",
            "全面的網絡整合服務。"
          ),
        },
        {
          id: 4,
          title: t("Outdoor Communication Towers", "户外通讯塔", "戶外通訊塔"),
          description: t(
            "Rugged outdoor communication infrastructure.",
            "坚固的户外通讯基础设施。",
            "堅固的戶外通訊基礎設施。"
          ),
        },
        {
          id: 5,
          title: t("Preventive Maintenance", "预防性维护", "預防性維護"),
          description: t(
            "Proactive maintenance program for system reliability.",
            "主动维护计划，确保系统可靠性。",
            "主動維護計劃，確保系統可靠性。"
          ),
        },
        {
          id: 6,
          title: t("24/7 Support", "全天候支援", "全天候支援"),
          description: t(
            "Round-the-clock technical support services.",
            "全天候技术支持服务。",
            "全天候技術支持服務。"
          ),
        },
      ],
      applications: t(
        "Power and utilities, aviation and transportation, public safety",
        "电力及公用事业、航空及交通、公共安全",
        "電力及公用事業、航空及交通、公共安全"
      ),
    },
    "smart-fire": {
      title: t("Smart Fire Safety Systems", "智能消防系统", "智能消防系統"),
      subtitle: t("Smart Gas Monitoring & Pressure Regulation Solutions", "智能气体监测与调压解决方案", "智能氣體監測與調壓解決方案"),
      description: t(
        "ESGIOT provides comprehensive fire safety solutions including Smart Pressure Regulation Stations and Compact Gas Monitors. These IoT-enabled devices offer real-time monitoring for gas stations and underground pipelines with low-power consumption and seamless web-based operational management.",
        "ESGIOT 提供全面的消防安全解决方案，包括智能调压站和小型气体监测器。这些物联网设备为煤气站和地下管道提供实时监控，低功耗运行，Web端无缝运维管理。",
        "ESGIOT 提供全面的消防安全解決方案，包括智能調壓站和小型的氣體監測器。這些物聯網設備為煤氣站和地下管道提供即時監控，低功耗運行，Web端無縫運維管理。"
      ),
      image: "/service-images/Towgas.jpg",
      features: [
        {
          id: 1,
          title: t("Compact Gas Monitor", "小型气体监测器", "小型氣體監測器"),
          description: t(
            "Portable, low-power gas detection device ideal for underground pipelines and confined space monitoring.",
            "便携式低功耗气体检测设备，适用于地下管道和密闭空间监测。",
            "便攜式低功耗氣體檢測設備，適用於地下管道和密閉空間監測。"
          ),
        },
        {
          id: 2,
          title: t("Low-Power IoT Technology", "低功耗物联网技术", "低功耗物聯網技術"),
          description: t(
            "Long battery life sensors suitable for remote and off-grid locations, supporting years of continuous operation.",
            "长电池寿命传感器，适用于偏远和无电网地区，支持多年连续运行。",
            "長電池壽命傳感器，適用於偏遠和無電網地區，支持多年連續運行。"
          ),
        },
        {
          id: 3,
          title: t("Multi-Gas Detection", "多气体检测", "多氣體檢測"),
          description: t(
            "Simultaneous monitoring of multiple gas types including methane, hydrogen, and carbon monoxide levels.",
            "同时监测多种气体类型，包括甲烷、氢气和一氧化碳含量。",
            "同時監測多種氣體類型，包括甲烷、氫氣和一氧化碳含量。"
          ),
        },
        {
          id: 4,
          title: t("Web-Based Monitoring Platform", "Web端监控平台", "Web端監控平台"),
          description: t(
            "Comprehensive dashboard for real-time monitoring, alarm management, and operational analytics with remote access.",
            "综合仪表板，实时监控、报警管理和运维分析，支持远程访问。",
            "綜合儀表板，實時監控、報警管理和運維分析，支持遠程訪問。"
          ),
        },
        {
          id: 5,
          title: t("Intelligent Alarm System", "智能报警系统", "智能報警系統"),
          description: t(
            "Multi-level alerts with SMS, email, and platform notifications when gas levels or pressure exceed safe thresholds.",
            "多级警报，当气体浓度或压力超过安全阈值时通过短信、邮件和平台通知告警。",
            "多級警報，當氣體濃度或壓力超過安全閾值時通過短信、郵件和平台通知告警。"
          ),
        },
      ],
      applications: t(
        "Gas stations, underground pipelines, industrial gas facilities, pressure regulation stations, environmental monitoring",
        "煤气站、地下管道、工业气体设施、调压站、环境监测",
        "煤氣站、地下管道、工業氣體設施、調壓站、環境監測"
      ),
    },
  };

  const solution = solutions[solutionId] || solutions["construction-4s"];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[400px]">
        <div className="absolute inset-0">
          <img
            src={solution.image}
            alt={solution.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/70 via-gray-900/50 to-white" />
        </div>
        <div className="relative pt-32 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Back Button */}
            <div className="mb-8">
              <Link
                href="/solutions"
                className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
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
                <span className="text-sm font-medium">{t("Back to Solutions", "返回解决方案", "返回解決方案")}</span>
              </Link>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">{solution.title}</h1>
            <p className="text-xl text-gray-200 mb-6">{solution.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-blue-600"></div>
            <h2 className="text-2xl font-bold text-gray-900">{t("Overview", "方案概述", "方案概述")}</h2>
          </div>
          <p className="text-gray-600 leading-relaxed text-lg">
            {lang === "en" ? solution.description.split("||")[0] || solution.description : lang === "zh-CN" ? solution.description.split("||")[1] || solution.description : solution.description.split("||")[2] || solution.description}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1 h-6 bg-blue-600"></div>
            <h2 className="text-2xl font-bold text-gray-900">{t("Core Features", "核心功能", "核心功能")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solution.features.map((feature) => (
              <div
                key={feature.id}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-blue-600 font-bold">{feature.id.toString().padStart(2, "0")}</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-6 bg-blue-600"></div>
            <h2 className="text-2xl font-bold text-gray-900">{t("Application Scenarios", "应用场景", "應用場景")}</h2>
          </div>
          <div className="bg-gray-50 rounded-xl p-8">
            <div className="flex flex-wrap gap-3">
              {solution.applications.split("、").map((app, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                >
                  {app.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-1 h-6 bg-blue-600"></div>
            <h2 className="text-2xl font-bold text-gray-900">{t("Case Studies", "案例展示", "案例展示")}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {relatedProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.images[0]?.url || "/images/placeholder.png"}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 text-xs font-medium rounded-full border ${categoryLabels[project.category].color}`}>
                      {lang === "en" ? categoryLabels[project.category].en : lang === "zh-CN" ? categoryLabels[project.category].zhCN : categoryLabels[project.category].zhTW}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {lang === "en" ? project.title : lang === "zh-CN" ? project.titleZhCN : project.titleZhTW}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {lang === "en" ? project.description : lang === "zh-CN" ? project.descriptionZhCN : project.descriptionZhTW}
                  </p>
                </div>
              </div>
            ))}
            {relatedProjects.length === 0 && (
              <div className="col-span-full text-center py-12">
                <p className="text-gray-500">{t("No case studies available for this solution.", "暂无相关案例。", "暫無相關案例。")}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            {t("Ready to Get Started?", "准备好开始了吗？", "準備好開始了嗎？")}
          </h2>
          <p className="text-gray-600 mb-8">
            {t("Contact us today to discuss how our solutions can help your business.", "立即联系我们，讨论我们的解决方案如何帮助您的业务。", "立即聯絡我們，討論我們的解決方案如何幫助您的業務。")}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
          >
            {t("Contact Us", "联系我们", "聯絡我們")}
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
