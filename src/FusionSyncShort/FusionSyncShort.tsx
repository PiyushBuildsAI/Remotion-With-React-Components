import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import Grid from "@/components/animata/background/grid";
import { GridPattern } from "@/components/magicui/grid-pattern";
import {
  ArrowDown,
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  CalendarDays,
  Check,
  Clock,
  MessageSquareText,
  Phone,
  Scale,
  Settings2,
  Sparkles,
  Stethoscope,
  Waves,
} from "lucide-react";

/* ────────────────────────────────────────────────────────────
   Layout: 1080 x 1920 (9:16). Top 960px = motion graphics.
   Bottom 960px = blank white for a talking-head avatar overlay.
   All motion is driven by useCurrentFrame() (no CSS/Framer motion).
   ──────────────────────────────────────────────────────────── */

const W = 1080;
const H = 1920;
const GRAPHICS_H = 960;

const C = {
  ink: "#0F172A",
  indigo: "#4F46E5",
  violet: "#7C3AED",
  cyan: "#06B6D4",
  muted: "#64748B",
  line: "#E6EAF3",
  cardBg: "#FFFFFF",
  tint: "#EEF0FE",
  white: "#FFFFFF",
};

const FONT =
  "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif";
const SOFT_SHADOW = "0 24px 70px rgba(15,23,42,0.10)";
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const gradText = (deg = 120): React.CSSProperties => ({
  backgroundImage: `linear-gradient(${deg}deg, ${C.indigo}, ${C.violet} 52%, ${C.cyan})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
});

type SP = { f: number; start: number; end: number };

/* fade-in then fade-out opacity for crossfading scenes */
function sceneOpacity(lf: number, dur: number, fade = 14) {
  return Math.min(
    interpolate(lf, [0, fade], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(lf, [dur - fade, dur], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
}

/* rise + fade reveal helper */
function rise(f: number, at: number, dist = 46, dur = 18) {
  const o = interpolate(f, [at, at + dur], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const y = interpolate(f, [at, at + dur], [dist, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  return { opacity: o, transform: `translateY(${y}px)` };
}

function popAt(
  localFrame: number,
  fps: number,
  delay = 0,
  damping = 13,
  mass = 0.7
) {
  return spring({
    frame: localFrame - delay,
    fps,
    config: { damping, mass, stiffness: 130 },
  });
}

/* ── shared pieces ───────────────────────────────────────── */

const Eyebrow: React.FC<{
  children: React.ReactNode;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, color = C.indigo, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "16px 34px",
      borderRadius: 999,
      background: C.tint,
      color,
      fontSize: 38,
      fontWeight: 700,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      lineHeight: 1,
      ...style,
    }}
  >
    {children}
  </div>
);

const FeatureRow: React.FC<{
  icon: React.ReactNode;
  label: string;
  color: string;
  style?: React.CSSProperties;
}> = ({ icon, label, color, style }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 30,
      width: "100%",
      padding: "30px 40px",
      borderRadius: 30,
      background: C.cardBg,
      border: `1px solid ${C.line}`,
      boxShadow: SOFT_SHADOW,
      ...style,
    }}
  >
    <div
      style={{
        flex: "0 0 auto",
        width: 96,
        height: 96,
        borderRadius: 24,
        background: `${color}14`,
        color,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {icon}
    </div>
    <div
      style={{
        fontSize: 54,
        fontWeight: 700,
        color: C.ink,
        letterSpacing: "-0.02em",
        textAlign: "left",
      }}
    >
      {label}
    </div>
  </div>
);

const Chip: React.FC<{
  icon: React.ReactNode;
  label: string;
  color: string;
  style?: React.CSSProperties;
}> = ({ icon, label, color, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 22,
      padding: "26px 44px",
      borderRadius: 999,
      background: C.cardBg,
      border: `2px solid ${color}`,
      boxShadow: SOFT_SHADOW,
      color: C.ink,
      fontSize: 52,
      fontWeight: 700,
      letterSpacing: "-0.01em",
      ...style,
    }}
  >
    <span style={{ color, display: "inline-flex" }}>{icon}</span>
    {label}
  </div>
);

/* expanding phone rings — fully frame-driven */
const RingPulse: React.FC<{ f: number; color?: string; size?: number }> = ({
  f,
  color = C.indigo,
  size = 230,
}) => {
  const rings = [0, 1, 2];
  const period = 60;
  return (
    <div
      style={{
        position: "relative",
        width: size,
        height: size,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {rings.map((k) => {
        const phase = ((f + (k * period) / rings.length) % period) / period;
        const scale = 1 + phase * 1.15;
        const op = (1 - phase) * 0.4;
        return (
          <div
            key={k}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: "50%",
              border: `3px solid ${color}`,
              opacity: op,
              transform: `scale(${scale})`,
            }}
          />
        );
      })}
      <div
        style={{
          width: size * 0.62,
          height: size * 0.62,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${C.indigo}, ${C.violet})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 18px 50px rgba(79,70,229,0.4)",
        }}
      >
        <Phone size={size * 0.3} color="#fff" strokeWidth={2.4} />
      </div>
    </div>
  );
};

/* frame-driven voice waveform bars */
const Waveform: React.FC<{ f: number; color?: string; bars?: number }> = ({
  f,
  color = C.cyan,
  bars = 13,
}) => (
  <div style={{ display: "flex", alignItems: "center", gap: 12, height: 110 }}>
    {Array.from({ length: bars }).map((_, i) => {
      const h =
        34 +
        Math.abs(Math.sin(f * 0.22 + i * 0.7)) * 64 +
        Math.abs(Math.sin(f * 0.11 + i)) * 12;
      return (
        <div
          key={i}
          style={{
            width: 14,
            height: h,
            borderRadius: 8,
            background: color,
            opacity: 0.85,
          }}
        />
      );
    })}
  </div>
);

const SceneShell: React.FC<{
  opacity: number;
  children: React.ReactNode;
}> = ({ opacity, children }) => (
  <AbsoluteFill
    style={{
      height: GRAPHICS_H,
      top: 0,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "0 90px",
      textAlign: "center",
    }}
  >
    {children}
  </AbsoluteFill>
);

/* ── Scene 1 — Hook ──────────────────────────────────────── */
const S1: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const pop = popAt(lf, fps, 6);
  return (
    <SceneShell opacity={op}>
      <div style={{ transform: `scale(${0.85 + pop * 0.15})`, marginBottom: 56 }}>
        <RingPulse f={lf} />
      </div>
      <div style={rise(lf, 14)}>
        <Eyebrow>
          <Sparkles size={34} /> What if…
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 110,
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: "-0.035em",
          color: C.ink,
          marginTop: 34,
          ...rise(lf, 24),
        }}
      >
        You answered
        <br />
        <span style={gradText()}>every call</span>
      </div>
      <div
        style={{
          marginTop: 30,
          fontSize: 50,
          fontWeight: 600,
          color: C.muted,
          ...rise(lf, 40),
        }}
      >
        24/7 — without hiring anyone
      </div>
    </SceneShell>
  );
};

/* ── Scene 2 — Brand ─────────────────────────────────────── */
const S2: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const pop = popAt(lf, fps, 4, 11);
  const rot = interpolate(pop, [0, 1], [-12, 0]);
  return (
    <SceneShell opacity={op}>
      <div
        style={{
          width: 220,
          height: 220,
          borderRadius: 54,
          background: `linear-gradient(135deg, ${C.indigo}, ${C.violet} 55%, ${C.cyan})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 30px 70px rgba(79,70,229,0.35)",
          transform: `scale(${pop}) rotate(${rot}deg)`,
          marginBottom: 50,
        }}
      >
        <Waves size={120} color="#fff" strokeWidth={2.4} />
      </div>
      <div style={rise(lf, 16)}>
        <Eyebrow>That&apos;s what we build</Eyebrow>
      </div>
      <div
        style={{
          fontSize: 132,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          marginTop: 28,
          ...gradText(110),
          ...rise(lf, 22),
        }}
      >
        FusionSync
      </div>
      <div
        style={{
          marginTop: 18,
          fontSize: 52,
          fontWeight: 600,
          color: C.muted,
          ...rise(lf, 38),
        }}
      >
        Your AI receptionist
      </div>
    </SceneShell>
  );
};

