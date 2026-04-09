import { useParams, Link } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { getModuleById, getChapterById, getLessonById, getAdjacentLessons } from '../modules/index.js'
import DifficultyBadge from '../components/navigation/DifficultyBadge.jsx'
import PrevNextNav from '../components/navigation/PrevNextNav.jsx'
import Breadcrumbs from '../components/layout/Breadcrumbs.jsx'
import useProgress from '../hooks/useProgress.js'

// Registry of lessons that have full content written.
const CONTENT_REGISTRY = {
  // Module 1: Foundations
  '01-foundations/c1-what-is-taichi/s1-origins': lazy(() => import('../modules/01-foundations/c1-what-is-taichi/s1-origins.jsx')),
  '01-foundations/c1-what-is-taichi/s2-philosophy': lazy(() => import('../modules/01-foundations/c1-what-is-taichi/s2-philosophy.jsx')),
  '01-foundations/c1-what-is-taichi/s3-styles': lazy(() => import('../modules/01-foundations/c1-what-is-taichi/s3-styles.jsx')),
  '01-foundations/c2-principles/s1-ten-principles': lazy(() => import('../modules/01-foundations/c2-principles/s1-ten-principles.jsx')),
  '01-foundations/c2-principles/s2-tcm': lazy(() => import('../modules/01-foundations/c2-principles/s2-tcm.jsx')),
  // Module 2: Body Basics
  '02-body-basics/c1-standing/s1-zhan-zhuang': lazy(() => import('../modules/02-body-basics/c1-standing/s1-zhan-zhuang.jsx')),
  '02-body-basics/c1-standing/s2-alignment': lazy(() => import('../modules/02-body-basics/c1-standing/s2-alignment.jsx')),
  '02-body-basics/c2-stances/s1-stances': lazy(() => import('../modules/02-body-basics/c2-stances/s1-stances.jsx')),
  '02-body-basics/c3-breathing-walking/s1-breathing': lazy(() => import('../modules/02-body-basics/c3-breathing-walking/s1-breathing.jsx')),
  '02-body-basics/c3-breathing-walking/s2-walking': lazy(() => import('../modules/02-body-basics/c3-breathing-walking/s2-walking.jsx')),
  // Module 3: Qigong
  '03-qigong/c1-warmup/s1-joint-loosening': lazy(() => import('../modules/03-qigong/c1-warmup/s1-joint-loosening.jsx')),
  '03-qigong/c1-warmup/s2-self-massage': lazy(() => import('../modules/03-qigong/c1-warmup/s2-self-massage.jsx')),
  '03-qigong/c2-baduanjin/s1-brocade-1-4': lazy(() => import('../modules/03-qigong/c2-baduanjin/s1-brocade-1-4.jsx')),
  '03-qigong/c2-baduanjin/s2-brocade-5-8': lazy(() => import('../modules/03-qigong/c2-baduanjin/s2-brocade-5-8.jsx')),
  '03-qigong/c3-silk-reeling/s1-silk-reeling-basics': lazy(() => import('../modules/03-qigong/c3-silk-reeling/s1-silk-reeling-basics.jsx')),
  // Module 4: 24-Form
  '04-24-form/c1-opening/s1-commencing': lazy(() => import('../modules/04-24-form/c1-opening/s1-commencing.jsx')),
  '04-24-form/c1-opening/s2-wild-horse': lazy(() => import('../modules/04-24-form/c1-opening/s2-wild-horse.jsx')),
  '04-24-form/c1-opening/s3-white-crane': lazy(() => import('../modules/04-24-form/c1-opening/s3-white-crane.jsx')),
  '04-24-form/c2-basic-techniques/s1-brush-knee': lazy(() => import('../modules/04-24-form/c2-basic-techniques/s1-brush-knee.jsx')),
  '04-24-form/c2-basic-techniques/s2-lute': lazy(() => import('../modules/04-24-form/c2-basic-techniques/s2-lute.jsx')),
  '04-24-form/c2-basic-techniques/s3-repulse-monkey': lazy(() => import('../modules/04-24-form/c2-basic-techniques/s3-repulse-monkey.jsx')),
  '04-24-form/c3-grasp-sparrow/s1-grasp-left': lazy(() => import('../modules/04-24-form/c3-grasp-sparrow/s1-grasp-left.jsx')),
  '04-24-form/c3-grasp-sparrow/s2-grasp-right': lazy(() => import('../modules/04-24-form/c3-grasp-sparrow/s2-grasp-right.jsx')),
  '04-24-form/c4-single-whip-clouds/s1-single-whip': lazy(() => import('../modules/04-24-form/c4-single-whip-clouds/s1-single-whip.jsx')),
  '04-24-form/c4-single-whip-clouds/s2-cloud-hands': lazy(() => import('../modules/04-24-form/c4-single-whip-clouds/s2-cloud-hands.jsx')),
  '04-24-form/c5-kicks-strikes/s1-high-pat': lazy(() => import('../modules/04-24-form/c5-kicks-strikes/s1-high-pat.jsx')),
  '04-24-form/c5-kicks-strikes/s2-kicks': lazy(() => import('../modules/04-24-form/c5-kicks-strikes/s2-kicks.jsx')),
  '04-24-form/c6-balance/s1-low-postures': lazy(() => import('../modules/04-24-form/c6-balance/s1-low-postures.jsx')),
  '04-24-form/c7-advanced-combo/s1-fair-lady': lazy(() => import('../modules/04-24-form/c7-advanced-combo/s1-fair-lady.jsx')),
  '04-24-form/c7-advanced-combo/s2-needle-flash': lazy(() => import('../modules/04-24-form/c7-advanced-combo/s2-needle-flash.jsx')),
  '04-24-form/c8-closing/s1-punch-close': lazy(() => import('../modules/04-24-form/c8-closing/s1-punch-close.jsx')),
  '04-24-form/c9-full-form/s1-linking': lazy(() => import('../modules/04-24-form/c9-full-form/s1-linking.jsx')),
  '04-24-form/c9-full-form/s2-refinement': lazy(() => import('../modules/04-24-form/c9-full-form/s2-refinement.jsx')),
  // Module 5: Internal
  '05-internal/c1-eight-energies/s1-peng-lu-ji-an': lazy(() => import('../modules/05-internal/c1-eight-energies/s1-peng-lu-ji-an.jsx')),
  '05-internal/c1-eight-energies/s2-cai-lie-zhou-kao': lazy(() => import('../modules/05-internal/c1-eight-energies/s2-cai-lie-zhou-kao.jsx')),
  '05-internal/c2-five-steps/s1-thirteen-postures': lazy(() => import('../modules/05-internal/c2-five-steps/s1-thirteen-postures.jsx')),
  '05-internal/c3-cultivation/s1-five-regulations': lazy(() => import('../modules/05-internal/c3-cultivation/s1-five-regulations.jsx')),
  '05-internal/c3-cultivation/s2-fajin': lazy(() => import('../modules/05-internal/c3-cultivation/s2-fajin.jsx')),
  // Module 6-10: placeholder pattern (content files created below)
  '06-48-form/c1-introduction/s1-overview': lazy(() => import('../modules/06-48-form/c1-introduction/s1-overview.jsx')),
  '06-48-form/c2-sections-1-3/s1-section-1': lazy(() => import('../modules/06-48-form/c2-sections-1-3/s1-section-1.jsx')),
  '06-48-form/c2-sections-1-3/s2-section-2': lazy(() => import('../modules/06-48-form/c2-sections-1-3/s2-section-2.jsx')),
  '06-48-form/c2-sections-1-3/s3-section-3': lazy(() => import('../modules/06-48-form/c2-sections-1-3/s3-section-3.jsx')),
  '06-48-form/c3-sections-4-6/s1-section-4': lazy(() => import('../modules/06-48-form/c3-sections-4-6/s1-section-4.jsx')),
  '06-48-form/c3-sections-4-6/s2-section-5': lazy(() => import('../modules/06-48-form/c3-sections-4-6/s2-section-5.jsx')),
  '06-48-form/c3-sections-4-6/s3-section-6': lazy(() => import('../modules/06-48-form/c3-sections-4-6/s3-section-6.jsx')),
  '07-108-form/c1-overview/s1-introduction': lazy(() => import('../modules/07-108-form/c1-overview/s1-introduction.jsx')),
  '07-108-form/c2-first-third/s1-opening-seq': lazy(() => import('../modules/07-108-form/c2-first-third/s1-opening-seq.jsx')),
  '07-108-form/c2-first-third/s2-middle-first': lazy(() => import('../modules/07-108-form/c2-first-third/s2-middle-first.jsx')),
  '07-108-form/c2-first-third/s3-embrace-tiger': lazy(() => import('../modules/07-108-form/c2-first-third/s3-embrace-tiger.jsx')),
  '07-108-form/c3-second-third/s1-cloud-kicks': lazy(() => import('../modules/07-108-form/c3-second-third/s1-cloud-kicks.jsx')),
  '07-108-form/c3-second-third/s2-snake-rooster': lazy(() => import('../modules/07-108-form/c3-second-third/s2-snake-rooster.jsx')),
  '07-108-form/c4-final-third/s1-four-corners': lazy(() => import('../modules/07-108-form/c4-final-third/s1-four-corners.jsx')),
  '07-108-form/c4-final-third/s2-seven-stars': lazy(() => import('../modules/07-108-form/c4-final-third/s2-seven-stars.jsx')),
  '08-push-hands/c1-fundamentals/s1-introduction': lazy(() => import('../modules/08-push-hands/c1-fundamentals/s1-introduction.jsx')),
  '08-push-hands/c1-fundamentals/s2-single-hand': lazy(() => import('../modules/08-push-hands/c1-fundamentals/s2-single-hand.jsx')),
  '08-push-hands/c2-advanced-push/s1-double-hand': lazy(() => import('../modules/08-push-hands/c2-advanced-push/s1-double-hand.jsx')),
  '08-push-hands/c2-advanced-push/s2-moving-freestyle': lazy(() => import('../modules/08-push-hands/c2-advanced-push/s2-moving-freestyle.jsx')),
  '09-weapons/c1-introduction/s1-overview': lazy(() => import('../modules/09-weapons/c1-introduction/s1-overview.jsx')),
  '09-weapons/c2-sword/s1-sword-basics': lazy(() => import('../modules/09-weapons/c2-sword/s1-sword-basics.jsx')),
  '09-weapons/c2-sword/s2-32-sword': lazy(() => import('../modules/09-weapons/c2-sword/s2-32-sword.jsx')),
  '09-weapons/c3-other-weapons/s1-dao': lazy(() => import('../modules/09-weapons/c3-other-weapons/s1-dao.jsx')),
  '09-weapons/c3-other-weapons/s2-fan': lazy(() => import('../modules/09-weapons/c3-other-weapons/s2-fan.jsx')),
  '10-mastery/c1-chen-style/s1-chen-fundamentals': lazy(() => import('../modules/10-mastery/c1-chen-style/s1-chen-fundamentals.jsx')),
  '10-mastery/c1-chen-style/s2-laojia': lazy(() => import('../modules/10-mastery/c1-chen-style/s2-laojia.jsx')),
  '10-mastery/c2-competition/s1-competition': lazy(() => import('../modules/10-mastery/c2-competition/s1-competition.jsx')),
  '10-mastery/c2-competition/s2-teaching': lazy(() => import('../modules/10-mastery/c2-competition/s2-teaching.jsx')),
  '10-mastery/c2-competition/s3-lifelong': lazy(() => import('../modules/10-mastery/c2-competition/s3-lifelong.jsx')),
}

