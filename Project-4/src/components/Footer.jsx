import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.brand}>AI & The Workforce</span>
          <span className={styles.credit}>
            An argument by Aayan Asif · Introduction to College Writing, 2026
          </span>
        </div>
        <div className={styles.right}>
          <span className={styles.note}>
            This site was created as a multimodal remix of an academic argument.
            All data sources are linked in the bibliography above.
          </span>
        </div>
      </div>
    </footer>
  )
}
