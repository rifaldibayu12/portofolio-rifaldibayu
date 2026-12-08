"use client";
import { createContext, useContext, useState } from "react";

const Ctx = createContext({ lang: "id", setLang: (_: string) => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState("id");
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

// pemakaian: <T id="Halo" en="Hello" />, mirip __() di Laravel
export function T({ id, en }: { id: string; en: string }) {
  return <>{useLang().lang === "id" ? id : en}</>;
}
