import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Unpublished writing must not be crawled or indexed at launch.
      disallow: ["/writing", "/writing/"],
    },
    ...(base ? { sitemap: `${base}/sitemap.xml` } : {}),
  };
}
