import { Link } from 'react-router-dom'

export default function PrevNextNav({ prev, next }) {
  if (!prev && !next) return null

  return (
    <nav className="mt-12 flex flex-col sm:flex-row items-stretch gap-3" aria-label="Lesson navigation">
      {prev ? (
        <Link to={`/modules/${prev.moduleId}/${prev.chapterId}/${prev.lessonId}`} className="flex-1 rounded-xl border border-gray-200 p-4 transition-all hover:border-emerald-300 hover:shadow-sm dark:border-gray-700 dark:hover:border-emerald-600">
          <span className="text-xs text-gray-400 dark:text-gray-500">Previous</span>
          <p className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">{prev.title}</p>
        </Link>
      ) : <div className="flex-1" />}
      {next ? (
        <Link to={`/modules/${next.moduleId}/${next.chapterId}/${next.lessonId}`} className="flex-1 rounded-xl border border-gray-200 p-4 text-right transition-all hover:border-emerald-300 hover:shadow-sm dark:border-gray-700 dark:hover:border-emerald-600">
          <span className="text-xs text-gray-400 dark:text-gray-500">Next</span>
          <p className="mt-1 text-sm font-medium text-gray-900 dark:text-gray-100">{next.title}</p>
        </Link>
      ) : <div className="flex-1" />}
    </nav>
  )
}
