import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import DiagonalLines from "@/components/animata/background/diagonal-lines";
import GridBgAnimata from "@/components/animata/background/grid";
import { GridPattern } from "@/components/magicui/grid-pattern";

const W = 540;
const UPPER_H = 480;

const C = {
  primary: "#6366f1",
  primaryLight: "#818cf8",
  accent: "#22c55e",
  warning: "#f59e0b",
  destructive: "#ef4444",
  pink: "#ec4899",
  g100: "#f8f9fa",
  g200: "#e9ecef",
  g600: "#6b7280",
  g800: "#1f2937",
  white: "#ffffff",
};

type SP = { f: number; inF: number; outF: number };

function sceneOp(f: number, inF: number, outF: number, fade = 15) {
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

function Row({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return <div style={{ display: "flex", alignItems: "center", gap: 14, ...style }}>{children}</div>;
}

/* ── Scene 1 ── */
function Scene1({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const tOp = interpolate(f, [inF + 8, inF + 35], [0, 1], { extrapolateLeft: "clamp" });
  const tS = spring({ frame: f - inF - 15, fps: 30, config: { damping: 10, mass: 0.6 } });
  const bOp = interpolate(f, [inF + 50, inF + 72], [0, 1], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <DiagonalLines color="#e5e7eb" spacing={24}>
        <div style={{ width: W, height: UPPER_H, display: "flex", alignItems: "center", justifyContent: "center" }}>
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
                marginBottom: 12,
              }}
            >
              AI Receptionist
            </div>
            <div style={{ fontSize: 24, fontWeight: 500, color: C.g600, lineHeight: 1.4 }}>in your business</div>
            {bOp > 0 && (
              <div style={{ marginTop: 32, opacity: bOp }}>
                <Separator style={{ marginBottom: 20, background: C.g200 }} />
                <Row style={{ justifyContent: "center", gap: 16 }}>
                  <Avatar size="lg"><AvatarFallback style={{ background: C.primary, color: C.white, fontSize: 24, width: 48, height: 48, borderRadius: "50%" }}>📞</AvatarFallback></Avatar>
                  <Avatar size="lg"><AvatarFallback style={{ background: C.accent, color: C.white, fontSize: 24, width: 48, height: 48, borderRadius: "50%" }}>🤖</AvatarFallback></Avatar>
                  <Avatar size="lg"><AvatarFallback style={{ background: C.warning, color: C.white, fontSize: 24, width: 48, height: 48, borderRadius: "50%" }}>📅</AvatarFallback></Avatar>
                </Row>
              </div>
            )}
          </div>
        </div>
      </DiagonalLines>
    </AbsoluteFill>
  );
}

/* ── Scene 2 ── */
function Scene2({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const rOp = interpolate(f, [inF + 10, inF + 30], [0, 1], { extrapolateLeft: "clamp" });
  const pS = spring({ frame: f - inF - 40, fps, config: { damping: 10, mass: 0.6 } });
  const pOp = interpolate(f, [inF + 40, inF + 55], [0, 1], { extrapolateLeft: "clamp" });
  const tOp = interpolate(f, [inF + 80, inF + 100], [0, 1], { extrapolateLeft: "clamp" });
  const tS = spring({ frame: f - inF - 85, fps, config: { damping: 12, mass: 0.5 } });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <GridBgAnimata color="#e5e7eb" size={28} style={{ width: W, height: UPPER_H }}>
        <div style={{ position: "absolute", top: 55, left: 30, right: 30 }}>
          <div style={{ opacity: rOp, textAlign: "center" }}>
            <div style={{ fontSize: 52, marginBottom: 8 }}>📞</div>
            <Card size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 24px rgba(0,0,0,0.06)", marginBottom: 16 }}>
              <CardContent style={{ padding: "18px 24px", textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 700, color: C.g800, marginBottom: 6 }}>Someone calls</div>
                <Badge variant="destructive" style={{ fontSize: 15, padding: "4px 18px", height: "auto", border: "none" }}>Ringing...</Badge>
              </CardContent>
            </Card>
          </div>
          <div style={{ textAlign: "center", opacity: pOp, transform: `scale(${pS})` }}>
            <Card size="sm" style={{ border: `3px solid ${C.accent}`, background: C.white, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
              <CardContent style={{ padding: "18px 24px" }}>
                <Row style={{ justifyContent: "center", marginBottom: 10 }}>
                  <Avatar size="lg"><AvatarFallback style={{ background: C.accent, color: C.white, fontSize: 22, width: 52, height: 52, borderRadius: "50%" }}>AI</AvatarFallback></Avatar>
                  <div style={{ fontSize: 34 }}>→</div>
                  <div style={{ fontSize: 44 }}>💬</div>
                </Row>
                <div style={{ fontSize: 24, fontWeight: 700, color: C.accent }}>AI Picks Up</div>
              </CardContent>
            </Card>
          </div>
          <div style={{ marginTop: 18, textAlign: "center", opacity: tOp, transform: `scale(${tS})` }}>
            <Badge variant="secondary" style={{ fontSize: 16, padding: "6px 24px", height: "auto" }}>
              Talks like a real person
            </Badge>
          </div>
        </div>
      </GridBgAnimata>
    </AbsoluteFill>
  );
}

/* ── Scene 3 ── */
function Scene3({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const items = [
    { icon: "👂", title: "Listens", desc: "What they want" },
    { icon: "💬", title: "Answers", desc: "Hours · Prices · Location" },
    { icon: "📅", title: "Checks", desc: "Calendar for open time" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <DiagonalLines color="#e5e7eb" spacing={28}>
        <div style={{ position: "absolute", top: 45, left: 30, right: 30 }}>
          <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 20, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
            AI UNDERSTANDS
          </Badge>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {items.map((item, i) => {
              const d = inF + 18 + i * 20;
              const io = interpolate(f, [d, d + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const iy = interpolate(f, [d, d + 16], [35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const is = spring({ frame: f - d, fps, config: { damping: 14, mass: 0.5 } });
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
      </DiagonalLines>
    </AbsoluteFill>
  );
}

/* ── Scene 4 ── */
function Scene4({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const steps = [
    { icon: "✅", label: "Books appointment", color: C.primary },
    { icon: "💾", label: "Saves name & number", color: C.accent },
    { icon: "📱", label: "Texts confirmation", color: C.warning },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <GridBgAnimata color="#e5e7eb" size={24} style={{ width: W, height: UPPER_H }}>
        <div style={{ position: "absolute", top: 45, left: 30, right: 30 }}>
          <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.accent, color: C.white, border: "none", marginBottom: 20, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
            AUTO ACTION
          </Badge>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {steps.map((step, i) => {
              const d = inF + 18 + i * 18;
              const io = interpolate(f, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const ix = interpolate(f, [d, d + 14], [-35, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const is = spring({ frame: f - d, fps, config: { damping: 12, mass: 0.5 } });
              return (
                <Card key={step.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `translateX(${ix}px) scale(${is})` }}>
                  <CardContent style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                    <Avatar size="lg"><AvatarFallback style={{ background: `${step.color}15`, color: step.color, fontSize: 26, width: 52, height: 52, borderRadius: "50%" }}>{step.icon}</AvatarFallback></Avatar>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 24, fontWeight: 700, color: C.g800 }}>{step.label}</div>
                    </div>
                    <Switch size="default" />
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div style={{ marginTop: 16, padding: "16px 22px", background: `linear-gradient(135deg, ${C.primary}10, ${C.accent}10)`, borderRadius: 16, textAlign: "center" }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: C.g800 }}>Confirmation sent ✅</div>
          </div>
        </div>
      </GridBgAnimata>
    </AbsoluteFill>
  );
}

/* ── Scene 5 ── */
function Scene5({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const actions = [
    { icon: "🔄", label: "Reschedule", color: C.warning },
    { icon: "🔔", label: "Send reminders", desc: "No more no-shows" },
    { icon: "📨", label: "Follow up", desc: "With those who didn't book" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <DiagonalLines color="#e5e7eb" spacing={32}>
        <div style={{ position: "absolute", top: 45, left: 30, right: 30 }}>
          <Badge style={{ fontSize: 14, padding: "6px 22px", height: "auto", background: C.warning, color: C.white, border: "none", marginBottom: 20, display: "block", textAlign: "center", width: "fit-content", marginLeft: "auto", marginRight: "auto" }}>
            SMART FOLLOW-UP
          </Badge>
          {actions.map((act, i) => {
            const d = inF + 18 + i * 20;
            const io = interpolate(f, [d, d + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const iy = interpolate(f, [d, d + 16], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const is = spring({ frame: f - d, fps, config: { damping: 14, mass: 0.5 } });
            return (
              <Card key={act.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `translateY(${iy}px) scale(${is})`, marginBottom: 12 }}>
                <CardContent style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                  <Avatar size="lg"><AvatarFallback style={{ background: `${C.primary}12`, color: C.primary, fontSize: 26, width: 52, height: 52, borderRadius: "50%" }}>{act.icon}</AvatarFallback></Avatar>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 24, fontWeight: 700, color: C.g800 }}>{act.label}</div>
                    {act.desc && <div style={{ fontSize: 17, color: C.g600, marginTop: 2 }}>{act.desc}</div>}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </DiagonalLines>
    </AbsoluteFill>
  );
}

/* ── Scene 6 ── */
function Scene6({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const hS = spring({ frame: f - inF - 15, fps, config: { damping: 12, mass: 0.5 } });
  const hOp = interpolate(f, [inF + 15, inF + 35], [0, 1], { extrapolateLeft: "clamp" });
  const pS = spring({ frame: f - inF - 60, fps, config: { damping: 12, mass: 0.5 } });
  const pOp = interpolate(f, [inF + 60, inF + 80], [0, 1], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <GridBgAnimata color="#e5e7eb" size={26} style={{ width: W, height: UPPER_H }}>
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
      </GridBgAnimata>
    </AbsoluteFill>
  );
}

/* ── Scene 7 ── */
function Scene7({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  const { fps } = useVideoConfig();
  const scenes = [
    { icon: "🏢", label: "You're busy" },
    { icon: "🔒", label: "You're closed" },
    { icon: "🌙", label: "Middle of night" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <DiagonalLines color="#e5e7eb" spacing={28}>
        <div style={{ position: "absolute", top: 45, left: 30, right: 30, textAlign: "center" }}>
          <Badge style={{ fontSize: 14, padding: "6px 24px", height: "auto", background: C.primary, color: C.white, border: "none", marginBottom: 22 }}>
            ALWAYS ON
          </Badge>
          {scenes.map((s, i) => {
            const d = inF + 18 + i * 22;
            const io = interpolate(f, [d, d + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const is = spring({ frame: f - d, fps, config: { damping: 14, mass: 0.5 } });
            const highlight = i === 2 ? { border: `3px solid ${C.primary}`, boxShadow: "0 4px 24px rgba(99,102,241,0.15)" } : {};
            return (
              <Card key={s.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 4px 20px rgba(0,0,0,0.05)", opacity: io, transform: `scale(${is})`, marginBottom: 12, ...highlight }}>
                <CardContent style={{ padding: "16px 22px", display: "flex", alignItems: "center", gap: 16, justifyContent: "center" }}>
                  <div style={{ fontSize: 32 }}>{s.icon}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: C.g800 }}>{s.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </DiagonalLines>
    </AbsoluteFill>
  );
}

/* ── Outro ── */
function Outro({ f, inF, outF }: SP) {
  const op = sceneOp(f, inF, outF);
  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity: op }}>
      <GridPattern width={40} height={40} x={-1} y={-1} className="opacity-[0.04]" />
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
        <div style={{ fontSize: 18, color: C.g600, lineHeight: 1.5 }}>
          Every call. Every time.
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Transcript ── */
function Transcript({ f }: { f: number }) {
  const segs = [
    { t: "Here's how an AI receptionist works in your business.", s: 0, e: 90 },
    { t: "Someone calls your number. Instead of ringing, the AI picks up and talks to them like a real person.", s: 90, e: 240 },
    { t: "It listens to what they want, answers common questions like your hours, prices, or location, and checks your calendar for an open time.", s: 240, e: 390 },
    { t: "It books the appointment, saves their name and number, then texts them a confirmation.", s: 390, e: 510 },
    { t: "It can also reschedule, send reminders so people don't no-show, and follow up with the ones who didn't book.", s: 510, e: 660 },
    { t: "If the caller needs something it can't handle, it passes them straight to you or your team.", s: 660, e: 780 },
    { t: "And it does all this every time the phone rings — when you're busy, closed, or it's the middle of the night.", s: 780, e: 930 },
  ];
  let active = "";
  for (const s of segs) { if (f >= s.s && f < s.e) { active = s.t; break; } }
  return (
    <div style={{ position: "absolute", bottom: 20, left: 20, right: 20, fontSize: 12, color: C.g600, textAlign: "center", lineHeight: 1.4, opacity: active ? 1 : 0 }}>
      {active}
    </div>
  );
}

/* ── Main ── */
export const HowItWorks: React.FC = () => {
  const f = useCurrentFrame();
  const scenes: { start: number; end: number; Comp: React.FC<SP> }[] = [
    { start: 0, end: 95, Comp: Scene1 },
    { start: 90, end: 245, Comp: Scene2 },
    { start: 240, end: 395, Comp: Scene3 },
    { start: 390, end: 515, Comp: Scene4 },
    { start: 510, end: 665, Comp: Scene5 },
    { start: 660, end: 785, Comp: Scene6 },
    { start: 780, end: 935, Comp: Scene7 },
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
      <Transcript f={f} />
    </AbsoluteFill>
  );
};
