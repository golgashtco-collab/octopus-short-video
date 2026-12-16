import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { clamp01, smooth, window01 } from "../lib";

type Frame = { x: number; y: number; nx: number; ny: number; w: number };

const BASE_X = 420;
const BASE_STEP = 240 / 7;
const BASE_Y = 880;
const ARM_LENGTH = 470;
const SEGMENTS = 16;

const armFrame = (index: number, seconds: number): Frame[] => {
  const detach = smooth(clamp01((seconds - 36.1) / 2.2));
  const offsetX = index === 0 ? -170 * detach : 0;
  const offsetY = index === 0 ? 210 * detach : 0;

  const bx = BASE_X + index * BASE_STEP;
  const angle = ((150 - (index * 120) / 7) * Math.PI) / 180;
  const dx = Math.cos(angle);
  const dy = Math.sin(angle);
  const px = -dy;
  const py = dx;

  const points = Array.from({ length: SEGMENTS + 1 }, (_, k) => {
    const s = k / SEGMENTS;
    const wave =
      Math.sin(s * Math.PI * 2.2 - seconds * 2.4 + index * 0.9) *
      (30 + 60 * s);
    return {
      x: bx + offsetX + dx * s * ARM_LENGTH + px * wave,
      y: BASE_Y + offsetY + dy * s * ARM_LENGTH + py * wave,
      s,
    };
  });

  return points.map((point, k) => {
    const prev = points[Math.max(0, k - 1)];
    const next = points[Math.min(points.length - 1, k + 1)];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty) || 1;
    return {
      x: point.x,
      y: point.y,
      nx: -ty / len,
      ny: tx / len,
      w: 46 * (1 - 0.7 * point.s),
    };
  });
};

const outline = (frame: Frame[]) => {
  const left = frame.map(
    (q) => `${(q.x + (q.nx * q.w) / 2).toFixed(1)},${(q.y + (q.ny * q.w) / 2).toFixed(1)}`,
  );
  const right = frame
    .map(
      (q) => `${(q.x - (q.nx * q.w) / 2).toFixed(1)},${(q.y - (q.ny * q.w) / 2).toFixed(1)}`,
    )
    .reverse();
  return `M${left.concat(right).join(" L")} Z`;
};

export const Octopus: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seconds = frame / fps;

  const bodyOpacity = clamp01((seconds - 5.4) / 0.8);
  const look = smooth(clamp01((seconds - 30.2) / 2)) * 16;
  const stubOpacity = clamp01((seconds - 36.1) / 0.6);
  const mapOpacity = window01(seconds, 24.8, 36.0, 0.5);
  const taste = window01(seconds, 13.5, 25.0, 1);

  return (
    <g opacity={bodyOpacity}>
      {Array.from({ length: 8 }, (_, i) => {
        const arm = armFrame(i, seconds);
        return (
          <g key={i}>
            <path d={outline(arm)} fill="#2fb8c4" />
            {arm.slice(2, 12).map((q, k) => {
              const pulseAt = 18.8 + i * 0.3 + k * 0.06;
              const g = Math.exp(-((seconds - pulseAt) ** 2) / 0.05) * taste;
              const cx = q.x + q.nx * q.w * 0.22;
              const cy = q.y + q.ny * q.w * 0.22;
              return (
                <circle
                  key={k}
                  cx={cx}
                  cy={cy}
                  r={(2.6 + q.w * 0.09) * (1 + 0.5 * g)}
                  fill={g > 0.4 ? "#ffd166" : "#9ff0f5"}
                  opacity={0.4 + 0.6 * Math.min(1, g)}
                />
              );
            })}
          </g>
        );
      })}

      <ellipse
        cx={540}
        cy={760}
        rx={200}
        ry={235}
        fill="none"
        stroke="#ffd166"
        strokeWidth={6}
        strokeDasharray="18 14"
        opacity={mapOpacity}
      />

      <ellipse cx={540} cy={760} rx={150} ry={190} fill="#2fb8c4" />
      <ellipse cx={500} cy={690} rx={58} ry={78} fill="#ffffff" opacity={0.14} />

      <circle cx={420} cy={880} r={26} fill="#ef476f" opacity={stubOpacity} />

      <circle cx={482} cy={740} r={34} fill="#ffffff" />
      <circle cx={598} cy={740} r={34} fill="#ffffff" />
      <circle cx={482} cy={740 + look} r={15} fill="#0c2233" />
      <circle cx={598} cy={740 + look} r={15} fill="#0c2233" />
    </g>
  );
};