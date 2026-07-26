import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function SettingsPage() {
  const { session, logout } = useApp()

  return (
    <div>
      <SkeletonBanner title="Settings are not persisted — changes reset on refresh." />

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="mt-2 text-slate-400">Manage your profile and preferences.</p>
      </header>

      <div className="max-w-2xl space-y-6">
        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Profile</h2>
          <div className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Display name</span>
              <input
                type="text"
                defaultValue={session?.name}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-cyan focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Email</span>
              <input
                type="email"
                defaultValue={session?.email}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-cyan focus:outline-none"
              />
            </label>
            <Button variant="secondary" disabled>
              Save Profile (coming soon)
            </Button>
          </div>
        </section>

        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
          <h2 className="mb-4 text-lg font-semibold text-white">Notifications</h2>
          <div className="space-y-3">
            {[
              'New module unlocked',
              'Quiz reminders',
              'Weekly progress summary',
            ].map((label) => (
              <label
                key={label}
                className="flex cursor-pointer items-center justify-between rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 transition-colors hover:border-brand-500"
              >
                <span className="text-sm text-slate-300">{label}</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-accent-cyan" />
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-brand-700 bg-brand-900/60 p-6">
          <h2 className="mb-2 text-lg font-semibold text-white">Session</h2>
          <p className="mb-4 text-sm text-slate-400">
            Sign out returns you to the login screen. No data is stored yet.
          </p>
          <Button variant="ghost" onClick={logout}>
            Sign out
          </Button>
        </section>
      </div>
    </div>
  )
}
