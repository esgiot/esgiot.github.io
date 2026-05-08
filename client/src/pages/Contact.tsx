/**
 * Contact — ESGIOT LIMITED
 * Design: Contact form and company information
 */
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MetaTags from "@/components/MetaTags";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(t("Please fill in all required fields", "请填写所有必填字段", "請填寫所有必填字段"));
      return;
    }

    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      toast.success(t(
        "Message sent successfully! We'll get back to you soon.",
        "消息发送成功！我们会尽快回复您。",
        "消息發送成功！我們會盡快回復您。"
      ));
      setFormData({ name: "", email: "", company: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <MetaTags
        title="联系我们 | ESGIOT LIMITED | 香港"
        description="联系ESGIOT LIMITED，获取专业的物联网解决方案咨询服务。电话：+852 36980868，地址：香港九龙观塘"
        keywords="联系ESGIOT,物联网咨询,香港IoT公司,联系方式"
        url="https://www.esgiot.com/contact"
      />
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-gray-900">
            {t("Contact Us", "联系我们", "聯絡我們")}
          </h1>
          <p className="text-lg text-gray-600">
            {t(
              "Get in touch with our team to discuss your project requirements",
              "与我们的团队联系，讨论您的项目需求",
              "與我們的團隊聯絡，討論您的項目需求"
            )}
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-8 text-gray-900">
                {t("Get in Touch", "联系方式", "聯絡方式")}
              </h2>

              <div className="space-y-8">
                {/* Email */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
                    {t("Email", "电子邮件", "電子郵件")}
                  </h3>
                  <a
                    href="mailto:info@esgiot.com"
                    className="text-lg text-blue-600 hover:text-orange-500 transition-colors"
                  >
                    info@esgiot.com
                  </a>
                </div>

                {/* Phone */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
                    {t("Phone", "电话", "電話")}
                  </h3>
                  <a
                    href="tel:+85236980868"
                    className="text-lg text-blue-600 hover:text-orange-500 transition-colors"
                  >
                    +852 3698 0868
                  </a>
                </div>

                {/* Address */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
                    {t("Address", "地址", "地址")}
                  </h3>
                  <p className="text-gray-600">
                    {t(
                      "Kwun Tong, Kowloon, Hong Kong",
                      "香港九龙观塘",
                      "香港九龍觀塘"
                    )}
                  </p>
                </div>

                {/* Business Hours */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase">
                    {t("Business Hours", "营业时间", "營業時間")}
                  </h3>
                  <p className="text-gray-600">
                    {t("Monday - Friday", "周一至周五", "週一至週五")}
                    <br />
                    9:00 AM - 6:00 PM (HKT)
                  </p>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 mb-3 uppercase">
                    {t("Follow Us", "关注我们", "關注我們")}
                  </h3>
                  <div className="flex gap-4">
                    {["LinkedIn", "Twitter", "Facebook"].map((social) => (
                      <a
                        key={social}
                        href="#"
                        className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                      >
                        {social}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    {t("Full Name", "全名", "全名")} *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t("John Doe", "张三", "張三")}
                    className="w-full px-4 py-3 rounded bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    {t("Email Address", "电子邮件地址", "電子郵件地址")} *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    required
                  />
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    {t("Company", "公司", "公司")}
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t("Your Company", "您的公司", "您的公司")}
                    className="w-full px-4 py-3 rounded bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium mb-2 text-gray-700">
                    {t("Message", "消息", "消息")} *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t(
                      "Tell us about your project...",
                      "告诉我们您的项目...",
                      "告訴我們您的項目..."
                    )}
                    rows={6}
                    className="w-full px-4 py-3 rounded bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    required
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full btn-cyan py-3 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting
                    ? t("Sending...", "发送中...", "發送中...")
                    : t("Send Message", "发送消息", "發送消息")}
                </button>

                {/* Privacy Notice */}
                <p className="text-xs text-gray-500">
                  {t(
                    "We respect your privacy and will only use your information to respond to your inquiry.",
                    "我们尊重您的隐私，仅使用您的信息来回复您的询问。",
                    "我們尊重您的隱私，僅使用您的信息來回復您的詢問。"
                  )}
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-orange-50 border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title text-center text-gray-900">
            {t("Frequently Asked Questions", "常见问题", "常見問題")}
          </h2>
          <div className="divider-accent w-24 mx-auto mb-12" />

          <div className="space-y-6">
            {[
              {
                q: t("What is your response time?", "您的响应时间是多少？", "您的響應時間是多少？"),
                a: t(
                  "We typically respond to inquiries within 24 hours during business days.",
                  "我们通常在工作日内24小时内回复询问。",
                  "我們通常在工作日內24小時內回復詢問。"
                ),
              },
              {
                q: t("Do you offer customization?", "您提供定制吗？", "您提供定制嗎？"),
                a: t(
                  "Yes, we specialize in customized solutions tailored to your specific needs.",
                  "是的，我们专门提供根据您的具体需求定制的解决方案。",
                  "是的，我們專門提供根據您的具體需求定制的解決方案。"
                ),
              },
              {
                q: t("What support do you provide?", "您提供什么支持？", "您提供什麼支持？"),
                a: t(
                  "We offer 24/7 technical support, maintenance, and consulting services.",
                  "我们提供全天候技术支持、维护和咨询服务。",
                  "我們提供全天候技術支持、維護和諮詢服務。"
                ),
              },
              {
                q: t("How long does implementation take?", "实施需要多长时间？", "實施需要多長時間？"),
                a: t(
                  "Timeline varies based on project scope. We'll provide a detailed schedule after assessment.",
                  "时间表因项目范围而异。我们会在评估后提供详细的时间表。",
                  "時間表因項目範圍而異。我們會在評估後提供詳細的時間表。"
                ),
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-3 text-blue-600">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
