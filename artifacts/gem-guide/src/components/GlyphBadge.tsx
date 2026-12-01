import { TONES } from '../data'

export function GlyphBadge({ glyph, tone, size = 'md' }: {
  glyph: string
  tone: string
  size?: 'sm' | 'md' | 'lg'
}) {
  const t = TONES[tone] ?? TONES.gold
  const px = size === 'lg' ? 64 : size === 'sm' ? 28 : 44
  return (
    <span
      className="glyph-badge"
      style={{
        width: px,
        height: px,
        fontSize: px * 0.5,
        background: t.soft,
        color: t.bg,
        borderColor: t.border,
      }}
      aria-hidden="true"
    >
      {glyph}
    </span>
  )
}
