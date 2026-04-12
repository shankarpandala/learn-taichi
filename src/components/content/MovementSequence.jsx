import PoseIllustration from './PoseIllustration.jsx'

/**
 * Displays a horizontal sequence of poses with step numbers and arrows.
 * Great for showing the progression of a movement.
 *
 * @param {Array} steps - [{pose, label, note}]
 * @param {string} [title] - heading above the sequence
 * @param {string} [color] - hex color for figures
 */
export default function MovementSequence({ steps, title, color = '#059669' }) {
  return (
    <div className="my-8">
      {title && <h4 className="text-base font-semibold text-gray-800 dark:text-gray-200 mb-3">{title}</h4>}
      <div className="flex items-start gap-2 overflow-x-auto pb-4 snap-x">
        {steps.map((step, i) => (
          <div key={i} className="flex items-start shrink-0 snap-start">
            <div className="flex flex-col items-center w-[140px]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white mb-1" style={{ backgroundColor: color }}>
                {i + 1}
              </span>
              <div className="w-[130px]">
                <PoseIllustration pose={step.pose} label={step.label} color={color} />
              </div>
              {step.note && (
                <p className="mt-1 text-xs text-center text-gray-500 dark:text-gray-400 leading-tight px-1">{step.note}</p>
              )}
            </div>
            {i < steps.length - 1 && (
              <div className="flex items-center self-center pt-10 px-1">
                <svg width="24" height="16" viewBox="0 0 24 16" fill="none">
                  <path d="M0 8h18m0 0l-5-5m5 5l-5 5" stroke="#94a3b8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
