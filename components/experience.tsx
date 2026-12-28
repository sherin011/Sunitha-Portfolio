import Certifications from './certifications'

const experiences = [
  [
    'Tatzo',
    'Independent Product Developer',
    'Mar 2026 — Present',
    'I own the web and mobile product from the first UI sketch through APIs, releases, performance fixes and onboarding.',
  ],
  [
    'Eduversity',
    'Virtual Internship',
    'Jan 2026 — Mar 2026',
    'Built interactive React interfaces, Node.js and Express routes and MongoDB CRUD operations. Tested APIs with Postman and tracked changes with Git.',
  ],
  [
    'InAmigos Foundation',
    'Technical Content Writer',
    'Dec 2025 — Jan 2026',
    'I worked with the team to document community initiatives and turn technical and social-impact work into stories people could follow.',
  ],
  [
    'Evolve Robotic Lab',
    'Full Stack Developer Intern',
    'Aug 2024 — Sep 2024',
    'I delivered a Streamlit chat interface for AI researchers in 30 days, connecting the frontend to Python modules.',
  ],
]
export default function Experience() {
  return (
    <section className="wrap block" id="experience">
      <p className="label">06 / Experience &amp; credentials</p>
      <h2>
        Where I’ve <em>worked.</em>
      </h2>
      {experiences.map(([company, role, dates, description]) => (
        <details key={company} className="row" name="experience">
          <summary>
            <span>{company}</span>
            <small>{role}</small>
            <time>{dates}</time>
          </summary>
          <p>{description}</p>
        </details>
      ))}
      <Certifications />
    </section>
  )
}
