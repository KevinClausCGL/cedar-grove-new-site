import { getAllCabins } from "@/lib/cabins";
import { absoluteUrl } from "@/lib/site";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/cabins",
    "/weddings",
    "/amenities",
    "/gallery",
    "/contact",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((path) => ({
    url: absoluteUrl(path),
    lastModified: new Date(),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const cabinEntries: MetadataRoute.Sitemap = getAllCabins().map((cabin) => ({
    url: absoluteUrl(`/cabins/${cabin.slug}`),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...cabinEntries];
}
