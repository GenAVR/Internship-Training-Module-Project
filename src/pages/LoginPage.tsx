import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function LoginPage() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    login(name.trim() || 'Demo User', email.trim() || 'demo@pfrbi.com')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-950 px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-cyan">
            Pacific Royal Business Inc.
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">E-Learning Portal</h1>
          <p className="mt-2 text-sm text-slate-400">Marketing & Shipping Department</p>
        </div>

        <div className="rounded-2xl border border-brand-700 bg-brand-900 p-8 shadow-2xl">
          <SkeletonBanner />
          <h2 className="mb-6 text-xl font-semibold text-white">Sign in</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Full name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white transition-colors focus:border-accent-cyan focus:outline-none"
                placeholder="Jane Dela Cruz"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Company email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white transition-colors focus:border-accent-cyan focus:outline-none"
                placeholder="name@pfrbi.com"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white transition-colors focus:border-accent-cyan focus:outline-none"
                placeholder="••••••••"
              />
            </label>

            <Button type="submit" className="w-full">
              Enter Dashboard
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            No account?{' '}
            <Link to="/register" className="font-semibold text-accent-cyan hover:underline">
              Register
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
