import { MapPin } from 'lucide-react'
import AboutSides from './about-sides'
import ParticleWave from './particle-wave'
import './coast.css'

export default function About() {
  return (
    <section className="block" id="about">
      <ParticleWave />
      <header className="coastal-intro">
        <div className="coastal-scene" aria-hidden="true">
          <div className="coastal-bay" />
          <div className="coastal-glints" />
          <div className="coastal-shore" />
        </div>
        <div className="coastal-particles" aria-hidden="true" />
        <div className="wrap">
          <p className="label">01 / About me</p>
          <h2>
            Made by the coast. <br />
            Built for the <em>world.</em>
          </h2>
          <span className="coastal-place">
            <MapPin size={16} aria-hidden="true" /> Ramanathapuram, Tamil Nadu
          </span>
        </div>
      </header>
      <AboutSides />
    </section>
  )
}
