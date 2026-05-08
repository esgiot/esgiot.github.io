import React, { createContext, useContext, useState, useEffect } from "react";

export type Language = "en" | "zh-CN" | "zh-TW";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (en: string, zhCN: string, zhTW: string) => string;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "zh-CN",
  setLang: () => {},
  t: (_en, zhCN, _zhTW) => zhCN,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Language>(() => {
    // 从localStorage读取保存的语言，默认为简体中文
    if (typeof window !== "undefined") {
      return (localStorage.getItem("language") as Language) || "zh-CN";
    }
    return "zh-CN";
  });

  useEffect(() => {
    // 保存语言选择到localStorage
    localStorage.setItem("language", lang);
    // 更新HTML lang属性
    document.documentElement.lang = lang === "zh-CN" ? "zh-CN" : lang === "zh-TW" ? "zh-TW" : "en";
  }, [lang]);

  const t = (en: string, zhCN: string, zhTW: string) => {
    if (lang === "en") return en;
    if (lang === "zh-TW") return zhTW;
    return zhCN;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
