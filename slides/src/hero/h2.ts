// Geometry of the H2 clip, shared with the deck state that opens its context
// stack into three columns (1.2·b), so the columns start where the clip left it.

export const H2L = {
  /** Right edge of the row labels and start of the context lines. */
  labelR: 470,
  lineX: 510,
  /** Stroke width and vertical pitch of a context line. */
  lineW: 8,
  pitch: 32,
  question: 400,
  /** History slots, top to bottom (two at first, four after the second turn). */
  history: [480, 512, 544, 576],
  files: [656, 688],
  /** Lengths of the lines, by row. */
  len: { question: 320, history: [300, 260, 320, 280], files: [320, 250] },
  brace: { x: 880, y0: 376, y1: 712, depth: 32 },
  /** Send arrow (towards the model) and return arrow (the answer). */
  send: { x0: 930, x1: 1232, y: 544 },
  back: { x0: 1232, x1: 940, y: 624 },
  model: { x: 1240, y: 414, w: 460, h: 260 },
} as const;
