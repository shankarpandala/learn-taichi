export default function ProgressBar({ value = 0, color = '#059669', label, showPercent = false, size = 'sm' }) {
  const height = size === 'md' ? 'h-2.5' : 'h-1.5'

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>{label}</span>
          {showPercent && <span className="font-medium tabular-nums">{value}%</span>}
        </div>
      )}
      <div className={`${height} w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500 ease-out`}
          style={{ width: `${Math.min(value, 100)}%`, backgroundColor: color }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  )
}
