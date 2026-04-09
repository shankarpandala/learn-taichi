import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAppStore = create(
  persist(
    (set, get) => ({
      theme: 'dark',
      completedLessons: [],
      bookmarks: [],
      practiceLog: [],

      setTheme: (theme) => set({ theme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      markLessonComplete: (moduleId, chapterId, lessonId) => {
        const key = `${moduleId}::${chapterId}::${lessonId}`
        set((state) => {
          if (state.completedLessons.includes(key)) return state
          return { completedLessons: [...state.completedLessons, key] }
        })
      },

      isComplete: (moduleId, chapterId, lessonId) => {
        const key = `${moduleId}::${chapterId}::${lessonId}`
        return get().completedLessons.includes(key)
      },

      bookmarkLesson: (moduleId, chapterId, lessonId, title) => {
        set((state) => {
          const exists = state.bookmarks.some(
            (b) => b.moduleId === moduleId && b.chapterId === chapterId && b.lessonId === lessonId
          )
          if (exists) return state
          return { bookmarks: [...state.bookmarks, { moduleId, chapterId, lessonId, title }] }
        })
      },

      removeBookmark: (moduleId, chapterId, lessonId) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter(
            (b) => !(b.moduleId === moduleId && b.chapterId === chapterId && b.lessonId === lessonId)
          ),
        }))
      },

      logPractice: (minutes, notes) => {
        set((state) => ({
          practiceLog: [...state.practiceLog, { date: new Date().toISOString(), minutes, notes }],
        }))
      },

      getModuleProgress: (moduleId, totalLessons) => {
        if (!totalLessons || totalLessons === 0) return 0
        const completed = get().completedLessons.filter((key) =>
          key.startsWith(`${moduleId}::`)
        ).length
        return Math.round((completed / totalLessons) * 100)
      },

      getTotalPracticeMinutes: () => {
        return get().practiceLog.reduce((acc, entry) => acc + entry.minutes, 0)
      },
    }),
    {
      name: 'learn-taichi-store',
      partialize: (state) => ({
        theme: state.theme,
        completedLessons: state.completedLessons,
        bookmarks: state.bookmarks,
        practiceLog: state.practiceLog,
      }),
    }
  )
)

export default useAppStore
