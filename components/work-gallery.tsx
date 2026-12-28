'use client'

import Image from 'next/image'
import { useState, useRef, type MouseEvent, type TouchEvent, type KeyboardEvent } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  ChartNoAxesCombined,
  MessagesSquare,
  Database,
  ChevronDown,
} from 'lucide-react'
import Showcase from './showcase'

const work = [
  {
    id: 'tatzo',
    name: 'Tatzo',
    short: 'Tatzo',
    kind: 'Flagship · Web & mobile',
    summary:
      'Found a tattoo you love? I built Tatzo so you can find the artist, check their availability and request a session in one place.',
    build:
      'I built the web and mobile apps, authentication and separate workflows for customers, artists and admins. Artists manage their calendars and respond to booking requests. I connected Firebase services, notifications and payment features, and handle API testing, deployment and ongoing releases.',
    tools: ['React Native', 'React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Firebase'],
    links: [
      ['Visit Tatzo', 'https://tatzo.co.in/'],
      ['Google Play', 'https://play.google.com/store/apps/details?id=com.tatzo.app'],
    ],
  },
  {
    id: 'travel',
    name: 'Tamizhini Tours & Travels',
    short: 'Tamizhini',
    kind: 'Travel · Client website',
    image: 'site2',
    summary:
      'Travellers in Rameswaram need a room, a ride or both. I built a site with separate enquiry paths for cars and accommodation.',
    build:
      'I started with a v0 prototype, refined the layout and styling for the client’s brand, connected the enquiry forms to Node.js and deployed the site on Vercel.',
    tools: ['Next.js', 'Node.js', 'v0', 'Vercel'],
    links: [['Live site', 'https://v0-tamizhini-toursand-travels.vercel.app/']],
  },
  {
    id: 'prana',
    name: 'Prana Tattoo Studio',
    short: 'Prana',
    kind: 'Tattoo · Client website',
    image: 'site3',
    summary:
      'Clients want to see the artist’s work before booking. I built a responsive gallery with a direct route from the studio’s portfolio to an enquiry.',
    build:
      'The site brings artists, services and hygiene information together. I built the mobile and desktop layouts, connected the contact and booking flows, and deployed and maintained the website.',
    tools: ['HTML', 'CSS', 'JavaScript'],
    links: [['Live site', 'https://pranatattoo-studio.co.in/']],
  },
  {
    id: 'results',
    name: 'Student Result Management',
    short: 'Student results',
    kind: 'Education · Technical project',
    image: 'student',
    summary:
      'Teachers shouldn’t have to reach for a calculator after every student. I built a marks form that calculates grades and keeps the records together.',
    build:
      'I used React and TypeScript with Caffeine to validate marks across five subjects, calculate the total and average, and present the resulting grades in a records table.',
    tools: ['React', 'TypeScript', 'Caffeine'],
    links: [
      ['Live site', 'https://student-result-management-system-kc2.caffeine.xyz/'],
      ['Repository', 'https://github.com/sherin011/student-result-management-system'],
    ],
  },
  {
    id: 'performance',
    name: 'Performance Management System',
    short: 'Performance',
    kind: 'MERN · Technical project',
    summary:
      'Teams needed to review performance and feedback together. I built a dashboard that connects ratings and written feedback to interactive charts.',
    build:
      'I built authentication, rating and feedback workflows in React, exposed REST APIs through Node.js and Express, and stored records in MongoDB so they remain available between reviews.',
    tools: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    links: [],
  },
]

const count = work.length
const wrap = (index: number) => (index + count) % count
const number = (i: number) => String(i + 1).padStart(2, '0')

function Device({ project, active }: { project: (typeof work)[number]; active: boolean }) {
  if (project.id === 'tatzo') return <Showcase active={active} />
  if (project.image)
    return (
      <div className="screen-set">
        <div className="laptop">
          <Image
            src={'/' + project.image + '.webp'}
            width={1240}
            height={775}
            alt={project.name + ' live website'}
            draggable={false}
          />
        </div>
      </div>
    )
  return (
    <div className="screen-set">
      <div
        className="workflow"
        role="img"
        aria-label="Project workflow diagram. Ratings and feedback pass through a REST API to MongoDB and appear in dashboard charts."
      >
        <small>System flow</small>
        <div>
          <span>
            <MessagesSquare />
            Feedback
          </span>
          <ArrowRight />
          <span>
            <Database />
            Records
          </span>
          <ArrowRight />
          <span>
            <ChartNoAxesCombined />
            Reports
          </span>
        </div>
      </div>
    </div>
  )
}

