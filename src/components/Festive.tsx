import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useFestive,
  setFestiveOn,
  hasSeenFestivePopup,
  markFestivePopupSeen,
  isFestiveSeasonActive,
  getFestiveTheme,
} from "@/lib/festive";

export const DiyaIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
    <path d="M12 2c1.6 2 2.2 3.4 2.2 4.6a2.2 2.2 0 0 1-4.4 0C9.8 5.4 10.4 4 12 2Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M3 13h18c-.8 3.6-4.6 6-9 6s-8.2-2.4-9-6Z" stroke="currentColor" strokeWidth="1.2" />
    <path d="M3 13c4-3 14-3 18 0M12 10v3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const TreeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
    <path
      d="M12 3.4 15.3 8.7h-2.1l3.1 5h-2.6l3.4 5.2H6.9l3.4-5.2H7.7l3.1-5H8.7L12 3.4Z"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <path d="M12 18.9v2.3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const FestiveToggle = ({ compact = false }: { compact?: boolean }) => {
  const { on, season, theme, toggle } = useFestive();
  if (!season) return null;
  const Icon = theme === "christmas" ? TreeIcon : DiyaIcon;
  return (
    <Button
      variant="ghost"
      onClick={toggle}
      role="switch"
      aria-checked={on}
      aria-label={on ? "Turn off festive theme" : "Turn on festive theme"}
      title={on ? "Festive theme on" : "Festive theme off"}
      className={`festive-switch ${compact ? "festive-switch-compact" : ""}`}
    >
      <Icon className="festive-switch-diya" />
      <span className="festive-switch-thumb" aria-hidden="true" />
    </Button>
  );
};

export const FestivePopup = () => {
  const [open, setOpen] = useState(false);
  const theme = getFestiveTheme();
  useEffect(() => {
    if (!isFestiveSeasonActive() || hasSeenFestivePopup()) return;
    const t = setTimeout(() => setOpen(true), 2500);
    return () => clearTimeout(t);
  }, []);
  const close = (enable: boolean) => {
    if (enable) setFestiveOn(true);
    else markFestivePopupSeen();
    setOpen(false);
  };
  const copy =
    theme === "christmas"
      ? {
          title: "Christmas & New Year 2026–27",
          body: "Experience Kolorowey in a quiet winter light this season.",
          cta: "View Christmas Theme",
        }
      : {
          title: "Celebrate Festive Season 2026 with us",
          body: "Experience Kolorowey in a warm festive light this season.",
          cta: "View Festive Theme",
        };
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-foreground/30 backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 22, stiffness: 260 }}
            className="relative w-full max-w-md rounded-3xl border border-festive-gold/40 bg-card/95 p-8 text-center shadow-[0_20px_60px_hsl(var(--festive-gold)/0.3)]"
          >
            <button onClick={() => close(false)} aria-label="Close" className="absolute right-4 top-4 p-1 text-muted-foreground hover:text-foreground">
              <X className="w-4 h-4" />
            </button>
            <motion.div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-festive-gold/15"
              animate={{ boxShadow: ["0 0 0px hsl(var(--festive-gold)/0.3)", "0 0 30px hsl(var(--festive-gold)/0.6)", "0 0 0px hsl(var(--festive-gold)/0.3)"] }}
              transition={{ duration: 2.4, repeat: Infinity }}>
              {theme === "christmas" ? <TreeIcon className="w-9 h-9 text-festive-gold-deep" /> : <DiyaIcon className="w-9 h-9 text-festive-gold-deep" />}
            </motion.div>
            <h2 className="text-2xl font-bold text-foreground mb-2">{copy.title}</h2>
            <p className="text-muted-foreground mb-7">{copy.body}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button className="rounded-full px-6 font-semibold bg-festive-gold text-foreground hover:bg-festive-gold/90" onClick={() => close(true)}>
                {copy.cta}
              </Button>
              <Button variant="ghost" className="rounded-full" onClick={() => close(false)}>Maybe later</Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Petal = ({ kind }: { kind: number }) =>
  kind === 0 ? (
    <svg viewBox="0 0 24 24" className="w-full h-full"><g fill="hsl(var(--festive-marigold))">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <ellipse key={r} cx="12" cy="6" rx="3" ry="5" transform={`rotate(${r} 12 12)`} />)}
    </g><circle cx="12" cy="12" r="3" fill="hsl(var(--festive-gold-deep))" /></svg>
  ) : (
    <svg viewBox="0 0 20 20" className="w-full h-full"><path d="M10 1C15 6 15 13 10 19C5 13 5 6 10 1Z" fill={kind === 1 ? "hsl(var(--festive-gold))" : "hsl(var(--festive-rose))"} /></svg>
  );

