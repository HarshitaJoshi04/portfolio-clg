import { useEffect, useRef } from 'react'
import { ArrowUpRight, Trophy } from 'lucide-react'
import { achievements } from '../data/achievements.js'
import { initAboutMotion } from '../animations/phase5Motion.js'

function hasLink(value) {
  return typeof value === 'string' && value.trim().length > 0 && !/^\[[^\]]+\]$/.test(value.trim())
}

export default function AchievementsSection() {
  const sectionRef = useRef(null)

  useEffect(() => initAboutMotion(sectionRef.current), [])

  return (
    <section
      id="achievements"
      ref={sectionRef}
      className="about-section achievements-section relative isolate overflow-hidden"
      aria-labelledby="achievements-title"
    >
      <div className="work-grain" aria-hidden="true" />
      <div className="about-backdrop-orbit" aria-hidden="true" />

      <div className="work-shell">
        <div className="work-topline flex items-center justify-between">
          <span className="work-index">04 <i>—</i> ACHIEVEMENTS</span>
          <span className="work-intro-copy">Hackathons &amp;<br />recognition</span>
          <span className="work-count">{String(achievements.length).padStart(2, '0')} ENTRIES <i>✦</i></span>
        </div>

        <header className="about-heading-wrap">
          <p className="work-kicker about-reveal">
            <span /> ACHIEVEMENTS
          </p>
          <h2 id="achievements-title" className="about-heading about-reveal">
            <span className="about-heading-line">Wins worth</span>
            <span className="about-heading-line about-heading-accent">mentioning.</span>
          </h2>
        </header>

        <div className="achievements-list">
          {achievements.map((item) => (
            <article key={item.id ?? `${item.title}-${item.year}`} className="achievement-card about-reveal">
              <span className="achievement-icon" aria-hidden="true">
                <Trophy size={18} strokeWidth={1.5} />
              </span>

              <div className="achievement-body">
                <p className="achievement-meta">
                  {item.title} &middot; {item.event} &middot; {item.year}
                </p>

                {item.project?.name && (
                  <h3 className="achievement-project">
                    {item.project.name}
                    {item.project.description && (
                      <span className="achievement-project-desc">{item.project.description}</span>
                    )}
                  </h3>
                )}

                {item.team && <p className="achievement-team">Team: {item.team}</p>}
              </div>

              {hasLink(item.link) && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="achievement-link interactive"
                  data-cursor="view"
                  data-sound-click
                >
                  View <ArrowUpRight size={14} strokeWidth={1.6} />
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
