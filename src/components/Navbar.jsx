import styles from './Navbar.module.css'

const links = [
  { label: 'The data', href: '#data' },
  { label: 'The problem', href: '#problem' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Sources', href: '#sources' },
]

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <span className={styles.brand}>AI & The Workforce</span>
      <div className={styles.links}>
        {links.map(l => (
          <a key={l.href} href={l.href} className={styles.link}>{l.label}</a>
        ))}
      </div>
    </nav>
  )
}
