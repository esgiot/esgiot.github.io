import fs from 'fs';

const content = `import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsSection from "@/components/ProjectsSection";
import HongKongSVGMap from "@/components/HongKongSVGMap";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "wouter";
import { ChevronRight, Zap, Shield, Cpu, Radio, Globe, Cpu2, Network, ShieldCheck } from "lucide-react";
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
      className={\`transition-transform duration-300 ease-out \${className}\`}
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
      icon: Cpu,
      title: t("Advanced IoT Hardware", "先进的物联网硬件", "先進的物聯網硬件"),
      description: t(
        "Enterprise-grade sensors and controllers for reliable data collection",
        "企业级传感器和控制器，确保可靠的数据采集",
        "企業級傳感器和控制器，確保可靠的數據採集"
      ),
      color: "#00D4FF",
    },
    {
      icon: Shield,
      title: t("Smart Security Solutions", "智能安全解决方案", "智能安全解決方案"),
      description: t(
        "Comprehensive security systems with AI-powered monitoring",
        "配备AI驱动监控的全面安全系统",
        "配備AI驅動監控的全面安全系統"
      ),
      color: "#FF6B35",
    },
    {
      icon: Radio,
      title: t("Real-time Connectivity", "实时连接", "實時連接"),
      description: t(
        "5G and LoRaWAN connectivity for seamless communication",
        "5G和LoRaWAN连接，实现无缝通信",
        "5G和LoRA連接，實現無縫通信"
      ),
      color: "#1565C0",
    },
    {
      icon: Zap,
      title: t("24/7 Support", "全天候支持", "全天候支持"),
      description: t(
        "Professional support team ready to assist your operations",
        "专业支持团队随时准备协助您的运营",
        "專業支持團隊隨時準備協助您的運營"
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

  const testimonials = [
    {
      text: t(
        "ESGIOT's solutions transformed our operations. The reliability and support are exceptional.",
        "ESGIOT的解决方案改变了我们的运营。其可靠性和支持无可比拟。",
        "ESGIOT的解決方案改變了我們的運營。其可靠性和支持無可比擬。"
      ),
      author: "John Chen",
      role: t("CEO, TechCorp Industries", "首席执行官，TechCorp工业公司", "首席執行官，TechCorp工業公司"),
      avatar: "JC",
    },
    {
      text: t(
        "The AI-powered monitoring system gave us unprecedented insights into our operations.",
        "AI驱动的监控系统为我们的运营提供了前所未有的洞察。",
        "AI驅動的監控系統為我們的運營提供了前所未有的洞察。"
      ),
      author: "Sarah Wong",
      role: t("Operations Director, Metro Authority", "运营总监，地铁局", "運營總監，地鐵局"),
      avatar: "SW",
    },
    {
      text: t(
        "Best investment in IoT infrastructure. ROI exceeded expectations within 6 months.",
        "物联网基础设施的最佳投资。6个月内ROI超过预期。",
        "物聯網基礎設施的最佳投資。6個月內ROI超過預期。"
      ),
      author: "Michael Park",
      role: t("CTO, EcoTech Solutions", "首席技术官，EcoTech解决方案", "首席技術官，EcoTech解決方案"),
      avatar: "MP",
    },
  ];

  const stats = [
    { value: 500, suffix: "+", label: t("Deployments", "部署", "部署") },
    { value: 50, suffix: "+", label: t("Countries", "国家", "國家") },
    { value: 99.9, suffix: "%", label: t("Uptime", "正常运行时间", "正常運行時間") },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white overflow-x-hidden">
      <Navbar />

      <motion.div style={{ opacity: heroOpacity, scale: heroScale }}>
        <GlowingOrb />

        <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1565C0]/10 via-[#0A0A0A] to-[#FF6B35]/5 pointer-events-none" />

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
                    onClick={() => setLocation("/contact")}
                    className="btn-outline-cyan flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {t("Get in Touch", "联系我们", "聯絡我們")}
                  </motion.button>
                </motion.div>

                <motion.div
                  className="grid grid-cols-3 gap-6 pt-8 border-t border-[#333333]"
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
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/20 to-[#FF6B35]/20 rounded-3xl blur-3xl" />
                <motion.div
                  className="relative h-full bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border border-[#333333] rounded-3xl p-8 flex items-center justify-center overflow-hidden"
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
                    className="absolute inset-8 border border-dashed border-[#00D4FF]/20 rounded-full"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-16 border border-dashed border-[#FF6B35]/20 rounded-full"
                  />
                  <div className="text-center space-y-4 z-10">
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Cpu size={80} className="mx-auto text-[#00D4FF]" />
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

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A0A0A] to-[#1565C0]/5">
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
                      className="card-dark card-hover h-full"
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
                      <p className="text-[#B0B0B0] text-sm leading-relaxed">{feature.description}</p>
                    </motion.div>
                  </TiltCard>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16" delay={0}>
            <h2 className="section-title">
              {t("Success Stories", "成功案例", "成功案例")}
            </h2>
            <div className="divider-accent w-24 mx-auto mb-6" />
            <p className="section-subtitle">
              {t(
                "Real-world deployments transforming industries",
                "改变行业的真实部署",
                "改變行業的真實部署"
              )}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.15}>
                <TiltCard>
                  <motion.div
                    className="card-dark card-hover h-full relative overflow-hidden"
                    whileHover={{ y: -5 }}
                  >
                    <motion.div
                      className="absolute top-0 right-0 w-32 h-32 opacity-10"
                      style={{
                        background: \`radial-gradient(circle, \${story.title === successStories[0].title ? "#00D4FF" : story.title === successStories[1].title ? "#FF6B35" : "#1565C0"} 0%, transparent 70%)\`,
                      }}
                      animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <div className="badge-orange mb-4 relative z-10">{story.badge}</div>
                    <h3 className="text-xl font-semibold mb-3 relative z-10">{story.title}</h3>
                    <p className="text-[#B0B0B0] mb-4 leading-relaxed relative z-10">
                      {story.description}
                    </p>
                    <div className="flex items-center justify-between relative z-10">
                      <p className="text-sm text-[#00D4FF] font-semibold">{story.company}</p>
                      <div className="text-right">
                        <p className="text-2xl font-bold" style={{ color: idx === 0 ? "#00D4FF" : idx === 1 ? "#FF6B35" : "#1565C0" }}>
                          {story.stat}
                        </p>
                        <p className="text-xs text-[#B0B0B0]">{story.statLabel}</p>
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <ProjectsSection />

      <HongKongSVGMap />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#1565C0]/10 to-[#FF6B35]/10 border-y border-[#333333]">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16" delay={0}>
            <h2 className="section-title">
              {t("What Clients Say", "客户评价", "客戶評價")}
            </h2>
            <div className="divider-accent w-24 mx-auto mb-6" />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.15}>
                <motion.div
                  className="card-dark card-hover h-full relative"
                  whileHover={{ y: -5 }}
                >
                  <div className="mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[#FF6B35]">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-[#B0B0B0] mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00D4FF] to-[#FF6B35] flex items-center justify-center text-white font-bold"
                      animate={{ rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                      {testimonial.avatar}
                    </motion.div>
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <p className="text-sm text-[#B0B0B0]">{testimonial.role}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { icon: Cpu2, name: "TechCorp" },
                { icon: Network, name: "NetWorks" },
                { icon: Globe, name: "GlobalIoT" },
                { icon: ShieldCheck, name: "SecureSys" },
              ].map((partner, idx) => {
                const Icon = partner.icon;
                return (
                  <motion.div
                    key={idx}
                    className="card-dark flex flex-col items-center justify-center p-8"
                    whileHover={{ y: -5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Icon size={48} className="text-[#00D4FF] mb-4" />
                    <p className="font-semibold text-white">{partner.name}</p>
                  </motion.div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0A0A0A] to-[#1565C0]/10">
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
`;

fs.writeFileSync('client/src/pages/Home.tsx', content, 'utf8');
console.log('Home.tsx has been recreated successfully!');
