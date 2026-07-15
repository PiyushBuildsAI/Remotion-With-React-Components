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
  ArrowRight,
  Brain,
  CalendarCheck,
  ChatCircleDots,
  CheckCircle,
  Clock,
  Database,
  HandWaving,
  InstagramLogo,
  Lightning,
  LinkSimple,
  Sparkle,
  Tag,
  WhatsappLogo,
} from "@phosphor-icons/react";

/* ────────────────────────────────────────────────────────────
   ChatCloserShort — 1080×1920, 30 s @ 60 fps (1800 frames)
   Top 960 px = motion graphics. Bottom 960 px = blank avatar zone.
   All animation via useCurrentFrame() — no CSS / Framer motion.
   ──────────────────────────────────────────────────────────── */

const W = 1080;
const H = 1920;
const GRAPHICS_H = 960;

const C = {
  ink: "#0F172A",
  ig: "#E1306C",
  igLight: "#F56040",
  igPurple: "#833AB4",
  wa: "#25D366",
  waDark: "#128C7E",
  violet: "#7C3AED",
  cyan: "#06B6D4",
  muted: "#64748B",
  line: "#E6EAF3",
  card: "#FFFFFF",
  tint: "#F5F3FF",
  white: "#FFFFFF",
};

const FONT =
  "Geist Variable, system-ui, -apple-system, Segoe UI, sans-serif";
const SHADOW = "0 24px 70px rgba(15,23,42,0.10)";
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const igGrad = (): React.CSSProperties => ({
  backgroundImage: `linear-gradient(135deg, ${C.igPurple}, ${C.ig} 45%, ${C.igLight})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
});

const waGrad = (): React.CSSProperties => ({
  backgroundImage: `linear-gradient(135deg, ${C.waDark}, ${C.wa})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
});

const dualGrad = (): React.CSSProperties => ({
  backgroundImage: `linear-gradient(120deg, ${C.ig}, ${C.violet} 50%, ${C.wa})`,
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
});

type SP = { f: number; start: number; end: number };

