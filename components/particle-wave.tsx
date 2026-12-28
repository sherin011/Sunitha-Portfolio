import type { CSSProperties } from 'react'

// Each dotted strand has its own starting position. All strands settle onto
// the same swell as the junction enters the viewport, without a frame loop.
const currents = Array.from({ length: 10 }, (_, i) => {
  const y = (i - 4.5) * 2
  return {
    curve: `M-100 98 C160 ${20 + 2 * y} 298 ${164 - y} 520 ${100 + y}
      S770 ${30 + y} 936 ${83 - y} S1170 ${140 - y} 1330 ${80 + y}`,
    offset: {
      '--drift-x': ((i * 71) % 245) - 116 + 'px',
      '--drift-y': ((i * 37) % 120) - 75 + 'px',
    } as CSSProperties,
  }
})

export default function ParticleWave() {
  return (
    <div className="particle-wave" aria-hidden="true">
      <svg viewBox="0 0 1200 180" preserveAspectRatio="none" fill="none">
        <defs>
          <linearGradient id="tidal-spectrum">
            <stop stopColor="var(--purple)" stopOpacity=".22" />
            <stop offset=".3" stopColor="var(--spot)" />
            <stop offset=".57" stopColor="var(--surf)" />
            <stop offset=".8" stopColor="var(--purple)" />
            <stop offset="1" stopColor="var(--spot)" stopOpacity=".2" />
          </linearGradient>
        </defs>
        <g stroke="url(#tidal-spectrum)" strokeLinecap="round">
          {currents.map(({ curve, offset }, i) => (
            <path
              key={i}
              d={curve}
              className="wave-dots"
              style={offset}
              strokeWidth={i % 3 === 0 ? 2 : 1.25}
              strokeDasharray={`0.1 ${6 + i}`}
              strokeDashoffset={i * 2.2}
            />
          ))}
          <g className="wave-crest">
            {currents.map(({ curve }, i) => (
              <path
                key={i}
                d={curve}
                strokeWidth={i === 4 ? 1.6 : 0.85}
                opacity={i === 4 ? 1 : 0.29}
              />
            ))}
          </g>
        </g>
      </svg>
    </div>
  )
}
