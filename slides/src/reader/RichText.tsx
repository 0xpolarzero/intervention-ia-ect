import { Fragment, type ReactNode } from 'react';
import { REFERENCE_BY_ID, prettyUrl, type Reference } from '../data/references';

interface InlineProps {
  text: string;
  blockKey: string;
  openRefs: number[];
  onToggleRef: (blockKey: string, refId: number) => void;
}

/**
 * Renders inline script text supporting **bold**, *italic* (including nested inside bold),
 * and interactive citation calls [n] or [n, m].
 */
export function InlineText({ text, blockKey, openRefs, onToggleRef }: InlineProps) {
  return <>{renderBold(text, blockKey, openRefs, onToggleRef, 'r')}</>;
}

function renderBold(
  src: string,
  blockKey: string,
  openRefs: number[],
  onToggleRef: (blockKey: string, refId: number) => void,
  keyPrefix: string,
): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = re.exec(src)) !== null) {
    if (m.index > last) {
      out.push(...renderItalic(src.slice(last, m.index), blockKey, openRefs, onToggleRef, `${keyPrefix}t${idx}`));
    }
    out.push(
      <strong key={`${keyPrefix}b${idx}`}>
        {renderItalic(m[1], blockKey, openRefs, onToggleRef, `${keyPrefix}bi${idx}`)}
      </strong>,
    );
    last = m.index + m[0].length;
    idx++;
  }
  if (last < src.length) {
    out.push(...renderItalic(src.slice(last), blockKey, openRefs, onToggleRef, `${keyPrefix}e`));
  }
  return out;
}

function renderItalic(
  src: string,
  blockKey: string,
  openRefs: number[],
  onToggleRef: (blockKey: string, refId: number) => void,
  keyPrefix: string,
): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*(?!\s)(.+?)(?<!\s)\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = re.exec(src)) !== null) {
    if (m.index > last) {
      out.push(...renderCites(src.slice(last, m.index), blockKey, openRefs, onToggleRef, `${keyPrefix}t${idx}`));
    }
    out.push(
      <em key={`${keyPrefix}i${idx}`}>
        {renderCites(m[1], blockKey, openRefs, onToggleRef, `${keyPrefix}ii${idx}`)}
      </em>,
    );
    last = m.index + m[0].length;
    idx++;
  }
  if (last < src.length) {
    out.push(...renderCites(src.slice(last), blockKey, openRefs, onToggleRef, `${keyPrefix}e`));
  }
  return out;
}

function renderCites(
  src: string,
  blockKey: string,
  openRefs: number[],
  onToggleRef: (blockKey: string, refId: number) => void,
  keyPrefix: string,
): ReactNode[] {
  const out: ReactNode[] = [];
  // Glue the preceding word (if any) to the citation call so [n] never orphans onto a new line.
  const re = /(\S*)\s*\[(\d+(?:\s*,\s*\d+)*)\]/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = re.exec(src)) !== null) {
    if (m.index > last) {
      out.push(<Fragment key={`${keyPrefix}s${idx}`}>{src.slice(last, m.index)}</Fragment>);
    }
    const word = m[1];
    const ids = m[2].split(',').map((s) => Number(s.trim()));
    const sup = (
      <sup className="cite-sup">
        {ids.map((id) => {
          const isOpen = openRefs.includes(id);
          return (
            <button
              key={id}
              type="button"
              className={`cite-btn${isOpen ? ' is-open' : ''}`}
              aria-expanded={isOpen}
              aria-controls={`ref-card-${blockKey}-${id}`}
              aria-label={isOpen ? `Fermer la référence ${id}` : `Afficher la référence ${id}`}
              onClick={(e) => {
                e.stopPropagation();
                onToggleRef(blockKey, id);
              }}
            >
              [{id}]
            </button>
          );
        })}
      </sup>
    );
    out.push(
      word ? (
        <span className="cite-glue" key={`${keyPrefix}c${idx}`}>
          {word}
          {sup}
        </span>
      ) : (
        <Fragment key={`${keyPrefix}c${idx}`}>{sup}</Fragment>
      ),
    );
    last = m.index + m[0].length;
    idx++;
  }
  if (last < src.length) {
    out.push(<Fragment key={`${keyPrefix}tail`}>{src.slice(last)}</Fragment>);
  }
  return out;
}

/** Renders the body of a verified reference (text, italicized titles, and clickable external links). */
export function ReferenceBody({ reference }: { reference: Reference }) {
  return (
    <>
      {reference.parts.map((part, i) => {
        if (part.url) {
          return (
            <a
              key={i}
              href={part.url}
              className="ref-link"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              {prettyUrl(part.url)}
              <span className="ext-arrow" aria-hidden="true">
                {'\u00a0'}↗
              </span>
            </a>
          );
        }
        if (part.em) {
          return <em key={i}>{part.em}</em>;
        }
        return <Fragment key={i}>{part.text}</Fragment>;
      })}
    </>
  );
}

interface RefDrawerProps {
  blockKey: string;
  refIds: number[];
  onCloseRef: (blockKey: string, refId: number) => void;
}

/** Expandable reference cards stacked directly underneath the paragraph or list item that cited them. */
export function ReferenceDrawer({ blockKey, refIds, onCloseRef }: RefDrawerProps) {
  if (refIds.length === 0) return null;
  const sorted = [...refIds].sort((a, b) => a - b);

  return (
    <div className="ref-drawer" onClick={(e) => e.stopPropagation()}>
      {sorted.map((id) => {
        const ref = REFERENCE_BY_ID.get(id);
        if (!ref) return null;
        return (
          <div key={id} id={`ref-card-${blockKey}-${id}`} className="ref-card" role="region" aria-label={`Référence ${id}`}>
            <span className="ref-card-num">[{id}]</span>
            <div className="ref-card-body">
              <ReferenceBody reference={ref} />
            </div>
            <button
              type="button"
              className="ref-card-close"
              aria-label={`Fermer la référence ${id}`}
              title="Fermer"
              onClick={(e) => {
                e.stopPropagation();
                onCloseRef(blockKey, id);
              }}
            >
              ×
            </button>
          </div>
        );
      })}
    </div>
  );
}
