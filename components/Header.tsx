import ThemeToggle from "./ThemeToggle";

export default function Header() {
    return (
        <header
            style={{
                borderBottom: "1px solid var(--border)",
                background: "var(--bg-card)",
                backdropFilter: "blur(12px)",
                position: "sticky",
                top: 0,
                zIndex: 50,
                transition: "background 0.3s ease",
            }}
        >
            <div
                style={{
                    maxWidth: "860px",
                    margin: "0 auto",
                    padding: "0 24px",
                    height: "64px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                }}
            >
                {/* Logo + Title */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <div
                        style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "10px",
                            background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "18px",
                            flexShrink: 0,
                            boxShadow: "0 2px 12px rgba(124,58,237,0.35)",
                        }}
                    >
                        ✨
                    </div>
                    <div>
                        <h1
                            style={{
                                fontSize: "17px",
                                fontWeight: 700,
                                color: "var(--text-primary)",
                                letterSpacing: "-0.3px",
                                lineHeight: 1.2,
                                margin: 0,
                            }}
                        >
                            AI Prompt Improver
                        </h1>
                        <p
                            style={{
                                fontSize: "11px",
                                color: "var(--text-secondary)",
                                margin: 0,
                                letterSpacing: "0.2px",
                            }}
                        >
                            Craft better prompts instantly
                        </p>
                    </div>
                </div>

                <ThemeToggle />
            </div>
        </header>
    );
}
