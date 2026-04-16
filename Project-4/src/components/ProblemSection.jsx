import styles from './ProblemSection.module.css'

export default function ProblemSection() {
  return (
    <section id="problem" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionLabel}>The problem</div>
        <h2 className={styles.title}>It's not just jobs disappearing; it's the pipeline for future leaders</h2>

        <div className={styles.body}>
          <p>
            For decades entering the middle class through tech followed a predictable formula: 
            A computer science degree, an entry-level engineering role, then years of working 
            with experienced developers who taught you how to do it. That formula is being 
            slowly taken apart.
          </p>

          <p>
            Many tasks that once defined junior engineering roles (debugging, testing, writing
            boilerplate code), are now completed by AI systems in seconds at near-zero cost. 
            When an AI can write an SQL query or fix bug instantaneously, there's no case for 
            paying a junior engineer $70,000/year to do the same things.
          </p>

          <blockquote className={styles.pullquote}>
            <p>
              "Companies are laying off workers based on AI's <em>potential</em> — 
              not its actual performance."
            </p>
            <cite>— Harvard Business Review, January 2026</cite>
          </blockquote>

          <p>
            What makes this more alarming than your average industry disruption is what it 
            destroys downstream. Senior engineers - the people who know why systems act the 
            way they do - don't just emerge from thin air; they're made over time as junior 
            engineers wrestle with low-level problems.
          </p>

          <p>
            If we skip entirely the stage where new engineers gain this experience and get 
            their hands dirty with real-life low level programming issues; by 2030 we could 
            face a critical shortage of engineers who understand enough about how these systems 
            work so they can correct them when needed. We won't just lose our entry-level 
            employees. We'll lose the mechanism that creates expertise.
          </p>

          <div className={styles.highlight}>
            <div className={styles.highlightIcon}>⚠</div>
            <div>
              <strong>The double standard problem:</strong> A recent study out of Duke 
              University's Fuqua School of Business shows that when senior employees use AI to 
              increase their productiveness they get rewarded, but when junior employees use AI 
              to do the same, there is concern. Companies are using AI in different ways (and 
              different amounts) depending on the employee level, in many cases negatively 
              impacting those employees who need the most guidance.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
