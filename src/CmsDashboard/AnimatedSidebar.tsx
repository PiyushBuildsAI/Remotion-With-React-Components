import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

const menuItems = [
  { icon: "📊", label: "Dashboard", active: true },
  { icon: "📝", label: "Posts" },
  { icon: "👥", label: "Users" },
  { icon: "💬", label: "Comments" },
  { icon: "⚙️", label: "Settings" },
];

export const AnimatedSidebar: React.FC = () => {
  const frame = useCurrentFrame();
  useVideoConfig();

  const translateX = interpolate(frame, [0, 20], [-240, 0], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
  });

  return (
    <div
      style={{
        width: 200,
        height: "100%",
        background: "#0f0d1a",
        display: "flex",
        flexDirection: "column",
        padding: 16,
        transform: `translateX(${translateX}px)`,
        opacity,
        flexShrink: 0,
      }}
    >
      <div style={{ color: "#fff", fontSize: 20, fontWeight: 700, marginBottom: 32, marginTop: 8, paddingLeft: 4 }}>
        CMS
      </div>
      {menuItems.map((item, i) => {
        const itemDelay = 5 + i * 3;
        const itemOpacity = interpolate(frame, [itemDelay, itemDelay + 8], [0, 1], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        });
        const itemX = interpolate(frame, [itemDelay, itemDelay + 8], [-20, 0], {
          extrapolateRight: "clamp",
          extrapolateLeft: "clamp",
        });

        return (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              borderRadius: 8,
              marginBottom: 4,
              background: item.active ? "rgba(255,255,255,0.08)" : "transparent",
              color: item.active ? "#fff" : "rgba(255,255,255,0.5)",
              fontSize: 14,
              opacity: itemOpacity,
              transform: `translateX(${itemX}px)`,
            }}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        );
      })}
    </div>
  );
};
