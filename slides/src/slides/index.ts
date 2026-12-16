// The whole deck, in click order. Each part lives in its own folder so the
// parts can be built separately without touching each other's files.
import type { SlideDef } from '../engine/types';
import { P01_SLIDES } from './p01';
import { P2_SLIDES } from './p2';
import { P34_SLIDES } from './p34';

export const slides: SlideDef[] = [...P01_SLIDES, ...P2_SLIDES, ...P34_SLIDES];