function sceneOpacity(lf: number, dur: number, fade = 28) {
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

function rise(f: number, at: number, dist = 46, dur = 28) {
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

/* ── shared UI ───────────────────────────────────────────── */

const Eyebrow: React.FC<{
  children: React.ReactNode;
  bg?: string;
  color?: string;
  style?: React.CSSProperties;
}> = ({ children, bg = C.tint, color = C.violet, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 14,
      padding: "16px 34px",
      borderRadius: 999,
      background: bg,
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
      background: C.card,
      border: `1px solid ${C.line}`,
      boxShadow: SHADOW,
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

/* Instagram / WhatsApp app icons */
const AppIcon: React.FC<{
  type: "ig" | "wa";
  size?: number;
  style?: React.CSSProperties;
}> = ({ type, size = 120, style }) => {
  const isIg = type === "ig";
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.28,
        background: isIg
          ? `linear-gradient(135deg, ${C.igPurple}, ${C.ig} 45%, ${C.igLight})`
          : `linear-gradient(135deg, ${C.waDark}, ${C.wa})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: isIg
          ? "0 20px 50px rgba(225,48,108,0.35)"
          : "0 20px 50px rgba(37,211,102,0.35)",
        ...style,
      }}
    >
      {isIg ? (
        <InstagramLogo size={size * 0.52} color="#fff" weight="fill" />
      ) : (
        <WhatsappLogo size={size * 0.52} color="#fff" weight="fill" />
      )}
    </div>
  );
};

/* chat bubble */
const Bubble: React.FC<{
  text: string;
  color: string;
  align?: "left" | "right";
  style?: React.CSSProperties;
}> = ({ text, color, align = "left", style }) => (
  <div
    style={{
      alignSelf: align === "right" ? "flex-end" : "flex-start",
      maxWidth: "88%",
      padding: "22px 34px",
      borderRadius: align === "right" ? "28px 28px 6px 28px" : "28px 28px 28px 6px",
      background: color,
      color: "#fff",
      fontSize: 44,
      fontWeight: 600,
      lineHeight: 1.2,
      letterSpacing: "-0.01em",
      ...style,
    }}
  >
    {text}
  </div>
);

/* ── Scene 1 — Hook (0–4.5 s) ─────────────────────────────
   "There's a new kind of AI that handles your Instagram
    and WhatsApp chats and closes sales for you."
   ───────────────────────────────────────────────────────── */
const S1: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const igPop = popAt(lf, fps, 20, 12);
  const waPop = popAt(lf, fps, 36, 12);
  const boltPop = popAt(lf, fps, 52, 10);

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow bg="#FFF0F5" color={C.ig}>
          <Sparkle size={34} weight="fill" /> New kind of AI
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "30px 0 50px",
          ...rise(lf, 18),
        }}
      >
        Handles your chats
        <br />
        &amp; <span style={dualGrad()}>closes sales</span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 40,
        }}
      >
        <div style={{ transform: `scale(${igPop})`, opacity: igPop }}>
          <AppIcon type="ig" size={130} />
        </div>
        <div style={{ transform: `scale(${boltPop})`, opacity: boltPop }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.violet}, ${C.cyan})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Lightning size={44} color="#fff" weight="fill" />
          </div>
        </div>
        <div style={{ transform: `scale(${waPop})`, opacity: waPop }}>
          <AppIcon type="wa" size={130} />
        </div>
      </div>
    </SceneShell>
  );
};

/* ── Scene 2 — Books them in (4–9 s) ────────────────────────
   "It talks to your customers on both apps,
    and it actually books them in."
   ───────────────────────────────────────────────────────── */
const S2: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const cardPop = popAt(lf, fps, 40, 12);
  const checkPop = popAt(lf, fps, 70, 10);

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow bg="#ECFDF5" color={C.waDark}>
          <ChatCircleDots size={34} weight="fill" /> Both apps
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "28px 0 44px",
          ...rise(lf, 16),
        }}
      >
        Talks &amp; <span style={waGrad()}>books them in</span>
      </div>
      <div
        style={{
          width: "100%",
          padding: "40px 44px",
          borderRadius: 36,
          background: C.card,
          border: `1px solid ${C.line}`,
          boxShadow: SHADOW,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          transform: `scale(${0.92 + cardPop * 0.08})`,
          opacity: cardPop,
        }}
      >
        <Bubble text="I'd like to book a session" color={C.ig} />
        <Bubble text="Sure! How about Tuesday 2pm?" color={C.wa} align="right" />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            marginTop: 10,
            transform: `scale(${checkPop})`,
            opacity: checkPop,
          }}
        >
          <CheckCircle size={56} color={C.wa} weight="fill" />
          <span
            style={{
              fontSize: 52,
              fontWeight: 700,
              color: C.waDark,
              letterSpacing: "-0.02em",
            }}
          >
            Booked!
          </span>
        </div>
      </div>
    </SceneShell>
  );
};

/* ── Scene 3 — Memory handoff (8.5–17 s) ────────────────────
   "The clever part is the memory. Someone starts chatting
    on Instagram, then moves to WhatsApp, and it picks up
    right where they left off."
   ───────────────────────────────────────────────────────── */
const S3: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const brainPop = popAt(lf, fps, 10, 11);
  const arrowProgress = interpolate(lf, [50, 120], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });
  const waBubblePop = popAt(lf, fps, 130, 12);

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 6)}>
        <Eyebrow bg="#F5F3FF" color={C.violet}>
          <Brain size={34} weight="fill" /> The clever part
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 100,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "26px 0 44px",
          ...rise(lf, 14),
        }}
      >
        Picks up <span style={dualGrad()}>right where</span>
        <br />
        they left off
      </div>

      {/* cross-app memory flow */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 0,
        }}
      >
        {/* IG side */}
        <div
          style={{
            padding: "30px 36px",
            borderRadius: "28px 28px 0 0",
            background: `${C.ig}08`,
            border: `1px solid ${C.ig}30`,
            borderBottom: "none",
            ...rise(lf, 30),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <AppIcon type="ig" size={64} />
            <span style={{ fontSize: 44, fontWeight: 700, color: C.ig }}>Instagram</span>
          </div>
          <Bubble text="Can I reschedule to Friday?" color={C.ig} />
        </div>

        {/* animated bridge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            padding: "20px 0",
            background: C.card,
            borderLeft: `1px solid ${C.ig}30`,
            borderRight: `1px solid ${C.wa}30`,
          }}
        >
          <div
            style={{
              transform: `scale(${brainPop})`,
              opacity: brainPop,
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.violet}, ${C.cyan})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Brain size={38} color="#fff" weight="fill" />
          </div>
          <ArrowRight
            size={44}
            color={C.violet}
            weight="bold"
            style={{
              opacity: arrowProgress,
              transform: `translateX(${interpolate(arrowProgress, [0, 1], [-20, 0])}px)`,
            }}
          />
          <span
            style={{
              fontSize: 40,
              fontWeight: 700,
              color: C.violet,
              opacity: arrowProgress,
            }}
          >
            Memory
          </span>
        </div>

        {/* WA side */}
        <div
          style={{
            padding: "30px 36px",
            borderRadius: "0 0 28px 28px",
            background: `${C.wa}08`,
            border: `1px solid ${C.wa}30`,
            borderTop: "none",
            transform: `scale(${0.94 + waBubblePop * 0.06})`,
            opacity: waBubblePop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
            <AppIcon type="wa" size={64} />
            <span style={{ fontSize: 44, fontWeight: 700, color: C.waDark }}>WhatsApp</span>
          </div>
          <Bubble text="Friday works! Confirming now." color={C.wa} align="right" />
        </div>
      </div>
    </SceneShell>
  );
};

/* ── Scene 4 — Calendar (16.5–20 s) ─────────────────────────
   "It checks your calendar and books the right time."
   ───────────────────────────────────────────────────────── */
const S4: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start);
  const calPop = popAt(lf, fps, 30, 12);
  const slots = ["Mon 10am", "Tue 2pm", "Wed 4pm"];
  const highlight = Math.floor(interpolate(lf, [60, 180], [0, 2.99], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  }));

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow bg="#ECFDF5" color={C.waDark}>
          <Clock size={34} weight="fill" /> Smart scheduling
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 104,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "28px 0 50px",
          ...rise(lf, 16),
        }}
      >
        Checks your calendar
        <br />
        &amp; <span style={waGrad()}>books the right time</span>
      </div>
      <div
        style={{
          width: "100%",
          padding: "40px 44px",
          borderRadius: 36,
          background: C.card,
          border: `1px solid ${C.line}`,
          boxShadow: SHADOW,
          transform: `scale(${0.92 + calPop * 0.08})`,
          opacity: calPop,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 30 }}>
          <CalendarCheck size={56} color={C.wa} weight="fill" />
          <span style={{ fontSize: 50, fontWeight: 700, color: C.ink }}>Your calendar</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {slots.map((slot, i) => {
            const isActive = i === highlight;
            const slotPop = popAt(lf, fps, 40 + i * 18, 12);
            return (
              <div
                key={slot}
                style={{
                  padding: "24px 34px",
                  borderRadius: 20,
                  background: isActive ? `${C.wa}18` : "#F8FAFC",
                  border: isActive ? `2px solid ${C.wa}` : `1px solid ${C.line}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `scale(${slotPop})`,
                  opacity: slotPop,
                }}
              >
                <span
                  style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: isActive ? C.waDark : C.muted,
                  }}
                >
                  {slot}
                </span>
                {isActive && (
                  <CheckCircle size={44} color={C.wa} weight="fill" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </SceneShell>
  );
};

/* ── Scene 5 — Tools (19.5–26 s) ────────────────────────────
   "It can send a price, share a link, update your records,
    or trigger any other tool you connect it to."
   ───────────────────────────────────────────────────────── */
const S5: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const op = sceneOpacity(lf, end - start);
  const tools = [
    { icon: <Tag size={50} weight="fill" />, label: "Send a price", color: C.ig },
    { icon: <LinkSimple size={50} weight="fill" />, label: "Share a link", color: C.violet },
    { icon: <Database size={50} weight="fill" />, label: "Update records", color: C.cyan },
    { icon: <Lightning size={50} weight="fill" />, label: "Trigger any tool", color: C.wa },
  ];

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 8)}>
        <Eyebrow bg="#FFF0F5" color={C.ig}>
          <Lightning size={34} weight="fill" /> Connected tools
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 100,
          fontWeight: 800,
          lineHeight: 1.03,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "26px 0 44px",
          ...rise(lf, 14),
        }}
      >
        Not just messages —
        <br />
        <span style={dualGrad()}>runs the tools</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%" }}>
        {tools.map((t, i) => (
          <FeatureRow key={t.label} {...t} style={rise(lf, 28 + i * 14)} />
        ))}
      </div>
    </SceneShell>
  );
};

