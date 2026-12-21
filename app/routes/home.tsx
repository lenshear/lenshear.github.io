import type { Route } from "./+types/home";
import { Showcase } from "../showcase/Showcase";
import { content } from "../showcase/content";

export function meta(_: Route.MetaArgs) {
  return [
    { title: "栎环｜独立产品工程实践" },
    {
      name: "description",
      content: "栎环是一项独立产品工程实践，专注 AI 原生交付：以验收判据、测试证据和 runbook，把 AI 放进真实业务流程。作品包括 Events Timeline、Approval Flow 与 Learn Pack（均为自建项目）。",
    },
    { property: "og:title", content: "栎环｜独立产品工程实践" },
    { property: "og:description", content: "AI 原生交付：验收判据、测试证据、失败处理与 runbook，以及可公开体验的自建产品作品。" },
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
