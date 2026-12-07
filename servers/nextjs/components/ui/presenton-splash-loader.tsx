"use client";

import { cn } from "@/lib/utils";

interface PresentonSplashLoaderProps {
  message?: string;
  className?: string;
}

export const PRESENTON_SPLASH_MIN_DURATION_MS = 3000;

export function PresentonSplashLoader({
  message = "Loading AuraAI Studio",
  className,
}: PresentonSplashLoaderProps) {
  return (
    <main
      aria-busy="true"
      aria-label={message}
      className={cn(
        "presenton-splash-loader fixed inset-0 z-[2147483000] flex flex-col items-center justify-center overflow-hidden bg-white select-none py-6 px-4",
        className,
      )}
      role="status"
    >
      {/* Orbital Logo Spinner */}
      <div className="relative flex items-center justify-center">
        {/* Glow Backdrop */}
        <div className="absolute w-28 h-28 rounded-full bg-gradient-to-tr from-[#2563EB]/25 via-[#F43F5E]/20 to-[#3B82F6]/20 blur-2xl animate-pulse pointer-events-none" />

        {/* Outer Rotating Orbital Ring */}
        <div className="relative w-20 h-20 rounded-full border-2 border-transparent border-t-[#2563EB] border-r-[#F43F5E] animate-spin [animation-duration:2.5s] flex items-center justify-center">
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_#3b82f6]" />
        </div>

        {/* Middle Reverse Rotating Dashed Ring */}
        <div className="absolute w-14 h-14 rounded-full border-2 border-dashed border-[#FB7185]/60 border-b-[#3B82F6] animate-spin [animation-duration:4s] [animation-direction:reverse] flex items-center justify-center">
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#F43F5E] shadow-[0_0_6px_#fb7185]" />
        </div>

        {/* Central AuraAI Orbital Constellation Emblem */}
        <div className="absolute w-11 h-11 rounded-2xl bg-white/95 border border-[#BFDBFE] flex items-center justify-center shadow-lg shadow-blue-600/20 animate-pulse">
          <img
            src="/aura-ai-icon.svg"
            alt="AuraAI"
            className="w-8 h-8 object-contain"
          />
        </div>
      </div>

      {/* Branded AuraAI Slide Studio Title & Status */}
      <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
        <div className="flex items-center gap-2">
          <span className="text-base sm:text-lg font-black tracking-wider bg-gradient-to-r from-[#1E3A8A] via-[#2563EB] to-[#F43F5E] bg-clip-text text-transparent">
            AuraAI
          </span>
          <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-full bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE] tracking-wider">
            SLIDE STUDIO
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <span>{message}</span>
          <span className="inline-flex gap-1 items-center">
            <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] animate-bounce [animation-delay:0ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] animate-bounce [animation-delay:150ms]" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#F43F5E] animate-bounce [animation-delay:300ms]" />
          </span>
        </div>
      </div>
    </main>
  );
}
