/**
 * Footer — ESGIOT LIMITED
 * Design: Dark tech aesthetic with company info and links
 */
import { useLanguage } from "@/contexts/LanguageContext";
import { Link } from "wouter";

const LOGO_URL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663051339446/jvjMwp3dse8SGYrshomszy/esgiotlogo_c21b27cf.png";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <img
              src={LOGO_URL}
              alt="ESGIOT LIMITED"
              className="h-10 w-auto object-contain mb-4"
            />
            <p className="text-sm text-gray-500 mb-6">
                {t(
                  "Hong Kong-based ICT company focusing on IoT hardware, Super WiFi, Construction 4S, communication systems and smart fire safety.",
                  "香港本地 ICT 公司，专注于 IoT 硬件、Super WiFi、地盘 4S、通讯系统及智能消防系统。",
                  "香港本地 ICT 公司，專注於 IoT 硬件、Super WiFi、地盤 4S、通訊系統及智能消防系統。"
                )}
              </p>
            <div className="space-y-3">
              <p className="text-sm text-gray-400">
                <span className="text-gray-500">{t("Company:", "公司名称：", "公司名稱：")}</span>ESGIOT LIMITED
              </p>
              <p className="text-sm text-gray-400">
                <span className="text-gray-500">{t("Phone:", "电话：", "電話：")}</span>+852 36980868
              </p>
              <p className="text-sm text-gray-400">
                <span className="text-gray-500">{t("Address:", "地址：", "地址：")}</span>
                {t("Kwun Tong, Kowloon, Hong Kong", "香港九龙观塘", "香港九龍觀塘")}
              </p>
            </div>
          </div>

          {/* Product Center */}
          <div>
            <h3 className="text-white font-semibold mb-4 pb-2 border-b border-gray-700">
              {t("Product Center", "产品中心", "產品中心")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/products/elb-box"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Waterproof Box", "防雨水弱电箱", "防雨水弱電箱")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/emergency-alarm"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Emergency Alarm", "紧急警报手掣", "緊急警報手掣")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/door-magnet"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Door Sensor", "门磁", "門磁")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/gas-sensors"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Gas Sensors", "气体传感器", "氣體傳感器")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/wifi-cart"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("WiFi Cart", "移动WiFi小车", "移動WiFi小車")}
                </Link>
              </li>
              <li>
                <Link
                  href="/products/smart-sentry"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Smart Sentry", "智能移动哨兵", "智能移動哨兵")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-white font-semibold mb-4 pb-2 border-b border-gray-700">
              {t("Solutions", "解决方案", "解決方案")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/solutions/iot-hardware"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("IoT Solutions", "物联网解决方案", "物聯網解決方案")}
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/super-wifi"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Super WiFi", "Super WiFi", "Super WiFi")}
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/construction-4s"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Construction 4S", "地盘4S系统", "地盤4S系統")}
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/communication"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Communication Systems", "通讯系统", "通訊系統")}
                </Link>
              </li>
              <li>
                <Link
                  href="/solutions/smart-fire"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Smart Fire Safety", "智能消防系统", "智能消防系統")}
                </Link>
              </li>
            </ul>
          </div>

          {/* About Us */}
          <div>
            <h3 className="text-white font-semibold mb-4 pb-2 border-b border-gray-700">
              {t("About Us", "关于我们", "關於我們")}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Company Overview", "公司概况", "公司概況")}
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {t("Certifications", "资质荣誉", "資質榮譽")}
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {t("Careers", "加入我们", "加入我們")}
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer"
                >
                  {t("Contact Us", "联系我们", "聯絡我們")}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="bg-gray-950 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2024 ESGIOT LIMITED. {t("All rights reserved.", "版权所有。", "版權所有。")}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                {t("Privacy", "隐私政策", "隱私政策")}
              </a>
              <a href="#" className="text-sm text-gray-500 hover:text-gray-300 transition-colors">
                {t("Terms", "服务条款", "服務條款")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
