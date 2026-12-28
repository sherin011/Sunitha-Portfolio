import {
  siReact,
  siTypescript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siFirebase,
  siMysql,
  siGit,
  siPostman,
  siVercel,
} from 'simple-icons'
import Tiles from './tiles'

const stack = [
  [
    siReact,
    'React',
    'I split screens into components that can share state without sharing every detail.',
  ],
  [
    siReact,
    'React Native',
    'Tatzo’s mobile flows for discovering artists, browsing profiles and making requests.',
  ],
  [
    siTypescript,
    'TypeScript',
    'I give API responses and component props a shape before they reach the screen.',
  ],
  [siNodedotjs, 'Node.js', 'Server-side logic for booking requests and client enquiry forms.'],
  [siExpress, 'Express.js', 'Routing and access checks for customers, artists and admins.'],
  [siMongodb, 'MongoDB', 'Storing profiles, availability and booking records.'],
  [siFirebase, 'Firebase', 'Connecting mobile features to hosted services and notifications.'],
  [siMysql, 'SQL', 'MySQL fundamentals, from creating tables to querying records.'],
  [null, 'REST APIs', 'I connect screens to backend data and test the unhappy paths too.'],
  [siGit, 'Git', 'Branches for changes, commits for remembering why.'],
  [siPostman, 'Postman', 'Checking requests and responses before wiring them into the UI.'],
  [siVercel, 'Vercel', 'I deployed the Tamizhini travel site here.'],
] as const

export default function Skills() {
  return (
    <section className="wrap block" id="skills">
      <p className="label">02 / Tech stack</p>
      <h2>
        My <em>toolkit.</em>
      </h2>
      <Tiles
        items={stack.map(([icon, title, description]) => ({
          path: icon?.path,
          title,
          description,
        }))}
      />
    </section>
  )
}
