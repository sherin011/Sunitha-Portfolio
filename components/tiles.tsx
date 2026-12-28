'use client'
import { useState } from 'react'
import { Cable } from 'lucide-react'
export default function Tiles({
  items,
}: {
  items: { title: string; description: string; path?: string }[]
}) {
  const [active, setActive] = useState(0)
  return (
    <div className="toolkit">
      <div className="tiles">
        {items.map(({ path, title }, i) => (
          <button
            type="button"
            key={title}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            {path ? (
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor">
                <path d={path} />
              </svg>
            ) : (
              <Cable />
            )}
            {title}
          </button>
        ))}
      </div>
      <p className="panel insight" aria-live="polite" aria-atomic="true">
        <strong>{items[active].title}</strong>
        {items[active].description}
      </p>
    </div>
  )
}
