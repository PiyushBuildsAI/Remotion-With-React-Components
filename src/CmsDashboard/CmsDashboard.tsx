import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { AnimatedSidebar } from "./AnimatedSidebar";
import { StatsGrid } from "./StatsGrid";
import { RecentPosts } from "./RecentPosts";
import { TrafficChart } from "./TrafficChart";

export const CmsDashboard: React.FC = () => {
  const frame = useCurrentFrame();

  const bgOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const headerOpacity = interpolate(frame, [20, 32], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });
  const headerY = interpolate(frame, [20, 32], [-10, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        flexDirection: "row",
        opacity: bgOpacity,
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <AnimatedSidebar />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          background: "#f5f5f7",
          padding: "16px 18px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 18,
            opacity: headerOpacity,
            transform: `translateY(${headerY}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#111" }}>Dashboard</div>
            <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>Welcome back, Admin</div>
          </div>
          <div style={{ fontSize: 12, color: "#888" }}>March 12, 2026</div>
        </div>

        <StatsGrid />
        <RecentPosts />
        <TrafficChart />
      </div>
    </AbsoluteFill>
  );
};
