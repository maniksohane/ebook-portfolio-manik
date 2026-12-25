import { siteOrigin } from "../lib/site.mjs";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/account", "/consulting/account"],
      },
    ],
    sitemap: siteOrigin + "/sitemap.xml",
  };
}
