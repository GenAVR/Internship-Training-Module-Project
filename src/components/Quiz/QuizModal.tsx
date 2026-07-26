import { useState } from 'react'
import type { QuizQuestion } from '../../types'
import Button from '../ui/Button'

interface QuizModalProps {
  questions: QuizQuestion[]
  onPass: () => void
  onClose: () => void
}

export default function QuizModal({ questions, onPass, onClose }: QuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle')

  const question = questions[currentIndex]

  const handleSubmit = () => {
    if (selected === null) return
    if (selected === question.correctIndex) {
      setFeedback('correct')
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex((value) => value + 1)
          setSelected(null)
          setFeedback('idle')
        } else {
          onPass()
        }
      }, 700)
    } else {
      setFeedback('wrong')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="animate-celebrate w-full max-w-lg rounded-2xl border border-brand-600 bg-brand-900 p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Quick Check</h2>
          <span className="text-xs text-slate-400">
            Question {currentIndex + 1} of {questions.length}
          </span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-slate-200">{question.prompt}</p>

        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                setSelected(index)
                setFeedback('idle')
              }}
              className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-all duration-200 ${
                selected === index
                  ? 'border-accent-cyan bg-accent-cyan/10 text-white'
                  : 'border-brand-600 bg-brand-800 text-slate-300 hover:border-accent-purple hover:bg-brand-700'
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback === 'correct' && (
          <p className="mt-4 text-sm font-semibold text-accent-green">Correct! Nice work.</p>
        )}
        {feedback === 'wrong' && (
          <p className="mt-4 text-sm font-semibold text-accent-orange">
            Not quite — try again before continuing.
          </p>
        )}

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={selected === null}>
            Submit Answer
          </Button>
        </div>
      </div>
    </div>
  )
}
