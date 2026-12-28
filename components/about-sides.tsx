'use client'

import { useState } from 'react'
import { Braces, Sparkles, PencilLine, UserRound, GraduationCap } from 'lucide-react'

const sides = [
  [
    Braces,
    'Builder',
    'A booking button is easy. I want to know what happens when two people tap it for the same slot.',
  ],
  [
    PencilLine,
    'Digital Creator',
    'I write copy, shape brand visuals and build the page people land on after the ad.',
  ],
  [
    Sparkles,
    'AI Explorer',
    'I like seeing both ends of AI work, from annotating audio to building the interface a researcher uses.',
  ],
] as const

const choices = [[UserRound, 'My story'], [GraduationCap, 'Education'], ...sides] as const

export default function AboutSides() {
  const [selected, select] = useState(0)
  return (
    <div className="wrap about-layout">
      <div className="side-picker" role="group" aria-label="About Sunitha">
        {choices.map(([Icon, title], index) => (
          <button
            type="button"
            key={title}
            aria-pressed={selected === index}
            onClick={() => select(index)}
          >
            <Icon size={18} aria-hidden />
            {title}
          </button>
        ))}
      </div>
      <div className="bento" aria-live="polite">
        <div className="panel bio" data-selected={selected === 0}>
          <div>
            <h3>Curiosity has a deadline.</h3>
            <p>
              I’m Sunitha Sahaya Serin. I grew up in Ramanathapuram, where the Pamban Bridge
              connects an island to the mainland. I connect people to products, screens to APIs and,
              occasionally, a very stubborn database.
            </p>
            <p>My rule for shipping on time? Get the awkward questions out of the way early.</p>
          </div>
        </div>
        <div className="panel education" data-selected={selected === 1}>
          <small>
            <GraduationCap size={22} aria-hidden />
            2022 — 2026
          </small>
          <h3>B.Tech in Artificial Intelligence &amp; Data Science</h3>
          <p>Syed Ammal Engineering College, Ramanathapuram · CGPA 7.9</p>
        </div>

        {sides.map(([Icon, title, copy], index) => (
          <article className="panel" key={title} data-selected={index + 2 === selected}>
            <h3>
              <Icon size={22} aria-hidden />
              {title}
            </h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
