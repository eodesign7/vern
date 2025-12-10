"use client";

import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import translations from "./translations.json";
import { Lang, Currency, Unit, VernState } from "./types";

type LangCtx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  unit: Unit;
  setUnit: (u: Unit) => void;
  t: (key: string) => string;
};

const COOKIE_LANG = "vern_lang";
const COOKIE_CURRENCY = "vern_currency";
const COOKIE_UNIT = "vern_unit";

const defaultState: VernState = { lang: "en", currency: "USD", unit: "lb" };

const LangContext = createContext<LangCtx | null>(null);

export const LangProvider = ({
  children,
  initial,
}: {
  children: ReactNode;
  initial?: Partial<VernState>;
}) => {
  const [lang, setLangState] = useState<Lang>(
    (initial?.lang as Lang) ?? defaultState.lang
  );
  const [currency, setCurrencyState] = useState<Currency>(
    (initial?.currency as Currency) ?? defaultState.currency
  );
  const [unit, setUnitState] = useState<Unit>(
    (initial?.unit as Unit) ?? defaultState.unit
  );

  useEffect(() => {
    try {
      const cLang = document.cookie
        .split("; ")
        .find((row) => row.startsWith(COOKIE_LANG + "="))
        ?.split("=")[1];
      const cCurrency = document.cookie
        .split("; ")
        .find((row) => row.startsWith(COOKIE_CURRENCY + "="))
        ?.split("=")[1];
      const cUnit = document.cookie
        .split("; ")
        .find((row) => row.startsWith(COOKIE_UNIT + "="))
        ?.split("=")[1];
      if (cLang) setLangState(cLang as Lang);
      if (cCurrency) setCurrencyState(cCurrency as Currency);
      if (cUnit) setUnitState(cUnit as Unit);
    } catch (e) {
      /* ignore */
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    // Auto-update currency and unit based on language
    // EN = imperial (lb, USD), ostatné = metric (kg, EUR)
    const newCurrency: Currency = l === "en" ? "USD" : "EUR";
    const newUnit: Unit = l === "en" ? "lb" : "kg";
    setCurrencyState(newCurrency);
    setUnitState(newUnit);
    document.cookie = `${COOKIE_LANG}=${l};path=/;max-age=${
      60 * 60 * 24 * 365
    }`;
    document.cookie = `${COOKIE_CURRENCY}=${newCurrency};path=/;max-age=${
      60 * 60 * 24 * 365
    }`;
    document.cookie = `${COOKIE_UNIT}=${newUnit};path=/;max-age=${
      60 * 60 * 24 * 365
    }`;
  };
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    document.cookie = `${COOKIE_CURRENCY}=${c};path=/;max-age=${
      60 * 60 * 24 * 365
    }`;
  };
  const setUnit = (u: Unit) => {
    setUnitState(u);
    document.cookie = `${COOKIE_UNIT}=${u};path=/;max-age=${
      60 * 60 * 24 * 365
    }`;
  };

  const t = (key: string) => {
    // safe access: translations[lang]?.[key] || key
    // @ts-ignore
    return (translations as any)[lang]?.[key] ?? key;
  };

  return (
    <LangContext.Provider
      value={{ lang, setLang, currency, setCurrency, unit, setUnit, t }}
    >
      {children}
    </LangContext.Provider>
  );
};

export const useLang = () => {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within <LangProvider />");
  return ctx;
};
