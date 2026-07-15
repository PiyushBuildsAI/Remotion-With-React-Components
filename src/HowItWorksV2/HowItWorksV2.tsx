import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
} from "remotion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import DoubleUnderline from "@/components/animata/text/double-underline";
import MirrorText from "@/components/animata/text/mirror-text";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { Iphone } from "@/components/magicui/iphone";

const W = 540;
const UPPER_H = 480;

const C = {
  primary: "#6366f1",
  accent: "#22c55e",
  warning: "#f59e0b",
  g200: "#e9ecef",
  g600: "#6b7280",
  g800: "#1f2937",
  white: "#ffffff",
};

type SP = { f: number; inF: number; outF: number };

function sOp(f: number, inF: number, outF: number, fade = 15) {
  return Math.min(
    interpolate(f, [inF, inF + fade], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(f, [outF - fade, outF], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );
}

const box: React.CSSProperties = {
  width: W, height: 960, backgroundColor: C.white,
  overflow: "hidden", fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif",
};
const upper: React.CSSProperties = {
  width: W, height: UPPER_H, position: "absolute" as const, top: 0, left: 0, overflow: "hidden",
};
const lower: React.CSSProperties = {
  width: W, height: 480, position: "absolute" as const,
  top: UPPER_H, left: 0, backgroundColor: C.white,
};
const Row: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 14, ...style }}>{children}</div>
);

