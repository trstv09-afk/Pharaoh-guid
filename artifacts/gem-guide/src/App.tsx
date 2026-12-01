import { useEffect, useMemo, useState } from 'react'
import { artifacts as allArtifacts, halls as allHalls } from './data'
import type { Artifact, Hall } from './data'
import { ArtifactDetail, HallDetail } from './components/Details'
import { ArtifactsView, HomeView, VisitView } from './components/Views'

type Screen =
  | { name: 'home' }
  | { name: 'halls'; hallId: string }
  | { name: 'artifacts' }
  | { name: 'artifact'; artifactId: string }
  | { name: 'visit' }

const FAV_KEY = 'pharaoh-guide-favorites'

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAV_KEY)
    return raw ? (JSON.parse(raw) as string[]) : []
  } catch {
    return []
  }
}

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [tab, setTab] = useState<'home' | 'collection' | 'visit'>('home')
  const [favorites, setFavorites] = useState<string[]>(loadFavorites)

  useEffect(() => {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(favorites))
    } catch {
      // storage unavailable (private mode) — favorites just won't persist
    }
  }, [favorites])

  const hallById = useMemo(
    () => new Map(allHalls.map((h) => [h.id, h] as const)),
    []
  )
  const artifactById = useMemo(
    () => new Map(allArtifacts.map((a) => [a.id, a] as const)),
    []
  )

  function openArtifactById(id: string) {
    if (artifactById.has(id)) {
      setScreen({ name: 'artifact', artifactId: id })
    } else {
      // must-see shortcut from a hall: jump to the matching artifact by name
      const target = allArtifacts.find((a) =>
        a.name.toLowerCase().includes(id.toLowerCase()) ||
        id.toLowerCase().includes(a.name.toLowerCase())
      )
      if (target) setScreen({ name: 'artifact', artifactId: target.id })
    }
  }

  function toggleFavorite(id: string) {
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))
  }

  function goTab(t: 'home' | 'collection' | 'visit') {
    setTab(t)
    setScreen(t === 'collection' ? { name: 'artifacts' } : t === 'home' ? { name: 'home' } : { name: 'visit' })
  }

  let content: React.ReactNode
  if (screen.name === 'home') {
    content = (
      <HomeView
        halls={allHalls}
        onOpenHall={(id) => setScreen({ name: 'halls', hallId: id })}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
    )
  } else if (screen.name === 'halls') {
    const hall: Hall | undefined = hallById.get(screen.hallId)
    content = hall ? (
      <HallDetail
        hall={hall}
        onBack={() => setScreen({ name: 'home' })}
        onOpenArtifact={openArtifactById}
      />
    ) : (
      <p className="empty-note">Hall not found.</p>
    )
  } else if (screen.name === 'artifacts') {
    content = <ArtifactsView artifacts={allArtifacts} onOpenArtifact={openArtifactById} />
  } else if (screen.name === 'artifact') {
    const artifact: Artifact | undefined = artifactById.get(screen.artifactId)
    content = artifact ? (
      <ArtifactDetail
        artifact={artifact}
        onBack={() => setScreen({ name: 'artifacts' })}
      />
    ) : (
      <p className="empty-note">Artifact not found.</p>
    )
  } else {
    content = <VisitView />
  }

  return (
    <div className="app-shell">
      <main className="app-main">{content}</main>
      <nav className="tabbar" aria-label="Main navigation">
        {(
          [
            ['home', '𓊖', 'Halls'],
            ['collection', '𓏞', 'Collection'],
            ['visit', '𓇳', 'Visit'],
          ] as const
        ).map(([key, glyph, label]) => (
          <button
            key={key}
            className={`tab ${tab === key ? 'tab-active' : ''}`}
            onClick={() => goTab(key)}
          >
            <span className="tab-glyph" aria-hidden="true">{glyph}</span>
            {label}
          </button>
        ))}
      </nav>
    </div>
  )
}
