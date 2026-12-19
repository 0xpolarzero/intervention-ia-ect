// Geometry of the H5 clip, shared with the deck state it starts from (3.3·a):
// the clip's first frame is that state's exact image (CV, reading chain, GDPR
// note), so entering 3.3·b shows no jump before the CV is stripped to plain text.

/** One line of the CV: a word (section heading) or a text line drawn as a bar. */
export type CvRow =
  | { kind: 'bar'; x: number; y: number; len: number; w: number; color: 'ink' | 'mute' | 'rule' }
  | { kind: 'word'; x: number; top: number; text: string };

const X = 240;
const HEAD = 34;

export const H5L = {
  /** The CV sheet. */
  sheet: { x: 200, y: 330, w: 380, h: 520, sw: 3 },
  headSize: HEAD,
  /** CV content in reading order (the order a text extractor returns it). */
  rows: [
    { kind: 'bar', x: X, y: 376, len: 170, w: 10, color: 'ink' },
    { kind: 'bar', x: X, y: 406, len: 230, w: 5, color: 'mute' },
    { kind: 'word', x: X, top: 440, text: 'Formation' },
    { kind: 'bar', x: X, y: 500, len: 290, w: 6, color: 'rule' },
    { kind: 'bar', x: X, y: 526, len: 236, w: 6, color: 'rule' },
    { kind: 'word', x: X, top: 556, text: 'Expérience' },
    { kind: 'bar', x: X, y: 616, len: 300, w: 6, color: 'rule' },
    { kind: 'bar', x: X, y: 642, len: 220, w: 6, color: 'rule' },
    { kind: 'word', x: X, top: 672, text: 'Compétences' },
    { kind: 'bar', x: X, y: 732, len: 270, w: 6, color: 'rule' },
    { kind: 'bar', x: X, y: 758, len: 250, w: 6, color: 'rule' },
  ] as CvRow[],
  /** The white-on-white line: invisible on the CV, centred on this point. */
  hidden: { x: X, y: 800, size: 40, box: { x: 228, y: 780, w: 250, h: 42 } },
  /** 3.3·a reading chain, to the right of the CV. */
  chain: {
    y: 580,
    arrow1: [620, 800] as const,
    read: { x: 1010, text: 'Lecture logicielle' },
    arrow2: [1220, 1400] as const,
    human: { x: 1600, text: 'Examen humain' },
    note: { x: 1300, y: 690, text: 'UE · RGPD\u202f: rejet 100\u202f% automatisé en principe interdit' },
    labelSize: 44,
    noteSize: 34,
  },
  /** Where the clip lays the extracted plain text out. */
  extract: { x: 1180, header: 330, top: 400, pitch: 38, arrowEnd: 1120 },
} as const;

/** Vertical centre of extracted row i. */
export const extractY = (i: number) => H5L.extract.top + i * H5L.extract.pitch + H5L.extract.pitch / 2;

/** Height of a text line box at `size` (the deck's line-height is 1.22). */
export const lineBox = (size: number) => size * 1.22;
