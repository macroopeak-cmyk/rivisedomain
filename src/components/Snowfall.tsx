import type { CSSProperties } from 'react'

const flakes = Array.from({ length: 34 }, (_, index) => index)

export function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => {
        const size = 2 + (flake % 3)
        const style = {
          left: `${(flake * 37) % 100}%`,
          width: `${size}px`,
          height: `${size}px`,
          opacity: 0.35 + (flake % 5) * 0.12,
          animationDelay: `-${(flake * 7) % 24}s`,
          animationDuration: `${15 + (flake % 7) * 2}s`,
          '--snow-drift': `${(flake % 2 ? -1 : 1) * (18 + (flake * 13) % 90)}px`,
        } as CSSProperties

        return <span className="snowflake" key={flake} style={style} />
      })}
    </div>
  )
}
