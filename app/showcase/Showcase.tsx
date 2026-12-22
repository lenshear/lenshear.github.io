import { useEffect, useRef } from "react";
import { CONTACT_EMAIL, type Locale, type SiteCopy } from "./content";
import { SignalLab } from "./SignalLab";
import { Work } from "./Work";

type ShowcaseProps = {
  locale: Locale;
  copy: SiteCopy;
};

function LensField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let width = 0;
    let height = 0;
    let scale = 1;
    let pointerX = 0.69;
    let pointerY = 0.46;

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      scale = Math.min(window.devicePixelRatio || 1, 2);
      width = bounds.width;
      height = bounds.height;
      canvas.width = width * scale;
      canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };

    const onPointerMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointerX = (event.clientX - bounds.left) / bounds.width;
      pointerY = (event.clientY - bounds.top) / bounds.height;
    };

    const draw = (time = 0) => {
      context.clearRect(0, 0, width, height);
      const lensX = width * (0.68 + (pointerX - 0.5) * 0.045);
      const lensY = height * (0.47 + (pointerY - 0.5) * 0.04);
      const radius = Math.min(width, height) * 0.14;
      const motion = media.matches ? 0 : time * 0.0003;

      context.lineCap = "round";
      for (let ray = 0; ray < 28; ray += 1) {
        const offset = (ray - 13.5) * height * 0.031;
        const distance = Math.max(Math.abs(offset), radius * 0.24);
        const bend = Math.min(radius * radius / distance, radius * 1.55) * (offset < 0 ? -1 : 1);
        const pulse = (Math.sin(motion * 8 + ray * 0.72) + 1) / 2;
        context.beginPath();
        context.moveTo(width * 0.42, lensY + offset * 0.34);
        context.bezierCurveTo(
          lensX - radius * 2.2,
          lensY + offset * 0.62,
          lensX - radius * 0.75,
          lensY + offset - bend * 0.22,
          lensX,
          lensY + offset,
        );
        context.bezierCurveTo(
          lensX + radius * 0.75,
          lensY + offset + bend * 0.22,
          lensX + radius * 2.2,
          lensY + offset * 0.62,
          width * 1.04,
          lensY + offset * 0.32,
        );
        context.strokeStyle = `rgba(181, 255, 89, ${0.045 + pulse * 0.16})`;
        context.lineWidth = ray % 6 === 0 ? 1.25 : 0.6;
        context.stroke();
      }

      for (let ring = 0; ring < 4; ring += 1) {
        const ringRadius = radius * (0.55 + ring * 0.36);
        context.beginPath();
        context.ellipse(lensX, lensY, ringRadius * 1.52, ringRadius, -0.14, 0, Math.PI * 2);
        context.strokeStyle = `rgba(211, 255, 160, ${0.24 - ring * 0.045})`;
        context.lineWidth = ring === 0 ? 1.4 : 0.72;
        context.stroke();
      }

      const glow = context.createRadialGradient(lensX, lensY, 0, lensX, lensY, radius * 1.45);
      glow.addColorStop(0, "rgba(231, 255, 191, 0.24)");
      glow.addColorStop(0.35, "rgba(181, 255, 89, 0.08)");
      glow.addColorStop(1, "rgba(181, 255, 89, 0)");
      context.fillStyle = glow;
      context.beginPath();
      context.arc(lensX, lensY, radius * 1.45, 0, Math.PI * 2);
      context.fill();

      if (!media.matches) frame = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="lens-field" aria-hidden="true" />;
}

function Brand({ locale }: { locale: Locale }) {
  return (
    <a className="brand" href={locale === "zh" ? "/" : "/en/"}>
      <img className="brand-mark" src="/logo-mark.svg" alt="" aria-hidden="true" />
      <span className="brand-name">{locale === "zh" ? "栎环" : "LENSHEAR"}</span>
      <small>{locale === "zh" ? "独立产品工程实践" : "INDEPENDENT PRACTICE"}</small>
    </a>
  );
}

