import { NavLink, Outlet } from 'react-router-dom'
import { useApp } from '../../context/AppContext'

const navItems = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/rankings', label: 'Rankings', icon: '🏆' },
  { to: '/about', label: 'About', icon: 'ℹ️' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function AppLayout() {
  const { session } = useApp()

  return (
    <div className="flex min-h-screen bg-brand-950">
      <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-brand-700 bg-brand-900/95 backdrop-blur">
        <div className="border-b border-brand-700 px-6 py-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
            PFRBI
          </p>
          <h1 className="mt-1 text-lg font-bold text-white">E-Learning</h1>
          <p className="mt-1 text-xs text-slate-400">Marketing & Shipping</p>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                [
                  'group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-brand-700 text-white shadow-lg shadow-accent-cyan/10'
                    : 'text-slate-400 hover:bg-brand-800 hover:text-white hover:translate-x-1',
                ].join(' ')
              }
            >
              <span className="text-base transition-transform group-hover:scale-110">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-brand-700 px-4 py-4">
          <div className="rounded-xl bg-brand-800/80 px-4 py-3">
            <p className="text-xs text-slate-400">Signed in as</p>
            <p className="truncate text-sm font-semibold text-white">{session?.name}</p>
          </div>
        </div>
      </aside>

      <main className="ml-64 min-h-screen flex-1">
        <div className="mx-auto max-w-[1440px] px-8 py-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}
