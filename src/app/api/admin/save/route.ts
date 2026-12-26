import fs from "fs";
import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import type { SiteContent } from "@/types/content";

export async function POST(req: NextRequest) {
  const session = getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const updatedContent = (await req.json()) as SiteContent;
    if (
      !updatedContent ||
      !updatedContent.mentor ||
      !Array.isArray(updatedContent.methodologies) ||
      !Array.isArray(updatedContent.studentProjects) ||
      !Array.isArray(updatedContent.publications)
    ) {
      return NextResponse.json(
        { error: "Invalid content payload structure." },
        { status: 400 }
      );
    }

    const formattedJson = JSON.stringify(updatedContent, null, 2) + "\n";

    // Write locally in dev so immediate refresh reflects changes
    if (process.env.NODE_ENV !== "production") {
      try {
        const localPath = path.join(process.cwd(), "data", "content.json");
        fs.writeFileSync(localPath, formattedJson, "utf8");
      } catch {
        // ignore if read-only
      }
    }

    const githubToken = process.env.GITHUB_TOKEN;
    const owner = process.env.GITHUB_OWNER || "alman-sikder";
    const repo = process.env.GITHUB_REPO || "alma-research";
    const branch = process.env.GITHUB_BRANCH || "main";

    if (!githubToken) {
      return NextResponse.json(
        { error: "GITHUB_TOKEN is not configured." },
        { status: 500 }
      );
    }

    const fileApiUrl = `https://api.github.com/repos/${owner}/${repo}/contents/data/content.json`;

    // 1. Get current file SHA
    const getRes = await fetch(`${fileApiUrl}?ref=${encodeURIComponent(branch)}`, {
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "User-Agent": "alma-research-admin",
      },
      cache: "no-store",
    });

    if (!getRes.ok) {
      return NextResponse.json(
        { error: `Failed to fetch current file SHA from GitHub (${getRes.status}).` },
        { status: 502 }
      );
    }

    const fileMeta = (await getRes.json()) as { sha?: string };

    // 2. Commit updated content.json
    const putRes = await fetch(fileApiUrl, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${githubToken}`,
        Accept: "application/vnd.github+json",
        "Content-Type": "application/json",
        "User-Agent": "alma-research-admin",
      },
      body: JSON.stringify({
        message: `chore(admin): update site content via /admin by ${session.email}`,
        content: Buffer.from(formattedJson, "utf8").toString("base64"),
        sha: fileMeta.sha,
        branch,
      }),
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return NextResponse.json(
        { error: `GitHub commit failed (${putRes.status}): ${errText.slice(0, 200)}` },
        { status: 502 }
      );
    }

    const putData = (await putRes.json()) as { commit?: { sha?: string } };

    return NextResponse.json({
      ok: true,
      commitSha: putData.commit?.sha || null,
      message: "Committed to GitHub! Vercel auto-deploy triggered.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to save and publish content." },
      { status: 500 }
    );
  }
}