export function Showcase({ locale, copy }: ShowcaseProps) {
  const langHref = locale === "zh" ? "/en/" : "/";
  const langLabel = locale === "zh" ? "EN" : "中文";

  return (
    <div className={`site locale-${locale}`} id="top">
      <header className="site-header">
        <Brand locale={locale} />
        <nav className="site-nav" aria-label={locale === "zh" ? "主要导航" : "Main navigation"}>
          <a href="#capabilities">{copy.nav[0]}</a>
          <a href="#work">{copy.nav[1]}</a>
          <a href="#lab">{copy.nav[2]}</a>
          <a href="#method">{copy.nav[3]}</a>
        </nav>
        <a className="language-switch" href={langHref} hrefLang={locale === "zh" ? "en" : "zh-CN"}>
          <span className="language-dot" /> {langLabel}
        </a>
      </header>

      <main>
        <section className="hero" aria-labelledby="hero-title">
          <LensField />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <p className="eyebrow">{copy.hero.eyebrow}</p>
            <h1 id="hero-title">
              <span>{copy.hero.lead}</span>
              <strong>{locale === "zh" ? "制造未来。" : "others miss."}</strong>
            </h1>
            <p className="hero-body">{copy.hero.body}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#lab">{copy.hero.primary}<span>↘</span></a>
              <a className="button button-quiet" href="#capabilities">{copy.hero.secondary}</a>
            </div>
          </div>
          <div className="hero-aside" aria-hidden="true">
            <span>LENS / 31.2304° N</span>
            <span>SHEAR / 114.1694° E</span>
          </div>
          <a href="#about" className="scroll-cue">
            <span /> SCROLL
          </a>
        </section>

        <section className="about section-shell" id="about" aria-labelledby="about-title">
          <div className="section-label"><span>{copy.intro.index}</span><i /></div>
          <div className="about-layout">
            <h2 id="about-title">{copy.intro.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <div className="about-copy">
              <p>{copy.intro.body}</p>
              <blockquote>{copy.intro.principle.split("\n").map((line) => <span key={line}>{line}</span>)}</blockquote>
            </div>
          </div>
        </section>

        <section className="capabilities section-shell" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-label"><span>{locale === "zh" ? "能力矩阵" : "CAPABILITY MATRIX"}</span><i /></div>
          <h2 className="sr-only" id="capabilities-title">{locale === "zh" ? "实践能力" : "Practice capabilities"}</h2>
          <div className="capability-list">
            {copy.capabilities.map((capability, index) => (
              <article className="capability" key={capability.code}>
                <div className="capability-index">{capability.code}</div>
                <div className="capability-orbit" aria-hidden="true">
                  <span style={{ "--orbit-index": index } as React.CSSProperties} />
                  <i />
                </div>
                <div className="capability-content">
                  <small>{capability.en}</small>
                  <h3>{capability.title}</h3>
                  <p>{capability.body}</p>
                  <ul aria-label={locale === "zh" ? "相关领域" : "Related fields"}>
                    {capability.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Work locale={locale} copy={copy.work} />

        <section className="lab-section" id="lab" aria-labelledby="lab-title">
          <div className="section-shell">
            <div className="section-label section-label-light"><span>{copy.lab.index}</span><i /></div>
            <div className="lab-heading">
              <h2 id="lab-title">{copy.lab.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
              <p>{copy.lab.body}</p>
            </div>
            <SignalLab locale={locale} copy={copy.lab} />
          </div>
        </section>

        <section className="method section-shell" id="method" aria-labelledby="method-title">
          <div className="section-label"><span>{copy.method.index}</span><i /></div>
          <div className="method-heading">
            <h2 id="method-title">{copy.method.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{copy.method.body}</p>
          </div>
          <ol className="method-steps">
            {copy.method.steps.map((step) => (
              <li key={step.no}>
                <span>{step.no}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
          <div className="section-label"><span>{copy.contact.index}</span><i /></div>
          <div className="contact-layout">
            <h2 id="contact-title">{copy.contact.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <div className="contact-copy">
              <p>{copy.contact.body}</p>
              <a className="contact-link" href={`mailto:${CONTACT_EMAIL}`}>
                <span>{copy.contact.action}</span>
                <strong>{CONTACT_EMAIL}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <div className="closing-rings" aria-hidden="true"><i /><i /><i /><i /><i /></div>
          <div className="closing-content">
            <p className="eyebrow">{copy.closing.kicker}</p>
            <h2 id="closing-title">{copy.closing.title}</h2>
            <p>{copy.closing.body}</p>
            <a className="button button-primary" href="#lab">{copy.closing.action}<span>↑</span></a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Brand locale={locale} />
        <p>{copy.footer.statement}</p>
        <a className="footer-contact" href={`mailto:${CONTACT_EMAIL}`}>
          <span>{copy.footer.contactLabel}</span>
          <strong>{CONTACT_EMAIL}</strong>
        </a>
        <div className="footer-status"><span /> {copy.footer.status}</div>
        <a href="#top">{copy.footer.top} ↑</a>
        <small>© {new Date().getFullYear()} {locale === "zh" ? "栎环" : "LENSHEAR"}</small>
      </footer>

      <a className="contact-dock" href={`mailto:${CONTACT_EMAIL}`}>
        <span>{locale === "zh" ? "联系" : "Contact"}</span>
        <strong>{CONTACT_EMAIL}</strong>
      </a>
    </div>
  );
}