/* ── Scene 3 — Picks up / talks like a person ────────────── */
const S3: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const cardPop = popAt(lf, fps, 22, 13);
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 10)}>
        <Eyebrow color={C.cyan}>
          <Clock size={34} /> Around the clock
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          marginTop: 30,
          ...rise(lf, 18),
        }}
      >
        Picks up &amp; talks
        <br />
        like a <span style={gradText()}>real person</span>
      </div>
      <div
        style={{
          marginTop: 56,
          width: "100%",
          padding: "44px 48px",
          borderRadius: 36,
          background: C.cardBg,
          border: `1px solid ${C.line}`,
          boxShadow: SOFT_SHADOW,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
          transform: `scale(${0.9 + cardPop * 0.1})`,
          opacity: cardPop,
        }}
      >
        <div
          style={{
            width: 120,
            height: 120,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.indigo}, ${C.cyan})`,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 44,
            fontWeight: 800,
            flex: "0 0 auto",
          }}
        >
          AI
        </div>
        <Waveform f={lf} />
      </div>
    </SceneShell>
  );
};

/* ── Scene 4 — Answers questions & books ─────────────────── */
const S4: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const op = sceneOpacity(lf, end - start);
  const rows = [
    { icon: <MessageSquareText size={50} strokeWidth={2.4} />, label: "Answers their questions", color: C.indigo },
    { icon: <CalendarCheck size={50} strokeWidth={2.4} />, label: "Books appointments", color: C.violet },
    { icon: <CalendarDays size={50} strokeWidth={2.4} />, label: "Straight into your calendar", color: C.cyan },
  ];
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow color={C.violet}>On every call</Eyebrow>
      </div>
      <div
        style={{
          fontSize: 100,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "28px 0 52px",
          ...rise(lf, 14),
        }}
      >
        It <span style={gradText()}>answers</span> &amp; books
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
        {rows.map((r, i) => (
          <FeatureRow key={r.label} {...r} style={rise(lf, 30 + i * 16)} />
        ))}
      </div>
    </SceneShell>
  );
};

/* ── Scene 5 — Tuned to your business ────────────────────── */
const S5: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const chips = [
    { icon: <Settings2 size={44} strokeWidth={2.4} />, label: "Your services", color: C.indigo },
    { icon: <BadgeCheck size={44} strokeWidth={2.4} />, label: "Your prices", color: C.violet },
    { icon: <MessageSquareText size={44} strokeWidth={2.4} />, label: "Your FAQs", color: C.cyan },
  ];
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow>Built around you</Eyebrow>
      </div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "30px 0 54px",
          ...rise(lf, 14),
        }}
      >
        Tuned to <span style={gradText()}>your</span>
        <br />
        business
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        {chips.map((c, i) => {
          const pop = popAt(lf, fps, 30 + i * 14, 12);
          return (
            <div key={c.label} style={{ transform: `scale(${pop})`, opacity: pop }}>
              <Chip {...c} />
            </div>
          );
        })}
      </div>
    </SceneShell>
  );
};

/* ── Scene 6 — Done for you ───────────────────────────────── */
const S6: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const checkPop = popAt(lf, fps, 26, 10);
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow color={C.cyan}>Done for you</Eyebrow>
      </div>
      <div
        style={{
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "30px 0 50px",
          ...rise(lf, 14),
        }}
      >
        You don&apos;t touch
        <br />
        <span style={gradText()}>the tech</span>
      </div>
      <div
        style={{
          width: "100%",
          padding: "46px 48px",
          borderRadius: 36,
          background: C.cardBg,
          border: `1px solid ${C.line}`,
          boxShadow: SOFT_SHADOW,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 34,
          ...rise(lf, 24),
        }}
      >
        <div
          style={{
            width: 110,
            height: 110,
            borderRadius: "50%",
            background: `linear-gradient(135deg, ${C.indigo}, ${C.cyan})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: "0 0 auto",
            transform: `scale(${checkPop})`,
          }}
        >
          <Check size={60} color="#fff" strokeWidth={3} />
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: C.ink,
            letterSpacing: "-0.02em",
            textAlign: "left",
          }}
        >
          We handle the
          <br />
          whole setup
        </div>
      </div>
    </SceneShell>
  );
};

