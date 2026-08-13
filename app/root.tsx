import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import type { Route } from "./+types/root";
import stylesheet from "./styles/global.css?url";

export const links: Route.LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const language = pathname.startsWith("/en") ? "en" : "zh-CN";

  return (
    <html lang={language}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0a0d0b" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const { pathname } = useLocation();
  const english = pathname.startsWith("/en");

  return (
    <main className="error-page">
      <a className="brand" href={english ? "/en/" : "/"} aria-label={english ? "LENSHEAR" : "栎环"}>
        <img className="brand-mark" src="/logo-mark.svg" alt="" aria-hidden="true" />
        <span>{english ? "LENSHEAR" : "栎环"}</span>
      </a>
      <p className="eyebrow">404 / SIGNAL LOST</p>
      <h1>{english ? "No signal resolves here." : "这里没有可解析的信号。"}</h1>
      <a className="text-link" href={english ? "/en/" : "/"}>
        {english ? "Return to the field" : "返回信号场"} <span>↗</span>
      </a>
    </main>
  );
}
