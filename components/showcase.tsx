'use client'

import { useState } from 'react'
import Image from 'next/image'

const screens = [
  ['tatzo9', 'Feed'],
  ['tatzo63', 'Profile'],
  ['tatzo69', 'Booking'],
]

export default function Showcase({ active }: { active: boolean }) {
  const [screen, choose] = useState(1)
  return (
    <div className="showcase">
      <div className="phone-group">
        {screens.map(([src, name], i) => (
          <button
            key={name}
            type="button"
            disabled={!active}
            className={'phone slot' + ((i - screen + 3) % 3)}
            aria-label={'Show Tatzo ' + name}
            aria-pressed={screen === i}
            onClick={() => choose(i)}
          >
            <Image
              width={480}
              height={1080}
              src={'/' + src + '.webp'}
              alt={'Tatzo ' + name}
              draggable={false}
            />
          </button>
        ))}
      </div>
      <div className="screen-switch" role="group" aria-label="Tatzo app screens">
        {screens.map(([, name], i) => (
          <button
            key={name}
            type="button"
            disabled={!active}
            aria-pressed={screen === i}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
