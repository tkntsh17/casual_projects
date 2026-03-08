"use client";

export interface HistoryItem {
    id: string;
    original: string;
    improved: string;
    style: string;
    timestamp: number;
}

interface HistoryPanelProps {
    history: HistoryItem[];
    onSelect: (item: HistoryItem) => void;
    onClear: () => void;
}

export default function HistoryPanel({ history, onSelect, onClear }: HistoryPanelProps) {
    if (history.length === 0) return null;

    return (
        <div className="animate-fade-in">
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                }}
            >
                <p
                    style={{
                        fontSize: "13px",
                        fontWeight: 600,
                        color: "var(--text-secondary)",
                        textTransform: "uppercase",
                        letterSpacing: "0.6px",
                        margin: 0,
                    }}
                >
                    🕒 Recent History
                </p>
                <button
                    onClick={onClear}
                    style={{
                        fontSize: "12px",
                        color: "var(--text-muted)",
                        background: "none",
                        border: "none",
                        cursor: "pointer",
                        padding: "2px 6px",
                        borderRadius: "4px",
                        transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLButtonElement).style.color = "#ef4444")
                    }
                    onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLButtonElement).style.color = "var(--text-muted)")
                    }
                >
                    Clear all
                </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                {history.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => onSelect(item)}
                        style={{
                            display: "flex",
                            alignItems: "flex-start",
                            gap: "10px",
                            padding: "12px 14px",
                            borderRadius: "10px",
                            border: "1px solid var(--border)",
                            background: "var(--bg-card)",
                            cursor: "pointer",
                            width: "100%",
                            textAlign: "left",
                            transition: "all 0.18s ease",
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border-focus)";
                            (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-card-hover)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--border)";
                            (e.currentTarget as HTMLButtonElement).style.background = "var(--bg-card)";
                        }}
                    >
                        <span
                            style={{
                                fontSize: "11px",
                                fontWeight: 600,
                                padding: "3px 8px",
                                borderRadius: "100px",
                                background: "var(--accent-light)",
                                color: "var(--accent)",
                                whiteSpace: "nowrap",
                                flexShrink: 0,
                                marginTop: "1px",
                            }}
                        >
                            {item.style}
                        </span>
                        <div style={{ flex: 1, minWidth: 0 }}>
                            <p
                                style={{
                                    margin: 0,
                                    fontSize: "13px",
                                    color: "var(--text-primary)",
                                    overflow: "hidden",
                                    textOverflow: "ellipsis",
                                    whiteSpace: "nowrap",
                                    fontWeight: 500,
                                }}
                            >
                                {item.original}
                            </p>
                            <p
                                style={{
                                    margin: "2px 0 0",
                                    fontSize: "11px",
                                    color: "var(--text-muted)",
                                }}
                            >
                                {new Date(item.timestamp).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                })}
                            </p>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
}
