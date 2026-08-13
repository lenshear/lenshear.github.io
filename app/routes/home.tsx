import type { Route } from "./+types/home";
import { Showcase } from "../showcase/Showcase";
import { content } from "../showcase/content";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "栎环｜独立产品工程实践" },
    {
      name: "description",
      content: "栎环是一项独立产品工程实践，以高密度技术和严谨设计，把前沿智能变成可靠、高完成度的产品。",
    },
    { property: "og:title", content: "栎环｜独立产品工程实践" },
    { property: "og:description", content: "从隐藏结构到高完成度产品，以高密度工程解决高难度问题。" },
    { property: "og:type", content: "website" },
    { property: "og:url", content: "https://lenshear.com/" },
    { property: "og:site_name", content: "栎环" },
    { property: "og:locale", content: "zh_CN" },
    { name: "twitter:card", content: "summary_large_image" },
    { tagName: "link", rel: "canonical", href: "https://lenshear.com/" },
    { tagName: "link", rel: "alternate", hrefLang: "zh-CN", href: "https://lenshear.com/" },
    { tagName: "link", rel: "alternate", hrefLang: "en", href: "https://lenshear.com/en/" },
    { tagName: "link", rel: "alternate", hrefLang: "x-default", href: "https://lenshear.com/" },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "栎环",
        alternateName: ["LENSHEAR", "独立产品工程师"],
        jobTitle: "独立产品工程师",
        url: "https://lenshear.com/",
        logo: "https://lenshear.com/favicon.svg",
        description: "独立的智能产品、数字体验与软件系统工程实践。",
      },
    },
  ];
}

export default function Home() {
  return <Showcase locale="zh" copy={content.zh} />;
}
