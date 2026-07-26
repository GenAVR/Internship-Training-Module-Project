import { Link, useParams } from 'react-router-dom'
import { getCourseById } from '../data/courses'
import { useApp } from '../context/AppContext'
import ModulePath from '../components/ModulePath/ModulePath'
import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function CoursePage() {
  const { courseId = '' } = useParams()
  const course = getCourseById(courseId)
  const { getModuleStatus } = useApp()

  if (!course) {
    return (
      <div className="rounded-2xl border border-brand-700 bg-brand-900 p-8 text-center">
        <p className="text-slate-400">Course not found.</p>
        <Link to="/" className="mt-4 inline-block text-accent-cyan hover:underline">
          Back to courses
        </Link>
      </div>
    )
  }

  const completedCount = course.modules.filter(
    (module) => getModuleStatus(course.id, module.id) === 'completed',
  ).length

  return (
    <div>
      <SkeletonBanner />

      <Link to="/" className="text-sm text-slate-400 transition-colors hover:text-accent-cyan">
        ← Back to courses
      </Link>

      <header className="mb-8 mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          {course.department}
        </p>
        <h1 className="mt-1 text-3xl font-bold text-white">{course.title}</h1>
        <p className="mt-2 max-w-2xl text-slate-400">{course.description}</p>
        <p className="mt-3 text-sm text-accent-green">
          Progress: {completedCount} of {course.modules.length} modules completed
        </p>
      </header>

      <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
        <h2 className="mb-2 text-lg font-semibold text-white">Module Path</h2>
        <p className="mb-6 text-sm text-slate-400">
          Follow the connected steps below. Locked modules unlock after you complete the previous
          one.
        </p>
        <ModulePath
          course={course}
          getStatus={(moduleId) => getModuleStatus(course.id, moduleId)}
        />
      </section>
    </div>
  )
}
