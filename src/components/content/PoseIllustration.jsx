/**
 * SVG stick-figure illustrations for Tai Chi stances and postures.
 * Each pose is defined by joint coordinates rendered as a clean figure.
 */

const POSES = {
  wuji: {
    head: [150, 40], neck: [150, 60],
    lShoulder: [120, 75], rShoulder: [180, 75],
    lElbow: [110, 110], rElbow: [190, 110],
    lHand: [115, 145], rHand: [185, 145],
    hip: [150, 150],
    lKnee: [130, 200], rKnee: [170, 200],
    lFoot: [125, 255], rFoot: [175, 255],
  },
  bow: {
    head: [140, 38], neck: [143, 58],
    lShoulder: [115, 73], rShoulder: [173, 73],
    lElbow: [90, 100], rElbow: [200, 100],
    lHand: [80, 135], rHand: [210, 130],
    hip: [150, 148],
    lKnee: [110, 200], rKnee: [190, 195],
    lFoot: [85, 255], rFoot: [210, 255],
  },
  horse: {
    head: [150, 35], neck: [150, 55],
    lShoulder: [118, 70], rShoulder: [182, 70],
    lElbow: [95, 105], rElbow: [205, 105],
    lHand: [90, 140], rHand: [210, 140],
    hip: [150, 148],
    lKnee: [110, 200], rKnee: [190, 200],
    lFoot: [90, 255], rFoot: [210, 255],
  },
  empty: {
    head: [160, 38], neck: [158, 58],
    lShoulder: [130, 73], rShoulder: [186, 73],
    lElbow: [110, 108], rElbow: [205, 100],
    lHand: [100, 140], rHand: [215, 130],
    hip: [160, 148],
    lKnee: [135, 198], rKnee: [185, 195],
    lFoot: [120, 250], rFoot: [200, 255],
  },
  crane: {
    head: [150, 30], neck: [150, 50],
    lShoulder: [120, 65], rShoulder: [180, 65],
    lElbow: [95, 95], rElbow: [205, 95],
    lHand: [80, 125], rHand: [220, 125],
    hip: [150, 140],
    lKnee: [135, 175], rKnee: [170, 190],
    lFoot: [130, 255], rFoot: [155, 170],
  },
  wardOff: {
    head: [140, 36], neck: [143, 56],
    lShoulder: [118, 71], rShoulder: [170, 71],
    lElbow: [100, 95], rElbow: [195, 90],
    lHand: [115, 115], rHand: [200, 65],
    hip: [148, 146],
    lKnee: [115, 198], rKnee: [185, 195],
    lFoot: [90, 255], rFoot: [205, 255],
  },
  pushHands: {
    head: [135, 38], neck: [138, 58],
    lShoulder: [113, 73], rShoulder: [165, 73],
    lElbow: [95, 105], rElbow: [190, 90],
    lHand: [110, 130], rHand: [210, 75],
    hip: [145, 148],
    lKnee: [115, 200], rKnee: [180, 195],
    lFoot: [90, 255], rFoot: [200, 255],
  },
  swordStance: {
    head: [145, 35], neck: [147, 55],
    lShoulder: [120, 70], rShoulder: [175, 70],
    lElbow: [95, 55], rElbow: [205, 60],
    lHand: [70, 35], rHand: [230, 45],
    hip: [150, 145],
    lKnee: [115, 198], rKnee: [185, 195],
    lFoot: [90, 255], rFoot: [205, 255],
  },
  embrace: {
    head: [150, 38], neck: [150, 58],
    lShoulder: [120, 73], rShoulder: [180, 73],
    lElbow: [100, 100], rElbow: [200, 100],
    lHand: [120, 120], rHand: [180, 120],
    hip: [150, 150],
    lKnee: [130, 202], rKnee: [170, 202],
    lFoot: [125, 255], rFoot: [175, 255],
  },
  snakeCreeps: {
    head: [130, 65], neck: [135, 80],
    lShoulder: [115, 92], rShoulder: [158, 88],
    lElbow: [85, 115], rElbow: [185, 100],
    lHand: [70, 140], rHand: [210, 105],
    hip: [148, 155],
    lKnee: [105, 210], rKnee: [190, 200],
    lFoot: [75, 255], rFoot: [215, 255],
  },
}

