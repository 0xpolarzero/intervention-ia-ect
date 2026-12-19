// The whole v2 deck, in click order. Each part lives in its own folder so the
// parts can be built separately without touching each other's files.
import type { SlideDef } from '../engine/types';
import { V2_P01 } from './v2/p01';
import { V2_P2 } from './v2/p2';
import { V2_P3 } from './v2/p3';

export const slides: SlideDef[] = [...V2_P01, ...V2_P2, ...V2_P3];
