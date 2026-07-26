import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import SkeletonBanner from '../components/ui/SkeletonBanner'

export default function RegisterPage() {
  const navigate = useNavigate()
  const { login } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [department, setDepartment] = useState('Marketing & Shipping')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    login(name.trim() || 'New Trainee', email.trim() || 'trainee@pfrbi.com')
    navigate('/')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-950 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-purple">
            Join the team
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white">Create account</h1>
        </div>

        <div className="rounded-2xl border border-brand-700 bg-brand-900 p-8 shadow-2xl">
          <SkeletonBanner title="Registration is visual only — accounts are not saved yet." />
          <h2 className="mb-6 text-xl font-semibold text-white">Register</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Full name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-purple focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Company email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-purple focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Department</span>
              <select
                value={department}
                onChange={(event) => setDepartment(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-purple focus:outline-none"
              >
                <option>Marketing & Shipping</option>
                <option>Marketing</option>
                <option>Shipping & Logistics</option>
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-purple focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm text-slate-400">Confirm password</span>
              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                className="w-full rounded-xl border border-brand-600 bg-brand-950 px-4 py-3 text-white focus:border-accent-purple focus:outline-none"
              />
            </label>

            <Button type="submit" className="w-full" variant="secondary">
              Create & Enter Dashboard
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already registered?{' '}
            <Link to="/login" className="font-semibold text-accent-purple hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
