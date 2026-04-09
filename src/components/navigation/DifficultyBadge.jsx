const STYLES = {
  beginner: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300',
  intermediate: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-300',
  advanced: 'border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-300',
}

export default function DifficultyBadge({ level = 'beginner', size = 'md' }) {
  const textSize = size === 'sm' ? 'text-[10px]' : 'text-xs'
  return (
    <span className={`inline-flex items-center rounded-full border px-2 py-0.5 ${textSize} font-medium capitalize ${STYLES[level] || STYLES.beginner}`}>
      {level}
    </span>
  )
}
