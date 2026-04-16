import styles from './Sources.module.css'

const sources = [
  {
    author: 'Jockims, Trevor Laurence',
    title: 'AI Is Not Just Ending Entry-Level Jobs. It\'s the End of the Career Ladder as We Know It.',
    outlet: 'CNBC',
    date: 'Sept. 7, 2025',
    url: 'https://www.cnbc.com/2025/09/07/ai-entry-level-jobs-hiring-careers.html',
  },
  {
    author: 'Rest of World',
    title: 'AI Is Wiping Out Entry-Level Tech Jobs, Leaving Graduates Stranded.',
    outlet: 'Rest of World',
    date: 'Dec. 19, 2025',
    url: 'https://restofworld.org/2025/engineering-graduates-ai-job-losses/',
  },
  {
    author: 'Davenport, Thomas H. & Srinivasan, Laks',
    title: 'Companies Are Laying Off Workers Because of AI\'s Potential—Not Its Performance.',
    outlet: 'Harvard Business Review',
    date: 'Jan. 2026',
    url: 'https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance',
  },
  {
    author: 'Rak, Gwendolyn',
    title: 'AI Shifts Expectations for Entry Level Jobs.',
    outlet: 'IEEE Spectrum',
    date: 'Dec. 25, 2025',
    url: 'https://spectrum.ieee.org/ai-effect-entry-level-jobs',
  },
  {
    author: 'Jacquet, Jacob',
    title: 'The Crisis of Entry-Level Labor in the Age of AI (2024–2026).',
    outlet: 'Rezi.ai',
    date: 'Jan. 6, 2026',
    url: 'https://www.rezi.ai/posts/entry-level-jobs-and-ai-2026-report',
  },
  {
    author: 'Larrick, Richard et al.',
    title: 'Is AI Damaging Your Professional Image?',
    outlet: 'Duke Fuqua Insights',
    date: 'May 22, 2025',
    url: 'https://www.fuqua.duke.edu/duke-fuqua-insights/Is-AI-Damaging-Your-Professional-Image',
  },
  {
    author: 'Mok, Aaron',
    title: 'Nascent Tech, Real Fear: How AI Anxiety Is Upending Career Ambitions.',
    outlet: 'The Guardian',
    date: 'Feb. 20, 2026',
    url: 'https://www.theguardian.com/technology/ng-interactive/2026/feb/20/ai-future-work-technology-white-collar',
  },
  {
    author: 'Nartey, Josephine',
    title: 'AI Job Displacement Analysis (2025–2030).',
    outlet: 'SSRN',
    date: 'June 23, 2025',
    url: 'https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5316265',
  },
  {
    author: 'Kelley, Bradford J. & Rogers, Andrew B.',
    title: 'The Sound and Fury of Regulating AI in the Workplace.',
    outlet: 'Harvard Journal on Legislation',
    date: 'Dec. 6, 2025',
    url: 'https://journals.law.harvard.edu/jol/2025/12/06/the-sound-and-fury-of-regulating-ai-in-the-workplace/',
  },
  {
    author: 'Kelley, Alexandra',
    title: 'White House Releases Regulatory Vision for AI.',
    outlet: 'Nextgov/FCW',
    date: '2026',
    url: 'https://www.nextgov.com/artificial-intelligence/2026/03/white-house-releases-regulatory-vision-ai/412274/',
  },
  {
    author: 'Buchler, Emily Gaines',
    title: 'Will Artificial Intelligence Make Human Workers Obsolete?',
    outlet: 'Johns Hopkins Hub',
    date: 'Feb. 23, 2026',
    url: 'https://hub.jhu.edu/2026/02/23/will-ai-make-human-workers-obsolete/',
  },
  {
    author: 'SignalFire',
    title: '2025 State of Talent Report.',
    outlet: 'SignalFire',
    date: '2025',
    url: 'https://www.signalfire.com/blog/signalfire-state-of-talent-report-2025',
  },
]

export default function Sources() {
  return (
    <section id="sources" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.sectionLabel}>Sources & further reading</div>
        <h2 className={styles.title}>Bibliography</h2>
        <p className={styles.note}>
          All claims in this piece are drawn from published reporting, peer-reviewed 
          research, and government data. Original sources linked below.
        </p>
        <ol className={styles.list}>
          {sources.map((s, i) => (
            <li key={i} className={styles.item}>
              <span className={styles.itemAuthor}>{s.author}.</span>{' '}
              <a href={s.url} target="_blank" rel="noopener noreferrer" className={styles.itemTitle}>
                "{s.title}"
              </a>{' '}
              <span className={styles.itemMeta}>
                <em>{s.outlet}</em>, {s.date}.
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
