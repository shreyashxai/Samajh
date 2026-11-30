import React from 'react';

export default function RingLogo({ state = 'idle' }) {
  const strips = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className={`ring-wrap ${state}`} aria-label={`Samajh voice ring (${state})`}>
      <svg className="ring-svg" viewBox="0 0 160 160" fill="none">
        <defs>
          <linearGradient id="samajhGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8E8276" />
            <stop offset="50%" stopColor="#FF8B62" />
            <stop offset="100%" stopColor="#FF6A3D" />
          </linearGradient>
        </defs>
        {strips.map((i) => {
          const angle = (i * 360) / strips.length;
          const ry = 22 + Math.sin((i / strips.length) * Math.PI * 2) * 8;
          return (
            <ellipse
              key={i}
              cx="80"
              cy="80"
              rx="48"
              ry={ry}
              stroke="url(#samajhGrad)"
              strokeWidth="2.2"
              strokeOpacity={0.35 + (i % 6) * 0.1}
              transform={`rotate(${angle} 80 80)`}
            />
          );
        })}
      </svg>
    </div>
  );
}
