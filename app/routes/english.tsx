import type { Route } from "./+types/english";
import { Showcase } from "../showcase/Showcase";
import { content } from "../showcase/content";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "LENSHEAR | Independent product engineering" },
    {
      name: "description",
      content: "LENSHEAR is an independent product engineering practice turning advanced intelligence into precise, dependable products.",
    },
    { property: "og:title", content: "LENSHEAR | Independent product engineering" },
    { property: "og:description", content: "High-density engineering for precise, dependable intelligent products." },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://lenshear.com/en/" },
    { property: "og:site_name", content: "LENSHEAR" },
    { property: "og:locale", content: "en_US" },
    { name: "twitter:card", content: "summary_large_image" },
    { tagName: "link", rel: "canonical", href: "https://lenshear.com/en/" },
    { tagName: "link", rel: "alternate", hrefLang: "zh-CN", href: "https://lenshear.com/" },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: "https://lenshear.com/en/" },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: "https://lenshear.com/" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "LENSHEAR",
        alternateName: ["栎环", "Independent Product Engineer"],
        jobTitle: "Independent Product Engineer",
        url: "https://lenshear.com/",
        logo: "https://lenshear.com/favicon.svg",
        description: "Independent intelligent product, digital experience, and software systems engineering practice.",
      },
    },
  ];
}

export default function English() {
  return <Showcase locale="en" copy={content.en} />;
}
