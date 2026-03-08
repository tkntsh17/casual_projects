"use client";

import { useState } from "react";

interface ResultPanelProps {
    improved: string;
    onImproveAgain: () => void;
}

export default function ResultPanel({ improved, onImproveAgain }: ResultPanelProps) {
    const [copied, setCopied] = useState(false);
    const [shared, setShared] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(improved);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            // fallback
            const el = document.createElement("textarea");
            el.value = improved;
            document.body.appendChild(el);
            el.select();
            document.execCommand("copy");
            document.body.removeChild(el);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    const handleDownload = () => {
        const blob = new Blob([improved], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "improved-prompt.txt";
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleShare = async () => {
        const text = `✨ Improved Prompt:\n\n${improved}`;
        if (navigator.share) {
            try {
                await navigator.share({ title: "AI Prompt Improver", text });
            } catch {
                // cancelled
            }
        } else {
            await navigator.clipboard.writeText(text);
            setShared(true);
            setTimeout(() => setShared(false), 2000);
        }
    };

    return (
        <div className="animate-slide-up glass" style={{ overflow: "hidden" }}>
            {/* Header */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 18px",
                    borderBottom: "1px solid var(--border)",
                    background: "var(--accent-light)",
                }}
            >
                <span style={{ fontSize: "16px" }}>✅</span>
                <span
                    style={{
                        fontSize: "13px",
                        fontWeight: 700,
                        color: "var(--accent)",
                        textTransform: "uppercase",
                        letterSpacing: "0.5px",
                    }}
                >
                    Improved Prompt
                </span>
            </div>

            {/* Content */}
            <div
                style={{
                    padding: "18px",
                    fontSize: "15px",
                    lineHeight: 1.75,
                    color: "var(--text-primary)",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    minHeight: "80px",
                }}
            >
                {improved}
            </div>

            {/* Action buttons */}
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    padding: "12px 18px",
                    borderTop: "1px solid var(--border)",
                }}
            >
                {/* Copy */}
                <ActionButton
                    onClick={handleCopy}
                    label={copied ? "✓ Copied!" : "📋 Copy"}
                    active={copied}
                />

                {/* Download */}
                <ActionButton onClick={handleDownload} label="⬇ Download .txt" />

                {/* Share */}
                <ActionButton
                    onClick={handleShare}
                    label={shared ? "✓ Link Copied!" : "🔗 Share"}
                    active={shared}
                />

                {/* Improve Again */}
                <button
                    onClick={onImproveAgain}
                    id="improve-again-btn"
                    style={{
                        marginLeft: "auto",
                        padding: "8px 16px",
                        borderRadius: "8px",
                        border: "none",
                        background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                        color: "#fff",
                        fontSize: "13px",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        boxShadow: "0 2px 10px rgba(124,58,237,0.3)",
                    }}
                    onMouseEnter={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 18px rgba(124,58,237,0.4)";
                    }}
                    onMouseLeave={(e) => {
                        (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                        (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 2px 10px rgba(124,58,237,0.3)";
                    }}
                >
                    🔁 Improve Again
                </button>
            </div>
        </div>
    );
}

function ActionButton({
    onClick,
    label,
    active,
}: {
    onClick: () => void;
    label: string;
    active?: boolean;
}) {
    return (
        <button
            onClick={onClick}
            style={{
                padding: "8px 14px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: active ? "var(--accent-light)" : "var(--bg-card)",
                color: active ? "var(--accent)" : "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: active ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.18s ease",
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
            {label}
        </button>
    );
}
