import { createContext, useContext, useEffect, useMemo, useState } from "react";
import "../i18n/i18n.js";
import { useTranslation } from "react-i18next";
import { CURRENCIES, formatMoney } from "../currency/currency.js";

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

export function AppProvider({ children }) {
    const [theme, setTheme] = useState("dark");
    const [lang, setLang] = useState("sv");
    const [currency, setCurrency] = useState("SEK");
    const { t, i18n } = useTranslation();

    useEffect(() => { document.documentElement.setAttribute("data-theme", theme); }, [theme]);
    useEffect(() => { i18n.changeLanguage(lang); }, [lang, i18n]);

    const money = (value) => formatMoney(value, currency);

    const value = useMemo(() => ({
        theme, setTheme, lang, setLang, currency, setCurrency, t, money
    }), [theme, lang, currency, t]);

    return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
