export type ModuleStatus = 'locked' | 'unlocked' | 'completed'

export interface QuizQuestion {
  id: string
  prompt: string
  options: string[]
  correctIndex: number
}

export interface Module {
  id: string
  title: string
  description: string
  hasQuiz: boolean
  quiz?: QuizQuestion[]
}

export interface Course {
  id: string
  title: string
  department: string
  description: string
  accent: 'cyan' | 'green' | 'purple' | 'orange'
  modules: Module[]
}

export interface UserSession {
  name: string
  email: string
}
