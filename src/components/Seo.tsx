import { useEffect } from "react";
import { site } from "../site";

function upsertMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function Seo() {
  useEffect(() => {
    const origin = site.url.replace(/\/$/, "");
    if (!origin) return;
    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${origin}/`);
    upsertMeta("property", "og:url", `${origin}/`);
    upsertMeta("property", "og:image", `${origin}/og.png`);
    upsertMeta("name", "twitter:image", `${origin}/og.png`);
  }, []);

  const sameAs = [site.github, site.linkedin].filter((value) => value.length > 0);
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Johannesburg",
      addressCountry: "ZA",
    },
    sameAs,
  };
  if (site.url) data.url = site.url;
  if (site.email) data.email = site.email;

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}
