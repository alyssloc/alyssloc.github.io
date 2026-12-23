const education = [
  {
    period: '2024 — 2028',
    title: 'B.S Computer Science',
    detail: 'University of Michigan · Ann Arbor, MI',
  }
]

const coursework = [
  'EECS 498: Data Science for Legal Justice',
  'EECS 489: Computer Networks (current)',
  'EECS 470: Computer Architecture (current)',
  'EECS 388: Intro to Computer Security',
  'EECS 376: Foundations of Computer Science',
  'EECS 370: Intro to Computer Organization',
  'EECS 281: Data Structures and Algorithms',
  'EECS 280: Intro Data Structures',
  'EECS 270: Intro to Digital Logic',
  'EECS 203: Discrete Math',
  'EECS 201: Computer Science Pragmatics'
]

const experience = [
  {
    period: 'Summer 2027',
    title: 'Incoming Firmware Developer Intern - PCIe Cryptographic Coprocessors',
    detail: 'IBM · Durham, NC',
  },
  {
    period: 'August 2025 — Present',
    title: 'EECS 183 Teaching Assistant',
    detail: 'University of Michigan CSE · Ann Arbor, MI',
  },
  {
    period: 'October 2025 — Present',
    title: 'Web Developer -> Engineering Manager -> Managing Online Editor',
    detail: 'The Michigan Daily · Ann Arbor, MI',
  },
  {
    period: 'Summer 2026',
    title: 'IT Intern - Middleware Services',
    detail: 'Blue Cross Blue Shield of Michigan · Detroit, MI',
  },
]

type Entry = (typeof education)[number]

function EntryList({ entries }: { entries: Entry[] }) {
  return (
    <ol className="timeline-list">
      {entries.map((entry) => (
        <li key={`${entry.period}-${entry.title}`}>
          <span className="timeline-period">{entry.period}</span>
          <h4>{entry.title}</h4>
          <p>{entry.detail}</p>
        </li>
      ))}
    </ol>
  )
}

export default function Timeline() {
  return (
    <section className="background-section" aria-label="Background">
      <div className="section-heading">
        <h2>Background</h2>
      </div>
      <div className="background-grid">
        <section aria-labelledby="education-heading">
          <h3 id="education-heading">Education</h3>
          <EntryList entries={education} />
          <div className="coursework">
            <h4>Coursework</h4>
            <ul className="coursework-list">
              {coursework.map((course) => (
                <li key={course}>{course}</li>
              ))}
            </ul>
          </div>
        </section>
        <section aria-labelledby="experience-heading">
          <h3 id="experience-heading">Experience</h3>
          <EntryList entries={experience} />
        </section>
      </div>
    </section>
  )
}