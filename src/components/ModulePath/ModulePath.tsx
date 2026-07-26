import { Link } from 'react-router-dom'
import type { Course, ModuleStatus } from '../../types'

interface ModulePathProps {
  course: Course
  getStatus: (moduleId: string) => ModuleStatus
}

const statusStyles: Record<ModuleStatus, string> = {
  locked: 'border-brand-600 bg-brand-800/50 text-slate-500 cursor-not-allowed',
  unlocked:
    'border-accent-cyan bg-brand-800 text-white hover:border-accent-green hover:shadow-lg hover:shadow-accent-cyan/20 hover:-translate-y-0.5 cursor-pointer animate-pulse-glow',
  completed:
    'border-accent-green bg-accent-green/10 text-accent-green hover:shadow-lg hover:shadow-accent-green/20',
}

const statusIcons: Record<ModuleStatus, string> = {
  locked: '🔒',
  unlocked: '▶',
  completed: '✓',
}

export default function ModulePath({ course, getStatus }: ModulePathProps) {
  return (
    <div className="relative mx-auto max-w-xl py-4">
      {course.modules.map((module, index) => {
        const status = getStatus(module.id)
        const isLast = index === course.modules.length - 1
        const content = (
          <div
            className={`relative z-10 flex items-start gap-4 rounded-2xl border-2 px-5 py-4 transition-all duration-300 ${statusStyles[status]}`}
          >
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                status === 'completed'
                  ? 'bg-accent-green text-brand-950'
                  : status === 'unlocked'
                    ? 'bg-accent-cyan text-brand-950'
                    : 'bg-brand-700 text-slate-500'
              }`}
            >
              {statusIcons[status]}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{module.title}</h3>
                {module.hasQuiz && (
                  <span className="rounded-full bg-accent-purple/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent-purple">
                    Quiz
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm opacity-80">{module.description}</p>
              <p className="mt-2 text-xs uppercase tracking-wide opacity-60">
                {status === 'locked' && 'Complete previous module to unlock'}
                {status === 'unlocked' && 'Ready to start'}
                {status === 'completed' && 'Completed'}
              </p>
            </div>
          </div>
        )

        return (
          <div key={module.id} className="relative pb-8 last:pb-0">
            {!isLast && (
              <div
                className={`skill-connector absolute left-[2.05rem] top-14 h-[calc(100%-3rem)] w-1 rounded-full ${
                  status === 'completed' ? 'active' : ''
                }`}
              />
            )}
            {status === 'locked' ? (
              content
            ) : (
              <Link to={`/courses/${course.id}/modules/${module.id}`} className="block">
                {content}
              </Link>
            )}
          </div>
        )
      })}
    </div>
  )
}
