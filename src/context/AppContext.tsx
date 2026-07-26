import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { ModuleStatus, UserSession } from '../types'
import { courses } from '../data/courses'

interface AppContextValue {
  session: UserSession | null
  login: (name: string, email: string) => void
  logout: () => void
  moduleProgress: Record<string, ModuleStatus>
  getModuleStatus: (courseId: string, moduleId: string) => ModuleStatus
  completeModule: (courseId: string, moduleId: string) => void
}

const AppContext = createContext<AppContextValue | null>(null)

function buildInitialProgress() {
  const progress: Record<string, ModuleStatus> = {}

  for (const course of courses) {
    course.modules.forEach((module, index) => {
      const key = `${course.id}:${module.id}`
      progress[key] = index === 0 ? 'unlocked' : 'locked'
    })
  }

  return progress
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<UserSession | null>(null)
  const [moduleProgress, setModuleProgress] = useState<Record<string, ModuleStatus>>(
    buildInitialProgress,
  )

  const login = useCallback((name: string, email: string) => {
    setSession({ name, email })
  }, [])

  const logout = useCallback(() => {
    setSession(null)
  }, [])

  const getModuleStatus = useCallback(
    (courseId: string, moduleId: string): ModuleStatus => {
      return moduleProgress[`${courseId}:${moduleId}`] ?? 'locked'
    },
    [moduleProgress],
  )

  const completeModule = useCallback((courseId: string, moduleId: string) => {
    setModuleProgress((prev) => {
      const next = { ...prev }
      const course = courses.find((item) => item.id === courseId)
      if (!course) return prev

      const currentIndex = course.modules.findIndex((item) => item.id === moduleId)
      if (currentIndex === -1) return prev

      next[`${courseId}:${moduleId}`] = 'completed'

      const following = course.modules[currentIndex + 1]
      if (following) {
        const followingKey = `${courseId}:${following.id}`
        if (next[followingKey] === 'locked') {
          next[followingKey] = 'unlocked'
        }
      }

      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      session,
      login,
      logout,
      moduleProgress,
      getModuleStatus,
      completeModule,
    }),
    [session, login, logout, moduleProgress, getModuleStatus, completeModule],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
