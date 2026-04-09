import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getModuleById, getChapterById } from '../modules/index.js'
import DifficultyBadge from '../components/navigation/DifficultyBadge.jsx'
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx'
import useProgress from '../hooks/useProgress.js'

export default function ChapterPage() {
  const { moduleId, chapterId } = useParams()
  const mod = getModuleById(moduleId)
  const chapter = getChapterById(moduleId, chapterId)
  const { isComplete } = useProgress()

  if (!mod || !chapter) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-5xl" aria-hidden="true">☯</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Chapter Not Found</h1>
        <Link to="/" className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen">
      <div className="border-b border-gray-200 dark:border-gray-800" style={{ background: `linear-gradient(135deg, ${mod.colorHex}10 0%, transparent 60%)` }}>
        <div className="mx-auto max-w-5xl px-6 py-8">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: mod.title, href: `/modules/${moduleId}` },
            { label: chapter.title },
          ]} />
          <motion.h1 className="mt-4 text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            {chapter.title}
          </motion.h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{chapter.description}</p>
          <div className="mt-3 flex items-center gap-3">
            <DifficultyBadge level={chapter.difficulty} />
            <span className="text-sm text-gray-500 dark:text-gray-400">{chapter.lessons?.length || 0} lessons</span>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="space-y-3">
          {chapter.lessons?.map((lesson, idx) => {
            const done = isComplete(moduleId, chapterId, lesson.id)
            return (
              <motion.div key={lesson.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}>
                <Link to={`/modules/${moduleId}/${chapterId}/${lesson.id}`} className={`flex items-center gap-4 rounded-xl border p-4 transition-all hover:shadow-md ${done ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800 dark:bg-emerald-900/10' : 'border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900'} hover:border-emerald-300 dark:hover:border-emerald-700`}>
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${done ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'}`}>
                    {done ? '✓' : idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-gray-900 dark:text-gray-100">{lesson.title}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{lesson.description}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-gray-400 dark:text-gray-500">{lesson.minutes} min</span>
                    <DifficultyBadge level={lesson.difficulty} size="sm" />
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
