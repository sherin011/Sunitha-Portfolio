'use client'

import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'

const chapters = [
  {
    name: 'Internship',
    when: 'Jan — Mar 2026',
    title: 'The first API',
    text: 'I went from writing about tech at InAmigos to building a MERN app at Eduversity. My favourite part? Following a click from a React form through Express, into MongoDB and back.',
    art: 'api',
    alt: 'Illustration of a laptop connected to a database',
  },
  {
    name: 'Tatzo',
    when: 'March 2026',
    title: 'My own release cycle',
    text: 'I started Tatzo in March. I wrote the features, tested them and put them in front of tattoo artists and customers. The bug reports knew exactly where to find me.',
    art: 'tatzo',
    alt: 'Tatzo artist profile and booking screens from my product demo',
  },
  {
    name: 'Graduation',
    when: 'Class of 2026',
    title: 'From campus to customers',
    text: 'I graduated in AI & Data Science from Syed Ammal Engineering College. I still show my work early. Someone in the room always asks the one question I missed.',
    art: 'graduation',
    alt: 'Entrance to Syed Ammal Engineering College in Ramanathapuram at dusk',
  },
  {
    name: 'Client work',
    when: 'Client projects · 2026',
    title: 'Two very different briefs',
    text: 'Tamizhini needed a short route to booking a room or a ride. Prana needed space for the art to speak first. Now I ask the same question before I draw a single screen. What did the visitor come here to do?',
    art: 'clients',
    alt: 'My live websites for Tamizhini Tours & Travels and Prana Tattoo Studio',
  },
  {
    name: 'New skills',
    when: 'Mobile & audio · 2026',
    title: 'A smaller screen',
    text: 'React Native taught me to design for a thumb. Audio annotation taught me to listen twice. I completed 106 tasks with NeevLabs, and I still catch myself reaching for replay.',
    art: 'audio',
    alt: 'Illustration of studio headphones and a glowing sound wave',
  },
]

const count = chapters.length
const wrap = (i: number) => (i + count) % count

function ChapterArt({ art, alt }: (typeof chapters)[number]) {
  if (art === 'tatzo')
    return (
      <span className="album-phones" role="img" aria-label={alt}>
        {[9, 63, 69].map((id) => (
          <Image
            key={id}
            src={'/tatzo' + id + '.webp'}
            width={480}
            height={1080}
            alt=""
            draggable={false}
          />
        ))}
      </span>
    )
  if (art === 'clients')
    return (
      <span className="album-sites" role="img" aria-label={alt}>
        {[2, 3].map((id) => (
          <Image
            key={id}
            src={'/site' + id + '.webp'}
            width={1240}
            height={775}
            alt=""
            draggable={false}
          />
        ))}
      </span>
    )
  return (
    <Image
      src={art === 'graduation' ? '/journey/college.png' : '/journey/' + art + '.webp'}
      alt={alt}
      fill
      draggable={false}
      className="album-print"
    />
  )
}

export default function Journey() {
  const [step, setStep] = useState(0)
  const gesture = useRef<{ x: number; y: number } | null>(null)
  const rail = useRef<HTMLDivElement>(null)
  const active = chapters[step]
  function change(next: number, focus = false) {
    const index = wrap(next)
    setStep(index)
    if (focus) rail.current?.querySelectorAll('button')[index].focus({ preventScroll: true })
  }
  function navigate(e: KeyboardEvent<HTMLElement>) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return
    const next = { ArrowRight: step + 1, ArrowLeft: step - 1, Home: 0, End: count - 1 }[e.key]
    if (next === undefined) return
    e.preventDefault()
    change(next, true)
  }
  function dragStart(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return
    gesture.current = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  function dragEnd(e: PointerEvent<HTMLDivElement>) {
    if (!gesture.current || !e.isPrimary) return
    const dx = e.clientX - gesture.current.x,
      dy = e.clientY - gesture.current.y
    gesture.current = null
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) change(step - Math.sign(dx))
  }
  return (
    <section
      className="wrap block"
      id="journey"
      aria-labelledby="journey-title"
      aria-roledescription="carousel"
      onKeyDown={navigate}
    >
      <div className="journey-heading">
        <div>
          <p className="label">05 / My 2026 journey</p>
          <h2 id="journey-title">
            One year. <em>Five chapters.</em>
          </h2>
        </div>
        <div className="journey-controls">
          <button className="round" aria-label="Previous chapter" onClick={() => change(step - 1)}>
            <ArrowLeft />
          </button>
          <button className="round" aria-label="Next chapter" onClick={() => change(step + 1)}>
            <ArrowRight />
          </button>
        </div>
      </div>
      <div className="journey-view">
        <div
          className="album"
          onPointerDown={dragStart}
          onPointerUp={dragEnd}
          onPointerCancel={() => {
            gesture.current = null
          }}
        >
          <div className="album-frame" key={active.art}>
            <ChapterArt {...active} />
            <span className="frame-caption" aria-hidden>
              <b>0{step + 1}</b>
              {active.name}
            </span>
          </div>
        </div>
        <div className="chapter" aria-live="polite" aria-atomic="true">
          <small>{active.when}</small>
          <h3>{active.title}</h3>
          <p>{active.text}</p>
        </div>
      </div>
      <div className="rail" ref={rail} role="group" aria-label="Journey chapters">
        {chapters.map((entry, i) => (
          <button
            aria-label={'0' + (i + 1) + ' ' + entry.name}
            key={entry.art}
            aria-pressed={step === i}
            onClick={() => change(i)}
          >
            <span>0{i + 1}</span> {entry.name}
          </button>
        ))}
      </div>
    </section>
  )
}
