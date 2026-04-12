/**
 * Annotated body alignment diagram showing key postural checkpoints.
 * Used in standing meditation and alignment lessons.
 */

const DEFAULT_POINTS = [
  { y: 30, side: 'right', label: 'Head suspended from above' },
  { y: 52, side: 'left', label: 'Chin slightly tucked' },
  { y: 75, side: 'right', label: 'Shoulders relaxed, sunk' },
  { y: 95, side: 'left', label: 'Elbows heavy, dropped' },
  { y: 115, side: 'right', label: 'Chest slightly hollowed' },
  { y: 135, side: 'left', label: 'Lower back relaxed' },
  { y: 155, side: 'right', label: 'Tailbone tucked under' },
  { y: 190, side: 'left', label: 'Knees slightly bent' },
  { y: 220, side: 'right', label: 'Weight on whole foot' },
]

function CenterLine({ color }) {
  return (
    <line x1="200" y1="20" x2="200" y2="245" stroke={color} strokeWidth="1" strokeDasharray="6,4" opacity="0.3" />
  )
}

function StandingFigure({ color }) {
  return (
    <g stroke={color} strokeWidth="3" strokeLinecap="round" fill="none">
      {/* Head */}
      <circle cx="200" cy="35" r="16" fill={color} opacity="0.12" strokeWidth="2.5" />
      {/* Neck to hip */}
      <line x1="200" y1="51" x2="200" y2="150" />
      {/* Shoulders */}
      <line x1="200" y1="70" x2="165" y2="75" />
      <line x1="200" y1="70" x2="235" y2="75" />
      {/* Left arm */}
      <line x1="165" y1="75" x2="155" y2="110" />
      <line x1="155" y1="110" x2="160" y2="145" />
      {/* Right arm */}
      <line x1="235" y1="75" x2="245" y2="110" />
      <line x1="245" y1="110" x2="240" y2="145" />
      {/* Legs */}
      <line x1="200" y1="150" x2="180" y2="205" />
      <line x1="200" y1="150" x2="220" y2="205" />
      <line x1="180" y1="205" x2="175" y2="248" />
      <line x1="220" y1="205" x2="225" y2="248" />
      {/* Feet */}
      <line x1="165" y1="248" x2="188" y2="248" strokeWidth="3" />
      <line x1="215" y1="248" x2="238" y2="248" strokeWidth="3" />
      {/* Joints */}
      {[[165,75],[235,75],[155,110],[245,110],[200,150],[180,205],[220,205]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="3" fill={color} />
      ))}
      {/* Hands */}
      <circle cx="160" cy="145" r="5" fill={color} opacity="0.25" strokeWidth="1.5" />
      <circle cx="240" cy="145" r="5" fill={color} opacity="0.25" strokeWidth="1.5" />
    </g>
  )
}

export default function BodyAlignmentDiagram({ points = DEFAULT_POINTS, color = '#059669', title }) {
  return (
    <div className="my-8 flex flex-col items-center">
      {title && <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">{title}</h4>}
      <svg viewBox="0 0 400 270" width="100%" style={{ maxWidth: 420 }} role="img" aria-label={title || 'Body alignment diagram'}>
        {/* Ground */}
        <line x1="140" y1="255" x2="260" y2="255" stroke="#e2e8f0" strokeWidth="1" />
        <CenterLine color={color} />
        <StandingFigure color={color} />
        {/* Annotation lines and labels */}
        {points.map((pt, i) => {
          const isRight = pt.side === 'right'
          const figX = isRight ? 250 : 150
          const labelX = isRight ? 280 : 120
          const anchor = isRight ? 'start' : 'end'
          return (
            <g key={i}>
              <circle cx="200" cy={pt.y} r="3" fill="#f59e0b" opacity="0.7" />
              <line x1={figX} y1={pt.y} x2={isRight ? 275 : 125} y2={pt.y} stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="2,2" />
              <text x={labelX} y={pt.y + 3.5} fill="#64748b" fontSize="9.5" fontFamily="Inter, sans-serif" textAnchor={anchor}>{pt.label}</text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
