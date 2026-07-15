import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { label: "Total Posts", value: "2,847", change: "+12%", icon: "📝", color: "#6366f1" },
  { label: "Users", value: "18.2k", change: "+8%", icon: "👥", color: "#22c55e" },
  { label: "Revenue", value: "$46.5k", change: "+23%", icon: "$", color: "#f59e0b" },
  { label: "Page Views", value: "142.3k", change: "+15%", icon: "👁️", color: "#ec4899" },
];

export const StatsGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 16 }}>
      {stats.map((stat, i) => {
        const delay = 35 + i * 8;
        const spr = spring({
          frame: frame - delay,
          fps,
          config: { damping: 14, mass: 0.6 },
        });

        const opacity = interpolate(frame, [delay, delay + 5], [0, 1], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        });

        return (
          <Card
            key={stat.label}
            size="sm"
            style={{
              border: "none",
              background: "#fff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
              opacity,
              transform: `scale(${spr}) translateY(${(1 - spr) * 20}px)`,
            }}
          >
            <CardContent style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span style={{ fontSize: 20 }}>{stat.icon}</span>
                <span style={{ fontSize: 11, color: stat.color === "#22c55e" ? "#22c55e" : "#22c55e", fontWeight: 600 }}>
                  {stat.change}
                </span>
              </div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "#111", marginTop: 6, lineHeight: 1 }}>
                {stat.value}
              </div>
              <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{stat.label}</div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
