import { useApp } from "../../providers/AppProvider.jsx";

export default function Header() {
    const { t, theme, setTheme, lang, setLang, currency, setCurrency } = useApp();

    return (
        <header className="container" style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"16px 0"}}>
            <nav style={{display:"flex", gap:"16px"}}>
                <a className="muted" href="/">{t("nav.home")}</a>
                <a className="muted" href="/cv">{t("nav.cv")}</a>
                <a className="muted" href="/projects">{t("nav.projects")}</a>
                <a className="muted" href="/faq">{t("nav.faq")}</a>
                <a className="muted" href="/store">{t("nav.store")}</a>
            </nav>

            <div style={{display:"flex", gap:"8px"}}>
                <select className="btn-static" value={currency} onChange={e=>setCurrency(e.target.value)}>
                    <option value="SEK">SEK</option>
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                </select>

                <select className="btn-static" value={lang} onChange={e=>setLang(e.target.value)}>
                    <option value="sv">🇸🇪</option>
                    <option value="en">🇬🇧</option>
                </select>

                <button className="btn-static" onClick={()=>setTheme(theme==="dark" ? "light" : "dark")}>
                    {theme==="dark" ? "☀️" : "🌙"}
                </button>
            </div>
        </header>
    );
}
