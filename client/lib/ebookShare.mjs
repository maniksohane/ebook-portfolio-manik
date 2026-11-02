export function ebookAnchor(ebook) {
  const value = String(ebook?.slug || ebook?.id || "ebook")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return `ebook-${value || "book"}`;
}

export function buildEbookShare(ebook, origin) {
  const siteOrigin = new URL(origin).origin;
  const url = new URL("/ebooks", siteOrigin);
  url.hash = ebookAnchor(ebook);

  const title = String(ebook?.title || "Ebook").trim();
  const author = String(ebook?.author || "Manikya").trim();
  const subject = `Take a look at ${title}`;
  const text = `Check out “${title}” by ${author}.`;
  const body = `${text}\n\n${url.href}`;

  return {
    title,
    text,
    url: url.href,
    services: {
      whatsapp: `https://wa.me/?text=${encodeURIComponent(body)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url.href)}`,
      telegram: `https://t.me/share/url?url=${encodeURIComponent(url.href)}&text=${encodeURIComponent(text)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url.href)}`,
      email: `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      outlook: `https://outlook.office.com/mail/deeplink/compose?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url.href)}`,
    },
  };
}
