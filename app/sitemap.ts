import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { origin } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [{url:origin+"/"},...projects.map(p => ({url:origin+"/work/"+p.slug}))];
}
