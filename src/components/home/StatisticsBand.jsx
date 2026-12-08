import { useEffect, useState } from 'react'
import { useInView } from './useInView'

const COUNT_MS = 1500

const stats = [
  {
    value: 4.36,
    decimals: 2,
    suffix: '%',
    label: 'Market share in motor private',
  },
  {
    value: 44,
    label: 'Insurance products',
  },
  {
    text: 'Top 3',
    label: 'AI innovation recognition in Africa',
  },
]

function useCount(value, run, decimals = 0) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!run || value == null) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      setCurrent(value)
      return undefined
    }
    const start = performance.now()
    let frame
    const factor = 10 ** decimals
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / COUNT_MS)
      const eased = 1 - (1 - progress) ** 3
      setCurrent(Math.round(value * eased * factor) / factor)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [run, value, decimals])

  return current
}

function formatValue(value, decimals = 0) {
  if (decimals > 0) return value.toFixed(decimals)
  return String(value)
}

function AnimatedStatistic({ stat, run }) {
  const current = useCount(stat.value, run && stat.value != null, stat.decimals ?? 0)

  return (
    <strong className="mh-stat-value">
      {stat.text ? (
        <span className="mh-stat-figure">{stat.text}</span>
      ) : (
        <>
          <span className="mh-stat-figure">
            {formatValue(current, stat.decimals ?? 0)}
          </span>
          {stat.suffix ? <span className="mh-stat-suffix">{stat.suffix}</span> : null}
        </>
      )}
    </strong>
  )
}

export default function StatisticsBand() {
  const [ref, shown] = useInView(0.25)

  return (
    <section className="mh-stats-wrap" aria-labelledby="mh-stats-title">
      <div className={`mh-stats${shown ? ' is-in' : ''}`} ref={ref}>
        <header className="mh-stats-intro">
          <p className="mh-stats-kicker">By the numbers</p>
          <h2 id="mh-stats-title">Built for trust. Recognised for progress.</h2>
        </header>

        <ul className="mh-stats-list">
          {stats.map((stat) => (
            <li key={stat.label}>
              <AnimatedStatistic stat={stat} run={shown} />
              <span className="mh-stat-label">{stat.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
