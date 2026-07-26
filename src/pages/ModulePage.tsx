import { useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { getCourseById, getModuleById } from '../data/courses'
import { moduleWorkspaceContent } from '../data/moduleContent'
import { useApp } from '../context/AppContext'
import SpreadsheetGrid, {
  type SpreadsheetGridHandle,
} from '../components/Spreadsheet/SpreadsheetGrid'
import QuizModal from '../components/Quiz/QuizModal'
import Button from '../components/ui/Button'
import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function ModulePage() {
  const navigate = useNavigate()
  const { courseId = '', moduleId = '' } = useParams()
  const course = getCourseById(courseId)
  const module = getModuleById(courseId, moduleId)
  const { getModuleStatus, completeModule } = useApp()
  const spreadsheetRef = useRef<SpreadsheetGridHandle>(null)

  const [showQuiz, setShowQuiz] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'error'; message: string } | null>(null)

  if (!course || !module) {
    return (
      <div className="rounded-2xl border border-brand-700 bg-brand-900 p-8 text-center">
        <p className="text-slate-400">Module not found.</p>
        <Link to="/" className="mt-4 inline-block text-accent-cyan hover:underline">
          Back to courses
        </Link>
      </div>
    )
  }

  const status = getModuleStatus(courseId, moduleId)
  if (status === 'locked') {
    return <Navigate to={`/courses/${courseId}`} replace />
  }

  const workspace = moduleWorkspaceContent[moduleId]
  const isSpreadsheetCourse = courseId === 'basic-spreadsheet'
  const currentIndex = course.modules.findIndex((item) => item.id === moduleId)
  const nextModule = course.modules[currentIndex + 1]
  const isLastModule = !nextModule

  const advanceToNext = () => {
    if (nextModule) {
      navigate(`/courses/${courseId}/modules/${nextModule.id}`)
    } else {
      navigate(`/courses/${courseId}`)
    }
  }

  const finishAndAdvance = () => {
    if (status !== 'completed') {
      completeModule(courseId, moduleId)
    }
    setShowQuiz(false)
    advanceToNext()
  }

  const handleNext = () => {
    setFeedback(null)

    if (workspace && isSpreadsheetCourse) {
      const grid = spreadsheetRef.current?.getGrid() ?? []
      const result = workspace.validate(grid)
      if (!result.ok) {
        setFeedback({ type: 'error', message: result.message })
        return
      }
    }

    if (module.hasQuiz && module.quiz) {
      setShowQuiz(true)
      return
    }

    finishAndAdvance()
  }

  return (
      <div className="flex h-[calc(100vh-4rem)] min-h-0 flex-col">
      <SkeletonBanner />

      <div className="mb-4 flex shrink-0 items-center justify-between gap-4">
        <div>
          <Link
            to={`/courses/${courseId}`}
            className="text-sm text-slate-400 transition-colors hover:text-accent-cyan"
          >
            ← Back to module path
          </Link>
          <p className="mt-2 text-xs uppercase tracking-wide text-slate-400">{course.title}</p>
          <h1 className="text-xl font-bold text-white">{module.title}</h1>
        </div>
        <span className="rounded-full border border-brand-600 bg-brand-800 px-3 py-1 text-xs text-slate-400">
          Exercise {currentIndex + 1} of {course.modules.length}
        </span>
      </div>

      {feedback && (
        <div
          className={`animate-celebrate mb-4 shrink-0 rounded-xl border px-4 py-3 text-sm ${
            'border-accent-orange/40 bg-accent-orange/10 text-accent-orange'
          }`}
        >
          {feedback.message}
        </div>
      )}

      <div
        className={`grid min-h-0 flex-1 gap-4 overflow-hidden ${
          'lg:grid-cols-[minmax(320px,380px)_minmax(0,1fr)]'
        }`}
      >
        <section className="flex min-h-0 flex-col overflow-hidden rounded-2xl border border-brand-700 bg-brand-900/60">
          <div className="border-b border-brand-700 px-6 py-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-accent-cyan">
              Exercise Instructions
            </h2>
            <p className="mt-2 text-sm text-slate-400">{module.description}</p>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-6">
            {workspace ? (
              <>
                <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
                  {workspace.instructions.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span className="text-accent-cyan">•</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-xl border border-accent-purple/30 bg-accent-purple/10 px-4 py-3 text-sm text-accent-purple">
                  <span className="font-semibold">Your task:</span> {workspace.task}
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-400">
                Lesson content placeholder for this module. Full content will be added in a later
                phase.
              </p>
            )}
          </div>

          <div className="shrink-0 border-t border-brand-700 p-4">
            {status === 'completed' ? (
              <div className="space-y-3">
                <p className="text-sm font-semibold text-accent-green">✓ Exercise completed</p>
                <Button className="w-full" onClick={advanceToNext}>
                  {isLastModule ? 'Back to Module Path' : 'Continue to Next Exercise →'}
                </Button>
              </div>
            ) : (
              <Button variant="success" className="w-full" onClick={handleNext}>
                {isLastModule ? 'Finish & Return to Path' : 'Next →'}
              </Button>
            )}
          </div>
        </section>

        <section className="flex min-h-[320px] min-h-0 flex-col overflow-hidden rounded-2xl border border-brand-700 bg-brand-900/60 p-4">
          <div className="mb-3 flex shrink-0 items-center justify-between gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              Live Workspace
            </h2>
            {isSpreadsheetCourse && workspace ? (
              <span className="rounded-full border border-brand-600 bg-brand-800 px-3 py-1 text-[11px] text-slate-400">
                Jspreadsheet CE
              </span>
            ) : (
              <span className="rounded-full border border-brand-600 bg-brand-800 px-3 py-1 text-[11px] text-slate-400">
                Preview area
              </span>
            )}
          </div>

          <div className="min-h-0 flex-1">
            {isSpreadsheetCourse && workspace ? (
              <SpreadsheetGrid ref={spreadsheetRef} initialData={workspace.initialData} />
            ) : (
              <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-brand-600 bg-brand-950 px-6 py-10 text-center text-sm text-slate-400">
                Interactive workspace content appears here for this module.
              </div>
            )}
          </div>
        </section>
      </div>

      {showQuiz && module.quiz && (
        <QuizModal
          questions={module.quiz}
          onPass={finishAndAdvance}
          onClose={() => setShowQuiz(false)}
        />
      )}
    </div>
  )
}
