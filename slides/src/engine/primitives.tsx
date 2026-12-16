// Reusable building blocks for every figure of the deck. Each one is a pure
// function of its props (`show`, positions…): moving forward animates towards
// the new props, any other arrival renders them at once (see useMo).
//
// Geometry is in canvas pixels (1920 × 1080). HTML text sits in absolute boxes;
// strokes live in one full-canvas SVG layer per figure (<Ink>).
import { useId, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion, type Transition } from 'motion/react';
import { C, col, type ColorKey } from '../theme/tokens';
import { arcD, braceD, headD, poly, type Pt } from './geometry';
import { DRAW, GLIDE, HIDE, INSTANT, REVEAL, SCENE_OUT, SNAP, useMo } from './motion';

export { arcD, braceD, frameD, headD, onCircle, poly } from './geometry';

type Color = ColorKey | string;

/* ------------------------------------------------------------------ HTML -- */

interface RevealProps {
  show?: boolean;
  delay?: number;
  /** Vertical travel of the entry, in px (0 = pure fade). */
  rise?: number;
  /** Horizontal travel of the entry, in px. */
  slide?: number;
  dur?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
}

/** Fades (and lifts) its content in when `show` turns true; fades cleanly in place when leaving. */
export function Reveal({ show = true, delay = 0, rise = 10, slide = 0, dur, className, style, children }: RevealProps) {
  const mo = useMo();
  const on: Transition = mo.t(dur ? { ...REVEAL, duration: dur } : REVEAL, delay);
  const off: Transition = mo.t(HIDE);
  return (
    <motion.div
      className={className}
      style={style}
      initial={mo.fwd ? { opacity: 0, y: rise, x: slide } : false}
      animate={show ? { opacity: 1, y: 0, x: 0, transition: on } : { opacity: 0, y: 0, x: 0, transition: off }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Switches cleanly between mutually exclusive sub-scenes on the same slide:
 * the outgoing scene fades in place (150 ms) before the incoming scene mounts
 * fresh, so there is never a double-exposure overlap and every draw/reveal
 * animation inside the new scene plays on cue.
 */
export function Scene({ activeKey, children }: { activeKey: string | number; children: ReactNode }) {
  const mo = useMo();
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeKey}
        style={{ position: 'absolute', inset: 0 }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0, transition: mo.fwd ? SCENE_OUT : INSTANT }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

interface TxtProps extends Omit<RevealProps, 'className' | 'style'> {
  /** Anchor x: left edge, centre or right edge depending on `align`. */
  x: number;
  /** Top of the text box. */
  y: number;
  align?: 'left' | 'center' | 'right';
  size?: number;
  color?: Color;
  /** Line height as a multiple of the size. */
  lh?: number;
  /** Width of the box; when set, lines wrap inside it. */
  w?: number;
  className?: string;
  style?: CSSProperties;
}

/** An absolutely placed text block that reveals like Reveal. */
export function Txt({ x, y, align = 'left', size = 44, color = 'ink', lh, w, className, style, children, ...rv }: TxtProps) {
  const span = w ?? 1800;
  const left = align === 'left' ? x : align === 'center' ? x - span / 2 : x - span;
  return (
    <Reveal
      {...rv}
      className={'txt' + (w ? ' wrap' : '') + (className ? ' ' + className : '')}
      style={{
        left,
        top: y,
        width: align === 'left' && !w ? undefined : span,
        textAlign: align,
        fontSize: size,
        color: col(color),
        lineHeight: lh,
        ...style,
      }}
    >
      {children}
    </Reveal>
  );
}

interface PlaceProps {
  x: number;
  y: number;
  scale?: number;
  opacity?: number;
  delay?: number;
  transition?: Transition;
  /** Pose a forward entry starts from (default: the target, faded out). */
  from?: { x?: number; y?: number; scale?: number; opacity?: number };
  style?: CSSProperties;
  children?: ReactNode;
}

/**
 * A layer that glides to new coordinates when its props change (recomposition
 * in place). Its children are laid out from the layer's own top-left corner.
 */
export function Place({ x, y, scale = 1, opacity = 1, delay = 0, transition = GLIDE, from, style, children }: PlaceProps) {
  const mo = useMo();
  return (
    <motion.div
      style={{ position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', ...style }}
      initial={mo.from({ x, y, scale, opacity: 0, ...from })}
      animate={{ x, y, scale, opacity }}
      transition={mo.t(transition, delay)}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------- SVG -- */

/**
 * SVG layer for strokes: the full canvas by default, or a w × h box (inside a
 * Place, for a group that moves as one).
 */
export function Ink({ children, style, w = 1920, h = 1080 }: { children?: ReactNode; style?: CSSProperties; w?: number; h?: number }) {
  return (
    <svg className="ink-layer" viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ width: w, height: h, ...style }}>
      {children}
    </svg>
  );
}

interface StrokeProps {
  show?: boolean;
  delay?: number;
  /** Drawing time in seconds. */
  dur?: number;
  color?: Color;
  /** Stroke width. */
  w?: number;
  cap?: 'butt' | 'round' | 'square';
  join?: 'miter' | 'round' | 'bevel';
  /** Dash pattern, e.g. "0.1 16" for round dots with cap="round". */
  dash?: string;
  fill?: Color;
  /** false: fade in whole instead of drawing from start to end. */
  draw?: boolean;
  opacity?: number;
}

function strokeVariants(fwd: boolean, delay: number, dur: number, draw: boolean, opacity: number) {
  const on: Transition = fwd
    ? draw
      ? { pathLength: { ...DRAW, duration: dur, delay }, opacity: { duration: 0.01, delay } }
      : { opacity: { ...REVEAL, delay } }
    : INSTANT;
  const off: Transition = fwd ? { opacity: HIDE, pathLength: { duration: 0, delay: 0.2 } } : INSTANT;
  return {
    on: { pathLength: 1, opacity, transition: on },
    off: { pathLength: draw ? 0 : 1, opacity: 0, transition: off },
  };
}

/** A stroke that draws itself from start to end (solid, or dashed through a mask). */
export function Path({
  d,
  show = true,
  delay = 0,
  dur = 0.65,
  color = 'ink',
  w = 4,
  cap = 'round',
  join = 'round',
  dash,
  fill = 'none',
  draw = true,
  opacity = 1,
}: StrokeProps & { d: string }) {
  const mo = useMo();
  const id = useId().replace(/:/g, '');
  const common = {
    d,
    fill: fill === 'none' ? 'none' : col(fill),
    stroke: col(color),
    strokeWidth: w,
    strokeLinecap: cap,
    strokeLinejoin: join,
  } as const;
  const animate = show ? 'on' : 'off';
  const initial = mo.fwd ? 'off' : false;
  if (!dash) {
    return (
      <motion.path {...common} initial={initial} animate={animate} variants={strokeVariants(mo.fwd, delay, dur, draw, opacity)} />
    );
  }
  // pathLength drives stroke-dasharray, so a dashed stroke is revealed by a
  // solid one drawn inside a mask instead.
  return (
    <g>
      <mask id={id} maskUnits="userSpaceOnUse" x={-400} y={-400} width={2720} height={1880}>
        <motion.path
          d={d}
          fill="none"
          stroke="#fff"
          strokeWidth={w + 8}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={initial}
          animate={animate}
          variants={strokeVariants(mo.fwd, delay, dur, draw, 1)}
        />
      </mask>
      <motion.path
        {...common}
        strokeDasharray={dash}
        mask={`url(#${id})`}
        initial={mo.fwd ? { opacity: 0 } : false}
        animate={{ opacity: show ? opacity : 0 }}
        transition={mo.fwd ? (show ? { duration: 0.01, delay } : HIDE) : INSTANT}
      />
    </g>
  );
}

/** Straight stroke between two points. */
export function Line({ x1, y1, x2, y2, ...s }: StrokeProps & { x1: number; y1: number; x2: number; y2: number }) {
  return <Path d={poly([[x1, y1], [x2, y2]])} cap="butt" {...s} />;
}

/** A polyline (or any path with an explicit end) finished by an open chevron head. */
export function Arrow({
  pts,
  d,
  end,
  head = 18,
  ...s
}: StrokeProps & { pts?: readonly Pt[]; d?: string; end?: { x: number; y: number; angle: number }; head?: number }) {
  const path = d ?? poly(pts!);
  let tip: Pt;
  let angle: number;
  if (end) {
    tip = [end.x, end.y];
    angle = end.angle;
  } else {
    const a = pts![pts!.length - 2];
    const b = pts![pts!.length - 1];
    tip = b;
    angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  }
  const dur = s.dur ?? 0.65;
  const delay = s.delay ?? 0;
  const { dash: _dash, ...solid } = s;
  return (
    <g>
      <Path d={path} cap="butt" {...s} />
      <Path d={headD(tip, angle, head)} {...solid} cap="round" join="miter" delay={delay + dur * 0.82} dur={0.22} />
    </g>
  );
}

/** A filled disc that settles into place. */
export function Dot({ cx, cy, r = 10, color = 'accent', show = true, delay = 0 }: { cx: number; cy: number; r?: number; color?: Color; show?: boolean; delay?: number }) {
  const mo = useMo();
  return (
    <motion.circle
      cx={cx}
      cy={cy}
      r={r}
      fill={col(color)}
      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
      initial={mo.fwd ? { scale: 0, opacity: 0 } : false}
      animate={show ? { scale: 1, opacity: 1 } : { scale: 0.6, opacity: 0 }}
      transition={mo.fwd ? (show ? { ...SNAP, delay, opacity: { duration: 0.15, delay } } : HIDE) : INSTANT}
    />
  );
}

/** A copper dot: the deck's mark for a decisive point. */
export const CopperDot = (p: Omit<Parameters<typeof Dot>[0], 'color'>) => <Dot {...p} color="accent" />;

/** A straight line in ink (default) that draws itself; the deck's basic mark. */
export const InkLine = Line;

/** A full circle outline that draws clockwise from the top. */
export function Circle({ cx, cy, r, ...s }: StrokeProps & { cx: number; cy: number; r: number }) {
  return <Path d={arcD(cx, cy, r, 0, 1)} cap="butt" {...s} />;
}

/** A solid arc: a measured share of a whole, drawn clockwise from the top. */
export function Arc({ cx, cy, r, from = 0, to, ...s }: StrokeProps & { cx: number; cy: number; r: number; from?: number; to: number }) {
  return <Path d={arcD(cx, cy, r, from, to)} cap="butt" {...s} />;
}

/**
 * An outlined arc band (copper edge, pale copper inside, ends closed): an
 * interval or an open bound, never a measured value.
 */
export function BandArc({ cx, cy, r, from, to, w = 18, edge = 4, ...s }: StrokeProps & { cx: number; cy: number; r: number; from: number; to: number; edge?: number }) {
  const inset = edge / (2 * Math.PI * r);
  return (
    <g>
      <Arc cx={cx} cy={cy} r={r} from={from} to={to} w={w} color="accent" {...s} />
      <Arc cx={cx} cy={cy} r={r} from={from + inset} to={to - inset} w={w - 2 * edge} color="tint" {...s} />
    </g>
  );
}

/** A curly brace that draws from one end to the other. */
export function Brace({ x1, y1, x2, y2, depth = 28, ...s }: StrokeProps & { x1: number; y1: number; x2: number; y2: number; depth?: number }) {
  return <Path d={braceD(x1, y1, x2, y2, depth)} {...s} />;
}

/** A rectangle whose position and size glide when they change. */
export function Box({
  x,
  y,
  w,
  h,
  show = true,
  delay = 0,
  glideDelay = 0,
  dur = 0.75,
  color = 'ink',
  sw = 4,
  fill = 'none',
}: { x: number; y: number; w: number; h: number; show?: boolean; delay?: number; glideDelay?: number; dur?: number; color?: Color; sw?: number; fill?: Color }) {
  const mo = useMo();
  const v = strokeVariants(mo.fwd, delay, dur, true, 1);
  const geo = { x, y, width: w, height: h };
  const g = glideDelay ? { ...GLIDE, delay: glideDelay } : GLIDE;
  const glide = mo.fwd ? { x: g, y: g, width: g, height: g } : {};
  return (
    <motion.rect
      fill={fill === 'none' ? 'none' : col(fill)}
      stroke={col(color)}
      strokeWidth={sw}
      initial={mo.fwd ? { ...v.off, ...geo } : false}
      animate={{ ...(show ? v.on : v.off), ...geo, transition: { ...(show ? v.on.transition : v.off.transition), ...glide } }}
    />
  );
}

/** A dotted rule: evenly spaced round dots (uncertain, missing, claimed). */
export function Dotted({ d, color = 'mute', w = 5, gap = 15, ...s }: StrokeProps & { d: string; gap?: number }) {
  return <Path d={d} color={color} w={w} cap="round" dash={`0.1 ${gap}`} {...s} />;
}

export { C };
