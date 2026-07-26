import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'success'
}

const variants = {
  primary:
    'bg-accent-cyan text-brand-950 hover:bg-cyan-300 hover:shadow-lg hover:shadow-accent-cyan/25 active:scale-[0.98]',
  secondary:
    'border border-brand-600 bg-brand-800 text-white hover:border-accent-purple hover:bg-brand-700',
  ghost: 'text-slate-300 hover:bg-brand-800 hover:text-white',
  success:
    'bg-accent-green text-brand-950 hover:bg-green-300 hover:shadow-lg hover:shadow-accent-green/25 active:scale-[0.98]',
}

export default function Button({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
