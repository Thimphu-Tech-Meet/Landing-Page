import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { getAllRecaps } from "@/lib/recaps";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/contribute", "/events", "/ideas", "/meetups"].map(
    (path) => ({ url: `${site.url}${path}` })
  );
  const posts = getAllPosts().map((p) => ({
    url: `${site.url}/blog/${p.slug}`,
    lastModified: p.frontmatter.date,
  }));
  const recaps = getAllRecaps().map((r) => ({
    url: `${site.url}/meetups/${r.slug}`,
    images: r.photos.filter((p) => p.kind === "photo").map((p) => `${site.url}${p.src}`),
  }));
  return [...pages, ...posts, ...recaps];
}
