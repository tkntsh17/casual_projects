import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Prompt Improver — Rewrite prompts for better AI results",
  description:
    "Paste any rough prompt and get an AI-optimized version in seconds. Works with ChatGPT, Claude, Gemini, and more.",
  keywords: ["AI", "prompt", "prompt engineering", "ChatGPT", "Claude", "Gemini"],
  openGraph: {
    title: "AI Prompt Improver",
    description: "Instantly improve your AI prompts with one click.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var t = localStorage.getItem('theme');
                  if (t === 'dark' || (!t && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={inter.variable}>
        {children}
      </body>
    </html>
  );
}
