import { Github, Linkedin, ArrowUpRight, Mail } from 'lucide-react'

const contactMethods = [
  { icon: Github, label: 'GitHub', href: 'https://github.com/sherin011' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/sunithasahayaserin/' },
]
export function Socials() {
  return (
    <div className="socials">
      {contactMethods.map(({ icon: Icon, label, href }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer">
          <Icon size={19} />
          {label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  )
}
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <p className="label">
          <i className="online" />
          Available for full stack & mobile roles
        </p>
        <h2>
          Let’s build something
          <br />
          <em>worth talking about.</em>
        </h2>
        <a className="email" href="mailto:sunithasherin008@gmail.com">
          <Mail /> sunithasherin008@gmail.com <ArrowUpRight />
        </a>
        <Socials />
      </div>
    </section>
  )
}
