import fs from "fs";
import path from "path";
import type { SiteContent } from "@/types/content";

export function getSiteContent(): SiteContent {
  const filePath = path.join(process.cwd(), "data", "content.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as SiteContent;
}
