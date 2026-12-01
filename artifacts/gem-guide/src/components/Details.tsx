import { useState } from 'react'
import type { Artifact, Hall } from '../data'
import { TONES } from '../data'
import { GlyphBadge } from './GlyphBadge'

function Stars() {
  return (
    <div className="stars" aria-hidden="true">
      {['𓇼', '𓋹', '𓂀', '𓆣', '𓊽'].map((g, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.7}s` }}>
          {g}
        </span>
      ))}
    </div>
  )
}

export function HallDetail({ hall, onBack, onOpenArtifact }: {
  hall: Hall
  onBack: () => void
  onOpenArtifact: (id: string) => void
}) {
  const tone = TONES[hall.tone]
  const related = hall.mustSee

  return (
    <div className="page">
      <button className="back-link" onClick={onBack}>
        ← All halls
      </button>
      <header className="hall-hero" style={{ background: tone.bg }}>
        <div className="hall-hero-glyph" style={{ color: tone.fg }}>{hall.glyph}</div>
        <div>
          <p className="hall-floor" style={{ color: tone.fg }}>{hall.floor}</p>
          <h1 style={{ color: tone.fg }}>{hall.name}</h1>
          <p className="hall-tagline" style={{ color: tone.fg, opacity: 0.85 }}>{hall.tagline}</p>
        </div>
      </header>

      <p className="hall-description">{hall.description}</p>

      <section>
        <h2 className="section-title">What you will see</h2>
        <ul className="section-list">
          {hall.sections.map((s) => (
            <li key={s} className="section-item">
              <GlyphBadge glyph="𓊖" tone={hall.tone} size="sm" />
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="section-title">Masterpieces in this hall</h2>
        <div className="card-grid">
          {related.map((name) => {
            const art = { name } as { name: string }
            return (
              <button
                key={name}
                className="mini-card"
                style={{ borderColor: tone.border, background: tone.soft }}
                onClick={() => onOpenArtifact(name)}
              >
                <span className="mini-glyph" style={{ color: tone.bg }}>{hall.glyph}</span>
                <span className="mini-name">{art.name}</span>
              </button>
            )
          })}
        </div>
      </section>

      <Stars />
    </div>
  )
}

export function ArtifactDetail({ artifact, onBack }: { artifact: Artifact; onBack: () => void }) {
  const tone = TONES[artifact.tone]
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="page">
      <button className="back-link" onClick={onBack}>
        ← Back
      </button>

      <header className="artifact-hero" style={{ background: tone.bg }}>
        <div className="artifact-hero-glyph" aria-hidden="true" style={{ color: tone.fg }}>
          {artifact.glyph}
        </div>
        <div>
          <h1 style={{ color: tone.fg }}>{artifact.name}</h1>
          {artifact.altName && (
            <p className="artifact-altname" style={{ color: tone.fg, opacity: 0.8 }}>
              {artifact.altName}
            </p>
          )}
          <span className="artifact-period" style={{ background: tone.fg, color: tone.bg }}>
            {artifact.period} · {artifact.era}
          </span>
        </div>
      </header>

      <p className="artifact-summary">{artifact.summary}</p>

      <section>
        <h2 className="section-title">Look closely</h2>
        <ul className="section-list">
          {artifact.highlights.map((h) => (
            <li key={h} className="section-item">
              <GlyphBadge glyph="𓁹" tone={artifact.tone} size="sm" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="section-title">The story</h2>
        {artifact.story.slice(0, expanded ? undefined : 1).map((p, i) => (
          <p key={i} className="artifact-story">{p}</p>
        ))}
        {artifact.story.length > 1 && !expanded && (
          <button className="read-more" onClick={() => setExpanded(true)}>
            Read more ↓
          </button>
        )}
      </section>

      {artifact.funFact && (
        <aside className="fun-fact" style={{ borderColor: tone.border, background: tone.soft }}>
          <strong style={{ color: tone.bg }}>Did you know?</strong>
          <p>{artifact.funFact}</p>
        </aside>
      )}

      <dl className="artifact-facts">
        {[
          ['Dynasty', artifact.dynasty],
          ['Period', artifact.period],
          ['Material', artifact.material],
          ['Dimensions', artifact.dimensions],
          ['Found', artifact.found],
          ['On display in', artifact.room],
        ]
          .filter(([, v]) => Boolean(v))
          .map(([k, v]) => (
            <div key={k as string} className="fact-row">
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
      </dl>

      <Stars />
    </div>
  )
}
