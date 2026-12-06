import { site } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap() { return ["", "menu/", "about/", "contact/"].map((p) => ({ url: `${site.url}/${p}`, priority: p ? 0.7 : 1 })); }
