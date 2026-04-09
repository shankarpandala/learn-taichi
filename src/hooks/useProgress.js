import useAppStore from '../store/appStore'

function useProgress() {
  const markComplete = useAppStore((state) => state.markLessonComplete)
  const isComplete = useAppStore((state) => state.isComplete)
  const getModuleProgress = useAppStore((state) => state.getModuleProgress)

  return { markComplete, isComplete, getModuleProgress }
}

export default useProgress
