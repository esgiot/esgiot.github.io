import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";
import HongKongSVGMap from "@/components/HongKongSVGMap";
import MetaTags from "@/components/MetaTags";
import SchemaOrg from "@/components/SchemaOrg";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";
import { ChevronRight, Zap, Shield, Award, Lightbulb, Users, Briefcase, Globe, Server, Network, ShieldCheck, Train, Droplets, Plane } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useInView, useCountUp, useTilt, useParallax, useMousePosition } from "@/hooks/useScrollAnimation";

const FloatingParticle = ({ delay = 0, x = 0, y = 0 }: { delay?: number; x?: number; y?: number }) => (
  <motion.div
    className="absolute w-2 h-2 bg-[#00D4FF]/30 rounded-full blur-sm"
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 1, 0],
      scale: [0, 1, 0],
      y: [y, y - 100],
      x: [x, x + 20],
    }}
    transition={{
      duration: 4,
      delay,
      repeat: Infinity,
      ease: "easeInOut",
    }}
  />
);

const AnimatedCounter = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const { ref, isInView } = useInView();
  const count = useCountUp(value, 2000, isInView);

  return (
    <span ref={ref as React.RefObject<HTMLElement>}>
      {count}
      {suffix}
    </span>
  );
};

const AnimatedSection = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  const { ref, isInView } = useInView();

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

const TiltCard = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const { ref, transform, handleMouseMove, handleMouseLeave } = useTilt(8);

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={`transition-transform duration-300 ease-out ${className}`}
      style={{ transform }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.02 }}
    >
      {children}
    </motion.div>
  );
};

const GlowingOrb = () => {
  const mousePos = useMousePosition();
  const parallaxOffset = useParallax(0.02);

  return (
    <motion.div
      className="absolute w-96 h-96 rounded-full pointer-events-none"
      style={{
        background: "radial-gradient(circle, rgba(0, 212, 255, 0.15) 0%, transparent 70%)",
        left: mousePos.x - 192 + 50,
        top: mousePos.y - 192 + parallaxOffset,
      }}
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 3, repeat: Infinity }}
    />
  );
};

