import type { MetadataRoute } from "next";
import { getProperties } from "@/lib/data/repository";
import { nav, site } from "@/lib/site";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> { return ["/", ...nav.map((n) => n.href), ...(await getProperties()).map((p) => `/properties/${p.slug}`)].map((u) => ({ url: site.url + u })); }
