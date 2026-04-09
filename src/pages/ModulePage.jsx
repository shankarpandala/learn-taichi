import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getModuleById, getModuleLessonCount } from '../modules/index.js'
import ChapterCard from '../components/navigation/ChapterCard.jsx'
import DifficultyBadge from '../components/navigation/DifficultyBadge.jsx'
import ProgressBar from '../components/navigation/ProgressBar.jsx'
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx'
import useProgress from '../hooks/useProgress.js'

export default function ModulePage() {
  const { moduleId } = useParams()
  const mod = getModuleById(moduleId)
  const { isComplete } = useProgress()

  if (!mod) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-5xl" aria-hidden="true">☯</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Module Not Found</h1>
        <Link to="/" className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Back to Home</Link>
      </div>
    )
  }

  const totalLessons = getModuleLessonCount(moduleId)
  const completedLessons = mod.chapters?.reduce((acc, ch) =>
    acc + (ch.lessons?.filter((l) => isComplete(moduleId, ch.id, l.id)).length || 0), 0
  ) || 0
  const progressValue = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden border-b border-gray-200 dark:border-gray-800" style={{ background: `linear-gradient(135deg, ${mod.colorHex}18 0%, transparent 60%)` }}>
        <div className="absolute left-0 top-0 h-full w-1.5" style={{ backgroundColor: mod.colorHex }} aria-hidden="true" />
        <div className="mx-auto max-w-5xl px-6 py-10 pl-10">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: mod.title }]} />
          <div className="mt-4 flex items-start gap-5">
            <div className="hidden sm:flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-sm" style={{ backgroundColor: `${mod.colorHex}22`, color: mod.colorHex }} aria-hidden="true">
              {mod.icon}
            </div>
            <div className="min-w-0 flex-1">
              <motion.h1 className="text-2xl font-extrabold text-gray-900 dark:text-white sm:text-3xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                {mod.title}
              </motion.h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">{mod.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <DifficultyBadge level={mod.difficulty} />
                <span className="text-sm text-gray-500 dark:text-gray-400">~{mod.estimatedWeeks} weeks</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{mod.chapters?.length || 0} chapters · {totalLessons} lessons</span>
              </div>
              {mod.prerequisites?.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">Prerequisites:</span>
                  {mod.prerequisites.map((prereqId) => {
                    const prereq = getModuleById(prereqId)
                    return prereq ? (
                      <Link key={prereqId} to={`/modules/${prereqId}`} className="rounded-full border border-gray-200 bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700 hover:border-emerald-300 hover:text-emerald-600 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:border-emerald-600 dark:hover:text-emerald-400 transition-colors">
                        {prereq.title}
                      </Link>
                    ) : null
                  })}
                </div>
              )}
            </div>
          </div>
          {totalLessons > 0 && (
            <div className="mt-6 max-w-sm">
              <ProgressBar value={progressValue} color={mod.colorHex} label={`Progress (${completedLessons}/${totalLessons} lessons)`} showPercent size="md" />
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-10">
        <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Chapters</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mod.chapters?.map((chapter, idx) => {
            const chTotal = chapter.lessons?.length || 0
            const chCompleted = chapter.lessons?.filter((l) => isComplete(moduleId, chapter.id, l.id)).length || 0
            return (
              <motion.div key={chapter.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.06, duration: 0.35 }}>
                <ChapterCard chapter={chapter} moduleId={moduleId} moduleColorHex={mod.colorHex} completedCount={chCompleted} totalCount={chTotal} chapterIndex={idx + 1} />
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
