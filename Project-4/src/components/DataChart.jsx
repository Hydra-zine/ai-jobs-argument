import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, LineChart, Line, Legend
} from 'recharts'
import { useState } from 'react'
import styles from './DataChart.module.css'

const jobPostingData = [
  { year: '2019', us: 100, eu: 100 },
  { year: '2020', us: 88,  eu: 82  },
  { year: '2021', us: 95,  eu: 90  },
  { year: '2022', us: 91,  eu: 88  },
  { year: '2023', us: 80,  eu: 76  },
  { year: '2024', us: 62,  eu: 65  },
  { year: '2025', us: 50,  eu: 58  },
]

const programmerData = [
  { year: '2019', jobs: 100 },
  { year: '2020', jobs: 96  },
  { year: '2021', jobs: 98  },
  { year: '2022', jobs: 95  },
  { year: '2023', jobs: 90  },
  { year: '2024', jobs: 78  },
  { year: '2025', jobs: 72.5},
]

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className={styles.tooltip}>
        <div className={styles.tooltipYear}>{label}</div>
        {payload.map(p => (
          <div key={p.dataKey} className={styles.tooltipRow}>
            <span style={{ color: p.color }}>{p.name}</span>
            <span>{p.value}%</span>
          </div>
        ))}
        <div className={styles.tooltipNote}>Index: 100 = 2019 baseline</div>
      </div>
    )
  }
  return null
}

export default function DataChart() {
  const [active, setActive] = useState('postings')

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.header}>
          <div>
            <div className={styles.sectionLabel}>The data</div>
            <h2 className={styles.title}>Junior tech jobs are in freefall</h2>
            <p className={styles.desc}>
              Indexed to 2019 baseline. Data drawn from Indeed, LinkedIn, Eures 
              (EU), and the U.S. Bureau of Labor Statistics.
            </p>
          </div>
          <div className={styles.tabs}>
            <button
              className={active === 'postings' ? styles.tabActive : styles.tab}
              onClick={() => setActive('postings')}
            >
              Job postings
            </button>
            <button
              className={active === 'programmers' ? styles.tabActive : styles.tab}
              onClick={() => setActive('programmers')}
            >
              US programmers
            </button>
          </div>
        </div>

        <div className={styles.chartWrap}>
          {active === 'postings' ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={jobPostingData} barGap={4} barCategoryGap="30%">
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: 'var(--ink-faint)', fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[40, 105]} tick={{ fontSize: 11, fill: 'var(--ink-faint)', fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0,0,0,0.03)' }} />
                <Legend wrapperStyle={{ fontSize: 12, fontFamily: 'var(--font-mono)' }} />
                <Bar dataKey="us" name="United States" fill="#c0392b" radius={[2, 2, 0, 0]} />
                <Bar dataKey="eu" name="European Union" fill="#e8d5d3" radius={[2, 2, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={programmerData}>
                <CartesianGrid vertical={false} stroke="var(--border)" />
                <XAxis dataKey="year" tick={{ fontSize: 12, fill: 'var(--ink-faint)', fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 105]} tick={{ fontSize: 11, fill: 'var(--ink-faint)', fontFamily: 'var(--font-mono)' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="jobs" name="Employment index" stroke="#c0392b" strokeWidth={2} dot={{ fill: '#c0392b', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>

        <p className={styles.annotation}>
          ↑ 100 = 2019 baseline. A 27.5% drop in US programmer employment occurred 
          between 2023–2025 alone — coinciding directly with widespread adoption 
          of generative AI coding tools.
        </p>
      </div>
    </section>
  )
}
