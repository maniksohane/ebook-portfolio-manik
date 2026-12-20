import { ImageResponse } from "next/og";
import { blogPosts, getBlogPost } from "../../../../lib/blogPosts";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function GET(_request, { params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return new Response("Not found", { status: 404 });

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: "70px 74px", color: "#f8fafc", background: "#080e19" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, fontWeight: 700, color: post.accent }}>
          <div style={{ width: 42, height: 8, borderRadius: 8, background: post.accent }} />
          {post.category.toUpperCase()}
        </div>
        <div style={{ display: "flex", flex: 1, alignItems: "center", fontSize: 52, fontWeight: 800, lineHeight: 1.15, letterSpacing: "-1.2px" }}>
          {post.title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #334155", paddingTop: 24, fontSize: 24, color: "#94a3b8" }}>
          <span style={{ color: "#e2e8f0", fontWeight: 700 }}>EBOOKS BY MANIK!</span>
          <span>ebooksbymanik.com/blog</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
