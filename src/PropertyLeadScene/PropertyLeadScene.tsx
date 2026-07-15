import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* ────────────────────────────────────────────────────────────
   Scene 1 — Instagram Property Post
   1080 × 1920 (9:16). Everything inside the phone.
   Clean IG UI. Big readable text only.
   ──────────────────────────────────────────────────────────── */

const FONT =
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const EASE = Easing.bezier(0.25, 0.1, 0.25, 1);
const EASE_OUT = Easing.bezier(0.33, 1, 0.68, 1);

/* ── Helpers ─────────────────────────────────────────────── */

function fadeUp(f: number, at: number, dist = 20, dur = 14) {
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

function pop(f: number, fps: number, delay = 0) {
  return spring({
    frame: f - delay,
    fps,
    config: { damping: 11, mass: 0.5, stiffness: 150 },
  });
}

/* ── iPhone Frame ────────────────────────────────────────── */

const PW = 433;
const PH = 882;
const SX = 21.25;
const SY = 19.25;
const SW = 389.5;
const SH = 843.5;
const SR = 55.75;

const PhoneFrame: React.FC<{
  children: React.ReactNode;
  f: number;
  fps: number;
}> = ({ children, f, fps }) => {
  const s = pop(f, fps, 3);
  const sc = interpolate(s, [0, 1], [0.93, 1]);
  const op = interpolate(s, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${PW}/${PH}`,
        opacity: op,
        transform: `scale(${sc})`,
        transformOrigin: "top center",
      }}
    >
      {/* Screen content */}
      <div
        style={{
          position: "absolute",
          left: `${(SX / PW) * 100}%`,
          top: `${(SY / PH) * 100}%`,
          width: `${(SW / PW) * 100}%`,
          height: `${(SH / PH) * 100}%`,
          borderRadius: `${(SR / SW) * 100}% / ${(SR / SH) * 100}%`,
          overflow: "hidden",
        }}
      >
        {children}
      </div>

      {/* SVG frame */}
      <svg
        viewBox={`0 0 ${PW} ${PH}`}
        fill="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <path
          d="M2 73C2 32.68 34.68 0 75 0H357C397.32 0 430 32.68 430 73V809C430 849.32 397.32 882 357 882H75C34.68 882 2 849.32 2 809V73Z"
          fill="#1a1a1a"
        />
        <path d="M0 171C0 170.45 0.45 170 1 170H3V204H1C0.45 204 0 203.55 0 203V171Z" fill="#1a1a1a" />
        <path d="M1 234C1 233.45 1.45 233 2 233H3.5V300H2C1.45 300 1 299.55 1 299V234Z" fill="#1a1a1a" />
        <path d="M1 319C1 318.45 1.45 318 2 318H3.5V385H2C1.45 385 1 384.55 1 384V319Z" fill="#1a1a1a" />
        <path d="M430 279H432C432.55 279 433 279.45 433 280V384C433 384.55 432.55 385 432 385H430V279Z" fill="#1a1a1a" />
        <path
          d="M6 74C6 35.34 37.34 4 76 4H356C394.66 4 426 35.34 426 74V808C426 846.66 394.66 878 356 878H76C37.34 878 6 846.66 6 808V74Z"
          fill="#fff"
        />
        <path
          d="M154 48.5C154 38.28 162.28 30 172.5 30H259.5C269.72 30 278 38.28 278 48.5C278 58.72 269.72 67 259.5 67H172.5C162.28 67 154 58.72 154 48.5Z"
          fill="#000"
        />
        <circle cx="259.5" cy="48.5" r="5.5" fill="#1a1a1a" />
        <path
          d={`M${SX} 75C${SX} 44.21 46.21 ${SY} 77 ${SY}H355C385.79 ${SY} 410.75 44.21 410.75 75V807C410.75 837.79 385.79 862.75 355 862.75H77C46.21 862.75 ${SX} 837.79 ${SX} 807V75Z`}
          stroke="#333"
          strokeWidth="0.5"
          fill="none"
        />
      </svg>
    </div>
  );
};

/* ── Instagram Screen ────────────────────────────────────── */

const IgScreen: React.FC<{ f: number; fps: number }> = ({ f, fps }) => {
  /* like count */
  const likeStart = 30;
  const likeEnd = 100;
  const likeVal = Math.round(
    interpolate(f, [likeStart, likeEnd], [847, 923], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  /* double-tap heart */
  const heartPop =
    f >= 18 && f <= 34
      ? interpolate(f, [18, 23, 34], [1, 1.4, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const heartOp =
    f >= 18 && f <= 34
      ? interpolate(f, [18, 22, 30, 34], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;
  const isLiked = f >= 24;

  /* comments data */
  const commentsData = [
    { u: "sarah.interiors", t: "This location is unreal 😍", bg: "linear-gradient(135deg,#f09433,#e6683c)", initials: "SI" },
    { u: "mike.realtor", t: "What's the asking price?", bg: "linear-gradient(135deg,#4facfe,#00f2fe)", initials: "MR" },
    { u: "jess.builds", t: "That pool is everything 🏊", bg: "linear-gradient(135deg,#43e97b,#38f9d7)", initials: "JB" },
    { u: "david.homes", t: "Is this still available?", bg: "linear-gradient(135deg,#fa709a,#fee140)", initials: "DH" },
    { u: "emma.design", t: "DM sent! 🙋‍♀️", bg: "linear-gradient(135deg,#a18cd1,#fbc2eb)", initials: "ED" },
    { u: "alex.props", t: "Can you share details?", bg: "linear-gradient(135deg,#ffecd2,#fcb69f)", initials: "AP" },
  ];

  const commentStart = 42;
  const commentInterval = 14;

  /* notification badge count */
  const notifCount = Math.round(
    interpolate(f, [40, 120], [0, 31], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#fff",
        display: "flex",
        flexDirection: "column",
        fontFamily: FONT,
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Status Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "14px 28px 8px",
          fontSize: 44,
          fontWeight: 600,
          color: "#000",
          flexShrink: 0,
        }}
      >
        <span>9:41</span>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <svg width="54" height="34" viewBox="0 0 58 36" fill="none">
            <rect x="0" y="26" width="10" height="10" rx="2" fill="#000" />
            <rect x="14" y="18" width="10" height="18" rx="2" fill="#000" />
            <rect x="28" y="10" width="10" height="26" rx="2" fill="#000" />
            <rect x="42" y="0" width="10" height="36" rx="2" fill="#000" />
          </svg>
          <svg width="44" height="36" viewBox="0 0 48 40" fill="#000">
            <path d="M24 36c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4zm-10-8c3.3 0 6.3 1.3 8.5 3.5l-3 3C17.8 31.8 16 31 14 31s-3.8.8-5.5 2.5l-3-3C7.3 29.3 10.3 28 14 28zm-10-8c5.5 0 10.5 2.2 14.1 5.9l-3 3C12.2 24.5 8.2 23 4 23v-3z" />
          </svg>
          <svg width="70" height="34" viewBox="0 0 76 36" fill="none">
            <rect x="1" y="4" width="64" height="28" rx="6" stroke="#000" strokeWidth="3" />
            <rect x="5" y="8" width="48" height="20" rx="3" fill="#000" />
            <rect x="67" y="12" width="6" height="12" rx="2" fill="#000" />
          </svg>
        </div>
      </div>

      {/* Post Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "12px 18px",
          gap: 12,
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: "50%",
            background:
              "linear-gradient(135deg, #f09433, #e6683c, #dc2743, #cc2366, #bc1888)",
            padding: 3,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #667eea, #764ba2)",
              border: "3px solid #fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            LH
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#000" }}>
            luxury.homes
          </div>
          <div style={{ fontSize: 30, color: "#8e8e8e", marginTop: 1 }}>
            Beverly Hills, CA
          </div>
        </div>
        <div style={{ fontSize: 46, color: "#262626", fontWeight: 700, letterSpacing: 3 }}>
          •••
        </div>
      </div>

      {/* Property Image — real photo via public/ */}
      <div
        style={{
          width: "100%",
          aspectRatio: "1/1",
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
          background: "#111",
        }}
      >
        <Img
          src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=800&fit=crop&q=80"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* location tag */}
        <div
          style={{
            position: "absolute",
            bottom: 14,
            left: 14,
            padding: "6px 14px",
            borderRadius: 6,
            background: "rgba(0,0,0,0.55)",
            fontSize: 28,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          📍 Beverly Hills, CA
        </div>

        {/* double-tap heart */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) scale(${heartPop})`,
            fontSize: 90,
            opacity: heartOp,
            filter: "drop-shadow(0 6px 30px rgba(0,0,0,0.3))",
          }}
        >
          ❤️
        </div>
      </div>

      {/* Action Bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "10px 16px 6px",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <span style={{ fontSize: 46 }}>{isLiked ? "❤️" : "🤍"}</span>
        <span style={{ fontSize: 46 }}>💬</span>
        <span style={{ fontSize: 46 }}>📤</span>
        <div style={{ flex: 1 }} />
        <span style={{ fontSize: 46 }}>🔖</span>
      </div>

      {/* Likes */}
      <div
        style={{
          padding: "2px 16px 6px",
          fontSize: 40,
          fontWeight: 700,
          color: "#000",
          flexShrink: 0,
        }}
      >
        {likeVal.toLocaleString()} likes
      </div>

      {/* Caption */}
      <div
        style={{
          padding: "0 16px 6px",
          fontSize: 34,
          color: "#000",
          lineHeight: 1.3,
          flexShrink: 0,
        }}
      >
        <span style={{ fontWeight: 700 }}>luxury.homes</span>{" "}
        <span style={{ color: "#333" }}>
          Stunning 4BR modern villa with infinity pool.
        </span>
      </div>

      {/* View all comments */}
      <div
        style={{
          padding: "10px 16px 6px",
          fontSize: 32,
          color: "#8e8e8e",
          flexShrink: 0,
        }}
      >
        View all {52 + notifCount} comments
      </div>

      {/* ── Comments list ── */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          padding: "0 16px",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {commentsData.map((c, i) => {
          const cAt = commentStart + i * commentInterval;
          const cs = pop(f, fps, cAt);
          const cy = interpolate(cs, [0, 1], [20, 0]);
          const co = interpolate(cs, [0, 1], [0, 1]);

          return (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 10,
                padding: "6px 0",
                opacity: co,
                transform: `translateY(${cy}px)`,
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  background: c.bg,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                {c.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                {/* Username + comment */}
                <div style={{ fontSize: 32, color: "#000", lineHeight: 1.4 }}>
                  <span style={{ fontWeight: 700, marginRight: 6 }}>{c.u}</span>
                  <span style={{ color: "#333" }}>{c.t}</span>
                </div>
                {/* Like + reply + time */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    marginTop: 4,
                    fontSize: 26,
                    color: "#8e8e8e",
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 4 }}>
                    🤍 0
                  </span>
                  <span>Reply</span>
                  <span>now</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Input bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          padding: "8px 16px 20px",
          gap: 10,
          borderTop: "1px solid #efefef",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #667eea, #764ba2)",
            flexShrink: 0,
          }}
        />
        <div
          style={{
            flex: 1,
            padding: "8px 14px",
            borderRadius: 20,
            background: "#f5f5f5",
            fontSize: 30,
            color: "#8e8e8e",
          }}
        >
          Add a comment...
        </div>
      </div>

      {/* Notification badge floating inside phone */}
      {notifCount > 5 && (
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 14,
            width: 48,
            height: 48,
            borderRadius: "50%",
            background: "#ff3b30",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            fontWeight: 700,
            color: "#fff",
            opacity: interpolate(notifCount, [5, 15], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {notifCount}
        </div>
      )}
    </div>
  );
};

/* ── Main Composition ────────────────────────────────────── */

export const PropertyLeadScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const f = frame;

  const bgOp = interpolate(f, [0, 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const headFade = fadeUp(f, 6, 18, 14);

  const endFade = interpolate(
    f,
    [durationInFrames - 15, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(170deg, #0a0a0a 0%, #111827 50%, #0f172a 100%)",
        fontFamily: FONT,
        opacity: bgOp * endFade,
      }}
    >
      {/* ambient glow */}
      <div
        style={{
          position: "absolute",
          top: "30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Scene badge */}
      <div
        style={{
          position: "absolute",
          top: 48,
          left: "50%",
          transform: "translateX(-50%)",
          ...fadeUp(f, 2, 12, 10),
        }}
      >
        <div
          style={{
            padding: "8px 24px",
            borderRadius: 999,
            background: "rgba(99,102,241,0.15)",
            border: "1px solid rgba(99,102,241,0.3)",
            fontSize: 20,
            fontWeight: 700,
            color: "#818cf8",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Scene 1
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: 0,
          right: 0,
          textAlign: "center",
          padding: "0 60px",
          ...headFade,
        }}
      >
        <div
          style={{
            fontSize: 50,
            fontWeight: 800,
            color: "#fff",
            lineHeight: 1.15,
            letterSpacing: "-0.02em",
          }}
        >
          Your property post
          <br />
          is getting{" "}
          <span
            style={{
              background:
                "linear-gradient(135deg, #818cf8, #a78bfa)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            attention
          </span>
        </div>
      </div>

      {/* iPhone — centered, takes most of the vertical space */}
      <div
        style={{
          position: "absolute",
          top: 220,
          left: "50%",
          transform: "translateX(-50%)",
          width: 720,
        }}
      >
        <PhoneFrame f={f} fps={fps}>
          <IgScreen f={f} fps={fps} />
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};
