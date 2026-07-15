import { useState } from 'react'

export default function Summarize({ apiUrl }) {
  const [notes, setNotes] = useState('')
  const [summary, setSummary] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async () => {
    if (!notes.trim()) return
    setLoading(true)
    setError('')
    setSummary('')
    try {
      const res = await fetch(`${apiUrl}/summarize`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ notes }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.detail || 'Something went wrong')
      setSummary(data.summary)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
      <h2 className="text-xl font-bold text-white mb-5">Summarize Notes</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-blue-200 text-sm font-medium mb-1">Paste Your Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Paste your lecture notes, textbook content, or any study material here..."
            rows={8}
            className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-blue-300/50 focus:outline-none focus:border-blue-400 transition-colors resize-none"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !notes.trim()}
          className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-500/30 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl transition-all duration-200"
        >
          {loading ? 'Summarizing...' : 'Summarize Notes'}
        </button>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-sm">
          {error}
        </div>
      )}

      {summary && (
        <div className="mt-5 p-5 bg-white/10 border border-white/20 rounded-xl">
          <h3 className="text-blue-300 font-semibold text-sm mb-2">Summary</h3>
          <p className="text-white/90 leading-relaxed whitespace-pre-wrap">{summary}</p>
        </div>
      )}
    </div>
  )
}
