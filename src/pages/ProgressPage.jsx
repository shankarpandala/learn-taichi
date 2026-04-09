import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import CURRICULUM, { getModuleLessonCount } from '../modules/index.js'
import ProgressBar from '../components/navigation/ProgressBar.jsx'
import useProgress from '../hooks/useProgress.js'

export default function ProgressPage() {
  const { isComplete } = useProgress()

  const moduleStats = CURRICULUM.map((mod) => {
    const total = getModuleLessonCount(mod.id)
    const completed = mod.chapters?.reduce((acc, ch) =>
      acc + (ch.lessons?.filter((l) => isComplete(mod.id, ch.id, l.id)).length || 0), 0
    ) || 0
    return { mod, total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 }
  })

  const totalAll = moduleStats.reduce((a, m) => a + m.total, 0)
  const completedAll = moduleStats.reduce((a, m) => a + m.completed, 0)
  const overallPercent = totalAll > 0 ? Math.round((completedAll / totalAll) * 100) : 0

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="mx-auto max-w-3xl">
        <motion.h1 className="text-3xl font-extrabold text-gray-900 dark:text-white" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          My Progress
        </motion.h1>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
          <div className="flex items-center justify-between mb-2">
            <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">Overall</span>
            <span className="text-sm text-gray-500 dark:text-gray-400">{completedAll} / {totalAll} lessons</span>
          </div>
          <ProgressBar value={overallPercent} color="#059669" showPercent size="md" />
        </div>

        <div className="mt-8 space-y-4">
          {moduleStats.map(({ mod, total, completed, percent }) => (
            <Link key={mod.id} to={`/modules/${mod.id}`} className="block rounded-xl border border-gray-200 bg-white p-5 transition-all hover:shadow-md hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl" aria-hidden="true">{mod.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 dark:text-gray-100 truncate">{mod.title}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{completed} / {total} lessons</p>
                </div>
                <span className="text-sm font-bold tabular-nums" style={{ color: mod.colorHex }}>{percent}%</span>
              </div>
              <ProgressBar value={percent} color={mod.colorHex} size="sm" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