function line(p1, p2) {
  return <line x1={p1[0]} y1={p1[1]} x2={p2[0]} y2={p2[1]} />
}

function Figure({ pose, color = '#059669', annotations = [] }) {
  const p = POSES[pose] || POSES.wuji
  return (
    <g>
      {/* Body lines */}
      <g stroke={color} strokeWidth="3" strokeLinecap="round" fill="none">
        {line(p.neck, p.hip)}
        {line(p.neck, p.lShoulder)}
        {line(p.neck, p.rShoulder)}
        {line(p.lShoulder, p.lElbow)}
        {line(p.rShoulder, p.rElbow)}
        {line(p.lElbow, p.lHand)}
        {line(p.rElbow, p.rHand)}
        {line(p.hip, p.lKnee)}
        {line(p.hip, p.rKnee)}
        {line(p.lKnee, p.lFoot)}
        {line(p.rKnee, p.rFoot)}
      </g>
      {/* Head */}
      <circle cx={p.head[0]} cy={p.head[1]} r="14" fill={color} opacity="0.15" stroke={color} strokeWidth="2.5" />
      {/* Joints */}
      {[p.lShoulder, p.rShoulder, p.lElbow, p.rElbow, p.hip, p.lKnee, p.rKnee].map((pt, i) => (
        <circle key={i} cx={pt[0]} cy={pt[1]} r="3.5" fill={color} />
      ))}
      {/* Hands */}
      <circle cx={p.lHand[0]} cy={p.lHand[1]} r="5" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" />
      <circle cx={p.rHand[0]} cy={p.rHand[1]} r="5" fill={color} opacity="0.3" stroke={color} strokeWidth="1.5" />
      {/* Feet — flat base indicators */}
      <line x1={p.lFoot[0] - 8} y1={p.lFoot[1]} x2={p.lFoot[0] + 10} y2={p.lFoot[1]} stroke={color} strokeWidth="3" strokeLinecap="round" />
      <line x1={p.rFoot[0] - 8} y1={p.rFoot[1]} x2={p.rFoot[0] + 10} y2={p.rFoot[1]} stroke={color} strokeWidth="3" strokeLinecap="round" />
      {/* Annotations */}
      {annotations.map((a, i) => (
        <g key={i}>
          <line x1={a.x} y1={a.y} x2={a.tx || a.x + 30} y2={a.ty || a.y} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
          <text x={a.tx || a.x + 32} y={(a.ty || a.y) + 4} fill="#64748b" fontSize="11" fontFamily="Inter, sans-serif">{a.label}</text>
        </g>
      ))}
    </g>
  )
}

/**
 * Renders one or two SVG stick-figure poses side by side.
 * @param {string} pose - pose key (wuji, bow, horse, empty, crane, wardOff, etc.)
 * @param {string} [pose2] - optional second pose for comparison
 * @param {string} label - label under figure
 * @param {string} [label2] - label under second figure
 * @param {Array} [annotations] - [{x, y, tx, ty, label}]
 * @param {string} [color] - hex color
 * @param {string} [caption] - text below the whole illustration
 */
export default function PoseIllustration({ pose, pose2, label, label2, annotations = [], color = '#059669', caption }) {
  const dual = !!pose2
  const w = dual ? 600 : 300
  return (
    <div className="my-6 flex flex-col items-center">
      <svg viewBox={`0 0 ${w} 290`} width="100%" style={{ maxWidth: dual ? 500 : 260 }} role="img" aria-label={label}>
        {/* Ground line */}
        <line x1="10" y1="265" x2={w - 10} y2="265" stroke="#e2e8f0" strokeWidth="1" />
        <Figure pose={pose} color={color} annotations={annotations} />
        {label && <text x="150" y="285" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">{label}</text>}
        {dual && (
          <g transform="translate(300, 0)">
            <Figure pose={pose2} color="#6366f1" />
            {label2 && <text x="150" y="285" textAnchor="middle" fill="#475569" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif">{label2}</text>}
          </g>
        )}
      </svg>
      {caption && <p className="mt-2 text-sm text-center text-gray-500 dark:text-gray-400 max-w-sm">{caption}</p>}
    </div>
  )
}

export { POSES }
