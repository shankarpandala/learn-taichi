import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CURRICULUM } from '../../modules/index.js'
import useProgress from '../../hooks/useProgress.js'

function ChevronIcon({ open }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${open ? 'rotate-90' : 'rotate-0'}`} aria-hidden="true">
      <polyline points="9 18 15 12 9 6" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500 dark:text-emerald-400 shrink-0" aria-label="Completed">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function LessonLink({ lesson, chapter, mod, isActive, isDone }) {
  const to = `/modules/${mod.id}/${chapter.id}/${lesson.id}`
  return (
    <Link to={to} className={`group flex items-center gap-2 rounded-md py-1.5 pl-8 pr-3 text-sm transition-colors ${isActive ? 'bg-emerald-50 font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-200'}`} aria-current={isActive ? 'page' : undefined}>
      <span className="flex-1 leading-snug truncate">{lesson.title}</span>
      {isDone && <CheckIcon />}
    </Link>
  )
}

function ChapterRow({ chapter, mod, activePathname }) {
  const { isComplete } = useProgress()
  const defaultOpen = chapter.lessons?.some((l) => activePathname.includes(`/${chapter.id}/${l.id}`))
  const [open, setOpen] = useState(defaultOpen || false)

  const completedCount = chapter.lessons?.filter((l) => isComplete(mod.id, chapter.id, l.id)).length || 0
  const total = chapter.lessons?.length || 0

  return (
    <div>
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-2 rounded-md py-1.5 pl-5 pr-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800/50" aria-expanded={open}>
        <ChevronIcon open={open} />
        <span className="flex-1 truncate leading-snug">{chapter.title}</span>
        {completedCount > 0 && (
          <span className="ml-auto text-xs tabular-nums text-gray-400 dark:text-gray-500">{completedCount}/{total}</span>
        )}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="chapter-lessons" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.18, ease: 'easeInOut' }} className="overflow-hidden">
            <div className="pb-1">
              {chapter.lessons?.map((lesson) => (
                <LessonLink key={lesson.id} lesson={lesson} chapter={chapter} mod={mod} isActive={activePathname.includes(`/${chapter.id}/${lesson.id}`)} isDone={isComplete(mod.id, chapter.id, lesson.id)} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function ModuleRow({ mod, activePathname }) {
  const isModuleActive = activePathname.includes(`/modules/${mod.id}`)
  const [open, setOpen] = useState(isModuleActive)

  return (
    <div className="border-b border-gray-100 dark:border-gray-800/60 last:border-0">
      <button type="button" onClick={() => setOpen((v) => !v)} className={`flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm font-semibold transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/40 ${isModuleActive ? 'text-gray-900 dark:text-gray-50' : 'text-gray-700 dark:text-gray-300'}`} aria-expanded={open}>
        <span className="h-3 w-3 rounded-full shrink-0" style={{ backgroundColor: mod.colorHex }} aria-hidden="true" />
        <span className="flex-1 truncate leading-snug">{mod.title}</span>
        <ChevronIcon open={open} />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div key="module-chapters" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2, ease: 'easeInOut' }} className="overflow-hidden">
            <div className="pb-2">
              {mod.chapters?.map((chapter) => (
                <ChapterRow key={chapter.id} chapter={chapter} mod={mod} activePathname={activePathname} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Sidebar({ isOpen, onClose }) {
  const location = useLocation()

  const sidebarContent = (
    <aside className="flex h-full flex-col bg-white dark:bg-gray-950" aria-label="Site navigation">
      <div className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Curriculum</span>
        <button type="button" onClick={onClose} className="lg:hidden rounded-md p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800" aria-label="Close sidebar">
          <CloseIcon />
        </button>
      </div>
      <nav className="flex-1 overflow-y-auto" aria-label="Curriculum modules">
        {CURRICULUM.map((mod) => (
          <ModuleRow key={mod.id} mod={mod} activePathname={location.pathname} />
        ))}
      </nav>
      <div className="shrink-0 border-t border-gray-100 p-4 dark:border-gray-800">
        <Link to="/progress" className="block rounded-md bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-300 dark:hover:bg-emerald-900/50">
          View My Progress
        </Link>
      </div>
    </aside>
  )

  return (
    <>
      {/* Desktop: fixed sidebar */}
      <div className="hidden lg:block fixed top-14 left-0 h-[calc(100vh-3.5rem)] w-[280px] overflow-hidden border-r border-gray-200 dark:border-gray-800 z-40">
        {sidebarContent}
      </div>
      {/* Mobile: drawer overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div key="backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={onClose} aria-hidden="true" />
            <motion.div key="drawer" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }} className="fixed top-0 left-0 z-50 h-full w-[280px] shadow-2xl lg:hidden">
              {sidebarContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
