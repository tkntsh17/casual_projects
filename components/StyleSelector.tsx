"use client";

const STYLES = [
    { id: "Concise", emoji: "⚡", desc: "Short & direct" },
    { id: "Creative", emoji: "🎨", desc: "Imaginative" },
    { id: "Technical", emoji: "🔧", desc: "Precise & structured" },
    { id: "Professional", emoji: "💼", desc: "Formal & polished" },
    { id: "Beginner Friendly", emoji: "🌱", desc: "Simple & clear" },
];

interface StyleSelectorProps {
    value: string;
    onChange: (style: string) => void;
}

export default function StyleSelector({ value, onChange }: StyleSelectorProps) {
    return (
        <div>
            <p
                style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.6px",
                    marginBottom: "10px",
                }}
            >
                Improvement Style
            </p>
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                }}
            >
                {STYLES.map((s) => {
                    const active = value === s.id;
                    return (
                        <button
                            key={s.id}
                            onClick={() => onChange(s.id)}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "8px 14px",
                                borderRadius: "100px",
                                border: active ? "1.5px solid var(--accent)" : "1.5px solid var(--border)",
                                background: active ? "var(--accent-light)" : "var(--bg-card)",
                                color: active ? "var(--accent)" : "var(--text-secondary)",
                                fontSize: "13px",
                                fontWeight: active ? 600 : 400,
                                cursor: "pointer",
                                transition: "all 0.18s ease",
                                outline: "none",
                                whiteSpace: "nowrap",
                            }}
                            onMouseEnter={(e) => {
                                if (!active) {
                                    (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-focus)";
                                    (e.currentTarget as HTMLButtonElement).style.color = "var(--accent)";
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!active) {
                                    (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                                    (e.currentTarget as HTMLButtonElement).style.color = "var(--text-secondary)";
                                }
                            }}
                        >
                            <span>{s.emoji}</span>
                            <span>{s.id}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