export default function Home() {
  const { t } = useLanguage();
  const [, setLocation] = useLocation();
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  const features = [
    {
      icon: Award,
      title: t("Proven Reliability", "可靠的项目记录", "可靠的項目記錄"),
      description: t(
        "Proven track record across major HK infrastructure projects including MTR, Water Supplies Department, and Civil Aviation Department",
        "在香港多个大型基础设施项目中有丰富的成功记录，包括港铁、水务署和民航处",
        "在香港多個大型基礎設施項目中有豐富的成功記錄，包括港鐵、水務署和民航處"
      ),
      color: "#00D4FF",
    },
    {
      icon: Lightbulb,
      title: t("Innovation-Driven", "创新驱动", "創新驅動"),
      description: t(
        "Integrating the latest IoT and communication technologies for smart infrastructure solutions",
        "整合最新的IoT及通讯技术，提供智慧基础设施解决方案",
        "整合最新的IoT及通訊技術，提供智慧基礎設施解決方案"
      ),
      color: "#FF6B35",
    },
    {
      icon: Users,
      title: t("Trusted Partnership", "值得信赖的伙伴", "值得信賴的夥伴"),
      description: t(
        "Long-term partnerships with government and enterprise clients for mission-critical deployments",
        "与政府及企业客户建立长期合作关系，支持关键基础设施部署",
        "與政府及企業客戶建立長期合作關係，支持關鍵基礎設施部署"
      ),
      color: "#1565C0",
    },
    {
      icon: Briefcase,
      title: t("Expert Engineering", "专业工程团队", "專業工程團隊"),
      description: t(
        "Specialised team with deep ICT and IoT expertise in IoT hardware, communication systems, Super WiFi, and Construction 4S",
        "拥有深厚ICT及IoT知识的专业团队，专注于IoT硬件、通讯系统、Super WiFi及地盘4S",
        "擁有深厚ICT及IoT知識的專業團隊，專注於IoT硬件、通訊系統、Super WiFi及地盤4S"
      ),
      color: "#00D4FF",
    },
  ];

  const successStories = [
    {
      title: t("Smart Manufacturing", "智能制造", "智能製造"),
      description: t(
        "Increased production efficiency by 35% with real-time monitoring",
        "通过实时监控提高生产效率35%",
        "通過實時監控提高生產效率35%"
      ),
      company: "TechCorp Industries",
      badge: t("Manufacturing", "制造业", "製造業"),
      stat: "35%",
      statLabel: t("Efficiency Increase", "效率提升", "效率提升"),
    },
    {
      title: t("Urban Safety", "城市安全", "城市安全"),
      description: t(
        "Deployed across 50+ cities for comprehensive public safety",
        "部署在50多个城市，实现全面的公共安全",
        "部署在50多個城市，實現全面的公共安全"
      ),
      company: "Metro Authority",
      badge: t("Smart City", "智慧城市", "智慧城市"),
      stat: "50+",
      statLabel: t("Cities Deployed", "城市部署", "城市部署"),
    },
    {
      title: t("Environmental Monitoring", "环境监测", "環境監測"),
      description: t(
        "Real-time air quality and emissions tracking for compliance",
        "实时空气质量和排放物追踪，确保合规",
        "實時空氣質量和排放物追踪，確保合規"
      ),
      company: "EcoTech Solutions",
      badge: t("Environment", "环境", "環境"),
      stat: "99%",
      statLabel: t("Data Accuracy", "数据准确率", "數據準確率"),
    },
  ];

  const stats = [
    { value: 500, suffix: "+", label: t("Deployments", "部署", "部署") },
    { value: 99.9, suffix: "%", label: t("Uptime", "正常运行时间", "正常運行時間") },
  ];

  const [partnerSlide, setPartnerSlide] = useState(0);

  const partners = [
    { image: "/partners/mtr.png", name: t("MTR", "港铁", "港鐵") },
    { image: "/partners/hkt.png", name: t("HKT", "香港电讯", "香港電訊") },
    { image: "/partners/hke.png", name: t("HKE", "香港电灯", "香港電燈") },
    { image: "/partners/wsd.png", name: t("WSD", "水务署", "水務署") },
    { image: "/partners/cad.png", name: t("CAD", "民航处", "民航處") },
    { image: "/partners/csl.png", name: t("CSL", "香港移动", "香港移動") },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-x-hidden">
      <MetaTags
        title="ESGIOT LIMITED - 香港领先的物联网和智能基础设施解决方案提供商"
        description="ESGIOT LIMITED专注于IoT硬件、Super WiFi、地盘4S及通讯系统，为香港及亚太地区提供专业的物联网解决方案"
        keywords="物联网,IoT,智能基础设施,Super WiFi,地盘4S,通讯系统,消防系统,香港"
        url="https://www.esgiot.com"
      />
      <SchemaOrg />
      <Navbar />

      <motion.div style={{ opacity: heroOpacity, scale: heroScale }}>
        <GlowingOrb />

        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-orange-50 pointer-events-none" />

          <div className="absolute inset-0">
            <FloatingParticle delay={0} x={100} y={200} />
            <FloatingParticle delay={1} x={300} y={400} />
            <FloatingParticle delay={2} x={500} y={300} />
            <FloatingParticle delay={0.5} x={700} y={500} />
            <FloatingParticle delay={1.5} x={200} y={600} />
          </div>

          <div className="relative max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="space-y-4"
                >
                  <motion.div
                    className="badge-cyan w-fit"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    {t("IoT Solutions", "物联网解决方案", "物聯網解決方案")}
                  </motion.div>
                  <motion.h1
                    className="text-5xl sm:text-6xl font-bold leading-tight"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    {t(
                      "Modern Infrastructure for Smart World",
                      "为智能世界提供现代基础设施",
                      "為智能世界提供現代基礎設施"
                    )}
                  </motion.h1>
                  <motion.p
                    className="text-xl text-[#B0B0B0] max-w-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  >
                    {t(
                      "Leading provider of IoT hardware, smart security, and intelligent monitoring solutions for enterprises globally",
                      "全球企业物联网硬件、智能安全和智能监控解决方案的领先提供商",
                      "全球企業物聯網硬件、智能安全和智能監控解決方案的領先提供商"
                    )}
                  </motion.p>
                </motion.div>

                <motion.div
                  className="flex flex-col sm:flex-row gap-4 pt-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                >
                  <motion.button
                    onClick={() => setLocation("/products")}
                    className="btn-cyan flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0, 212, 255, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t("Explore Products", "探索产品", "探索產品")}
                    <ChevronRight size={20} />
                  </motion.button>
                  <motion.button
                    onClick={() => setLocation("/solutions")}
                    className="btn-orange flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255, 107, 53, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t("Find Solutions", "寻找解决方案", "尋找解決方案")}
                    <ChevronRight size={20} />
                  </motion.button>
                  <motion.button
                    onClick={() => setLocation("/contact")}
                    className="btn-outline-cyan flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t("Get in Touch", "联系我们", "聯絡我們")}
                  </motion.button>
                </motion.div>

                <motion.div
                  className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.8 }}
                >
                  {stats.map((stat, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + idx * 0.1 }}
                    >
                      <p className="text-3xl font-bold text-[#00D4FF]">
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      </p>
                      <p className="text-sm text-[#B0B0B0]">{stat.label}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              <TiltCard className="relative h-96 lg:h-full min-h-[400px]">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100/50 to-orange-100/50 rounded-3xl blur-3xl" />
                <motion.div
                  className="relative h-full bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-3xl p-8 flex items-center justify-center overflow-hidden"
                  animate={{
                    boxShadow: [
                      "0 0 30px rgba(0, 212, 255, 0.1)",
                      "0 0 60px rgba(0, 212, 255, 0.2)",
                      "0 0 30px rgba(0, 212, 255, 0.1)",
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-8 border border-dashed border-blue-200 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-16 border border-dashed border-orange-200 rounded-full"
                  />
                  <div className="text-center space-y-4 z-10">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Server size={80} className="mx-auto text-[#00D4FF]" />
                    </motion.div>
                    <p className="text-[#B0B0B0]">
                      {t("Advanced IoT Platform", "先进的物联网平台", "先進的物聯網平台")}
                    </p>
                  </div>
                </motion.div>
              </TiltCard>
            </div>
          </div>
        </section>
      </motion.div>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16" delay={0}>
            <h2 className="section-title">
              {t("Why Choose ESGIOT", "为什么选择ESGIOT", "為什麼選擇ESGIOT")}
            </h2>
            <div className="divider-accent w-24 mx-auto mb-6" />
            <p className="section-subtitle">
              {t(
                "Comprehensive solutions designed for modern enterprises",
                "为现代企业设计的全面解决方案",
                "為現代企業設計的全面解決方案"
              )}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <AnimatedSection key={idx} delay={idx * 0.1}>
                  <TiltCard>
                    <motion.div
                      className="bg-white border border-gray-200 rounded-lg p-6 hover:border-blue-300 hover:shadow-lg h-full"
                      whileHover={{ y: -8 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <motion.div
                        initial={{ scale: 1 }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ type: "spring", stiffness: 400 }}
                      >
                        <Icon
                          size={40}
                          className="mb-4 transition-colors"
                          style={{ color: feature.color }}
                        />
                      </motion.div>
                      <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                    </motion.div>
                  </TiltCard>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <HongKongSVGMap />

      <ProjectsSection />

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16" delay={0}>
            <h2 className="section-title">
              {t("Our Partners", "我们的合作伙伴", "我們的合作夥伴")}
            </h2>
            <div className="divider-accent w-24 mx-auto mb-6" />
            <p className="section-subtitle">
              {t(
                "Trusted by industry leaders worldwide",
                "受到全球行业领导者的信任",
                "受到全球行業領導者的信任"
              )}
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="relative overflow-hidden py-8">
              <div className="flex overflow-hidden">
                <motion.div
                  className="flex gap-12"
                  animate={{ 
                    x: [0, -200, -400, -600, -800, -1000, -1200]
                  }}
                  transition={{ 
                    duration: 30, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                >
                  {[...partners, ...partners].map((partner, idx) => (
                    <motion.div
                      key={idx}
                      className="flex-shrink-0 w-40 flex items-center justify-center p-4"
                      whileHover={{ y: -5, scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <img
                        src={partner.image}
                        alt={partner.name}
                        className="h-24 object-contain drop-shadow-sm"
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection delay={0}>
            <h2 className="section-title">
              {t("Ready to Transform Your Business", "准备好转型您的业务了吗", "準備好轉型您的業務了嗎")}
            </h2>
            <div className="divider-accent w-24 mx-auto mb-6" />
            <p className="section-subtitle mb-12">
              {t(
                "Let's discuss how our IoT solutions can drive your business forward",
                "让我们讨论我们的物联网解决方案如何推动您的业务发展",
                "讓我們討論我們的物聯網解決方案如何推動您的業務發展"
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => setLocation("/contact")}
                className="btn-cyan flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(0, 212, 255, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                {t("Contact Us", "联系我们", "聯絡我們")}
                <ChevronRight size={20} />
              </motion.button>
              <motion.button
                onClick={() => setLocation("/solutions")}
                className="btn-orange flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(255, 107, 53, 0.4)" }}
                whileTap={{ scale: 0.98 }}
              >
                {t("Find Solutions", "寻找解决方案", "尋找解決方案")}
                <ChevronRight size={20} />
              </motion.button>
              <motion.button
                onClick={() => setLocation("/products")}
                className="btn-outline-cyan flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {t("View Products", "查看产品", "查看產品")}
              </motion.button>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
}
