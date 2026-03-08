export default function LoadingSkeleton() {
    return (
        <div className="glass animate-fade-in" style={{ overflow: "hidden" }}>
            {/* Header skeleton */}
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "14px 18px",
                    borderBottom: "1px solid var(--border)",
                }}
            >
                <div
                    className="shimmer"
                    style={{ width: "16px", height: "16px", borderRadius: "50%" }}
                />
                <div
                    className="shimmer"
                    style={{ width: "130px", height: "13px", borderRadius: "6px" }}
                />
            </div>

            {/* Content skeleton lines */}
            <div style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {[100, 90, 80, 95, 70].map((w, i) => (
                    <div
                        key={i}
                        className="shimmer"
                        style={{
                            height: "14px",
                            width: `${w}%`,
                            borderRadius: "6px",
                            animationDelay: `${i * 0.1}s`,
                        }}
                    />
                ))}
            </div>

            {/* Footer skeleton */}
            <div
                style={{
                    display: "flex",
                    gap: "8px",
                    padding: "12px 18px",
                    borderTop: "1px solid var(--border)",
                }}
            >
                {[80, 100, 70].map((w, i) => (
                    <div
                        key={i}
                        className="shimmer"
                        style={{ width: `${w}px`, height: "32px", borderRadius: "8px" }}
                    />
                ))}
            </div>
        </div>
    );
}