const Snowflake = ({ className = "w-full h-full" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
    <g stroke="hsl(var(--xmas-gold))" strokeWidth="1" strokeLinecap="round" opacity="0.85">
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a} 12 12)`}>
          <line x1="12" y1="2.6" x2="12" y2="21.4" />
          <line x1="12" y1="6.2" x2="9.6" y2="4" />
          <line x1="12" y1="6.2" x2="14.4" y2="4" />
          <line x1="12" y1="17.8" x2="9.6" y2="20" />
          <line x1="12" y1="17.8" x2="14.4" y2="20" />
        </g>
      ))}
    </g>
  </svg>
);

export const FestiveRangoli = () => (
  <div className="festive-rangoli" aria-hidden="true">
    {["left", "right"].map((side) => (
      <svg key={side} viewBox="0 0 300 300" className={`festive-rangoli-${side}`} fill="none">
        <g stroke="currentColor" strokeWidth="1.1">
          {[-18, 6, 30, 54, 78].map((angle) => (
            <path key={angle} d="M0 300 Q-46 144 0 10 Q146 142 0 300Z" transform={`rotate(${angle} 0 300)`} />
          ))}
          {[-6, 18, 42, 66, 90].map((angle) => (
            <path key={angle} d="M0 300 Q-30 186 0 94 Q110 186 0 300Z" transform={`rotate(${angle} 0 300)`} />
          ))}
          {[0, 24, 48, 72].map((angle) => (
            <path key={angle} d="M0 300 Q-17 244 0 190 Q60 244 0 300Z" transform={`rotate(${angle} 0 300)`} />
          ))}
        </g>
      </svg>
    ))}
  </div>
);

type Pt = [number, number];

// A bough entering from the top corner and sweeping down toward the page centre.
const BRANCH_P0: Pt = [-16, 0];
const BRANCH_P1: Pt = [118, 44];
const BRANCH_P2: Pt = [278, 186];

const BRANCH_PATH = `M${BRANCH_P0[0]} ${BRANCH_P0[1]} Q${BRANCH_P1[0]} ${BRANCH_P1[1]} ${BRANCH_P2[0]} ${BRANCH_P2[1]}`;

const branchPoint = (t: number): Pt => {
  const mt = 1 - t;
  return [
    mt * mt * BRANCH_P0[0] + 2 * mt * t * BRANCH_P1[0] + t * t * BRANCH_P2[0],
    mt * mt * BRANCH_P0[1] + 2 * mt * t * BRANCH_P1[1] + t * t * BRANCH_P2[1],
  ];
};

const branchAngle = (t: number): number => {
  const mt = 1 - t;
  return Math.atan2(
    2 * mt * (BRANCH_P1[1] - BRANCH_P0[1]) + 2 * t * (BRANCH_P2[1] - BRANCH_P1[1]),
    2 * mt * (BRANCH_P1[0] - BRANCH_P0[0]) + 2 * t * (BRANCH_P2[0] - BRANCH_P1[0]),
  );
};

// Deterministic pseudo-randomness so the bough renders identically on every load.
const makeRandom = (seed: number) => {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
};

type Needle = { d: string; w: number };

const needleLayer = (
  count: number,
  seed: number,
  lenBase: number,
  lenTaper: number,
  spreadBase: number,
  spreadTaper: number,
  widthBase: number,
  widthTaper: number,
  sweep: number,
): Needle[] => {
  const random = makeRandom(seed);
  const out: Needle[] = [];
  for (let i = 0; i < count; i++) {
    const t = Math.min(0.98, Math.max(0.02, 0.02 + (i / (count - 1)) * 0.96 + (random() - 0.5) * 0.03));
    const [x, y] = branchPoint(t);
    const a = branchAngle(t);
    const len = lenBase * (1 - t * lenTaper) * (0.7 + random() * 0.6);
    const spread = spreadBase - t * spreadTaper + (random() - 0.5) * 0.24;
    const w = Math.max(0.5, widthBase - t * widthTaper);
    for (const side of [-1, 1]) {
      const ang = a + side * spread;
      const tipX = x + Math.cos(ang) * len;
      const tipY = y + Math.sin(ang) * len;
      // Control point pulled back toward the root so every needle sweeps backward.
      const mx = (x + tipX) / 2 - Math.cos(a) * len * sweep;
      const my = (y + tipY) / 2 - Math.sin(a) * len * sweep;
      out.push({
        d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`,
        w,
      });
    }
  }
  return out;
};

const branchNormal = (t: number): Pt => {
  const a = branchAngle(t) + Math.PI / 2;
  return [Math.cos(a), Math.sin(a)];
};

