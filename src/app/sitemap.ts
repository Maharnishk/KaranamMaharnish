import type { MetadataRoute } from "next";
import { PROJECTS } from "@/content/projects";

const ROUTES = [
  "/",
  "/work",
  "/about",
  "/now",
  "/resume",
  "/contact",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL;
  // Domain undecided until Phase 6: no sitemap rather than a wrong origin.
  // Writing is intentionally excluded (unpublished).
  if (!base) return [];
  const origin = base.replace(/\/$/, "");
  return [
    ...ROUTES.map((route) => ({ url: `${origin}${route}` })),
    ...PROJECTS.map((project) => ({ url: `${origin}/work/${project.slug}` })),
  ];
}
