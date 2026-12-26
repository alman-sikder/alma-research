import React from "react";
import { getAdminSession } from "@/lib/auth";
import { getSiteContent } from "@/lib/content";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  const session = getAdminSession();
  const content = getSiteContent();

  return (
    <AdminDashboard
      initialAuthenticated={Boolean(session)}
      initialEmail={session?.email || ""}
      initialContent={content}
    />
  );
}
