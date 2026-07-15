import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Card, CardContent } from "@/components/ui/card";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const values = [65, 78, 52, 91, 84, 73, 62];
const maxVal = Math.max(...values);

export const TrafficChart: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardOpacity = interpolate(frame, [100, 110], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const cardY = interpolate(frame, [100, 110], [20, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <Card
      size="sm"
      style={{
        border: "none",
        background: "#fff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
        marginTop: 12,
        opacity: cardOpacity,
        transform: `translateY(${cardY}px)`,
      }}
    >
      <CardContent style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 14 }}>Weekly Traffic</div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height: 80, gap: 4 }}>
          {days.map((day, i) => {
            const delay = 108 + i * 4;
            const barHeight = spring({
              frame: frame - delay,
              fps,
              config: { damping: 15, mass: 0.5 },
            });

            const h = (values[i] / maxVal) * 70;

            return (
              <div key={day} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div
                  style={{
                    width: "100%",
                    maxWidth: 32,
                    height: Math.max(barHeight * h, 2),
                    borderRadius: "4px 4px 0 0",
                    background: "linear-gradient(180deg, #6366f1 0%, #818cf8 100%)",
                    transition: undefined,
                  }}
                />
                <div style={{ fontSize: 9, color: "#888" }}>{day}</div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
