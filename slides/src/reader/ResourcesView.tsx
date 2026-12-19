import { Fragment } from 'react';
import { RESOURCE_INTRO, RESOURCE_THEMES } from '../data/resources';

export function ResourcesView() {
  return (
    <main className="doc-scroll" aria-label="Ressources pour aller plus loin">
      <div className="doc-wrap">
        <header className="doc-page-head doc-narrow-head">
          <h1>Pour aller plus loin</h1>
          <p className="doc-intro">{RESOURCE_INTRO}</p>
        </header>

        <div className="res-themes">
          {RESOURCE_THEMES.map((theme) => (
            <section key={theme.id} className="res-theme" id={theme.id}>
              <h2 className="res-theme-title">{theme.title}</h2>
              <ol className="res-picks">
                {theme.entries.map((entry) => (
                  <li key={entry.num} className="res-pick-row">
                    <span className="res-pick-num">{String(entry.num).padStart(2, '0')}</span>
                    <div className="res-pick">
                      <h3>
                        <a href={entry.url} target="_blank" rel="noopener noreferrer">
                          {entry.title}
                          <span className="ext-arrow" aria-hidden="true">
                            {'\u00a0'}↗
                          </span>
                        </a>
                      </h3>
                      <p className="res-byline">{entry.byline}</p>
                      <p className="res-desc">
                        {entry.description.map((seg, i) => {
                          if (seg.url) {
                            return (
                              <a
                                key={i}
                                className="ref-link"
                                href={seg.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {seg.text}
                                <span className="ext-arrow" aria-hidden="true">
                                  {'\u00a0'}↗
                                </span>
                              </a>
                            );
                          }
                          if (seg.italic) return <em key={i}>{seg.text}</em>;
                          return <Fragment key={i}>{seg.text}</Fragment>;
                        })}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <footer className="reader-footer">
          <p>
            Travailler avec l’IA · 17 décembre 2026 ·{' '}
            <a className="footer-mail" href="mailto:antton@amontlabs.com">
              antton@amontlabs.com
            </a>
          </p>
        </footer>
      </div>
    </main>
  );
}
