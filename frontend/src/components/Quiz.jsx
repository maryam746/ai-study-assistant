import { useState } from 'react'

export default function Quiz({ apiUrl }) {
  const [topic, setTopic] = useState('')
  const [numQuestions, setNumQuestions] = useState(5)
  const [quiz, setQuiz] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!topic.trim()) return
    setLoading(true)
    setError('')
    setQuiz('')
    try {
      const res = await fetch(`${apiUrl}/quiz`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, num_questions: numQuestions }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Something went wrong')
      setQuiz(data.quiz)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const questions = quiz ? quiz.split('---').filter(q => q.trim()) : []

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
      <h2 className="text-xl font-bold text-white mb-5">Generate Quiz</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-blue-200 text-sm font-medium mb-1">Topic</label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g. Binary Trees, SQL Joins, Neural Networks"
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 transition-colors"
          />
        </div>

        <div>
          <label className="block text-blue-200 text-sm font-medium mb-1">
            Number of Questions: {numQuestions}
          </label>
          <input
            type="range"
            min={3}
            max={10}
            value={numQuestions}
            onChange={(e) => setNumQuestions(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
          <div className="flex justify-between text-blue-300/50 text-xs mt-1">
            <span>3</span><span>10</span>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !topic.trim()}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/30 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200"
        >
          {loading ? 'Generating Quiz...' : 'Generate Quiz'}
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm">
          {error}
        </div>
      )}

      {questions.length > 0 && (
        <div className="mt-5 space-y-4">
          <h3 className="text-blue-300 font-semibold text-sm">Quiz — {topic}</h3>
          {questions.map((q, i) => (
            <div key={i} className="p-5 bg-white/10 border border-white/20 rounded-xl">
              <p className="text-white/90 leading-relaxed whitespace-pre-wrap text-sm">{q.trim()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
