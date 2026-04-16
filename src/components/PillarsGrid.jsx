import styles from './PillarsGrid.module.css'

const pillars = [
  {
    number: '01',
    icon: '⚖️',
    title: 'Government regulation',
    color: '#1a5276',
    colorLight: '#d6eaf8',
    summary: 'Federal agencies have produced no guidance on AI use in employment decisions, creating a vacuum that companies exploit.',
    points: [
      'Mandate transparency: companies must publicly disclose AI-driven layoff decisions',
      'Require human review before any automated hiring or termination action',
      'Two bipartisan bills pending in Congress would create exactly this accountability',
    ],
    note: 'Currently, 77% of AI-created jobs require advanced degrees. Laid-off entry-level workers can\'t reach them without regulation that forces companies to invest in retraining.',
  },
  {
    number: '02',
    icon: '🏢',
    title: 'Corporate responsibility',
    color: '#784212',
    colorLight: '#fdebd0',
    summary: 'Right now there\'s no incentive for companies to consider the long-term damage of eliminating junior roles. This has to change.',
    points: [
      '41% of employers already discuss using AI to augment, not replace, junior roles',
      'Companies that mentor junior staff through AI tools preserve their senior talent pipeline',
      'A transparent, equitable AI implementation plan protects the "mentoring relationship"',
    ],
    note: 'The executives who built Walmart and Hewlett-Packard all started in entry-level positions. Removing that pathway in favor of short-term savings is a gamble industries can\'t afford.',
  },
  {
    number: '03',
    icon: '🎓',
    title: 'Education reform',
    color: '#1e8449',
    colorLight: '#d5f5e3',
    summary: 'The US cannot afford to fall behind countries like China that are already weaving AI literacy into secondary school curricula.',
    points: [
      'Universities must teach students to critically analyze, manage, and direct AI — not just use it',
      'A junior developer who understands how an LLM produces code cannot be replaced by that model',
      'The AI Literacy Bill would fund this at scale, but needs passage and funding to matter now',
    ],
    note: 'The White House\'s own National AI Policy Framework calls for expanding AI education across the entire US workforce.',
  },
]

export default function PillarsGrid() {
  return (
    <section id="solutions" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionLabel}>Three pillars of a solution</div>
        {/* <h2 className={styles.title}>A structured response — not a reaction</h2> */}
        <p className={styles.intro}>
          The AI revolution in tech isn't cause for panic. It is cause for structure. 
          None of this is inevitable—all of it is a function of choices being made 
          right now by corporations, legislators, and universities.
        </p>

        <div className={styles.grid}>
          {pillars.map((p) => (
            <div key={p.number} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.num} style={{ color: p.color }}>{p.number}</span>
              </div>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardSummary}>{p.summary}</p>
              <ul className={styles.points}>
                {p.points.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
              <div className={styles.cardNote} style={{ background: p.colorLight, borderColor: p.color + '33' }}>
                <span style={{ color: p.color }}>→</span> {p.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