// Reuse a clipped set of rings per card without changing pointer or scroll handling.
function ripple(event: MouseEvent<HTMLDivElement>, pressed: boolean) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const layer = event.currentTarget.querySelector<HTMLElement>('.water-rings')
  if (!layer?.animate) return
  const bounds = event.currentTarget.getBoundingClientRect()
  const keyboard = pressed && event.detail === 0
  const x = keyboard ? 0.5 : (event.clientX - bounds.left) / bounds.width
  const y = keyboard ? 0.5 : (event.clientY - bounds.top) / bounds.height
  layer.style.left = x * 100 + '%'
  layer.style.top = y * 100 + '%'
  for (const animation of layer.getAnimations()) animation.cancel()
  layer.animate(
    [
      { transform: 'scale(.08)', opacity: 0 },
      { opacity: pressed ? 0.82 : 0.46, offset: 0.16 },
      { transform: pressed ? 'scale(1.25)' : 'scale(.85)', opacity: 0 },
    ],
    { duration: pressed ? 880 : 720, easing: 'cubic-bezier(.2,.52,.4,1)' },
  )
}

export default function WorkGallery() {
  const [index, setIndex] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const active = work[index]
  function go(next: number) {
    if (wrap(next) === index) return
    setExpanded(false)
    setIndex(wrap(next))
  }
  function navigate(e: KeyboardEvent<HTMLElement>) {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    if ((e.target as HTMLElement).closest('.work-stage,.work-info'))
      e.currentTarget.focus({ preventScroll: true })
    go(index + (e.key === 'ArrowRight' ? 1 : -1))
  }
  function finishSwipe(e: TouchEvent) {
    const start = touch.current
    touch.current = null
    if (!start || e.touches.length) return
    const dx = e.changedTouches[0].clientX - start.x
    const dy = e.changedTouches[0].clientY - start.y
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) go(index - Math.sign(dx))
  }
  return (
    <section
      id="projects"
      className="wrap block"
      aria-label="Selected work"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={navigate}
    >
      <div className="work-heading">
        <div>
          <p className="label">03 / Portfolio</p>
          <h2>
            Selected <em>work.</em>
          </h2>
        </div>
        <div className="work-controls">
          <span className="work-count" aria-hidden>
            <b>{number(index)}</b> / {number(count - 1)}
          </span>
          <button
            className="round"
            type="button"
            aria-label="Previous project"
            onClick={() => go(index - 1)}
          >
            <ArrowLeft />
          </button>
          <button
            className="round"
            type="button"
            aria-label="Next project"
            onClick={() => go(index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
      <div
        className="work-stage"
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null
        }}
        onTouchEnd={finishSwipe}
        onTouchCancel={() => {
          touch.current = null
        }}
      >
        {work.map((item, i) => {
          const slot = wrap(i - index + 2) - 2
          return (
            <div
              key={item.id}
              data-project={item.id}
              data-slot={slot}
              className="work-slide"
              aria-hidden={Math.abs(slot) > 1}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') ripple(event, false)
              }}
              onClickCapture={(event) => ripple(event, true)}
            >
              <div className="work-art" aria-hidden={slot !== 0}>
                <Device project={item} active={slot === 0} />
                <span aria-hidden="true" className="water-rings" />
              </div>
              {Math.abs(slot) === 1 && (
                <button
                  type="button"
                  className="work-adjacent"
                  aria-label={'View ' + item.short + ' project'}
                  onClick={(e) => {
                    e.currentTarget.closest('section')?.focus({ preventScroll: true })
                    go(i)
                  }}
                >
                  <span>
                    {item.short}
                    <ArrowUpRight size={15} />
                  </span>
                </button>
              )}
            </div>
          )
        })}
      </div>
      <div className="work-picks" role="group" aria-label="Choose a project">
        {work.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={index === i}
            aria-label={'Show ' + item.name}
            onClick={() => go(i)}
          >
            <span />
          </button>
        ))}
      </div>
      <article className="work-info">
        <div key={active.id} className="work-copy">
          <div>
            <small>{active.kind}</small>
            <h3 aria-live="polite" aria-atomic="true">
              <span className="sr-only">
                Project {index + 1} of {count}.{' '}
              </span>
              {active.name}
            </h3>
            <ul className="tags">
              {active.tools.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </div>
          <div>
            <p>{active.summary}</p>
            <div className="work-actions">
              {active.links.map(([label, url]) => (
                <a
                  key={label}
                  className="visit"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                  <ArrowUpRight size={16} />
                </a>
              ))}
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls="work-details"
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? 'Hide details' : 'Project details'}
                <ChevronDown size={17} />
              </button>
            </div>
          </div>
        </div>
        <div id="work-details" hidden={!expanded}>
          <h4>What I built</h4>
          <p>{active.build}</p>
        </div>
      </article>
    </section>
  )
}
