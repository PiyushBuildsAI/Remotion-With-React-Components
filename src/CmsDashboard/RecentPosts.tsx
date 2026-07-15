import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const posts = [
  { title: "Getting Started with React", status: "Published" as const, date: "Mar 12", views: 1247 },
  { title: "CSS Grid Layout Guide", status: "Draft" as const, date: "Mar 10", views: 892 },
  { title: "API Best Practices 2026", status: "Published" as const, date: "Mar 8", views: 2103 },
  { title: "TypeScript Tips & Tricks", status: "Review" as const, date: "Mar 5", views: 1560 },
];

const statusColor = {
  Published: "#22c55e" as const,
  Draft: "#f59e0b" as const,
  Review: "#6366f1" as const,
};

export const RecentPosts: React.FC = () => {
  const frame = useCurrentFrame();

  const titleOpacity = interpolate(frame, [65, 75], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });

  return (
    <Card style={{ border: "none", background: "#fff", boxShadow: "0 1px 3px rgba(0,0,0,0.08)" }}>
      <CardContent style={{ padding: "14px 16px" }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: "#111", marginBottom: 12, opacity: titleOpacity }}>
          Recent Posts
        </div>
        {posts.map((post, i) => {
          const delay = 72 + i * 6;
          const rowOpacity = interpolate(frame, [delay, delay + 5], [0, 1], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });
          const rowY = interpolate(frame, [delay, delay + 5], [12, 0], {
            extrapolateRight: "clamp",
            extrapolateLeft: "clamp",
          });

          return (
            <div
              key={post.title}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 0",
                borderBottom: i < posts.length - 1 ? "1px solid #f0f0f0" : "none",
                opacity: rowOpacity,
                transform: `translateY(${rowY}px)`,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#222", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {post.title}
                </div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>{post.date} · {post.views} views</div>
              </div>
              <Badge
                style={{
                  background: statusColor[post.status],
                  color: "#fff",
                  fontSize: 10,
                  padding: "2px 8px",
                  borderRadius: 10,
                  fontWeight: 600,
                  border: "none",
                  flexShrink: 0,
                }}
              >
                {post.status}
              </Badge>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};
