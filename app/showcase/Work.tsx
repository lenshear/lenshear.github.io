import type { Locale, WorkCopy } from "./content";

type WorkProps = {
  locale: Locale;
  copy: WorkCopy;
};

export function Work({ locale, copy }: WorkProps) {
  return (
    <section className="work section-shell" id="work" aria-labelledby="work-title">
      <div className="section-label"><span>{copy.index}</span><i /></div>
      <div className="work-heading">
        <h2 id="work-title">{copy.title.split("\n").map((line) => <span key={line}>{line}</span>)}</h2>
        <div className="work-intro">
          <p>{copy.body}</p>
          <div className="delivery-note">
            <h3>{copy.deliveryTitle}</h3>
            <ol>
              {copy.deliveryPoints.map((point) => <li key={point}>{point}</li>)}
            </ol>
          </div>
        </div>
      </div>

      <div className="work-list">
        {copy.items.map((item) => (
          <article className="work-item" id={`work-${item.slug}`} key={item.slug} aria-labelledby={`work-${item.slug}-title`}>
            <header className="work-item-head">
              <div className="work-item-title">
                <span className="work-item-index">{item.index}</span>
                <div>
                  <h3 id={`work-${item.slug}-title`}>{item.name}</h3>
                  <p>{item.subtitle}</p>
                </div>
              </div>
              <div className="work-item-meta">
                <span className="work-badge">{item.badge}</span>
                <span className="work-year">{item.year}</span>
              </div>
            </header>

            <dl className="work-facts">
              <div>
                <dt>{copy.labels.problem}</dt>
                <dd>{item.problem}</dd>
              </div>
              <div>
                <dt>{copy.labels.built}</dt>
                <dd>{item.built}</dd>
              </div>
              <div>
                <dt>{copy.labels.tested}</dt>
                <dd>{item.tested}</dd>
              </div>
              <div>
                <dt>{copy.labels.result}</dt>
                <dd>{item.result}</dd>
              </div>
            </dl>

            <div className="work-gallery">
              {item.images.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </div>

            <footer className="work-item-footer">
              <ul className="work-tags" aria-label={locale === "zh" ? "技术标签" : "Technical tags"}>
                {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="work-links">
                {item.links.map((link) => (
                  <a
                    key={link.href}
                    className={link.primary ? "work-link work-link-primary" : "work-link"}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label} <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}
