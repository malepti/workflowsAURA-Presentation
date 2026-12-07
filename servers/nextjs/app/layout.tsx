import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "katex/dist/katex.min.css";
import { Providers } from "./providers";
import MixpanelInitializer from "./MixpanelInitializer";
import { Toaster } from "@/components/ui/sonner";
import TailwindBrowserRuntime from "@/components/runtime/TailwindBrowserRuntime";
export const metadata: Metadata = {
  title: "AURAai - AI Presentation Studio",
  icons: {
    icon: "/aura-ai-icon.svg",
    apple: "/aura-ai-icon.png",
  },
  description:
    "Autonomous AI presentation and document studio with custom layouts, multi-model support (Ollama, Gemini, OpenAI), and PDF/PPTX export.",
  keywords: [
    "AURAai",
    "AI presentation generator",
    "data storytelling",
    "data visualization tool",
    "AI data presentation",
    "presentation generator",
    "interactive presentations",
    "professional slides",
  ],
  openGraph: {
    title: "AURAai - AI Presentation Studio",
    description:
      "Autonomous AI presentation and document studio with custom layouts, multi-model support (Ollama, Gemini, OpenAI), and PDF/PPTX export.",
    siteName: "AURAai",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AURAai - AI Presentation Studio",
    description:
      "Autonomous AI presentation and document studio with custom layouts, multi-model support (Ollama, Gemini, OpenAI), and PDF/PPTX export.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          <MixpanelInitializer>

            {children}

          </MixpanelInitializer>
        </Providers>
        <TailwindBrowserRuntime />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
