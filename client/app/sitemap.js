import { blogPosts } from "../lib/blogPosts";

import { siteOrigin } from "../lib/site.mjs";

export default function sitemap() {
  const now = new Date();
  const pages = [
    { path: "", priority: 1 },
    { path: "/ebooks", priority: 0.9 },
    { path: "/blog", priority: 0.8 },
    { path: "/about", priority: 0.6 },
    { path: "/consulting", priority: 0.6 },
  ].map(({ path, priority }) => ({
    url: `${siteOrigin}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority,
  }));

  const posts = blogPosts.map((post) => ({
    url: `${siteOrigin}/blog/${post.slug}`,
    lastModified: post.publishedAt ? new Date(post.publishedAt) : now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...pages, ...posts];
}
