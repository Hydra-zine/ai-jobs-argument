import { useEffect, useRef, useState } from 'react'
import styles from './StatCards.module.css'

const stats = [
  {
    number: 50,
    suffix: '%',
    label: 'Drop in new tech roles for recent grads at major firms',
    detail: '2019 – 2024',
    source: 'SignalFire State of Talent Report',
  },
  {
    number: 27.5,
    suffix: '%',
    label: 'Decline in US programmer employment in just two years',
    detail: '2023 – 2025',
    source: 'Bureau of Labor Statistics',
  },
  {
    number: 40,
    suffix: '%',
    label: 'Of global employers plan to reduce headcount via AI automation',
    detail: 'By 2030',
    source: 'World Economic Forum, Future of Jobs 2025',
  },
  {
    number: 77,
    suffix: '%',
    label: 'Of newly created AI jobs require an advanced degree',
    detail: 'Creating a skills gap for displaced workers',
    source: 'Nartey, SSRN 2025',
  },
]

function useCountUp(target, duration = 1200, start = false) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return
    const steps = 40
    const increment = target / steps
    const interval = duration / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= target) {
        setValue(target)
        clearInterval(timer)
      } else {
        setValue(Math.round(current * 10) / 10)
      }
    }, interval)
    return () => clearInterval(timer)
  }, [target, duration, start])
  return value
}

function StatCard({ stat, delay, animate }) {
  const count = useCountUp(stat.number, 1000, animate)
  const display = Number.isInteger(stat.number) ? Math.round(count) : count.toFixed(1)

  return (
    <div className={styles.card} style={{ animationDelay: `${delay}ms` }}>
      <div className={styles.number}>
        {display}{stat.suffix}
      </div>
      <div className={styles.label}>{stat.label}</div>
      <div className={styles.detail}>{stat.detail}</div>
      <div className={styles.source}>{stat.source}</div>
    </div>
  )
}

export default function StatCards() {
  const [animate, setAnimate] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimate(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="data" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.sectionLabel}>By the numbers</div>
        <div className={styles.grid}>
          {stats.map((s, i) => (
            <StatCard key={i} stat={s} delay={i * 80} animate={animate} />
          ))}
        </div>
      </div>
    </section>
  )
}
