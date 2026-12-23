import { METHOD_CONTENT } from '../data/method';

export function MethodView() {
  const { step1, step2, step3, step4 } = METHOD_CONTENT;

  return (
    <main className="doc-scroll" aria-label="Méthode de travail">
      <div className="doc-wrap">
        <header className="doc-page-head">
          <div className="doc-head-row">
            <h1>{METHOD_CONTENT.title}</h1>
            <a
              className="ctrl-btn doc-pdf-btn"
              href="methode.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Version PDF
              <span className="ext-arrow" aria-hidden="true">
                {'\u00a0'}↗
              </span>
            </a>
          </div>
          <p className="doc-intro doc-narrow-head">{METHOD_CONTENT.intro}</p>
        </header>

        <article className="doc-article method-steps">
          {/* 01 */}
          <section className="method-step">
            <h2 className="method-step-title">
              <span className="heading-num">{step1.num}</span>
              <span>{step1.title}</span>
            </h2>
            <div className="method-step-body">
              <p>{step1.lead}</p>
              <div className="method-split">
                {step1.branches.map((branch, i) => (
                  <div key={i} className="method-branch">
                    <p className="method-branch-label">{branch.label}</p>
                    <p className="method-branch-body">{branch.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 02 */}
          <section className="method-step">
            <h2 className="method-step-title">
              <span className="heading-num">{step2.num}</span>
              <span>{step2.title}</span>
            </h2>
            <div className="method-step-body">
              <ol className="doc-ol method-moves">
                {step2.moves.map((move, i) => (
                  <li key={i}>
                    <strong>{move.lead}</strong> {move.body}
                    {move.example && (
                      <div className="method-example">
                        <div className="method-example-row">
                          <span className="method-example-tag is-avoid">À éviter</span>
                          <span className="method-example-text is-avoid">{move.example.avoid}</span>
                        </div>
                        <div className="method-example-row">
                          <span className="method-example-tag is-better">Mieux</span>
                          <span className="method-example-text">{move.example.better}</span>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* 03 */}
          <section className="method-step">
            <h2 className="method-step-title">
              <span className="heading-num">{step3.num}</span>
              <span>{step3.title}</span>
            </h2>
            <div className="method-step-body">
              <div className="method-table" role="table" aria-label={step3.title}>
                <div className="method-table-head" role="row">
                  <span role="columnheader">{step3.colLeft}</span>
                  <span role="columnheader">{step3.colRight}</span>
                </div>
                {step3.rows.map((row, i) => (
                  <div key={i} className="method-table-row" role="row">
                    <div className="method-table-cue" role="cell">
                      {row.cue}
                    </div>
                    <div className="method-table-action" role="cell">
                      {row.action}
                    </div>
                  </div>
                ))}
              </div>
              <p className="method-subnote">{step3.aiJudge}</p>
            </div>
          </section>

          {/* 04 */}
          <section className="method-step">
            <h2 className="method-step-title">
              <span className="heading-num">{step4.num}</span>
              <span>{step4.title}</span>
            </h2>
            <div className="method-step-body">
              <p>{step4.lead}</p>
              <div className="method-table" role="table" aria-label={step4.title}>
                <div className="method-table-head" role="row">
                  <span role="columnheader">{step4.colLeft}</span>
                  <span role="columnheader">{step4.colRight}</span>
                </div>
                {step4.rows.map((row, i) => (
                  <div key={i} className="method-table-row" role="row">
                    <div className="method-table-cue" role="cell">
                      {row.cue}
                      {row.note && <span className="method-cue-note">{row.note}</span>}
                    </div>
                    <div className="method-table-action" role="cell">
                      {row.action}
                    </div>
                  </div>
                ))}
              </div>
              <div className="doc-callout method-reset">
                <p>
                  <strong>{step4.resetLead}</strong> {step4.resetBody}
                </p>
                <p className="method-reset-warn">
                  <strong>{step4.resetWarnLead}</strong> {step4.resetWarnBody}
                </p>
              </div>
            </div>
          </section>

          {/* Limite */}
          <section className="method-step method-step-limit">
            <h2 className="method-step-title method-limit-title">{METHOD_CONTENT.limitTitle.replace(/\.$/, '')}</h2>
            <div className="method-step-body">
              <p className="method-limit-body">{METHOD_CONTENT.limitBody}</p>
            </div>
          </section>
        </article>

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
