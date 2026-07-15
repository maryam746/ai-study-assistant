import { useState } from 'react'
import AskQuestion from './components/AskQuestion'
import Summarize from './components/Summarize'
import Quiz from './components/Quiz'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

export default function App() {
  const [activeTab, setActiveTab] = useState('ask')

  const tabs = [
    { id: 'ask', label: '💬 Ask a Question' },
    { id: 'summarize', label: '📝 Summarize Notes' },
    { id: 'quiz', label: '🧠 Generate Quiz' },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Header */}
      <div className="text-center py-10 px-4">
        <h1 className="text-4xl font-bold text-white mb-2">
          🎓 AI Study Assistant
        </h1>
        <p className="text-blue-300 text-lg">
          Powered by Claude AI — ask questions, summarize notes, generate quizzes
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-3 px-4 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30'
                : 'bg-white/10 text-blue-200 hover:bg-white/20'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto px-4 pb-16">
        {activeTab === 'ask' && <AskQuestion apiUrl={API_URL} />}
        {activeTab === 'summarize' && <Summarize apiUrl={API_URL} />}
        {activeTab === 'quiz' && <Quiz apiUrl={API_URL} />}
      </div>
    </div>
  )
}
