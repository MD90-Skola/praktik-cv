import { useState } from "react";
import { useApp } from "../../providers/AppProvider.jsx";

function AccordionItem({ title, meta, children }) {
    const [open, setOpen] = useState(false);
    return (
        <div className={`acc-item ${open ? "acc-open" : ""}`}>
            <div className="acc-head" onClick={() => setOpen(!open)}>
                <div className="acc-title">{title}</div>
                <div className="acc-meta">{meta.map((m,i)=><span key={i}>• {m}</span>)}</div>
                <span className="chev">▾</span>
            </div>
            {open && <div className="acc-body">{children}</div>}
        </div>
    );
}

export default function Home() {
    const { t, money } = useApp();
    return (
        <section>
            <div className="card" style={{ padding: "18px 20px", marginBottom: 18 }}>
                <h1 style={{ margin: 0 }}>{t("nav.home")}</h1>
                <p className="muted" style={{ marginTop: 8 }}>{t("section.day")}</p>
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                    <button className="btn">{t("btn.apply")}</button>
                    <button className="btn-static">{t("btn.apply")}</button>
                    <button className="btn-static">{t("btn.apply")}</button>
                </div>
            </div>

            <div className="accordion">
                <AccordionItem
                    title={t("job.motion")}
                    meta={[t("meta.country"), t("meta.remote"), t("meta.fulltime")]}
                >
                    <p className="muted">{money(45000)} / mån</p>
                </AccordionItem>
            </div>
        </section>
    );
}
