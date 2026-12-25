export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/account", "/consulting/account"],
      },
    ],
    sitemap: "https://www.ebooksbymanik.com/sitemap.xml",
  };
}
