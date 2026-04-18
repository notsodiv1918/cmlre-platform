import React, { useState } from 'react'
import axios from 'axios'

const API = 'https://cmlre-platform-production.up.railway.app'

const SAMPLE_QUESTIONS = [
  "Which fish families are most common in the Indian Ocean dataset?",
  "What is the average sea surface temperature in the Indian Ocean?",
  "Which species were collected at the greatest depth?",
  "How many species records do we have from the Arabian Sea?",
  "What are the most frequently occurring genera in the dataset?",
]

export default function Query() {
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  const sectionBar = {
    background: '#E8F0F7', border: '1px solid #c0d0e0',
    borderLeft: '5px solid #0056A2', padding: '8px 14px',
    marginBottom: '16px', fontSize: '14px',
    fontWeight: 'bold', color: '#003366'
  }

  const handleAsk = async (q = question) => {
    if (!q.trim()) return
    setLoading(true)
    setError(null)
    setAnswer(null)
    try {
      const r = await axios.post(`${API}/api/query/ask`, { question: q })
      setAnswer(r.data)
      setHistory(prev => [{ question: q, answer: r.data.answer }, ...prev.slice(0, 4)])
    } catch {
      setError('Query failed. Make sure the backend is running.')
    }
    setLoading(false)
  }

  return (
    <div>
      <div style={sectionBar}>AI Query Engine — Ask the Ocean a Question</div>

      <div style={{
        background: '#FFFBF0', border: '1px solid #FFD700',
        borderLeft: '5px solid #FF9933', borderRadius: '4px',
        padding: '12px 18px', marginBottom: '20px',
        fontSize: '13px', color: '#444', lineHeight: '1.7'
      }}>
        <strong style={{ color: '#003366' }}>Natural language queries</strong> — Ask any question
        about the Indian Ocean dataset in plain English. The AI reads the real database records
        and provides a scientific answer with data citations.
      </div>

      <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #0056A2', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '10px' }}>
          Enter your question
        </div>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '14px' }}>
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAsk()}
            placeholder="e.g. Which fish families are most common in the Indian Ocean?"
            style={{ flex: 1, padding: '10px 14px', border: '1px solid #aaa', borderRadius: '3px', fontSize: '13px' }}
          />
          <button
            onClick={() => handleAsk()}
            disabled={loading || !question.trim()}
            style={{
              background: question.trim() && !loading ? '#0056A2' : '#aaa',
              color: 'white', border: 'none', padding: '10px 24px',
              borderRadius: '3px', cursor: question.trim() && !loading ? 'pointer' : 'not-allowed',
              fontSize: '13px', fontWeight: 'bold', whiteSpace: 'nowrap'
            }}
          >
            {loading ? 'Analysing...' : 'Ask'}
          </button>
        </div>

        <div style={{ fontSize: '11px', color: '#666', marginBottom: '8px' }}>Sample questions:</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {SAMPLE_QUESTIONS.map(q => (
            <button
              key={q}
              onClick={() => { setQuestion(q); handleAsk(q) }}
              style={{
                background: '#E8F0F7', border: '1px solid #b0c4de',
                borderRadius: '3px', padding: '4px 10px',
                fontSize: '11px', color: '#003366', cursor: 'pointer'
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', padding: '30px', textAlign: 'center', color: '#666', fontSize: '13px' }}>
          AI is analysing the database...
        </div>
      )}

      {error && (
        <div style={{ background: '#fff0f0', border: '1px solid #ffaaaa', borderRadius: '4px', padding: '14px', color: '#CC0000', fontSize: '13px' }}>
          {error}
        </div>
      )}

      {answer && !loading && (
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #138808', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
          <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>Question</div>
          <div style={{ fontSize: '14px', color: '#003366', fontWeight: 'bold', marginBottom: '16px' }}>{answer.question}</div>
          <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px' }}>AI Analysis</div>
          <div style={{ fontSize: '13px', color: '#333', lineHeight: '1.8', background: '#f8f9ff', padding: '16px', borderRadius: '4px', borderLeft: '4px solid #0056A2' }}>
            {answer.answer}
          </div>
          <div style={{ marginTop: '10px', fontSize: '11px', color: '#888' }}>
            Powered by Groq LLaMA 3.3 70B · Data: CMLRE IndOBIS + OBIS Indian Ocean + WOA23
          </div>
        </div>
      )}

      {history.length > 1 && (
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ background: '#003366', color: 'white', padding: '10px 14px', fontSize: '13px', fontWeight: 'bold' }}>
            Query History
          </div>
          {history.slice(1).map((h, i) => (
            <div
              key={i}
              style={{ padding: '12px 16px', borderBottom: '1px solid #eee', cursor: 'pointer' }}
              onClick={() => { setQuestion(h.question); setAnswer({ question: h.question, answer: h.answer }) }}
            >
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#003366', marginBottom: '4px' }}>{h.question}</div>
              <div style={{ fontSize: '11px', color: '#666', lineHeight: '1.5' }}>{h.answer.slice(0, 120)}...</div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
