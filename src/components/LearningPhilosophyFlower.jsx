import React from 'react';

export default function LearningPhilosophyFlower({ approaches, activeId, onSelect }) {
  const petalAngles = [-90, -30, 30, 90, 150, 210];

  return (
    <div className="relative flex flex-col items-center">
      <svg
        viewBox="0 0 420 420"
        className="w-full max-w-[380px] sm:max-w-[420px] h-auto"
        role="img"
        aria-label="Play-Based Learning Philosophy Flower with six interactive approaches"
      >
        {/* Subtle leaves behind flower */}
        <path
          d="M210 210 C120 350 90 385 110 400 C150 400 185 330 210 210 Z"
          fill="#DCECC3"
        />
        <path
          d="M210 210 C300 350 330 385 310 400 C270 400 235 330 210 210 Z"
          fill="#C6DDB0"
        />

        {approaches.map((item, idx) => {
          const angle = petalAngles[idx];
          const rad = (angle * Math.PI) / 180;
          const cx = 210 + Math.cos(rad) * 114;
          const cy = 210 + Math.sin(rad) * 114;
          const isSelected = activeId === item.id;

          return (
            <g
              key={item.id}
              className="garden-flower-petal"
              onClick={() => onSelect(item.id)}
              role="button"
              tabIndex={0}
              aria-label={`Select ${item.title}`}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelect(item.id);
                }
              }}
            >
              <circle
                cx={cx}
                cy={cy}
                r={isSelected ? 66 : 60}
                fill={item.petalColor}
                stroke={isSelected ? '#294A37' : '#FFFEFA'}
                strokeWidth={isSelected ? 4 : 3}
              />
              <text
                x={cx}
                y={cy - 8}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill={item.textColor}
              >
                {item.number}
              </text>
              <text
                x={cx}
                y={cy + 10}
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="800"
                fill="#294A37"
              >
                {item.shortTitle}
              </text>
            </g>
          );
        })}

        {/* Central Circle */}
        <circle
          cx="210"
          cy="210"
          r="66"
          fill="#FFFEFA"
          stroke="#426B50"
          strokeWidth="4"
        />
        <text
          x="210"
          y="200"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#294A37"
          fontFamily="'Baloo 2', sans-serif"
        >
          Curiosity
        </text>
        <text
          x="210"
          y="222"
          textAnchor="middle"
          fontSize="16"
          fontWeight="800"
          fill="#426B50"
          fontFamily="'Baloo 2', sans-serif"
        >
          Grows Here.
        </text>
      </svg>
    </div>
  );
}