// A tapered solid mass along the curve, so the bough reads as dense foliage rather than loose spikes.
const boughBody = (halfWidth: (t: number) => number, steps = 34): string => {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = 0.02 + (i / steps) * 0.96;
    const [x, y] = branchPoint(t);
    const [nx, ny] = branchNormal(t);
    const w = halfWidth(t);
    top.push(`${(x + nx * w).toFixed(1)} ${(y + ny * w).toFixed(1)}`);
    bottom.push(`${(x - nx * w).toFixed(1)} ${(y - ny * w).toFixed(1)}`);
  }
  return `M${top.join(" L")} L${bottom.reverse().join(" L")} Z`;
};

const BOUGH_BODY = boughBody((t) => 26 * (1 - t * 0.8) * (0.9 + 0.12 * Math.sin(t * 22)));

const BaubleEtching = ({ cx, cy, r }: { cx: number; cy: number; r: number }) => (
  <g stroke="hsl(var(--xmas-gold))" strokeWidth="1" strokeLinecap="round" opacity="0.7">
    {[0, 60, 120].map((a) => (
      <g key={a} transform={`rotate(${a} ${cx} ${cy})`}>
        <line x1={cx} y1={cy - r * 0.66} x2={cx} y2={cy + r * 0.66} />
        <line x1={cx} y1={cy - r * 0.38} x2={cx - r * 0.22} y2={cy - r * 0.56} />
        <line x1={cx} y1={cy - r * 0.38} x2={cx + r * 0.22} y2={cy - r * 0.56} />
        <line x1={cx} y1={cy + r * 0.38} x2={cx - r * 0.22} y2={cy + r * 0.56} />
        <line x1={cx} y1={cy + r * 0.38} x2={cx + r * 0.22} y2={cy + r * 0.56} />
      </g>
    ))}
  </g>
);

const PineBranch = ({ id }: { id: string }) => {
  const back = useMemo(
    () => needleLayer(80, 11, 48, 0.5, 1.5, 0.26, 2.9, 1.1, 0.22),
    [],
  );
  const mid = useMemo(
    () => needleLayer(70, 77, 36, 0.46, 1.12, 0.22, 2.2, 0.8, 0.18),
    [],
  );
  const front = useMemo(
    () => needleLayer(58, 313, 25, 0.42, 0.82, 0.18, 1.6, 0.55, 0.14),
    [],
  );

  const snow = useMemo(() => {
    const random = makeRandom(9137);
    return [0.04, 0.13, 0.22, 0.31, 0.4, 0.49, 0.58, 0.67, 0.76, 0.85, 0.93].map((t) => {
      const [x, y] = branchPoint(t);
      const r = 46 - t * 24;
      return {
        x,
        y: y - 16 - t * 7,
        rx: r * (0.85 + random() * 0.4),
        ry: r * 0.78 * (0.8 + random() * 0.5),
      };
    });
  }, []);

  const baubles = useMemo(
    () =>
      [
        { t: 0.26, drop: 150, r: 34 },
        { t: 0.62, drop: 206, r: 21 },
      ].map((b) => {
        const [x, y] = branchPoint(b.t);
        return { x, y, cy: y + b.drop, r: b.r };
      }),
    [],
  );

  return (
    <g>
      {/* Foliage mass */}
      <path d={BOUGH_BODY} fill="hsl(var(--xmas-evergreen-deep))" opacity="0.95" />

      {/* Needle layers: dark back, mid evergreen, light front */}
      <g stroke="hsl(var(--xmas-evergreen-deep))" strokeLinecap="round" fill="none" opacity="0.95">
        {back.map((n, i) => (
          <path key={i} d={n.d} strokeWidth={n.w} />
        ))}
      </g>
      <g stroke="hsl(var(--xmas-evergreen))" strokeLinecap="round" fill="none" opacity="0.95">
        {mid.map((n, i) => (
          <path key={i} d={n.d} strokeWidth={n.w} />
        ))}
      </g>
      <g stroke="hsl(var(--xmas-evergreen-light))" strokeLinecap="round" fill="none" opacity="0.9">
        {front.map((n, i) => (
          <path key={i} d={n.d} strokeWidth={n.w} />
        ))}
      </g>

      {/* Stem */}
      <path d={BRANCH_PATH} stroke="hsl(var(--xmas-evergreen-deep))" strokeWidth="4.6" strokeLinecap="round" fill="none" />

      {/* Snow resting on the bough */}
      <path
        d={BRANCH_PATH}
        stroke="hsl(0 0% 100%)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
        transform="translate(0 -8)"
        filter={`url(#${id}-snow)`}
      />
      <g fill="hsl(0 0% 100%)" filter={`url(#${id}-snow)`} opacity="0.95">
        {snow.map((s, i) => (
          <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} />
        ))}
      </g>
      <g fill="hsl(40 40% 99%)" filter={`url(#${id}-snow-soft)`} opacity="0.8">
        {snow.map((s, i) => (
          <ellipse key={i} cx={s.x + s.rx * 0.35} cy={s.y - s.ry * 0.5} rx={s.rx * 0.5} ry={s.ry * 0.6} />
        ))}
      </g>

      {/* Warm lights caught in the needles */}
      <g filter={`url(#${id}-soft)`}>
        {[0.2, 0.44, 0.68, 0.86].map((t, i) => {
          const [x, y] = branchPoint(t);
          return <circle key={i} cx={x + 6} cy={y + 12 + i * 3} r={5 - i * 0.6} fill="hsl(42 80% 72%)" opacity="0.75" />;
        })}
      </g>

      {/* Hanging pearl baubles */}
      {baubles.map((b, i) => (
        <g key={i}>
          <line
            x1={b.x}
            y1={b.y}
            x2={b.x}
            y2={b.cy - b.r - 10}
            stroke="hsl(var(--xmas-gold))"
            strokeWidth="1.1"
            opacity="0.9"
          />
          <rect
            x={b.x - b.r * 0.22}
            y={b.cy - b.r - 12}
            width={b.r * 0.44}
            height={12}
            rx={3}
            fill={`url(#${id}-cap)`}
          />
          <circle cx={b.x} cy={b.cy} r={b.r} fill={`url(#${id}-pearl)`} />
          <circle cx={b.x} cy={b.cy} r={b.r} fill="none" stroke="hsl(var(--xmas-gold) / 0.4)" strokeWidth="1" />
          <BaubleEtching cx={b.x} cy={b.cy} r={b.r} />
          <ellipse
            cx={b.x - b.r * 0.34}
            cy={b.cy - b.r * 0.38}
            rx={b.r * 0.3}
            ry={b.r * 0.19}
            fill="hsl(0 0% 100%)"
            opacity="0.8"
            filter={`url(#${id}-snow-soft)`}
          />
        </g>
      ))}
    </g>
  );
};

