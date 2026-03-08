"use client";

import { useState, useEffect, useCallback } from "react";
import Header from "@/components/Header";
import PromptInput from "@/components/PromptInput";
import StyleSelector from "@/components/StyleSelector";
import ImproveButton from "@/components/ImproveButton";
import ResultPanel from "@/components/ResultPanel";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import HistoryPanel, { type HistoryItem } from "@/components/HistoryPanel";

const HISTORY_KEY = "ai-prompt-improver-history";
const MAX_HISTORY = 10;

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Professional");
  const [improved, setImproved] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Load history from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const saveToHistory = useCallback(
    (original: string, imp: string, s: string) => {
      const item: HistoryItem = {
        id: Date.now().toString(),
        original,
        improved: imp,
        style: s,
        timestamp: Date.now(),
      };
      const next = [item, ...history].slice(0, MAX_HISTORY);
      setHistory(next);
      try {
        localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
    },
    [history]
  );

  const handleImprove = async () => {
    if (!prompt.trim()) {
      setError("Please enter a prompt before improving.");
      return;
    }
    if (prompt.length > 3000) {
      setError("Prompt is too long (max 3,000 characters). Please shorten it.");
      return;
    }

    setLoading(true);
    setError("");
    setImproved("");

    try {
      const res = await fetch("/api/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), style }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setImproved(data.improved);
      saveToHistory(prompt.trim(), data.improved, style);
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleImproveAgain = () => {
    setImproved("");
    handleImprove();
  };

  const handleSelectHistory = (item: HistoryItem) => {
    setPrompt(item.original);
    setStyle(item.style);
    setImproved(item.improved);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleClearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // ignore
    }
  };

  const isDisabled = !prompt.trim() || prompt.length > 3000 || loading;

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <Header />

      <main
        style={{
          flex: 1,
          maxWidth: "860px",
          margin: "0 auto",
          padding: "40px 24px 80px",
          width: "100%",
        }}
      >
        {/* Hero blurb */}
        <div
          className="animate-fade-in"
          style={{ textAlign: "center", marginBottom: "40px" }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "5px 14px",
              borderRadius: "100px",
              background: "var(--accent-light)",
              border: "1px solid var(--border)",
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--accent)",
              marginBottom: "16px",
              letterSpacing: "0.3px",
            }}
          >
            <span>✨</span>
            <span>Powered by GPT-4o mini</span>
          </div>
          <h2
            style={{
              fontSize: "clamp(24px, 5vw, 38px)",
              fontWeight: 800,
              color: "var(--text-primary)",
              letterSpacing: "-0.8px",
              lineHeight: 1.2,
              margin: "0 0 12px",
            }}
          >
            Write better prompts,{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              instantly
            </span>
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "var(--text-secondary)",
              margin: 0,
              lineHeight: 1.6,
              maxWidth: "480px",
              marginInline: "auto",
            }}
          >
            Paste your rough prompt, pick a style, and get a polished version
            optimized for ChatGPT, Claude, or Gemini.
          </p>
        </div>

        {/* Main card */}
        <div
          className="glass animate-slide-up"
          style={{
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "24px",
            animationDelay: "0.1s",
          }}
        >
          <PromptInput value={prompt} onChange={setPrompt} disabled={loading} />
          <StyleSelector value={style} onChange={setStyle} />

          {/* Error */}
          {error && (
            <div
              style={{
                padding: "12px 16px",
                borderRadius: "10px",
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.25)",
                color: "#ef4444",
                fontSize: "14px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}

          <ImproveButton
            loading={loading}
            disabled={isDisabled}
            onClick={handleImprove}
          />
        </div>

        {/* Result / Skeleton */}
        {(loading || improved) && (
          <div style={{ marginTop: "28px" }}>
            {loading ? (
              <LoadingSkeleton />
            ) : (
              <ResultPanel improved={improved} onImproveAgain={handleImproveAgain} />
            )}
          </div>
        )}

        {/* History */}
        {history.length > 0 && (
          <div style={{ marginTop: "40px" }}>
            <HistoryPanel
              history={history}
              onSelect={handleSelectHistory}
              onClear={handleClearHistory}
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer
        style={{
          borderTop: "1px solid var(--border)",
          padding: "20px 24px",
          textAlign: "center",
          fontSize: "13px",
          color: "var(--text-muted)",
        }}
      >
        Built with Next.js · Powered by OpenAI ·{" "}
        <span style={{ color: "var(--accent)" }}>AI Prompt Improver</span>
      </footer>
    </div>
  );
}
