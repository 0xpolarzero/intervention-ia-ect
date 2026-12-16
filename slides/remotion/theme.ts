// Same palette, font and canvas as the deck (src/theme/tokens.ts), so a clip's
// frames and the HTML page around them are the same pixels.
import type { CSSProperties } from 'react';
import { C, FONT, WEIGHT, layout } from '../src/theme/tokens';

export { C, FONT, WEIGHT, layout };

/** Default text style inside a clip: the deck's body style. */
export const text: CSSProperties = {
  fontFamily: FONT,
  fontWeight: WEIGHT,
  color: C.ink,
  fontVariantNumeric: 'lining-nums tabular-nums',
  letterSpacing: '-0.012em',
  lineHeight: 1.22,
  whiteSpace: 'nowrap',
  WebkitFontSmoothing: 'antialiased',
};

/** The whole frame: pure white, nothing else. */
export const frame: CSSProperties = { backgroundColor: C.paper, width: layout.W, height: layout.H };
