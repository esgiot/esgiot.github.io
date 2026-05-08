/**
 * About — ESGIOT LIMITED
 * Design: Company overview, values, and mission
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetaTags from "@/components/MetaTags";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { Building2, MapPin, Briefcase, Award, Users, Globe, Target, ChevronRight, Sparkles, Shield, Zap } from "lucide-react";

export default function About() {
  const { lang, t } = useLanguage();

  const companyInfo = {
    name: "ESGIOT LIMITED",
    location: t("Kwun Tong, Kowloon, Hong Kong", "香港九龙观塘", "香港九龍觀塘"),
    businessScope: t(
      "Design, supply, installation, and maintenance of IoT hardware, communication systems, Super WiFi networks, and Construction 4S solutions",
      "IoT硬件、通讯系统、Super WiFi网络及地盘4S解决方案的设计、供应、安装及维护",
      "IoT 硬件、通訊系統、Super WiFi 網絡及地盤 4S 解決方案的設計、供應、安裝及維護"
    ),
  };

  const companyDescription = t(
    "ESGIOT LIMITED is a Hong Kong-based technology company headquartered in Kwun Tong, Kowloon. We specialise in the design, supply, installation, and maintenance of IoT hardware, communication systems, Super WiFi networks, and Construction 4S solutions. Our team has successfully delivered projects for major clients including MTR Corporation, Water Supplies Department, Civil Aviation Department, HK Electric, and HKT, demonstrating our capability to handle complex, mission-critical infrastructure deployments.",
    "ESGIOT LIMITED 是一家总部位于九龙观塘的香港科技公司。我们专注于 IoT 硬件、通讯系统、Super WiFi 网络及地盘 4S 解决方案的设计、供应、安装及维护。我们的团队已成功为多个主要客户完成项目，包括港铁公司、水务署、民航处、香港电灯及 HKT，充分展示了我们处理复杂关键基础设施部署的能力。",
    "ESGIOT LIMITED 是一家總部位於九龍觀塘的香港科技公司。我們專注於 IoT 硬件、通訊系統、Super WiFi 網絡及地盤 4S 解決方案的設計、供應、安裝及維護。我們的團隊已成功為多個主要客戶完成項目，包括港鐵公司、水務署、民航處、香港電燈及 HKT，充分展示了我們處理複雜關鍵基礎設施部署的能力。"
  );

  const coreValues = [
    {
      icon: Shield,
      title: t("Reliability", "可靠性", "可靠性"),
      description: t(
        "Proven track record across major HK infrastructure projects.",
        "在香港多个大型基础设施项目中有丰富的成功记录。",
        "在香港多個大型基礎設施項目中有豐富的成功記錄。"
      ),
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Sparkles,
      title: t("Innovation", "创新", "創新"),
      description: t(
        "Integrating the latest IoT and communication technologies.",
        "整合最新的 IoT 及通讯技术，持续创新。",
        "整合最新的 IoT 及通訊技術，持續創新。"
      ),
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Users,
      title: t("Partnership", "伙伴关系", "夥伴關係"),
      description: t(
        "Long-term partnerships with government and enterprise clients.",
        "与政府及企业客户建立长期合作伙伴关系。",
        "與政府及企業客戶建立長期合作夥伴關係。"
      ),
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: Zap,
      title: t("Expertise", "专业技术", "專業技術"),
      description: t(
        "Specialised engineering team with deep ICT and IoT knowledge.",
        "拥有深厚 ICT 及 IoT 知识的专业工程团队。",
        "擁有深厚 ICT 及 IoT 知識的專業工程團隊。"
      ),
      color: "from-orange-500 to-amber-500",
    },
  ];

  const slogan = {
    en: "DRIVING SMART INFRASTRUCTURE IN HONG KONG",
    zhCN: "推动香港智慧基础设施发展",
    zhTW: "推動香港智慧基礎設施發展",
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8 },
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <MetaTags
        title="关于我们 | ESGIOT LIMITED | 香港物联网公司"
        description="ESGIOT LIMITED是一家总部位于香港九龙观塘的科技公司，专注于IoT硬件、通讯系统、Super WiFi网络及地盘4S解决方案"
        keywords="ESGIOT,物联网公司,香港科技公司,IoT硬件,通讯系统"
        url="https://www.esgiot.com/about"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-400 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div {...fadeInUp}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-white/80 font-medium">{t("Hong Kong ICT Leader", "香港ICT领军企业", "香港ICT領軍企業")}</span>
            </div>
          </motion.div>
          
          <motion.h1 
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6"
            {...fadeInUp}
            transition={{ delay: 0.1 }}
          >
            {t("About ESGIOT LIMITED", "关于ESGIOT LIMITED", "關於ESGIOT LIMITED")}
          </motion.h1>
          
          <motion.div 
            className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mx-auto mb-8"
            {...fadeInUp}
            transition={{ delay: 0.2 }}
          />
          
          <motion.p 
            className="text-xl sm:text-2xl text-white/90 max-w-2xl mx-auto"
            {...fadeInUp}
            transition={{ delay: 0.3 }}
          >
            {lang === "en" ? slogan.en : lang === "zh-CN" ? slogan.zhCN : slogan.zhTW}
          </motion.p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t("Company Overview", "公司概况", "公司概況")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Building2, label: t("Company Name", "公司名称", "公司名稱"), value: companyInfo.name, color: "bg-blue-50 text-blue-600" },
              { icon: MapPin, label: t("Headquarters", "总部位置", "總部位置"), value: companyInfo.location, color: "bg-green-50 text-green-600" },
              { icon: Briefcase, label: t("Business Scope", "业务范围", "業務範圍"), value: companyInfo.businessScope, color: "bg-purple-50 text-purple-600", long: true },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div 
                  key={idx}
                  className={`${item.long ? 'md:col-span-2' : ''} bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className={`w-12 h-12 ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon size={24} />
                  </div>
                  <p className="text-sm font-medium text-gray-500 mb-2">{item.label}</p>
                  <p className="text-lg font-semibold text-gray-900 leading-relaxed">{item.value}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t("Company Introduction", "公司介绍", "公司介紹")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 sm:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-gray-600 leading-relaxed text-lg sm:text-xl">
              {companyDescription}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t("Core Values", "核心价值观", "核心價值觀")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto">
              {t("Our guiding principles that drive everything we do", "驱动我们一切行动的指导原则", "驅動我們一切行動的指導原則")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((value, idx) => {
              const Icon = value.icon;
              return (
                <motion.div 
                  key={idx}
                  className="group bg-gray-50 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-gray-900">{value.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Professional Team */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t("Professional Team", "专业团队", "專業團隊")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <motion.div 
              className="order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-gray-600 leading-relaxed text-lg">
                {t(
                  "Our team consists of experienced professionals focused on delivering comprehensive solutions. We provide one-stop IT consulting, management, system integration, support, installation, and migration services. Over the years, we have successfully established network integrations for businesses of all sizes. Our client network has expanded to various industries and sectors, including local SMEs, listed companies, multinational corporations, large housing estates, chain retailers, primary and secondary schools, and kindergartens. We provide customized, human-centric solutions tailored to meet the diverse needs of different clients.",
                  "由经验丰富的专业成员组成的团队，专注各项解决方案，一站式的IT顾问、管理、系统集成、支援、安装、迁移等等。多年来为大小不同类型的企业建立成功的网络整合。我们的客户网络已拓展至不同行业及层面；包括本地中小企业、上市公司、跨国集团、大型屋苑、连锁零售、大型屋苑、中小学及幼稚园等等，提供定制人性化的方案，贴合不同层面及类型的客户。",
                  "由經驗豐富的專業成員組成的團隊，專注各項解決方案，一站式的 IT顧問、管理、系統集成、支援、安裝、遷移等等。多年來為大小不同類型的企業建立成功的網絡整合。我們的客戶網絡已拓展至不同行業及層面；包括本地中小企業、上市公司、跨國集團、大型屋苑、連鎖零售、大型屋苑、中小學及幼稚園等等，提供定制人性化的方案，貼合不同層面及類型的客戶。"
                )}
              </p>
            </motion.div>
            
            <motion.div 
              className="order-1 lg:order-2"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
                    <Users size={32} className="text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">{t("Team Members", "团队成员", "團隊成員")}</p>
                    <p className="text-2xl font-bold text-gray-900">50+</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {[t("Industry Experts", "行业专家", "行業專家"), t("Certified Engineers", "认证工程师", "認證工程師"), t("Dedicated Support", "专属支持", "專屬支持")].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                        <ChevronRight size={14} className="text-green-600" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              {t("Our Services", "我们的服务", "我們的服務")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full mx-auto" />
          </motion.div>
          
          <motion.div 
            className="bg-white rounded-2xl shadow-lg p-8 sm:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {t(
                "We provide consulting services and solutions. Our service scope includes IoT development, PCB design, smart home, smart office, prototyping, software development, web design, mobile app development, CRM system development, cloud services, data access, CCTV security monitoring, parking management, license plate recognition gates, access control and attendance systems, facial recognition, IT support, computer consulting, computer maintenance and repair, IT maintenance, WiFi solutions, server setup and relocation, network wiring engineering, installation and maintenance of optical fiber cables and other equipment, video walls, audio-visual engineering, exhibition engineering, and customized electronic solutions.",
                "提供咨询服务和解决方案。我们的服务范围包括IOT开发、PCB设计、智慧家居、智慧Office、Prototype、程式开发、网页设计、手机App应用开发、CRM系统开发、云端服务、数据存取，CCTV保安监测、停车场管理、车牌识别车闸、门禁考勤、人脸识别、IT Support、电脑顾问、电脑保养维修、IT Maintenance、WiFi解决方案伺服器架设搬迁、网络布线工程、光纤线缆等设备的安装维护、Video Wall、影音工程、展示工程、客制化电子解决方案等等。",
                "提供諮詢服務和解決方案。我們的服務範圍包括IOT開發、PCB設計、智慧家居、智慧Office、Prototype、程式開發、網頁設計、手機App應用開發、CRM系統開發、雲端服務、數據存取，CCTV保安監測、停車場管理、車牌識別車閘、門禁考勤、人面識別、IT Support、電腦顧問、電腦保養維修、IT Maintenance、WiFi解決方案伺服器架設搬遷、網絡佈線工程、光纖線纜等設備的安裝維護、Video Wall、影音工程、展示工程、客製化電子解決方案等等。"
              )}
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { icon: "IoT", label: t("IoT Development", "IoT开发", "IoT開發") },
                { icon: "PCB", label: t("PCB Design", "PCB设计", "PCB設計") },
                { icon: "CCTV", label: t("CCTV Security", "CCTV安防", "CCTV安防") },
                { icon: "WiFi", label: t("WiFi Solutions", "WiFi方案", "WiFi方案") },
              ].map((item, idx) => (
                <div key={idx} className="bg-gray-50 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600 mb-2">{item.icon}</div>
                  <p className="text-sm text-gray-600">{item.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Service Mission */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800" />
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-cyan-400 rounded-full blur-3xl" />
        </div>
        
        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
              {t("Service Mission", "服务宗旨", "服務宗旨")}
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mx-auto mb-8" />
          </motion.div>
          
          <motion.p 
            className="text-white/90 leading-relaxed text-lg sm:text-xl mb-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {t(
              "We will continue to provide innovative products to enhance the quality of information technology. We use innovative technology to solve complex problems and make them easy to solve. To provide the best service to our customers and ensure they get the maximum return on their computing technology investment. For this reason, we pursue high-quality products and reliable technical services, continuously improving and enhancing our operations to meet and exceed customer needs and expectations.",
              "将继续提供创新的产品，以提升资讯科技的质数，我们以创新技术来解决复杂问题，把复杂的问题轻易地解决。为了提供最好的服务给顾客，确保他们在对计算技术投资中获得最大回报。为此，我们追求高品质的产品和可靠的技术服务，不断提升和改善我们营运，以满足客户的需求和期望及超越他们所期望的。",
              "將繼續提供創新的產品，以提升資訊科技的質數，我們以創新技術來解決複雜問題，把複雜的問題輕易地解決。為了提供最好的服務給顧客，確保他們在對計算技術投資中獲得最大回報。為此，我們追求高品質的產品和可靠的技術服務，不斷提升和改善我們營運，以滿足客戶的需求和期望及超越他們所期望的。"
            )}
          </motion.p>
          
          <motion.div 
            className="flex flex-wrap justify-center gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {[
              { value: "100%", label: t("Customer Satisfaction", "客户满意度", "客戶滿意度") },
              { value: "24/7", label: t("Technical Support", "技术支持", "技術支持") },
              { value: "99.9%", label: t("Service Uptime", "服务可用性", "服務可用性") },
            ].map((item, idx) => (
              <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl px-6 py-4">
                <p className="text-3xl font-bold text-white mb-1">{item.value}</p>
                <p className="text-sm text-white/80">{item.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