/* ── Scene 1 ── */
function S1({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const tOp = interpolate(f, [inF + 8, inF + 35], [0, 1], { extrapolateLeft: "clamp" });
  const tS = spring({ frame: f - inF - 15, fps: 30, config: { damping: 10, mass: 0.6 } });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ textAlign: "center", opacity: tOp, transform: `scale(${tS})`, padding: "0 24px" }}>
          <Badge style={{ fontSize: 14, padding: "6px 24px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 20 }}>
            HOW IT WORKS
          </Badge>
          <div
            style={{
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.15,
              background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              letterSpacing: "-0.03em",
              marginBottom: 8,
            }}
          >
            AI Receptionist
          </div>
          <DoubleUnderline>
            <span style={{ fontSize: 24, fontWeight: 500, color: C.g600 }}>in your business</span>
          </DoubleUnderline>
          <Separator style={{ margin: "24px auto 20px", width: 120, background: C.g200 }} />
          <Row style={{ justifyContent: "center", gap: 16 }}>
            {["📞", "🤖", "📅"].map((e, i) => (
              <Avatar key={i} size="lg">
                <AvatarFallback style={{ background: C.primary, color: C.white, fontSize: 24, width: 48, height: 48, borderRadius: "50%" }}>{e}</AvatarFallback>
              </Avatar>
            ))}
          </Row>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 2 [curious] ── */
function S2({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const rOp = interpolate(f, [inF + 10, inF + 30], [0, 1], { extrapolateLeft: "clamp" });
  const pS = spring({ frame: f - inF - 40, fps: 30, config: { damping: 10, mass: 0.6 } });
  const pOp = interpolate(f, [inF + 40, inF + 55], [0, 1], { extrapolateLeft: "clamp" });
  const tOp = interpolate(f, [inF + 85, inF + 105], [0, 1], { extrapolateLeft: "clamp" });
  const tS = spring({ frame: f - inF - 90, fps: 30, config: { damping: 12, mass: 0.5 } });
  const circVal = interpolate(f, [inF + 10, inF + 120], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 45, left: 30, right: 30 }}>
        <div style={{ opacity: rOp, textAlign: "center" }}>
          <Badge style={{ fontSize: 12, padding: "4px 16px", height: "auto", background: C.warning, color: C.white, border: "none", marginBottom: 10 }}>
            [curious]
          </Badge>
          <div style={{ fontSize: 52, marginBottom: 6 }}>📞</div>
          <Card size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: 16 }}>
            <CardContent style={{ padding: "16px 22px", textAlign: "center" }}>
              <div style={{ fontSize: 26, fontWeight: 700, color: C.g800, marginBottom: 6 }}>Someone calls</div>
              <Badge variant="destructive" style={{ fontSize: 15, padding: "4px 18px", height: "auto", border: "none" }}>Ringing...</Badge>
            </CardContent>
          </Card>
        </div>
        <div style={{ textAlign: "center", opacity: pOp, transform: `scale(${pS})` }}>
          <Card size="sm" style={{ border: `3px solid ${C.accent}`, background: C.white, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <CardContent style={{ padding: "16px 22px" }}>
              <Row style={{ justifyContent: "center", marginBottom: 8 }}>
                <Avatar size="lg"><AvatarFallback style={{ background: C.accent, color: C.white, fontSize: 22, width: 52, height: 52, borderRadius: "50%" }}>AI</AvatarFallback></Avatar>
                <div style={{ fontSize: 34 }}>→</div>
                <div style={{ fontSize: 44 }}>💬</div>
              </Row>
              <div style={{ fontSize: 24, fontWeight: 700, color: C.accent }}>AI Picks Up</div>
            </CardContent>
          </Card>
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, opacity: tOp, transform: `scale(${tS})` }}>
          <div style={{ width: 70, height: 70 }}>
            <AnimatedCircularProgressBar value={circVal} gaugePrimaryColor={C.accent} gaugeSecondaryColor="#e5e7eb" className="size-[70px] text-[10px]" />
          </div>
          <Badge variant="secondary" style={{ fontSize: 16, padding: "6px 24px", height: "auto" }}>
            Talks like a real person
          </Badge>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 3 ── */
function S3({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const items = [
    { icon: "👂", title: "Listens", desc: "What they want" },
    { icon: "💬", title: "Answers", desc: "Hours · Prices · Location" },
    { icon: "📅", title: "Checks", desc: "Calendar for open time" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 40, left: 30, right: 30 }}>
        <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 18, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
          AI UNDERSTANDS
        </Badge>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, i) => {
            const d = inF + 18 + i * 20;
            const io = interpolate(f, [d, d + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const iy = interpolate(f, [d, d + 16], [35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const is = spring({ frame: f - d, fps: 30, config: { damping: 14, mass: 0.5 } });
            return (
              <Card key={item.title} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `translateY(${iy}px) scale(${is})` }}>
                <CardContent style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                  <Avatar size="lg"><AvatarFallback style={{ background: `${C.primary}12`, color: C.primary, fontSize: 24, width: 52, height: 52, borderRadius: "50%" }}>{item.icon}</AvatarFallback></Avatar>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 26, fontWeight: 700, color: C.g800 }}>{item.title}</div>
                    <div style={{ fontSize: 18, fontWeight: 500, color: C.g600, marginTop: 2 }}>{item.desc}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 4 ── */
function S4({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const steps = [
    { icon: "✅", label: "Books appointment", color: C.primary },
    { icon: "💾", label: "Saves name & number", color: C.accent },
    { icon: "📱", label: "Texts confirmation", color: C.warning },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 35, left: 30, right: 30 }}>
        <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.accent, color: C.white, border: "none", marginBottom: 16, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
          AUTO ACTION
        </Badge>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {steps.map((step, i) => {
            const d = inF + 18 + i * 18;
            const io = interpolate(f, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const ix = interpolate(f, [d, d + 14], [-35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const is = spring({ frame: f - d, fps: 30, config: { damping: 12, mass: 0.5 } });
            return (
              <Card key={step.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `translateX(${ix}px) scale(${is})` }}>
                <CardContent style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 14 }}>
                  <Avatar size="lg"><AvatarFallback style={{ background: `${step.color}15`, color: step.color, fontSize: 26, width: 52, height: 52, borderRadius: "50%" }}>{step.icon}</AvatarFallback></Avatar>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: C.g800 }}>{step.label}</div>
                  </div>
                  <Switch size="default" defaultChecked />
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div style={{ marginTop: 14, padding: "14px 20px", background: `linear-gradient(135deg, ${C.primary}10, ${C.accent}10)`, borderRadius: 16, textAlign: "center" }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: C.g800 }}>Confirmation sent ✅</div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 5 ── */
function S5({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const actions = [
    { icon: "🔄", label: "Reschedule", desc: "Change existing bookings" },
    { icon: "🔔", label: "Send reminders", desc: "No more no-shows" },
    { icon: "📨", label: "Follow up", desc: "With those who didn't book" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 25, left: 30, right: 30 }}>
        <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.warning, color: C.white, border: "none", marginBottom: 12, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
          SMART FOLLOW-UP
        </Badge>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
          <Iphone
            style={{ width: 90, height: "auto" }}
            className="[&_[data-part=screen]]:bg-gradient-to-b [&_[data-part=screen]]:from-[#6366f110] [&_[data-part=screen]]:to-[#22c55e10]"
          />
        </div>
        {actions.map((act, i) => {
          const d = inF + 18 + i * 18;
          const io = interpolate(f, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const iy = interpolate(f, [d, d + 14], [25, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const is = spring({ frame: f - d, fps: 30, config: { damping: 14, mass: 0.5 } });
          return (
            <Card key={act.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `translateY(${iy}px) scale(${is})`, marginBottom: 8 }}>
              <CardContent style={{ padding: "12px 18px", display: "flex", alignItems: "center", gap: 14 }}>
                <Avatar size="lg"><AvatarFallback style={{ background: `${C.primary}12`, color: C.primary, fontSize: 22, width: 48, height: 48, borderRadius: "50%" }}>{act.icon}</AvatarFallback></Avatar>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: C.g800 }}>{act.label}</div>
                  {act.desc && <div style={{ fontSize: 16, color: C.g600, marginTop: 2 }}>{act.desc}</div>}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 6 ── */
function S6({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const hS = spring({ frame: f - inF - 15, fps: 30, config: { damping: 12, mass: 0.5 } });
  const hOp = interpolate(f, [inF + 15, inF + 35], [0, 1], { extrapolateLeft: "clamp" });
  const pS = spring({ frame: f - inF - 60, fps: 30, config: { damping: 12, mass: 0.5 } });
  const pOp = interpolate(f, [inF + 60, inF + 80], [0, 1], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 55, left: 30, right: 30 }}>
        <div style={{ textAlign: "center", opacity: hOp, transform: `scale(${hS})` }}>
          <Card size="sm" style={{ border: "none", background: `${C.warning}08`, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <CardContent style={{ padding: "22px 28px" }}>
              <div style={{ fontSize: 44, marginBottom: 8 }}>🔄</div>
              <div style={{ fontSize: 26, fontWeight: 700, color: C.g800 }}>Can't handle?</div>
              <Badge variant="outline" style={{ fontSize: 15, padding: "4px 18px", height: "auto", marginTop: 10 }}>
                Passes to your team
              </Badge>
            </CardContent>
          </Card>
        </div>
        <div style={{ marginTop: 22, textAlign: "center", opacity: pOp, transform: `scale(${pS})` }}>
          <Card size="sm" style={{ border: `3px solid ${C.primary}`, background: C.white, boxShadow: "0 4px 24px rgba(99,102,241,0.12)" }}>
            <CardContent style={{ padding: "18px 24px" }}>
              <Row style={{ justifyContent: "center", gap: 20 }}>
                <Avatar size="lg"><AvatarFallback style={{ background: C.accent, color: C.white, fontSize: 22, width: 52, height: 52, borderRadius: "50%" }}>AI</AvatarFallback></Avatar>
                <div style={{ fontSize: 36 }}>→</div>
                <Avatar size="lg"><AvatarFallback style={{ background: C.primary, color: C.white, fontSize: 20, width: 52, height: 52, borderRadius: "50%" }}>👤</AvatarFallback></Avatar>
              </Row>
              <div style={{ fontSize: 24, fontWeight: 700, color: C.primary, marginTop: 10 }}>Passed to you</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 7 [excited] ── */
function S7({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  const items = [
    { icon: "🏢", label: "You're busy" },
    { icon: "🔒", label: "You're closed" },
    { icon: "🌙", label: "Middle of night" },
  ];
  const circVal = interpolate(f, [inF + 100, inF + 140], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: 25, left: 30, right: 30, textAlign: "center" }}>
        <Badge style={{ fontSize: 14, padding: "6px 24px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 6 }}>
          [excited]
        </Badge>
        <MirrorText
          text="Always On"
          className="text-3xl font-extrabold uppercase tracking-wide text-[#6366f1]"
          direction="up"
          containerClassName="p-2 mx-auto"
        />
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map((item, i) => {
            const d = inF + 18 + i * 18;
            const io = interpolate(f, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const is = spring({ frame: f - d, fps: 30, config: { damping: 14, mass: 0.5 } });
            const highlight = i === 2 ? { border: `3px solid ${C.primary}`, boxShadow: "0 4px 24px rgba(99,102,241,0.15)" } as React.CSSProperties : {};
            return (
              <Card key={item.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `scale(${is})`, ...highlight }}>
                <CardContent style={{ padding: "14px 20px", display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
                  <div style={{ fontSize: 30 }}>{item.icon}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: C.g800 }}>{item.label}</div>
                  <Switch size="default" defaultChecked />
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <div style={{ width: 60, height: 60 }}>
            <AnimatedCircularProgressBar value={circVal} gaugePrimaryColor={C.primary} gaugeSecondaryColor="#e5e7eb" className="size-[60px] text-[9px]" />
          </div>
          <Badge variant="secondary" style={{ fontSize: 14, padding: "5px 18px", height: "auto" }}>
            Every call. Every time.
          </Badge>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Outro ── */
function Outro({ f, inF, outF }: SP) {
  const op = sOp(f, inF, outF);
  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, backgroundColor: C.white, opacity: op }}>
      <div style={{ position: "absolute", top: "50%", left: 30, right: 30, transform: "translateY(-50%)", textAlign: "center" }}>
        <div
          style={{
            fontSize: 38,
            fontWeight: 800,
            lineHeight: 1.15,
            background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            letterSpacing: "-0.03em",
            marginBottom: 14,
          }}
        >
          AI Receptionist
        </div>
        <Badge style={{ fontSize: 15, padding: "8px 28px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 18 }}>
          Never misses a call — ever
        </Badge>
        <Separator style={{ margin: "0 auto 18px", width: 100, background: C.g200 }} />
        <MirrorText text="Every call. Every time." className="text-lg font-bold text-[#6b7280]" direction="up" containerClassName="p-1 mx-auto" />
      </div>
    </AbsoluteFill>
  );
}

/* ── Main ── */
export const HowItWorksV2: React.FC = () => {
  const f = useCurrentFrame();
  const scenes: { start: number; end: number; Comp: React.FC<SP> }[] = [
    { start: 0, end: 95, Comp: S1 },
    { start: 90, end: 245, Comp: S2 },
    { start: 240, end: 395, Comp: S3 },
    { start: 390, end: 515, Comp: S4 },
    { start: 510, end: 665, Comp: S5 },
    { start: 660, end: 785, Comp: S6 },
    { start: 780, end: 935, Comp: S7 },
    { start: 930, end: 1080, Comp: Outro },
  ];

  return (
    <AbsoluteFill style={box}>
      <div style={upper}>
        {scenes.map(({ start, end, Comp }) => (
          f < end + 20 && f >= start
            ? <Comp key={`${start}`} f={f} inF={start} outF={end} />
            : null
        ))}
      </div>
      <div style={lower} />
    </AbsoluteFill>
  );
};
