import { useMemo, useState } from 'react'
import type { Artifact, Hall } from '../data'
import { TONES, visitors } from '../data'
import { GlyphBadge } from './GlyphBadge'

export function HomeView({ halls, onOpenHall, favorites, onToggleFavorite }: {
  halls: Hall[]
  onOpenHall: (id: string) => void
  favorites: string[]
  onToggleFavorite: (id: string) => void
}) {
  return (
    <div className="page">
      <section className="hero">
        <p className="hero-kicker">Grand Egyptian Museum · Giza</p>
        <h1 className="hero-title">Pharaoh Guide</h1>
        <p className="hero-sub">
          Your offline companion to the largest museum ever dedicated to one
          civilization — 100,000 artifacts, 5,000 years, one building facing the pyramids.
        </p>
        <div className="hero-stats">
          <div><strong>100k+</strong><span>artifacts</span></div>
          <div><strong>5,000</strong><span>years of history</span></div>
          <div><strong>100%</strong><span>offline</span></div>
        </div>
      </section>

      <h2 className="section-title">Museum halls</h2>
      <div className="hall-grid">
        {halls.map((hall) => {
          const tone = TONES[hall.tone]
          const fav = favorites.includes(hall.id)
          return (
            <button
              key={hall.id}
              className="hall-card"
              style={{ background: tone.bg, borderColor: tone.border }}
              onClick={() => onOpenHall(hall.id)}
            >
              <span
                className="fav-star"
                role="button"
                aria-label={fav ? 'Remove from favorites' : 'Add to favorites'}
                onClick={(e) => {
                  e.stopPropagation()
                  onToggleFavorite(hall.id)
                }}
                style={{ color: fav ? '#F2C14E' : tone.fg, opacity: fav ? 1 : 0.45 }}
              >
                {fav ? '★' : '☆'}
              </span>
              <span className="hall-card-glyph" style={{ color: tone.fg }}>{hall.glyph}</span>
              <span className="hall-card-name" style={{ color: tone.fg }}>{hall.name}</span>
              <span className="hall-card-tagline" style={{ color: tone.fg, opacity: 0.8 }}>
                {hall.tagline}
              </span>
              <span className="hall-card-floor" style={{ background: tone.soft, color: tone.bg }}>
                {hall.floor}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function ArtifactsView({ artifacts, onOpenArtifact }: {
  artifacts: Artifact[]
  onOpenArtifact: (id: string) => void
}) {
  const [query, setQuery] = useState('')
  const [room, setRoom] = useState<string>('all')

  const rooms = useMemo(() => ['all', ...new Set(artifacts.map((a) => a.room))], [artifacts])
  const filtered = useMemo(
    () =>
      artifacts.filter((a) => {
        const q = query.trim().toLowerCase()
        const matchQ =
          !q ||
          a.name.toLowerCase().includes(q) ||
          (a.altName ?? '').toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.period.toLowerCase().includes(q)
        const matchRoom = room === 'all' || a.room === room
        return matchQ && matchRoom
      }),
    [artifacts, query, room]
  )

  return (
    <div className="page">
      <h1 className="page-title">Collection</h1>
      <input
        className="search-input"
        type="search"
        placeholder="Search the collection…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="chip-row">
        {rooms.map((r) => (
          <button
            key={r}
            className={`chip ${room === r ? 'chip-active' : ''}`}
            onClick={() => setRoom(r)}
          >
            {r === 'all' ? 'Everything' : r}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="empty-note">Nothing matches “{query}”. Try another word.</p>
      )}

      <div className="artifact-list">
        {filtered.map((a) => {
          const tone = TONES[a.tone]
          return (
            <button
              key={a.id}
              className="artifact-row"
              style={{ borderColor: tone.border }}
              onClick={() => onOpenArtifact(a.id)}
            >
              <GlyphBadge glyph={a.glyph} tone={a.tone} size="lg" />
              <span className="artifact-row-main">
                <span className="artifact-row-name">{a.name}</span>
                <span className="artifact-row-sub">{a.period} · {a.room}</span>
              </span>
              <span className="artifact-row-chevron" style={{ color: tone.bg }}>→</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export function VisitView() {
  return (
    <div className="page">
      <h1 className="page-title">Plan your visit</h1>

      <section className="visit-card">
        <h2 className="section-title">One perfect day</h2>
        <ol className="timeline">
          {visitors.map((v) => (
            <li key={v.time} className="timeline-item">
              <span className="timeline-time">{v.time}</span>
              <span className="timeline-body">
                <strong>{v.title}</strong>
                <span>{v.note}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="visit-card">
        <h2 className="section-title">Good to know</h2>
        <ul className="tips">
          <li>Allow at least 4 hours; a full visit easily takes a whole day.</li>
          <li>The Tutankhamun galleries are busiest between 11:00 and 14:00.</li>
          <li>Photography without flash is allowed in most galleries.</li>
          <li>Trams and wheelchairs are available for reduced mobility visitors.</li>
          <li>This guide works fully offline — no connection needed inside the museum.</li>
        </ul>
      </section>
    </div>
  )
}
