import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function Body({ children }) {
    return (
        <div style={{ minHeight: "100%", display: "grid", gridTemplateRows: "auto 1fr auto" }}>
            <Header />
            <main className="container" style={{ width: "100%" }}>
                {children}
            </main>
            <Footer />
        </div>
    );
}
