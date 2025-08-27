import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import sv from "./locales/sv/common.json";
import en from "./locales/en/common.json";
import "../i18n/i18n.js";


i18n.use(initReactI18next).init({
    resources: { sv: { translation: sv }, en: { translation: en } },
    lng: "sv",
    fallbackLng: "en",
    interpolation: { escapeValue: false }
});

export default i18n;
