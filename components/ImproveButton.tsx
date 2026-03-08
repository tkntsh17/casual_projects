"use client";

interface ImproveButtonProps {
    loading: boolean;
    disabled: boolean;
    onClick: () => void;
}

export default function ImproveButton({ loading, disabled, onClick }: ImproveButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled || loading}
            id="improve-btn"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                width: "100%",
                padding: "14px 24px",
                borderRadius: "12px",
                border: "none",
                background:
                    disabled || loading
                        ? "var(--border)"
                        : "linear-gradient(135deg, #7c3aed 0%, #a78bfa 100%)",
                color: disabled || loading ? "var(--text-muted)" : "#fff",
                fontSize: "15px",
                fontWeight: 700,
                cursor: disabled || loading ? "not-allowed" : "pointer",
                transition: "all 0.2s ease",
                boxShadow:
                    disabled || loading ? "none" : "0 4px 20px rgba(124,58,237,0.4)",
                letterSpacing: "0.1px",
                userSelect: "none",
            }}
            onMouseEnter={(e) => {
                if (!disabled && !loading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 8px 28px rgba(124,58,237,0.5)";
                }
            }}
            onMouseLeave={(e) => {
                if (!disabled && !loading) {
                    (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                    (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(124,58,237,0.4)";
                }
            }}
        >
            {loading ? (
                <>
                    <span className="spinner" />
                    <span>Improving your prompt…</span>
                </>
            ) : (
                <>
                    <span style={{ fontSize: "18px" }}>✨</span>
                    <span>Improve Prompt</span>
                </>
            )}
        </button>
    );
}