/* ── Scene 7 — Social proof ──────────────────────────────── */
const S7: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const op = sceneOpacity(lf, end - start);
  const rows = [
    { icon: <Stethoscope size={50} strokeWidth={2.4} />, label: "Dentists", color: C.indigo },
    { icon: <Scale size={50} strokeWidth={2.4} />, label: "Law firms", color: C.violet },
    { icon: <Briefcase size={50} strokeWidth={2.4} />, label: "Agencies", color: C.cyan },
  ];
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow color={C.violet}>Already live</Eyebrow>
      </div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "28px 0 52px",
          ...rise(lf, 14),
        }}
      >
        Already <span style={gradText()}>answering</span> for
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 28, width: "100%" }}>
        {rows.map((r, i) => (
          <FeatureRow key={r.label} {...r} style={rise(lf, 30 + i * 16)} />
        ))}
      </div>
    </SceneShell>
  );
};

/* ── Scene 8 — CTA ───────────────────────────────────────── */
const S8: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const urlPop = popAt(lf, fps, 24, 11);
  const arrowY = Math.sin(lf * 0.18) * 12;
  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow color={C.cyan}>
          <Sparkles size={34} /> Free demo
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 116,
          fontWeight: 800,
          lineHeight: 1.02,
          letterSpacing: "-0.04em",
          color: C.ink,
          margin: "30px 0 52px",
          ...rise(lf, 14),
        }}
      >
        Book a free
        <br />
        <span style={gradText()}>demo today</span>
      </div>
      <div
        style={{
          padding: "34px 64px",
          borderRadius: 999,
          background: `linear-gradient(135deg, ${C.indigo}, ${C.violet} 55%, ${C.cyan})`,
          color: "#fff",
          fontSize: 72,
          fontWeight: 800,
          letterSpacing: "-0.01em",
          boxShadow: "0 26px 60px rgba(79,70,229,0.4)",
          transform: `scale(${0.9 + urlPop * 0.1})`,
          opacity: urlPop,
        }}
      >
        fusionsync.ai
      </div>
      <div
        style={{
          marginTop: 44,
          display: "flex",
          alignItems: "center",
          gap: 18,
          fontSize: 48,
          fontWeight: 600,
          color: C.muted,
          ...rise(lf, 40),
        }}
      >
        Everything&apos;s in the description
        <ArrowDown size={48} color={C.muted} style={{ transform: `translateY(${arrowY}px)` }} />
      </div>
    </SceneShell>
  );
};

