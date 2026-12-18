import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://formilo.in";
  const routes = [
    "",
    "/invoice",
    "/quotation",
    "/receipt",
    "/gst-calculator",
    "/privacy-policy",
    "/terms",
    "/contact",
  ];
  return routes.map((path, index) => ({
    url: `${baseUrl}${path || "/"}`,
    lastModified: new Date(),
    priority: index === 0 ? 1 : 0.7,
  }));
}
