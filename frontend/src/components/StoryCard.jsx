// Per-moral color palette — each story feels visually distinct
const MORAL_COLORS = {
  kindness:       { bg1: '#3b0012', bg2: '#7f1d35', accent: '#fb7185', glow: 'rgba(251,113,133,0.45)' },
  courage:        { bg1: '#050d29', bg2: '#1e3a8a', accent: '#93c5fd', glow: 'rgba(147,197,253,0.45)' },
  friendship:     { bg1: '#1a043a', bg2: '#5b21b6', accent: '#c4b5fd', glow: 'rgba(196,181,253,0.45)' },
  gratitude:      { bg1: '#2d0f00', bg2: '#92400e', accent: '#fcd34d', glow: 'rgba(252,211,77,0.45)'  },
  generosity:     { bg1: '#012412', bg2: '#064e3b', accent: '#6ee7b7', glow: 'rgba(110,231,183,0.45)' },
  bravery:        { bg1: '#050d29', bg2: '#075985', accent: '#7dd3fc', glow: 'rgba(125,211,252,0.45)' },
  perseverance:   { bg1: '#280900', bg2: '#7c2d12', accent: '#fdba74', glow: 'rgba(253,186,116,0.45)' },
  helpfulness:    { bg1: '#011f1f', bg2: '#134e4a', accent: '#5eead4', glow: 'rgba(94,234,212,0.45)'  },
  empathy:        { bg1: '#30030f', bg2: '#881337', accent: '#fda4af', glow: 'rgba(253,164,175,0.45)' },
  creativity:     { bg1: '#1a063d', bg2: '#4c1d95', accent: '#d8b4fe', glow: 'rgba(216,180,254,0.45)' },
  love:           { bg1: '#2c0505', bg2: '#7f1d1d', accent: '#fca5a5', glow: 'rgba(252,165,165,0.45)' },
  'self-worth':   { bg1: '#271100', bg2: '#78350f', accent: '#fde68a', glow: 'rgba(253,230,138,0.45)' },
  responsibility: { bg1: '#012210', bg2: '#065f46', accent: '#86efac', glow: 'rgba(134,239,172,0.45)' },
  comfort:        { bg1: '#031d2e', bg2: '#0c4a6e', accent: '#bae6fd', glow: 'rgba(186,230,253,0.45)' },
}

// Each position gets a consistent but unique gentle tilt — like books scattered on a bed
const TILTS = [1.6, -1.3, 1.9, -1.6, 1.1, -2.0, 1.4, -1.1, 1.8, -1.5, 1.2, -1.8, 1.6, -1.2, 1.9]

export default function StoryCard({ story, hasPlayed, loading, isCached, onPlayClick, isSelected, animStyle, index = 0 }) {
  const c = MORAL_COLORS[story.moral] || { bg1: '#1c1917', bg2: '#292524', accent: '#d6d3d1', glow: 'rgba(214,211,209,0.3)' }
  const tilt = TILTS[index % TILTS.length]

  return (
    // Tilt wrapper — rotation lives here so stagger animation on the inner card doesn't conflict
    <div style={{ rotate: `${tilt}deg`, willChange: 'transform' }}>
      <div
        onClick={() => !loading && onPlayClick(story)}
        className={`overflow-hidden rounded-2xl cursor-pointer select-none border-2 active:scale-[0.91] transition-transform duration-100 ${
          isSelected ? 'border-primary-container' : 'border-white/5 hover:border-white/15'
        }`}
        style={{
          background: `linear-gradient(155deg, ${c.bg1} 0%, ${c.bg2} 100%)`,
          boxShadow: isSelected
            ? `0 0 0 3px rgba(255,214,0,0.3), 0 8px 28px rgba(0,0,0,0.7)`
            : `0 5px 18px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.08)`,
          ...animStyle,
        }}
      >
        {/* Emoji illustration area */}
        <div
          className="relative flex items-center justify-center py-5"
          style={{ background: `radial-gradient(ellipse at 55% 35%, ${c.glow} 0%, transparent 68%)` }}
        >
          {/* ⭐ Played badge — top-right corner */}
          {hasPlayed && (
            <div
              className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center shadow-md"
              style={{ background: 'rgba(255,214,0,0.92)' }}
            >
              <span style={{ fontSize: 11, lineHeight: 1 }}>⭐</span>
            </div>
          )}

          {/* ⚡ Ready badge — top-left corner, only when not yet played */}
          {isCached && !loading && !hasPlayed && (
            <div
              className="absolute top-2 left-2 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full"
              style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(6px)' }}
            >
              <span style={{ fontSize: 9, lineHeight: 1 }}>⚡</span>
              <span style={{ fontSize: 8, fontWeight: 700, color: 'rgba(255,255,255,0.85)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Ready
              </span>
            </div>
          )}

          {/* Hero emoji */}
          <span
            className="leading-none"
            style={{
              fontSize: 62,
              filter: `drop-shadow(0 4px 12px rgba(0,0,0,0.55)) drop-shadow(0 0 20px ${c.glow})`,
            }}
          >
            {story.emoji}
          </span>
        </div>

        {/* Title + play row */}
        <div className="px-3 pb-3 pt-1.5">
          <h3
            className="font-bold leading-snug line-clamp-2 mb-2.5"
            style={{ fontSize: 12.5, color: c.accent }}
          >
            {story.title}
          </h3>

          <div className="flex items-center justify-between gap-2">
            {/* Age range pill */}
            <span
              className="font-semibold rounded-full px-2 py-0.5 shrink-0"
              style={{
                fontSize: 9.5,
                background: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.5)',
              }}
            >
              {story.ageRange}y
            </span>

            {/* Play / loading button */}
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              style={{
                background: loading ? 'rgba(255,255,255,0.12)' : c.accent,
                boxShadow: loading ? 'none' : `0 3px 14px ${c.glow}`,
              }}
            >
              {loading ? (
                <span
                  className="block rounded-full border-2 border-t-white/80 border-white/20 animate-spin"
                  style={{ width: 16, height: 16 }}
                />
              ) : (
                <span
                  className="material-symbols-outlined ms-fill"
                  style={{ fontSize: 18, color: '#000', lineHeight: 1 }}
                >
                  {hasPlayed ? 'replay' : 'play_arrow'}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