/* ── Scene 6 — Full flow CTA (25.5–30 s) ────────────────────
   "So it's not just answering messages. It's running the
    whole conversation across both apps - from the first
    hello to a booked sale."
   ───────────────────────────────────────────────────────── */
const S6: React.FC<SP> = ({ f, start, end }) => {
  const lf = f - start;
  const { fps } = useVideoConfig();
  const op = sceneOpacity(lf, end - start, 36);
  const steps = [
    { icon: <HandWaving size={48} weight="fill" />, label: "First hello", color: C.ig },
    { icon: <ChatCircleDots size={48} weight="fill" />, label: "Full conversation", color: C.violet },
    { icon: <CheckCircle size={48} weight="fill" />, label: "Booked sale", color: C.wa },
  ];
  const finalPop = popAt(lf, fps, 120, 10);

  return (
    <SceneShell opacity={op}>
      <div style={rise(lf, 6)}>
        <Eyebrow bg="#ECFDF5" color={C.waDark}>
          <Sparkle size={34} weight="fill" /> Full journey
        </Eyebrow>
      </div>
      <div
        style={{
          fontSize: 96,
          fontWeight: 800,
          lineHeight: 1.04,
          letterSpacing: "-0.035em",
          color: C.ink,
          margin: "24px 0 40px",
          ...rise(lf, 12),
        }}
      >
        From <span style={igGrad()}>hello</span> to
        <br />
        <span style={waGrad()}>booked sale</span>
      </div>

      {/* journey steps */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          width: "100%",
          marginBottom: 36,
        }}
      >
        {steps.map((step, i) => {
          const stepPop = popAt(lf, fps, 30 + i * 24, 12);
          return (
            <React.Fragment key={step.label}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  transform: `scale(${stepPop})`,
                  opacity: stepPop,
                  flex: "0 0 auto",
                }}
              >
                <div
                  style={{
                    width: 100,
                    height: 100,
                    borderRadius: 28,
                    background: `${step.color}14`,
                    color: step.color,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {step.icon}
                </div>
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: C.ink,
                    letterSpacing: "-0.01em",
                    whiteSpace: "nowrap",
                  }}
                >
                  {step.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight
                  size={36}
                  color={C.muted}
                  weight="bold"
                  style={{
                    margin: "0 12px",
                    marginBottom: 50,
                    opacity: popAt(lf, fps, 50 + i * 24, 12),
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* dual app badges */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 24,
          transform: `scale(${0.9 + finalPop * 0.1})`,
          opacity: finalPop,
        }}
      >
        <AppIcon type="ig" size={90} />
        <span style={{ fontSize: 44, fontWeight: 700, color: C.muted }}>+</span>
        <AppIcon type="wa" size={90} />
      </div>
    </SceneShell>
  );
};

/* ── Background ──────────────────────────────────────────── */
const GraphicsBackground: React.FC<{ f: number }> = ({ f }) => {
  const driftX = Math.sin(f * 0.006) * 100;
  const driftY = Math.cos(f * 0.005) * 70;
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
      {/* IG glow */}
      <div
        style={{
          position: "absolute",
          top: 40 + driftY,
          left: 80 + driftX,
          width: 700,
          height: 700,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(225,48,108,0.10), rgba(225,48,108,0) 70%)",
          filter: "blur(8px)",
        }}
      />
      {/* WA glow */}
      <div
        style={{
          position: "absolute",
          bottom: -100 - driftY,
          right: 60 - driftX,
          width: 680,
          height: 680,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(37,211,102,0.10), rgba(37,211,102,0) 70%)",
          filter: "blur(8px)",
        }}
      />
    </div>
  );
};

/* ── Main ────────────────────────────────────────────────── */
export const ChatCloserShort: React.FC = () => {
  const f = useCurrentFrame();

  const scenes: { s: number; e: number; Comp: React.FC<SP> }[] = [
    { s: 0, e: 270, Comp: S1 },       // 0–4.5 s  hook
    { s: 240, e: 540, Comp: S2 },     // 4–9 s    books them in
    { s: 510, e: 1020, Comp: S3 },    // 8.5–17 s memory handoff
    { s: 990, e: 1200, Comp: S4 },    // 16.5–20 s calendar
    { s: 1170, e: 1560, Comp: S5 },   // 19.5–26 s tools
    { s: 1530, e: 1800, Comp: S6 },   // 25.5–30 s full flow CTA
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

      {/* lower 50% — blank white for avatar overlay */}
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
