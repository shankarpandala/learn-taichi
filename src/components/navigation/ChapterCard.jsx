import { Link } from 'react-router-dom'
import DifficultyBadge from './DifficultyBadge.jsx'
import ProgressBar from './ProgressBar.jsx'

export default function ChapterCard({ chapter, moduleId, moduleColorHex, completedCount = 0, totalCount = 0, chapterIndex = 1 }) {
  const progressValue = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <Link to={`/modules/${moduleId}/${chapter.id}`} className="group flex flex-col rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-md hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700">
      <div className="flex items-center gap-3 mb-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ backgroundColor: moduleColorHex }}>
          {chapterIndex}
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 leading-snug group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
          {chapter.title}
        </h3>
      </div>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed mb-3 flex-1">
        {chapter.description}
      </p>
      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-3">
        <span><span className="font-medium">{totalCount}</span> {totalCount === 1 ? 'lesson' : 'lessons'}</span>
        <span aria-hidden="true">·</span>
        <DifficultyBadge level={chapter.difficulty} size="sm" />
      </div>
      {totalCount > 0 && (
        <ProgressBar value={progressValue} color={moduleColorHex} size="sm" />
      )}
    </Link>
  )
}
