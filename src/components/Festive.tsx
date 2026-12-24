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
const BRANCH_P0: Pt = [0, 12];
const BRANCH_P1: Pt = [110, 44];
const BRANCH_P2: Pt = [248, 168];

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

const needleLayer = (
  count: number,
  len: (t: number) => number,
  spread: (t: number) => number,
  width: (t: number) => number,
) => {
  const out: { x1: number; y1: number; x2: number; y2: number; w: number }[] = [];
  for (let i = 0; i < count; i++) {
    const t = 0.03 + (i / (count - 1)) * 0.95;
    const [x, y] = branchPoint(t);
    const a = branchAngle(t);
    const l = len(t);
    const s = spread(t);
    for (const side of [-1, 1]) {
      const ang = a + side * s;
      out.push({ x1: x, y1: y, x2: x + Math.cos(ang) * l, y2: y + Math.sin(ang) * l, w: width(t) });
    }
  }
  return out;
};

const PineBranch = ({ id }: { id: string }) => {
  const needles = useMemo(
    () => [
      ...needleLayer(30, (t) => 60 * (1 - t * 0.6), (t) => 1.15 - t * 0.25, (t) => 2.1 - t * 0.8),
      ...needleLayer(26, (t) => 30 * (1 - t * 0.5), (t) => 0.55 - t * 0.15, (t) => 1.5 - t * 0.5),
    ],
    [],
  );

  const snow = useMemo(
    () =>
      [0.1, 0.26, 0.42, 0.58, 0.74, 0.88].map((t) => {
        const [x, y] = branchPoint(t);
        return { x, y: y - 9, rx: 34 - t * 14, ry: 12 - t * 4.5 };
      }),
    [],
  );

  const baubles = useMemo(
    () =>
      [
        { t: 0.3, drop: 118, r: 30 },
        { t: 0.7, drop: 180, r: 21 },
      ].map((b) => {
        const [x, y] = branchPoint(b.t);
        return { x, y, cy: y + b.drop, r: b.r };
      }),
    [],
  );

  return (
    <g>
      <path
        d={`M${BRANCH_P0[0]} ${BRANCH_P0[1]} Q${BRANCH_P1[0]} ${BRANCH_P1[1]} ${BRANCH_P2[0]} ${BRANCH_P2[1]}`}
        stroke="hsl(var(--xmas-evergreen))"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
      <g stroke="hsl(var(--xmas-evergreen))" strokeLinecap="round">
        {needles.map((n, i) => (
          <line key={i} x1={n.x1} y1={n.y1} x2={n.x2} y2={n.y2} strokeWidth={n.w} opacity={0.88} />
        ))}
      </g>
      <g fill="hsl(0 0% 100%)" filter={`url(#${id}-soft)`} opacity="0.95">
        {snow.map((s, i) => (
          <ellipse key={i} cx={s.x} cy={s.y} rx={s.rx} ry={s.ry} />
        ))}
      </g>
      {baubles.map((b, i) => (
        <g key={i}>
          <line x1={b.x} y1={b.y} x2={b.x} y2={b.cy - b.r} stroke="hsl(var(--xmas-gold))" strokeWidth="1" opacity="0.85" />
          <rect x={b.x - b.r * 0.2} y={b.cy - b.r - 8} width={b.r * 0.4} height={9} rx="2" fill="hsl(var(--xmas-gold))" />
          <circle cx={b.x} cy={b.cy} r={b.r} fill={`url(#${id}-pearl)`} stroke="hsl(var(--xmas-gold) / 0.55)" strokeWidth="1.2" />
          <g stroke="hsl(var(--xmas-gold))" strokeWidth="1" strokeLinecap="round" opacity="0.8">
            {[0, 60, 120].map((a) => (
              <g key={a} transform={`rotate(${a} ${b.x} ${b.cy})`}>
                <line x1={b.x} y1={b.cy - b.r * 0.68} x2={b.x} y2={b.cy + b.r * 0.68} />
                <line x1={b.x} y1={b.cy - b.r * 0.4} x2={b.x - b.r * 0.24} y2={b.cy - b.r * 0.6} />
                <line x1={b.x} y1={b.cy - b.r * 0.4} x2={b.x + b.r * 0.24} y2={b.cy - b.r * 0.6} />
                <line x1={b.x} y1={b.cy + b.r * 0.4} x2={b.x - b.r * 0.24} y2={b.cy + b.r * 0.6} />
                <line x1={b.x} y1={b.cy + b.r * 0.4} x2={b.x + b.r * 0.24} y2={b.cy + b.r * 0.6} />
              </g>
            ))}
          </g>
        </g>
      ))}
    </g>
  );
};

export const ChristmasGarland = () => (
  <div className="xmas-garland" aria-hidden="true">
    {["left", "right"].map((side) => (
      <svg key={side} viewBox="0 0 320 340" className={`xmas-garland-${side}`} fill="none">
        <defs>
          <radialGradient id={`xmas-pearl-${side}`} cx="34%" cy="28%" r="78%">
            <stop offset="0%" stopColor="hsl(40 45% 99%)" />
            <stop offset="55%" stopColor="hsl(40 28% 92%)" />
            <stop offset="100%" stopColor="hsl(38 22% 80%)" />
          </radialGradient>
          <filter id={`xmas-soft-${side}`} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <PineBranch id={`xmas-${side}`} />
      </svg>
    ))}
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
