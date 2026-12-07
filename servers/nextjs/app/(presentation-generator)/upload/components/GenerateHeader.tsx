"use client";

import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import Wrapper from "@/components/Wrapper";
import Link from "next/link";
import { FolderOpen } from "lucide-react";

export default function GenerateHeader() {
  const config = useSelector((state: RootState) => state.userConfig.llm_config);
  const activeLlm = config.LLM || "google";
  const [isEmbedded, setIsEmbedded] = React.useState(false);

  React.useEffect(() => {
    try {
      if (typeof window !== "undefined" && window.self !== window.top) {
        setIsEmbedded(true);
      }
    } catch {
      setIsEmbedded(true);
    }
  }, []);

  if (isEmbedded) {
    return null;
  }

  return (
    <header className="h-[60px] bg-white border-b border-[#EDEEEF]">
      <Wrapper className="flex h-full items-center justify-between gap-3 px-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <img
            src="/aura-ai-icon.svg"
            alt="AuraAI"
            className="w-8 h-8 object-contain"
          />
          <div>
            <span className="font-bold text-sm tracking-tight bg-gradient-to-r from-blue-700 via-blue-600 to-rose-500 bg-clip-text text-transparent">AuraAI Slide Studio</span>
            <span className="ml-2 px-2 py-0.5 text-[10px] font-bold rounded-full bg-blue-50 text-blue-700 border border-blue-200">
              Autonomous Engine
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-blue-200 bg-blue-50/70 hover:bg-blue-100/70 text-xs font-semibold text-blue-700 shadow-2xs transition-all"
            title="View saved presentations"
          >
            <FolderOpen className="w-3.5 h-3.5 text-blue-600" />
            <span>My Presentations</span>
          </Link>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#EDEEEF] bg-slate-50 text-xs font-medium text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[11px] text-slate-500">Active Engine:</span>
            <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wide">
              {activeLlm === "google" ? "Gemini 2.5 Flash" : activeLlm === "ollama" ? (config.OLLAMA_MODEL || "Local Ollama") : activeLlm}
            </span>
          </div>
        </div>
      </Wrapper>
    </header>
  );
}

