import type { MetadataRoute } from "next";

import { DATA } from "@/data/resume";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = DATA.url.replace(/\/$/, "");

  return [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: DATA.projects.map((project) =>
        new URL(project.src, `${baseUrl}/`).toString()
      ),
    },
  ];
}
