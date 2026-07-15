import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { Kbd } from "@/components/ui/kbd";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";

const W = 540;
const UPPER_H = 480;

const C = {
  primary: "#6366f1",
  primaryLight: "#818cf8",
  accent: "#22c55e",
  warning: "#f59e0b",
  destructive: "#ef4444",
  g100: "#f8f9fa",
  g200: "#e9ecef",
  g600: "#6b7280",
  g800: "#1f2937",
  white: "#ffffff",
};

type SceneProps = { f: number; inFrame: number; outFrame: number };

function useSceneOpacity(f: number, inFrame: number, outFrame: number, fade = 12) {
  const enter = interpolate(f, [inFrame, inFrame + fade], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const exit = interpolate(f, [outFrame - fade, outFrame], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return Math.min(enter, exit);
}

const container: React.CSSProperties = {
  width: W, height: 960, backgroundColor: C.white,
  overflow: "hidden", fontFamily: "Geist Variable, system-ui, -apple-system, sans-serif",
};
const upperHalf: React.CSSProperties = {
  width: W, height: UPPER_H, position: "absolute" as const, top: 0, left: 0, overflow: "hidden",
};
const lowerHalf: React.CSSProperties = {
  width: W, height: 480, position: "absolute" as const,
  top: UPPER_H, left: 0, backgroundColor: C.white,
};
const transcriptStyle: React.CSSProperties = {
  position: "absolute", bottom: 20, left: 20, right: 20,
  fontSize: 11, color: C.g600, textAlign: "center", lineHeight: 1.4,
};

const GridBg: React.FC<{ opacity: number }> = ({ opacity }) => (
  <svg width={W} height={UPPER_H} style={{ position: "absolute", top: 0, left: 0, opacity: opacity * 0.06 }}>
    <defs>
      <pattern id="g" width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#000" strokeWidth={0.5} />
      </pattern>
    </defs>
    <rect width={W} height={UPPER_H} fill="url(#g)" />
  </svg>
);

/* ── Scene 1: "Everyone keeps calling it a chatbot. It's not." ── */
function Scene1({ f, inFrame, outFrame }: SceneProps) {
  const opacity = useSceneOpacity(f, inFrame, outFrame);
  const chatOp = interpolate(f, [inFrame + 5, inFrame + 20], [0, 1], { extrapolateLeft: "clamp" });
  const chatS = spring({ frame: f - inFrame - 10, fps: 30, config: { damping: 10, mass: 0.6 } });
  const crossOp = interpolate(f, [inFrame + 40, inFrame + 50], [0, 1], { extrapolateLeft: "clamp" });
  const aiOp = interpolate(f, [inFrame + 60, inFrame + 80], [0, 1], { extrapolateLeft: "clamp" });
  const aiS = spring({ frame: f - inFrame - 65, fps: 30, config: { damping: 8, mass: 0.5 } });
  const subOp = interpolate(f, [inFrame + 85, inFrame + 100], [0, 1], { extrapolateLeft: "clamp" });
  const gridOp = interpolate(f, [inFrame, inFrame + 15], [0, 1], { extrapolateLeft: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={gridOp} />
      <div style={{ position: "absolute", top: 100, left: 40, right: 40 }}>
        <Card size="sm" style={{ border: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.06)", opacity: chatOp, transform: `scale(${chatS})`, background: C.white }}>
          <CardContent style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12 }}>
            <Avatar>
              <AvatarFallback style={{ background: C.primary, color: C.white, fontSize: 14 }}>🤖</AvatarFallback>
            </Avatar>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.g800, letterSpacing: "-0.02em" }}>"Chatbot"</div>
              <Badge variant="secondary" style={{ marginTop: 4 }}>Everyone calls it this</Badge>
            </div>
          </CardContent>
        </Card>
        <div style={{ position: "absolute", top: 44, left: 150, right: 40, height: 4, background: C.destructive, opacity: crossOp, borderRadius: 2, zIndex: 10 }} />
        <div style={{ marginTop: 40, opacity: aiOp, transform: `scale(${aiS})` }}>
          <Card size="sm" style={{ border: "2px solid", borderColor: C.primary, boxShadow: "0 8px 32px rgba(99,102,241,0.12)", background: C.white }}>
            <CardContent style={{ padding: "20px 24px", display: "flex", alignItems: "center", gap: 14 }}>
              <Avatar size="lg">
                <AvatarFallback style={{ background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`, color: C.white, fontSize: 18 }}>AI</AvatarFallback>
              </Avatar>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 24, fontWeight: 800, background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em" }}>
                  AI Receptionist
                </div>
                <Badge variant="default" style={{ marginTop: 4, background: C.primary, color: C.white, border: "none" }}>
                  It's not a chatbot
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        <div style={{ marginTop: 24, opacity: subOp, textAlign: "center" }}>
          <Separator style={{ marginBottom: 16, background: C.g200 }} />
          <div style={{ fontSize: 13, color: C.g600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Spinner style={{ color: C.primary, width: 14, height: 14 }} />
            <span>AI Receptionist is an intelligent system</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 2: "An AI receptionist is a system..." ── */
function Scene2({ f, inFrame, outFrame }: SceneProps) {
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(f, inFrame, outFrame);

  const systems = [
    { icon: "📞", label: "Call Listening", desc: "Understands intent", color: C.primary },
    { icon: "🧠", label: "AI Engine", desc: "Processes in real-time", color: C.accent },
    { icon: "📅", label: "Calendar Sync", desc: "Checks availability", color: C.warning },
    { icon: "👥", label: "Customer List", desc: "Knows your clients", color: "#ec4899" },
  ];

  const pv = interpolate(f, [inFrame + 180, inFrame + 240], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={1} />
      <div style={{ position: "absolute", top: 20, left: 30, right: 30 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
          <Kbd style={{ fontSize: 10 }}>SYSTEM</Kbd>
          <Badge variant="outline" style={{ fontSize: 9 }}>Real-time Processing</Badge>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginBottom: 12 }}>
          {systems.map((sys, i) => {
            const d = inFrame + 15 + i * 12;
            const io = interpolate(f, [d, d + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const iy = interpolate(f, [d, d + 8], [16, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const isc = spring({ frame: f - d, fps, config: { damping: 16, mass: 0.5 } });
            return (
              <Card key={sys.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 2px 12px rgba(0,0,0,0.04)", opacity: io, transform: `translateY(${iy}px) scale(${isc})` }}>
                <CardContent style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: 8 }}>
                  <Avatar size="sm">
                    <AvatarFallback style={{ background: `${sys.color}15`, color: sys.color, fontSize: 14 }}>{sys.icon}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.g800 }}>{sys.label}</div>
                    <Badge variant="ghost" style={{ fontSize: 9, padding: "0 4px", height: 16 }}>{sys.desc}</Badge>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Card size="sm" style={{ border: "none", background: C.white, boxShadow: "0 2px 12px rgba(0,0,0,0.04)", marginBottom: 10 }}>
          <CardContent style={{ padding: "12px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: C.g800 }}>Processing Pipeline</span>
              <span style={{ fontSize: 11, color: C.g600 }}>{Math.round(pv * 100)}%</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: C.g200, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${pv * 100}%`, borderRadius: 3, background: `linear-gradient(90deg, ${C.primary}, ${C.accent})` }} />
            </div>
          </CardContent>
        </Card>
        <div style={{ display: "flex", gap: 6, marginBottom: 10 }}>
          <Button variant="default" size="xs" style={{ background: C.primary }}>Real-time</Button>
          <Button variant="outline" size="xs">
            <Spinner style={{ width: 10, height: 10, marginRight: 4 }} />Processing
          </Button>
          <Button variant="ghost" size="xs">
            <Badge style={{ background: C.accent, color: C.white, fontSize: 8, padding: "1px 6px", height: 14, border: "none" }}>Live</Badge>
          </Button>
        </div>
        <Card size="sm" style={{ border: "none", background: `linear-gradient(135deg, ${C.primary}08, ${C.accent}08)` }}>
          <CardContent style={{ padding: "10px 14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <AvatarGroup>
                <Avatar size="sm"><AvatarFallback style={{ background: C.primary, color: C.white, fontSize: 10 }}>S</AvatarFallback></Avatar>
                <Avatar size="sm"><AvatarFallback style={{ background: C.accent, color: C.white, fontSize: 10 }}>M</AvatarFallback></Avatar>
                <Avatar size="sm"><AvatarFallback style={{ background: C.warning, color: C.white, fontSize: 10 }}>K</AvatarFallback></Avatar>
              </AvatarGroup>
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: C.g800 }}>Messages sent & confirmations</div>
                <Badge variant="secondary" style={{ fontSize: 9, marginTop: 2 }}>All in real time</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 3: "That's why it can answer at 2 AM..." ── */
function Scene3({ f, inFrame, outFrame }: SceneProps) {
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(f, inFrame, outFrame);

  const steps = [
    { label: "Answer at 2 AM", badge: "24/7", icon: "🌙", color: C.primary },
    { label: "Understand intent", badge: "NLP", icon: "🧠", color: C.accent },
    { label: "Check calendar", badge: "Sync", icon: "📅", color: C.warning },
    { label: "Book the slot", badge: "Auto", icon: "✅", color: "#ec4899" },
    { label: "Send message", badge: "Instant", icon: "📱", color: C.primaryLight },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={1} />
      <div style={{ position: "absolute", top: 20, left: 30, right: 30 }}>
        <Tabs defaultValue="how" style={{ marginBottom: 16 }}>
          <TabsList variant="line" style={{ width: "100%", justifyContent: "flex-start" }}>
            <TabsTrigger value="how" style={{ fontSize: 11, padding: "4px 8px" }}>How It Works</TabsTrigger>
            <TabsTrigger value="when" style={{ fontSize: 11, padding: "4px 8px" }}>Timeline</TabsTrigger>
          </TabsList>
        </Tabs>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {steps.map((step, i) => {
            const d = inFrame + 20 + i * 14;
            const io = interpolate(f, [d, d + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const ix = interpolate(f, [d, d + 10], [-20, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const isc = spring({ frame: f - d, fps, config: { damping: 12, mass: 0.5 } });
            return (
              <Card key={step.label} size="sm" style={{ border: `1px solid ${step.color}20`, background: C.white, boxShadow: "0 2px 8px rgba(0,0,0,0.03)", opacity: io, transform: `translateX(${ix}px) scale(${isc})` }}>
                <CardContent style={{ padding: "8px 12px", display: "flex", alignItems: "center", gap: 10 }}>
                  <Switch size="sm" />
                  <Avatar size="sm">
                    <AvatarFallback style={{ background: `${step.color}15`, color: step.color, fontSize: 12 }}>{step.icon}</AvatarFallback>
                  </Avatar>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.g800 }}>{step.label}</div>
                  </div>
                  <Badge style={{ background: step.color, color: C.white, fontSize: 8, padding: "1px 8px", height: 16, border: "none" }}>{step.badge}</Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div style={{ marginTop: 12, padding: "10px 14px", background: `linear-gradient(135deg, ${C.primary}10, ${C.accent}10)`, borderRadius: 12, display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ fontSize: 24 }}>⏱️</div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: C.g800 }}>Before the call ends</div>
            <Badge variant="secondary" style={{ fontSize: 9, marginTop: 2 }}>Complete cycle in real-time</Badge>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 4: "The why-it-matters part..." ── */
function Scene4({ f, inFrame, outFrame }: SceneProps) {
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(f, inFrame, outFrame);

  const phoneOp = interpolate(f, [inFrame + 15, inFrame + 25], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const stats = [
    { label: "Calls Missed", value: "68%", change: "of calls go to voicemail", color: C.destructive },
    { label: "Revenue Lost", value: "$75B", change: "annually from missed calls", color: C.warning },
    { label: "Customer Churn", value: "40%", change: "leave after no answer", color: "#ec4899" },
    { label: "Retention Boost", value: "3.2x", change: "with instant pick-up", color: C.accent },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={1} />
      <div style={{ position: "absolute", top: 15, left: 30, right: 30 }}>
        <div style={{ marginBottom: 12, opacity: phoneOp }}>
          <Card size="sm" style={{ border: "none", background: `${C.destructive}08`, boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
            <CardContent style={{ padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ fontSize: 28 }}>📞</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.g800 }}>Nobody picks up the phone</div>
                <div style={{ marginTop: 6, height: 4, borderRadius: 2, background: C.g200, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "85%", borderRadius: 2, background: C.destructive }} />
                </div>
              </div>
              <Badge variant="destructive" style={{ fontSize: 9, border: "none" }}>CRITICAL</Badge>
            </CardContent>
          </Card>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 6 }}>
          {stats.map((stat, i) => {
            const d = inFrame + 40 + i * 15;
            const sc = spring({ frame: f - d, fps, config: { damping: 14, mass: 0.5 } });
            const lo = interpolate(f, [d, d + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <Card key={stat.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", opacity: lo * sc, transform: `translateY(${(1 - sc) * 20}px) scale(${sc})` }}>
                <CardContent style={{ padding: "10px 12px" }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                  <Badge variant="outline" style={{ fontSize: 9, marginTop: 4, marginBottom: 4 }}>{stat.label}</Badge>
                  <div style={{ fontSize: 9, color: C.g600 }}>{stat.change}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div style={{ marginTop: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 4, fontSize: 10, color: C.g600 }}>
          <Kbd style={{ fontSize: 9 }}>Key Insight</Kbd>
          <Separator orientation="vertical" style={{ height: 12, width: 1, background: C.g200 }} />
          <span>Businesses bleed revenue from unanswered calls</span>
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Scene 5: "An AI receptionist is the cheapest way..." ── */
function Scene5({ f, inFrame, outFrame }: SceneProps) {
  const { fps } = useVideoConfig();
  const opacity = useSceneOpacity(f, inFrame, outFrame);

  const features = [
    { label: "24/7 Availability", icon: "🕐", color: C.primary, delay: 20 },
    { label: "Never Sleeps", icon: "⚡", color: C.accent, delay: 35 },
    { label: "No Days Off", icon: "📆", color: C.warning, delay: 50 },
    { label: "Zero Missed Calls", icon: "🎯", color: "#ec4899", delay: 65 },
  ];

  const tableRows = [
    { feature: "Availability", chatbot: "Limited", ai: "24/7/365" },
    { feature: "Context Aware", chatbot: "No", ai: "Full CRM sync" },
    { feature: "Calendar Mgmt", chatbot: "No", ai: "Auto-book" },
    { feature: "Cost", chatbot: "Per-use", ai: "Flat rate" },
  ];

  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={1} />
      <div style={{ position: "absolute", top: 15, left: 30, right: 30 }}>
        <div style={{ textAlign: "center", marginBottom: 10 }}>
          <div style={{ fontSize: 18, fontWeight: 800, background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            AI Receptionist
          </div>
          <Badge variant="secondary" style={{ marginTop: 4 }}>Cheapest way to stop revenue loss</Badge>
        </div>
        <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 12, flexWrap: "wrap" }}>
          {features.map((feat) => {
            const d = inFrame + feat.delay;
            const fo = interpolate(f, [d, d + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const fs = spring({ frame: f - d, fps, config: { damping: 14, mass: 0.5 } });
            return (
              <Card key={feat.label} size="sm" style={{ border: "none", background: C.white, boxShadow: "0 2px 8px rgba(0,0,0,0.04)", opacity: fo * fs, transform: `scale(${fs})`, minWidth: 100 }}>
                <CardContent style={{ padding: "8px 10px", textAlign: "center" }}>
                  <div style={{ fontSize: 18, marginBottom: 2 }}>{feat.icon}</div>
                  <div style={{ fontSize: 10, fontWeight: 600, color: C.g800 }}>{feat.label}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <Separator style={{ marginBottom: 8, background: C.g200 }} />
        <Card size="sm" style={{ border: "none", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
          <CardHeader style={{ padding: "8px 12px 0" }}>
            <CardTitle style={{ fontSize: 11 }}>Chatbot vs AI Receptionist</CardTitle>
          </CardHeader>
          <CardContent style={{ padding: "6px 12px 10px" }}>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead style={{ fontSize: 9, padding: "4px 6px" }}>Feature</TableHead>
                  <TableHead style={{ fontSize: 9, padding: "4px 6px", color: C.destructive }}>Chatbot</TableHead>
                  <TableHead style={{ fontSize: 9, padding: "4px 6px", color: C.accent }}>AI Receptionist</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableRows.map((row, i) => {
                  const d = inFrame + 80 + i * 8;
                  const ro = interpolate(f, [d, d + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                  return (
                    <TableRow key={row.feature} style={{ opacity: ro }}>
                      <TableCell style={{ fontSize: 10, padding: "3px 6px", fontWeight: 600 }}>{row.feature}</TableCell>
                      <TableCell style={{ fontSize: 10, padding: "3px 6px", color: C.destructive }}>{row.chatbot}</TableCell>
                      <TableCell style={{ fontSize: 10, padding: "3px 6px", color: C.accent, fontWeight: 600 }}>{row.ai}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter style={{ padding: "6px 12px", display: "flex", justifyContent: "center", gap: 6, flexWrap: "wrap" }}>
            <Badge style={{ background: C.primary, color: C.white, border: "none", fontSize: 8 }}>24/7 Front-desk</Badge>
            <Badge style={{ background: C.accent, color: C.white, border: "none", fontSize: 8 }}>Never sleeps</Badge>
            <Badge variant="outline" style={{ fontSize: 8 }}>Never misses a call</Badge>
          </CardFooter>
        </Card>
        <Skeleton style={{ height: 2, width: "100%", marginTop: 8, borderRadius: 2, background: C.g200 }} />
      </div>
    </AbsoluteFill>
  );
}

/* ── Outro ── */
function Outro({ f, inFrame, outFrame }: SceneProps) {
  const opacity = useSceneOpacity(f, inFrame, outFrame);
  return (
    <AbsoluteFill style={{ top: 0, height: UPPER_H, opacity }}>
      <GridBg opacity={0.08} />
      <div style={{ position: "absolute", top: "50%", left: 30, right: 30, transform: "translateY(-50%)", textAlign: "center" }}>
        <div style={{ fontSize: 26, fontWeight: 800, background: `linear-gradient(135deg, ${C.primary}, ${C.accent})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", letterSpacing: "-0.03em", marginBottom: 8 }}>
          AI Receptionist
        </div>
        <Badge style={{ background: C.primary, color: C.white, border: "none", fontSize: 11, padding: "4px 16px", height: "auto" }}>
          24/7 · Never Misses a Call
        </Badge>
        <Separator style={{ margin: "12px auto", width: 120, background: C.g200 }} />
        <div style={{ fontSize: 11, color: C.g600, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
          <div style={{ width: 4, height: 4, borderRadius: "50%", background: C.accent }} />
          The cheapest way to stop losing customers
        </div>
      </div>
    </AbsoluteFill>
  );
}

/* ── Transcript overlay ── */
function Transcript({ f }: { f: number }) {
  const segments = [
    { text: "Everyone keeps calling it a chatbot. It's not.", start: 0, end: 100 },
    { text: "An AI receptionist is a system. It listens when you call. It understands what you need. It checks your calendar and your customer list. It sends messages and confirmations. All in real time.", start: 100, end: 360 },
    { text: "That's why it can answer at 2 AM, understand what someone wants, check if you have a time, book it, and send them a message before the call ends.", start: 360, end: 620 },
    { text: "The why-it-matters part is simple but huge: most businesses lose customers the second nobody picks up the phone.", start: 620, end: 800 },
    { text: "An AI receptionist is the cheapest way to stop that. It's not a feature. It's a 24/7 front-desk person that never sleeps, never takes a day off, and never misses a call.", start: 800, end: 1060 },
  ];
  let active = "";
  for (const s of segments) {
    if (f >= s.start && f < s.end) { active = s.text; break; }
  }
  return <div style={{ ...transcriptStyle, opacity: active ? 1 : 0 }}>{active}</div>;
}

/* ── Main Composition ── */
export const SaaSExplainer: React.FC = () => {
  const f = useCurrentFrame();

  const scenes: { start: number; end: number; Comp: React.FC<SceneProps>; id: string }[] = [
    { start: 0, end: 105, Comp: Scene1, id: "s1" },
    { start: 100, end: 365, Comp: Scene2, id: "s2" },
    { start: 360, end: 625, Comp: Scene3, id: "s3" },
    { start: 620, end: 805, Comp: Scene4, id: "s4" },
    { start: 800, end: 1065, Comp: Scene5, id: "s5" },
    { start: 1060, end: 1080, Comp: Outro, id: "outro" },
  ];

  return (
    <AbsoluteFill style={container}>
      <div style={upperHalf}>
        {scenes.map(({ start, end, Comp, id }) => (
          f < end + 20 && f >= start
            ? <Comp key={id} f={f} inFrame={start} outFrame={end} />
            : null
        ))}
      </div>
      <div style={lowerHalf} />
      <Transcript f={f} />
    </AbsoluteFill>
  );
};
