// The deck's only colours, type and canvas size ("Encre & Cuivre sur blanc pur").
// Shared by the React deck and the Remotion clips so a clip's last frame and the
// page around it are the same pixels.

export const C = {
  /** Pure white page, also the letterbox around the 16:9 canvas. */
  paper: '#ffffff',
  /** Titles, main text, reference marks and ceilings. */
  ink: '#111111',
  /** Secondary text: dark enough to survive a washed-out classroom projector. */
  mute: '#6b6b6b',
  /** Rails, axes, dividers, inactive or noisy strokes. */
  rule: '#c2c2c2',
  /** Burnt copper, the single accent: a measured value or a deliberate gesture. */
  accent: '#b4470f',
  /** Pale copper, only inside an outlined band (an interval or an open bound). */
  tint: '#f3dccd',
} as const;

export type ColorKey = keyof typeof C;

/** Resolves a palette key to its hex value; any other string passes through. */
export const col = (c: ColorKey | string): string => (c in C ? C[c as ColorKey] : c);

export const FONT = '"Avenir Next", "Helvetica Neue", sans-serif';
export const WEIGHT = 500;

export const layout = {
  W: 1920,
  H: 1080,
  /** Top of the title box; the figure lives below ~240 px. */
  titleTop: 92,
  /** Top of a title that had to wrap onto two lines. */
  titleTopWrapped: 66,
  /** Widest a one-line title may be before it is reduced, then wrapped. */
  titleMax: 1720,
  /** Text must stay this far from the canvas edges. */
  safe: 40,
} as const;

/** Type scale in px. Essential labels never go below `label`; notes never below `note`. */
export const type = {
  title: 84,
  titleMin: 76,
  huge: 160,
  number: 120,
  big: 84,
  lead: 56,
  label: 44,
  small: 40,
  note: 34,
} as const;
