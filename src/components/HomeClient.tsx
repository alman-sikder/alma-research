"use client";

import React, { useState } from "react";
import type { SiteContent } from "@/types/content";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { MethodologyExplorer } from "./MethodologyExplorer";
import { SmartAiGuide } from "./SmartAiGuide";
import { MentorshipPricing } from "./MentorshipPricing";
import { BudgetPlanner } from "./BudgetPlanner";
import { TimelineGuide } from "./TimelineGuide";
import { PaperQualityChecklist } from "./PaperQualityChecklist";
import { PublicationsAndProjects } from "./PublicationsAndProjects";
import { Footer } from "./Footer";
import { ChatWidget } from "./ChatWidget";

interface HomeClientProps {
  content: SiteContent;
}

export function HomeClient({ content }: HomeClientProps) {
  const [selectedMethodologyId, setSelectedMethodologyId] = useState<string>(
    content.methodologies[2]?.id || content.methodologies[0]?.id || "experimental"
  );

  const activeMethod =
    content.methodologies.find((m) => m.id === selectedMethodologyId) ||
    content.methodologies[0];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        announcement={content.announcement}
        whatsappNumber={content.mentor.whatsappNumber}
        selectedMethodologyName={activeMethod.shortName}
      />

      <main className="flex-1">
        <HeroSection
          mentor={content.mentor}
          selectedMethodologyName={activeMethod.shortName}
        />

        <MethodologyExplorer
          methodologies={content.methodologies}
          selectedId={activeMethod.id}
          onSelect={setSelectedMethodologyId}
        />

        <SmartAiGuide activeMethod={activeMethod} />

        <MentorshipPricing
          whatsappNumber={content.mentor.whatsappNumber}
          selectedMethodologyName={activeMethod.shortName}
        />

        <BudgetPlanner activeMethod={activeMethod} />

        <TimelineGuide activeMethod={activeMethod} />

        <PaperQualityChecklist />

        <PublicationsAndProjects
          publications={content.publications}
          studentProjects={content.studentProjects}
          specialistNetwork={content.specialistNetwork}
          philosophy={content.mentor.philosophy}
          whatsappNumber={content.mentor.whatsappNumber}
          selectedMethodologyName={activeMethod.shortName}
        />
      </main>

      <Footer
        whatsappNumber={content.mentor.whatsappNumber}
        selectedMethodologyName={activeMethod.shortName}
      />

      <ChatWidget
        activeMethodologyName={activeMethod.shortName}
        whatsappNumber={content.mentor.whatsappNumber}
      />
    </div>
  );
}
