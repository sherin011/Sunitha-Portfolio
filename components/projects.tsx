import { AudioLines, Globe, Megaphone } from 'lucide-react'
import WorkGallery from './work-gallery'

export default function Projects() {
  return (
    <>
      <WorkGallery />
      <section id="beyond" className="wrap block">
        <p className="label">04 / Beyond the code</p>
        <h2>
          Off the <em>keyboard.</em>
        </h2>
        <div className="bento">
          <article className="panel">
            <Globe />
            <h3>Client conversations</h3>
            <p>
              “Book a room” and “book a tattoo” sound similar. One starts with a date. The other
              starts with a portfolio. That difference shaped my work for Tamizhini and Prana.
            </p>
          </article>
          <article className="panel">
            <Megaphone />
            <h3>Meta Ads</h3>
            <p>
              I’ve worked on Meta Ads campaigns. My favourite check is opening the landing page on
              my phone. Can I do the thing the ad just promised?
            </p>
          </article>
          <article className="panel">
            <AudioLines />
            <h3>Audio annotation</h3>
            <p>
              I completed <strong>106 audio annotation tasks</strong> with NeevLabs. Working on the
              data side of AI gave me a new appreciation for the replay button.
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
