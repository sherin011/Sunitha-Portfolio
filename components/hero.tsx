import { ArrowDownRight, Download, Mouse, Coffee, MapPin } from 'lucide-react'
import { Socials } from './contact'
import Stage from './stage'
import Portrait from './portrait'

export default function Hero() {
  return (
    <section id="home">
      <div className="wrap hero">
        <div className="intro">
          <div className="eyebrow">
            <span />
            Hi, I’m Sunitha Sahaya Serin
          </div>
          <h1>
            Full Stack <br />
            &amp; Mobile <br />
            <em>Developer</em>
            <span>.</span>
          </h1>
          <p className="signature">
            I Take My Work Seriously, My Bugs Personally
            <br className="wide-break" /> &amp; My Coffee Regularly. <Coffee size={21} />
          </p>
          <div className="actions">
            <a className="btn primary" href="#projects">
              Explore My Work <ArrowDownRight size={19} />
            </a>
            <a className="btn" download="Sunitha-Sahaya-Serin-Resume.pdf" href="/resume.pdf">
              <Download size={17} />
              Download Resume
            </a>
          </div>
        </div>
        <Stage>
          <div className="aura" aria-hidden />
          <span className="outline-name" aria-hidden>
            SERIN
          </span>
          <div aria-hidden className="dust" />
          <div className="orbit back" aria-hidden>
            <i />
            <b />
          </div>
          <div className="person">
            <Portrait />
          </div>
          <div className="orbit front" aria-hidden>
            <i />
            <b />
          </div>
          <div className="autograph" aria-hidden>
            Serin
            <svg viewBox="0 0 110 52" aria-hidden>
              <path d="M100 3C98 26 70 48 13 28M28 21 10 27 21 43" />
            </svg>
          </div>
          <span className="glint g1" aria-hidden />
          <span className="glint g2" aria-hidden />
        </Stage>
        <div className="hero-base">
          <Socials />
          <a className="scroll" href="#about">
            <Mouse size={20} /> Scroll to explore
          </a>
          <div className="place">
            <MapPin size={16} /> Tamil Nadu, India
          </div>
        </div>
      </div>
    </section>
  )
}