function PlaceholderContent({ lesson }) {
  return (
    <div className="prose-taichi mx-auto max-w-3xl px-6 py-8">
      <h2>{lesson.title}</h2>
      <p>{lesson.description}</p>
      <p className="text-gray-500 dark:text-gray-400 italic">Full content for this lesson is being prepared. Check back soon!</p>
    </div>
  )
}

export default function LessonPage() {
  const { moduleId, chapterId, lessonId } = useParams()
  const mod = getModuleById(moduleId)
  const chapter = getChapterById(moduleId, chapterId)
  const lesson = getLessonById(moduleId, chapterId, lessonId)
  const { markComplete, isComplete } = useProgress()
  const adjacent = getAdjacentLessons(moduleId, chapterId, lessonId)

  if (!mod || !chapter || !lesson) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-6 text-center">
        <div className="text-5xl" aria-hidden="true">☯</div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Lesson Not Found</h1>
        <Link to="/" className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Back to Home</Link>
      </div>
    )
  }

  const contentKey = `${moduleId}/${chapterId}/${lessonId}`
  const ContentComponent = CONTENT_REGISTRY[contentKey]
  const isDone = isComplete(moduleId, chapterId, lessonId)

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800" style={{ background: `linear-gradient(135deg, ${mod.colorHex}10 0%, transparent 60%)` }}>
        <div className="mx-auto max-w-3xl px-6 py-6">
          <Breadcrumbs items={[
            { label: 'Home', href: '/' },
            { label: mod.title, href: `/modules/${moduleId}` },
            { label: chapter.title, href: `/modules/${moduleId}/${chapterId}` },
            { label: lesson.title },
          ]} />
          <motion.h1 className="mt-3 text-2xl font-extrabold text-gray-900 dark:text-white" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
            {lesson.title}
          </motion.h1>
          <div className="mt-2 flex items-center gap-3">
            <DifficultyBadge level={lesson.difficulty} />
            <span className="text-sm text-gray-500 dark:text-gray-400">{lesson.minutes} min read</span>
          </div>
        </div>
      </div>

      {/* Content */}
      {ContentComponent ? (
        <Suspense fallback={<div className="flex items-center justify-center py-20 text-gray-400">Loading lesson...</div>}>
          <ContentComponent />
        </Suspense>
      ) : (
        <PlaceholderContent lesson={lesson} />
      )}

      {/* Completion + Navigation */}
      <div className="mx-auto max-w-3xl px-6 pb-12">
        <div className="mt-8 flex items-center justify-center">
          <button
            type="button"
            onClick={() => markComplete(moduleId, chapterId, lessonId)}
            disabled={isDone}
            className={`rounded-xl px-6 py-3 text-sm font-semibold transition-all ${isDone ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300 cursor-default' : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg'}`}
          >
            {isDone ? 'Lesson Completed' : 'Mark as Complete'}
          </button>
        </div>
        <PrevNextNav prev={adjacent.prev} next={adjacent.next} />
      </div>
    </div>
  )
}
