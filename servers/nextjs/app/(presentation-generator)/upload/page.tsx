import React from "react";

import UploadPage from "./components/UploadPage";
import GenerateHeader from "./components/GenerateHeader";
import { Metadata } from "next";
import { normalizePresentationGenerationMode } from "@/utils/presentationGenerationMode";
import { isCommunityEnabled } from "@/utils/community";

export const metadata: Metadata = {
  title: "AURAai | AI Presentation Studio",
  description:
    "Autonomous AI presentation and document studio with custom layouts, multi-model support, and PDF/PPTX export.",
  openGraph: {
    title: "Create Presentation | AURAai",
    description:
      "Autonomous AI presentation and document studio with custom layouts, multi-model support, and PDF/PPTX export.",
    type: "website",
    siteName: "AURAai",
  },
  twitter: {
    card: "summary_large_image",
    title: "Create Presentation | AURAai",
    description:
      "Autonomous AI presentation and document studio with custom layouts, multi-model support, and PDF/PPTX export.",
  },
};

const page = () => {
  const presentationGenerationMode = normalizePresentationGenerationMode(
    process.env.PRESENTATION_GENERATION_MODE,
  );

  return (
    <div className="relative flex min-h-dvh flex-col">
      <GenerateHeader />
      <main className="flex flex-1 flex-col pb-6 pt-3 sm:pt-5">
        <div className="motion-enter mb-2 sm:mb-3 flex flex-col items-center justify-center gap-1 px-4 text-center">
          <h1 className="font-syne text-2xl sm:text-3xl lg:text-4xl font-medium leading-tight tracking-[-0.5px] text-[#101323]">
            Turn Ideas into Slides
          </h1>
          <p className="max-w-[550px] font-syne text-xs sm:text-sm leading-normal text-[#101323CC]">Turn prompts or documents into presentations with AI</p>
        </div>

        <UploadPage
          communityEnabled={isCommunityEnabled(process.env.PRESENTON_COMMUNITY_ENABLED)}
          presentationGenerationMode={presentationGenerationMode}
        />
      </main>
    </div>
  );
};

export default page;
