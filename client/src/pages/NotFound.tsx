/**
 * NotFound — 404 Page
 * Design: Dark tech aesthetic
 */
import { useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  const [, setLocation] = useLocation();
  const { t } = useLanguage();

  const handleGoHome = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      <Navbar />

      {/* 404 Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32">
        <div className="max-w-2xl mx-auto text-center">
          {/* 404 Number */}
          <div className="mb-8">
            <p className="text-7xl sm:text-9xl font-bold text-cyan-500/20 mb-4">
              404
            </p>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            {t("Page Not Found", "页面未找到", "頁面未找到")}
          </h1>

          {/* Description */}
          <p className="text-lg text-white/70 mb-8">
            {t(
              "Sorry, the page you are looking for doesn't exist. It may have been moved or deleted.",
              "抱歉，您要查找的页面不存在。它可能已被移动或删除。",
              "抱歉，您要查找的頁面不存在。它可能已被移動或刪除。"
            )}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleGoHome}
              className="btn-cyan px-8 py-3"
            >
              {t("Go Home", "返回首页", "返回首頁")}
            </button>
            <button
              onClick={() => setLocation("/contact")}
              className="px-8 py-3 border border-white/30 rounded hover:border-white/60 transition-colors"
            >
              {t("Contact Support", "联系支持", "聯絡支持")}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
