import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function AboutPage() {
  return (
    <div>
      <SkeletonBanner title="Static content page — copy and policies will be finalized later." />

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">About</h1>
        <p className="mt-2 text-slate-400">
          Internal training platform for Pacific Royal Business Inc.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">Purpose</h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300">
            This e-learning portal helps Marketing & Shipping teams build practical skills through
            guided modules, hands-on workspaces, and progress tracking — designed for real
            workplace tasks, not generic tutorials.
          </p>
        </section>

        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
          <h2 className="text-lg font-semibold text-white">How it works</h2>
          <ol className="mt-3 space-y-2 text-sm text-slate-300">
            <li>1. Choose a course from Home</li>
            <li>2. Follow the module path — one step unlocks at a time</li>
            <li>3. Complete lessons and occasional quizzes</li>
            <li>4. Track progress and rankings (coming soon)</li>
          </ol>
        </section>

        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-white">Departments</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {['Marketing & Shipping', 'Campaign Ops', 'Logistics', 'Export Docs'].map((dept) => (
              <span
                key={dept}
                className="rounded-full border border-brand-600 bg-brand-800 px-4 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-accent-cyan hover:text-white"
              >
                {dept}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
