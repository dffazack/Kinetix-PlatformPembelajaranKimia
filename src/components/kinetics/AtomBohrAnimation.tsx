'use client';

import React from 'react';

interface AtomBohrAnimationProps {
  size?: number;
  color?: string;
  electronColor?: string;
  speed?: number;
  showRings?: boolean;
}

export default function AtomBohrAnimation({
  size = 56,
  color = '#00A3A3',
  electronColor = '#A3E635',
  showRings = true,
}: AtomBohrAnimationProps) {
  return (
    <div
      className="relative flex items-center justify-center select-none pointer-events-none"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Nucleus Core */}
        <circle cx="50" cy="50" r="7" fill={color} className="animate-pulse" />
        <circle cx="48" cy="48" r="3" fill="#FFFDD0" opacity="0.8" />

        {showRings && (
          <>
            {/* Orbit 1: Horizontal Ellipse */}
            <g className="origin-center animate-[spin_6s_linear_infinite]">
              <ellipse
                cx="50"
                cy="50"
                rx="42"
                ry="16"
                stroke={color}
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.45"
              />
              <circle cx="92" cy="50" r="3.5" fill={electronColor} />
            </g>

            {/* Orbit 2: 60deg Tilted Ellipse */}
            <g
              className="origin-center animate-[spin_8s_linear_infinite]"
              style={{ transform: 'rotate(60deg)' }}
            >
              <ellipse
                cx="50"
                cy="50"
                rx="42"
                ry="16"
                stroke={color}
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.45"
              />
              <circle cx="8" cy="50" r="3.5" fill={electronColor} />
            </g>

            {/* Orbit 3: 120deg Tilted Ellipse */}
            <g
              className="origin-center animate-[spin_10s_linear_infinite_reverse]"
              style={{ transform: 'rotate(120deg)' }}
            >
              <ellipse
                cx="50"
                cy="50"
                rx="42"
                ry="16"
                stroke={color}
                strokeWidth="1.2"
                strokeDasharray="4 2"
                opacity="0.45"
              />
              <circle cx="92" cy="50" r="3.5" fill="#FF69B4" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}

