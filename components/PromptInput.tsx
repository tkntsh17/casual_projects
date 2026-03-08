"use client";

interface PromptInputProps {
    value: string;
    onChange: (val: string) => void;
    disabled?: boolean;
}

const MAX_CHARS = 3000;
const PLACEHOLDER = `Example: "Write me a blog post about AI"

Try something like:
• "Summarize this article for a 5-year-old"
• "Help me write a cover letter for a software role"
• "Explain quantum computing simply"`;

export default function PromptInput({ value, onChange, disabled }: PromptInputProps) {
    const count = value.length;
    const pct = Math.min(count / MAX_CHARS, 1);
    const overLimit = count > MAX_CHARS;

    return (
        <div style={{ position: "relative" }}>
            <label
                htmlFor="prompt-input"
                style={{
                    display: "block",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "var(--text-secondary)",
                    textTransform: "uppercase",
                    letterSpacing: "0.6px",
                    marginBottom: "10px",
                }}
            >
                Your Prompt
            </label>

            <div
                className="glass"
                style={{
                    borderColor: overLimit ? "#ef4444" : undefined,
                    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
                }}
            >
                <textarea
                    id="prompt-input"
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder={PLACEHOLDER}
                    disabled={disabled}
                    rows={8}
                    style={{
                        width: "100%",
                        padding: "16px",
                        background: "transparent",
                        border: "none",
                        outline: "none",
                        resize: "vertical",
                        fontSize: "15px",
                        lineHeight: 1.65,
                        color: "var(--text-primary)",
                        fontFamily: "inherit",
                        minHeight: "180px",
                    }}
                    onFocus={(e) => {
                        const parent = e.currentTarget.closest(".glass") as HTMLElement;
                        if (parent) {
                            parent.style.borderColor = overLimit ? "#ef4444" : "var(--border-focus)";
                            parent.style.boxShadow = `0 0 0 3px var(--accent-glow)`;
                        }
                    }}
                    onBlur={(e) => {
                        const parent = e.currentTarget.closest(".glass") as HTMLElement;
                        if (parent) {
                            parent.style.borderColor = overLimit ? "#ef4444" : "var(--border)";
                            parent.style.boxShadow = "var(--shadow)";
                        }
                    }}
                />

                {/* Footer */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "8px 16px 12px",
                        borderTop: "1px solid var(--border)",
                    }}
                >
                    {/* Progress bar */}
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, marginRight: "12px" }}>
                        <div
                            style={{
                                flex: 1,
                                height: "3px",
                                background: "var(--border)",
                                borderRadius: "2px",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    height: "100%",
                                    width: `${pct * 100}%`,
                                    background: overLimit ? "#ef4444" : "linear-gradient(90deg, #7c3aed, #a78bfa)",
                                    borderRadius: "2px",
                                    transition: "width 0.2s ease, background 0.2s ease",
                                }}
                            />
                        </div>
                    </div>

                    {/* Counter */}
                    <span
                        style={{
                            fontSize: "12px",
                            color: overLimit ? "#ef4444" : "var(--text-muted)",
                            fontVariantNumeric: "tabular-nums",
                            transition: "color 0.2s ease",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {count.toLocaleString()} / {MAX_CHARS.toLocaleString()}
                    </span>
                </div>
            </div>

            {overLimit && (
                <p style={{ margin: "6px 0 0", fontSize: "12px", color: "#ef4444" }}>
                    ⚠ Prompt exceeds {MAX_CHARS.toLocaleString()} characters. Please shorten it.
                </p>
            )}
        </div>
    );
}
