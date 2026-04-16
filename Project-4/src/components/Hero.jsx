import styles from './Hero.module.css'

export default function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.eyebrow}>Tech Workforce · 2026</div>
        <h1 className={styles.title}>
          AI Isn't Just Changing Tech Jobs: <br />
          <em>It's Removing the First Step of the Staircase</em>
        </h1>
        <p className={styles.deck}>
          Entry level engineering positions are disappearing from the labour 
          market at unprecedented speeds. And it's not just entry-level roles 
          in tech that are being removed. The model that has enabled America's 
          middle class to thrive (degree, junior position, mentorship, career) 
          is currently being destructed in real time. Here's what we need to do.
        </p>
        <div className={styles.meta}>
          <span>By Aayan Asif</span>
          {/* <span className={styles.dot}>·</span>
          <span>5 min read</span> */}
          <span className={styles.dot}>·</span>
          <span>April 2026</span>
        </div>
      </div>
      <div className={styles.rule} />
    </header>
  )
}
