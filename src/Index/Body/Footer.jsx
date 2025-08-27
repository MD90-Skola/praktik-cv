import { useApp } from "../../providers/AppProvider.jsx";

export default function Footer() {
    const { theme, setTheme } = useApp();
    const isDark = theme === "dark";

    return (
        <footer className="container muted" style={{ padding: "24px 0", textAlign: "center" }}>
            <small>© {new Date().getFullYear()} Michel Dahl • Java & Web</small>
            <div style={{ marginTop: 12 }}>
                <button className="btn-static" onClick={() => setTheme(isDark ? "light" : "dark")}>
                    {isDark ? "☀️ Light" : "🌙 Dark"}
                </button>
            </div>
        </footer>
    );
}
