import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const vercelToken = process.env.VERCEL_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;

  if (!vercelToken) {
    return NextResponse.json(
      { error: "VERCEL_TOKEN not configured" },
      { status: 500 }
    );
  }

  try {
    let targetProjectId = projectId;
    if (!targetProjectId) {
      const projRes = await fetch(
        "https://api.vercel.com/v9/projects/alma-research",
        {
          headers: { Authorization: `Bearer ${vercelToken}` },
          cache: "no-store",
        }
      );
      if (projRes.ok) {
        const proj = (await projRes.json()) as { id?: string };
        targetProjectId = proj.id;
      }
    }

    if (!targetProjectId) {
      return NextResponse.json({
        state: "UNKNOWN",
        label: "Project not linked yet",
        url: "https://alma-research.vercel.app",
      });
    }

    const depRes = await fetch(
      `https://api.vercel.com/v6/deployments?projectId=${encodeURIComponent(
        targetProjectId
      )}&limit=1`,
      {
        headers: { Authorization: `Bearer ${vercelToken}` },
        cache: "no-store",
      }
    );

    if (!depRes.ok) {
      return NextResponse.json(
        { error: `Vercel API returned ${depRes.status}` },
        { status: 502 }
      );
    }

    const data = (await depRes.json()) as {
      deployments?: {
        uid: string;
        state: string;
        url: string;
        createdAt: number;
      }[];
    };

    const latest = data.deployments?.[0];
    if (!latest) {
      return NextResponse.json({
        state: "IDLE",
        label: "No deployments found",
        url: "https://alma-research.vercel.app",
      });
    }

    const state = latest.state;
    const isBuilding =
      state === "BUILDING" || state === "INITIALIZING" || state === "QUEUED";

    return NextResponse.json({
      uid: latest.uid,
      state,
      label:
        state === "READY"
          ? "Live on alma-research.vercel.app"
          : isBuilding
          ? "Building…"
          : `Status: ${state}`,
      url: "https://alma-research.vercel.app",
      createdAt: latest.createdAt,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to check Vercel deployment status." },
      { status: 500 }
    );
  }
}
