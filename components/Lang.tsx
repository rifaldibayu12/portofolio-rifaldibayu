"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Lang = "id" | "en";

type LangContextType = {
  lang: Lang;
  setLang: (lang: Lang) => void;
};

const Ctx = createContext<LangContextType>({
  lang: "en",
  setLang: () => {},
});

export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Load saved language preference
  useEffect(() => {
    const savedLang = localStorage.getItem("portfolio-lang");

    if (savedLang === "id" || savedLang === "en") {
      setLangState(savedLang);
    }
  }, []);

  // Change and save language preference
  const setLang = (newLang: Lang) => {
    setLangState(newLang);
    localStorage.setItem("portfolio-lang", newLang);
  };

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

// Usage: <T id="Halo" en="Hello" />
export function T({ id, en }: { id: string; en: string }) {
  return <>{useLang().lang === "id" ? id : en}</>;
}
