import React from "react";
import { getSiteContent } from "@/lib/content";
import { HomeClient } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const content = getSiteContent();
  return <HomeClient content={content} />;
}
