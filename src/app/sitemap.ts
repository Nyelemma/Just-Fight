import type { MetadataRoute } from "next";

import { site, urls } from "@/lib/site";

const routes = [
  urls.home,
  urls.classes,
  urls.timetable,
  urls.memberships,
  urls.personalTraining,
  urls.about,
  urls.contact,
  urls.kids,
  urls.sauna,
  urls.corporate,
  urls.gallery,
  urls.registerChild,
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.url}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.7,
  }));
}
