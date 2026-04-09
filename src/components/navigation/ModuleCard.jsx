import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import DifficultyBadge from './DifficultyBadge.jsx'
import ProgressBar from './ProgressBar.jsx'

export default function ModuleCard({ mod, completedCount = 0, totalCount = 0 }) {
  const progressValue = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0
  const chapterCount = mod.chapters?.length || 0

  return (
    <motion.div whileHover={{ scale: 1.02, y: -2 }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} className="h-full">
      <Link to={`/modules/${mod.id}`} className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:shadow-gray-900/60" aria-label={`${mod.title} — ${progressValue}% complete`}>
        <div className="h-1.5 w-full shrink-0" style={{ backgroundColor: mod.colorHex }} aria-hidden="true" />
        <div className="flex flex-1 flex-col p-5 gap-4">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-2xl" style={{ backgroundColor: `${mod.colorHex}22`, color: mod.colorHex }} aria-hidden="true">
              {mod.icon}
            </div>
            <div className="min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 leading-snug line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {mod.title}
              </h3>
            </div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-3 flex-1">
            {mod.description}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
            <span><span className="font-medium text-gray-700 dark:text-gray-300">{chapterCount}</span> {chapterCount === 1 ? 'chapter' : 'chapters'}</span>
            <span aria-hidden="true">·</span>
            <span><span className="font-medium text-gray-700 dark:text-gray-300">~{mod.estimatedWeeks}wk</span></span>
            <span aria-hidden="true">·</span>
            <DifficultyBadge level={mod.difficulty} size="sm" />
          </div>
          {totalCount > 0 && (
            <div className="space-y-1">
              <ProgressBar value={progressValue} color={mod.colorHex} size="sm" />
              <p className="text-xs text-gray-400 dark:text-gray-500 tabular-nums">{completedCount} / {totalCount} lessons complete</p>
            </div>
          )}
        </div>
      </Link>
    </motion.div>
  )
}
