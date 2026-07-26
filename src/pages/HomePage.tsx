import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import { useApp } from '../context/AppContext'
import SkeletonBanner from '../components/ui/SkeletonBanner'

const accentMap = {
  cyan: 'from-accent-cyan/20 to-brand-800 border-accent-cyan/30 hover:border-accent-cyan',
  green: 'from-accent-green/20 to-brand-800 border-accent-green/30 hover:border-accent-green',
  purple: 'from-accent-purple/20 to-brand-800 border-accent-purple/30 hover:border-accent-purple',
  orange: 'from-accent-orange/20 to-brand-800 border-accent-orange/30 hover:border-accent-orange',
}

export default function HomePage() {
  const { session, getModuleStatus } = useApp()

  return (
    <div>
      <SkeletonBanner title="Course progress resets on refresh — persistence comes later." />

      <header className="mb-8">
        <p className="text-sm text-accent-cyan">Welcome back, {session?.name?.split(' ')[0]}</p>
        <h1 className="mt-1 text-3xl font-bold text-white">Courses</h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          Pick a course to open its module path. Complete modules one at a time to unlock the
          next step.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {courses.map((course) => {
          const completedCount = course.modules.filter(
            (module) => getModuleStatus(course.id, module.id) === 'completed',
          ).length

          return (
            <Link
              key={course.id}
              to={`/courses/${course.id}`}
              className={`group rounded-2xl border bg-gradient-to-br p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${accentMap[course.accent]}`}
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                {course.department}
              </p>
              <h2 className="mt-2 text-xl font-bold text-white group-hover:text-accent-cyan">
                {course.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{course.description}</p>

              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-slate-400">
                  {course.modules.length} modules
                </span>
                <span className="rounded-full bg-brand-950/50 px-3 py-1 text-xs font-semibold text-accent-green">
                  {completedCount}/{course.modules.length} done
                </span>
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-brand-950/40">
                <div
                  className="h-full rounded-full bg-accent-green transition-all duration-500"
                  style={{
                    width: `${(completedCount / course.modules.length) * 100}%`,
                  }}
                />
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
