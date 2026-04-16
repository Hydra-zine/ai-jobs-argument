import styles from './Counterargument.module.css'

export default function Counterargument() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionLabel}>A common objection</div>
        <div className={styles.grid}>
          <div className={styles.objection}>
            <div className={styles.tag}>The counterargument</div>
            <h3 className={styles.heading}>"AI creates more jobs than it destroys."</h3>
            <p>
              This is the most typical response to the crisis — and it could be true 
              when viewed on a macro level. AI orchestrator, cybersecurity specialist, 
              and machine learning engineer positions are currently at the top of the 
              job demand list.
            </p>
          </div>
          <div className={styles.response}>
            <div className={styles.tag} style={{ background: 'var(--accent)', color: '#fff' }}>Why it misses the point</div>
            <h3 className={styles.heading}>Those jobs require years of experience that no longer exists.</h3>
            <p>
              Most of the new positions being created within this emerging field will 
              require a senior-level status and extensive specialization. New graduates 
              from college with a CS degree have little chance of getting hired as an AI 
              Orchestration position. They need years of basic experience, the 
              opportunity of which is disappearing because entry-level positions are 
              being replaced with AI.
            </p>
            <p>
              This is not a transition problem. It's a missing rung problem.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