export const ChristmasGarland = () => (
  <div className="xmas-garland" aria-hidden="true">
    {["left", "right"].map((side) => {
      const gid = `xmas-${side}`;
      return (
        <svg key={side} viewBox="0 0 320 340" className={`xmas-garland-${side}`} fill="none">
          <defs>
            <radialGradient id={`${gid}-pearl`} cx="34%" cy="27%" r="82%">
              <stop offset="0%" stopColor="hsl(40 55% 99%)" />
              <stop offset="42%" stopColor="hsl(40 38% 94%)" />
              <stop offset="76%" stopColor="hsl(38 28% 86%)" />
              <stop offset="100%" stopColor="hsl(36 24% 73%)" />
            </radialGradient>
            <linearGradient id={`${gid}-cap`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(44 66% 80%)" />
              <stop offset="52%" stopColor="hsl(40 56% 58%)" />
              <stop offset="100%" stopColor="hsl(36 46% 42%)" />
            </linearGradient>
            <filter id={`${gid}-snow`} x="-70%" y="-70%" width="240%" height="240%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
            <filter id={`${gid}-snow-soft`} x="-70%" y="-70%" width="240%" height="240%">
              <feGaussianBlur stdDeviation="2.4" />
            </filter>
            <filter id={`${gid}-soft`} x="-90%" y="-90%" width="280%" height="280%">
              <feGaussianBlur stdDeviation="4" />
            </filter>
          </defs>
          <PineBranch id={gid} />
        </svg>
      );
    })}
  </div>
);

export const FestiveAmbience = () => {
  const { on, theme } = useFestive();
  const reducedMotion = useReducedMotion();
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => ({
    left: i % 2 === 0 ? Math.random() * 22 : 78 + Math.random() * 22, size: 12 + Math.random() * 10, dur: 18 + Math.random() * 10,
    delay: -Math.random() * 20, drift: (Math.random() - 0.5) * 160, kind: i % 3,
  })), []);
  if (!on) return null;
  const christmas = theme === "christmas";
  return (
    <div className={`festive-ambience pointer-events-none fixed inset-0 z-[40] overflow-hidden ${christmas ? "xmas-ambience" : ""}`} aria-hidden>
      {!reducedMotion && items.map((p, i) => (
        <motion.div key={i} className="absolute top-0" style={{ left: `${p.left}%`, width: p.size, height: p.size, opacity: 0.6 }}
          initial={{ y: "-10vh" }}
          animate={{ y: "110vh", x: [0, p.drift, 0], rotate: [0, 360] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "linear" }}>
          {christmas ? <Snowflake /> : <Petal kind={p.kind} />}
        </motion.div>
      ))}
    </div>
  );
};