/* ── Background for the graphics area ─────────────────────── */
const GraphicsBackground: React.FC<{ f: number }> = ({ f }) => {
  const driftX = Math.sin(f * 0.012) * 120;
  const driftY = Math.cos(f * 0.01) * 80;
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: W,
        height: GRAPHICS_H,
        overflow: "hidden",
        background: C.white,
      }}
    >
      <Grid
        color="#F1F4FB"
        size={45}
        style={{ width: W, height: GRAPHICS_H, backgroundColor: C.white }}
      >
        <div style={{ width: W, height: GRAPHICS_H }} />
      </Grid>
      <GridPattern
        width={180}
        height={180}
        x={-1}
        y={-1}
        style={{ stroke: "#E2E8F5", opacity: 0.9 }}
      />
      {/* soft drifting brand glow */}
      <div
        style={{
          position: "absolute",
          top: 60 + driftY,
          left: 120 + driftX,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,58,237,0.12), rgba(124,58,237,0) 70%)",
          filter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -120 - driftY,
          right: 40 - driftX,
          width: 720,
          height: 720,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(6,182,212,0.12), rgba(6,182,212,0) 70%)",
          filter: "blur(8px)",
        }}
      />
    </div>
  );
};

/* ── Main composition ────────────────────────────────────── */
export const FusionSyncShort: React.FC = () => {
  const f = useCurrentFrame();

  const scenes: { s: number; e: number; Comp: React.FC<SP> }[] = [
    { s: 0, e: 150, Comp: S1 },
    { s: 136, e: 256, Comp: S2 },
    { s: 242, e: 412, Comp: S3 },
    { s: 398, e: 560, Comp: S4 },
    { s: 546, e: 716, Comp: S5 },
    { s: 702, e: 852, Comp: S6 },
    { s: 838, e: 988, Comp: S7 },
    { s: 974, e: 1170, Comp: S8 },
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: C.white,
        width: W,
        height: H,
        fontFamily: FONT,
      }}
    >
      <GraphicsBackground f={f} />

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: W,
          height: GRAPHICS_H,
          overflow: "hidden",
        }}
      >
        {scenes.map(({ s, e, Comp }) =>
          f >= s && f < e ? <Comp key={s} f={f} start={s} end={e} /> : null
        )}
      </div>

      {/* lower 50% — intentionally blank white for the avatar overlay */}
      <div
        style={{
          position: "absolute",
          top: GRAPHICS_H,
          left: 0,
          width: W,
          height: H - GRAPHICS_H,
          backgroundColor: C.white,
        }}
      />
    </AbsoluteFill>
  );
};
