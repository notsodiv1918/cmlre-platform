import React, { useState, useEffect, useRef } from 'react'
import axios from 'axios'

const API = 'https://cmlre-platform-production.up.railway.app'

const LANGUAGES = [
  { code: 'en', label: 'English', bcp: 'en-IN' },
  { code: 'ml', label: 'Malayalam', bcp: 'ml-IN' },
  { code: 'ta', label: 'Tamil', bcp: 'ta-IN' },
  { code: 'te', label: 'Telugu', bcp: 'te-IN' },
  { code: 'hi', label: 'Hindi', bcp: 'hi-IN' },
  { code: 'kn', label: 'Kannada', bcp: 'kn-IN' },
]

const COASTAL_ZONES = [
  'Kovalam, Kerala',
  'Vizhinjam, Kerala',
  'Kochi, Kerala',
  'Kozhikode, Kerala',
  'Mangalore, Karnataka',
  'Goa Coast',
  'Mumbai, Maharashtra',
  'Chennai, Tamil Nadu',
  'Rameswaram, Tamil Nadu',
  'Visakhapatnam, Andhra Pradesh',
  'Paradip, Odisha',
  'Digha, West Bengal',
  'Veraval, Gujarat',
  'Porbandar, Gujarat',
]

const SAMPLE_QUERIES = [
  'Where should I go fishing today?',
  'Is it safe to go to sea today?',
  'Which fish are available near my coast this season?',
  'What is the sea condition today?',
]

export default function FishersVoice() {
  const [location, setLocation] = useState('')
  const [language, setLanguage] = useState('en')
  const [question, setQuestion] = useState('')
  const [answer, setAnswer] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [listening, setListening] = useState(false)
  const [speaking, setSpeaking] = useState(false)
  const [voiceSupported, setVoiceSupported] = useState(false)
  const recognitionRef = useRef(null)

  useEffect(() => {
    const supported = 'webkitSpeechRecognition' in window || 'SpeechRecognition' in window
    setVoiceSupported(supported)
  }, [])

  const startListening = () => {
    if (!voiceSupported) return
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    const recognition = new SpeechRecognition()
    const lang = LANGUAGES.find(l => l.code === language)
    recognition.lang = lang?.bcp || 'en-IN'
    recognition.continuous = false
    recognition.interimResults = false

    recognition.onstart = () => setListening(true)
    recognition.onend = () => setListening(false)
    recognition.onerror = () => setListening(false)
    recognition.onresult = (e) => {
      const transcript = e.results[0][0].transcript
      setQuestion(transcript)
    }

    recognitionRef.current = recognition
    recognition.start()
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
    }
    setListening(false)
  }

  const speakAnswer = (text) => {
    if (!window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    const lang = LANGUAGES.find(l => l.code === language)
    utterance.lang = lang?.bcp || 'en-IN'
    utterance.rate = 0.85
    utterance.onstart = () => setSpeaking(true)
    utterance.onend = () => setSpeaking(false)
    window.speechSynthesis.speak(utterance)
  }

  const stopSpeaking = () => {
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }

  const handleAsk = async (q = question) => {
    if (!q.trim() || !location) return
    setLoading(true)
    setError(null)
    setAnswer(null)

    const fullQuestion = `
A fisherman from ${location} is asking: "${q}"
Answer in ${LANGUAGES.find(l => l.code === language)?.label}.
Keep the answer simple, practical, and under 100 words.
Focus on: where to fish, what species to expect, and any safety warnings.
Use the real oceanographic and species data available for the Indian Ocean.
Do not use scientific jargon. Speak like you are advising a fisherman directly.
If answering in a regional language, use simple everyday words.
`
    try {
      const r = await axios.post(`${API}/api/query/ask`, { question: fullQuestion })
      setAnswer(r.data.answer)
      speakAnswer(r.data.answer)
    } catch {
      setError('Could not connect to the platform. Please try again.')
    }
    setLoading(false)
  }

  const sectionBar = {
    background: '#E8F0F7',
    border: '1px solid #c0d0e0',
    borderLeft: '5px solid #FF9933',
    padding: '8px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#003366'
  }

  return (
    <div>
      <div style={sectionBar}>
        Fisher's Voice — Ocean Intelligence for Every Fisherman
      </div>

      {/* Mission banner */}
      <div style={{
        background: '#003366', color: 'white',
        borderRadius: '4px', padding: '20px 24px',
        marginBottom: '20px', display: 'flex',
        alignItems: 'center', gap: '20px'
      }}>
        <div style={{ fontSize: '40px' }}>&#9875;</div>
        <div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '6px' }}>
            30 years of marine science. Now in your language. Now by voice.
          </div>
          <div style={{ fontSize: '13px', color: '#aaccff', lineHeight: '1.6' }}>
            India's 4 million fishermen go to sea every day without access to the ocean data
            CMLRE has been collecting for decades. Press the mic, speak in your language,
            and hear the ocean answer back.
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Fishermen in India', value: '4 million', color: '#FF9933' },
          { label: 'Coastline covered', value: '7,516 km', color: '#0056A2' },
          { label: 'Languages supported', value: '6', color: '#138808' },
          { label: 'Data points available', value: '4,200+', color: '#6A0DAD' },
        ].map(s => (
          <div key={s.label} style={{
            background: 'white', border: '1px solid #d0d7de',
            borderLeft: `5px solid ${s.color}`,
            padding: '12px 16px', borderRadius: '4px'
          }}>
            <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase' }}>{s.label}</div>
            <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#003366' }}>{s.value}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Input panel */}
        <div style={{
          background: 'white', border: '1px solid #d0d7de',
          borderTop: '4px solid #FF9933', borderRadius: '4px', padding: '20px'
        }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '16px' }}>
            Ask your question
          </div>

          {/* Location */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', color: '#444', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
              Your location
            </label>
            <select
              value={location}
              onChange={e => setLocation(e.target.value)}
              style={{
                width: '100%', padding: '8px 12px',
                border: '1px solid #aaa', borderRadius: '3px',
                fontSize: '13px', background: 'white'
              }}
            >
              <option value="">-- Select your coastal location --</option>
              {COASTAL_ZONES.map(z => (
                <option key={z} value={z}>{z}</option>
              ))}
            </select>
          </div>

          {/* Language */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', color: '#444', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
              Answer in
            </label>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {LANGUAGES.map(l => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  style={{
                    padding: '5px 12px',
                    background: language === l.code ? '#0056A2' : 'white',
                    color: language === l.code ? 'white' : '#003366',
                    border: '1px solid #0056A2',
                    borderRadius: '3px', cursor: 'pointer',
                    fontSize: '12px',
                    fontWeight: language === l.code ? 'bold' : 'normal'
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Voice + text input */}
          <div style={{ marginBottom: '14px' }}>
            <label style={{ fontSize: '12px', color: '#444', fontWeight: 'bold', display: 'block', marginBottom: '6px' }}>
              Your question
            </label>

            {/* Mic button */}
            {voiceSupported && (
              <div style={{ textAlign: 'center', marginBottom: '12px' }}>
                <button
                  onMouseDown={startListening}
                  onMouseUp={stopListening}
                  onTouchStart={startListening}
                  onTouchEnd={stopListening}
                  style={{
                    width: '72px', height: '72px', borderRadius: '50%',
                    background: listening ? '#CC0000' : '#0056A2',
                    color: 'white', border: 'none', cursor: 'pointer',
                    fontSize: '28px',
                    boxShadow: listening ? '0 0 0 8px rgba(204,0,0,0.2)' : '0 2px 8px rgba(0,0,0,0.2)',
                    transition: 'all 0.2s',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center'
                  }}
                  title="Hold to speak"
                >
                  {listening ? '...' : '\uD83C\uDFA4'}
                </button>
                <div style={{ fontSize: '11px', color: listening ? '#CC0000' : '#666', marginTop: '6px', fontWeight: listening ? 'bold' : 'normal' }}>
                  {listening ? 'Listening... release when done' : 'Hold to speak'}
                </div>
              </div>
            )}

            <textarea
              value={question}
              onChange={e => setQuestion(e.target.value)}
              placeholder="Or type your question here..."
              rows={3}
              style={{
                width: '100%', padding: '8px 12px',
                border: '1px solid #aaa', borderRadius: '3px',
                fontSize: '13px', resize: 'vertical'
              }}
            />
          </div>

          {/* Sample questions */}
          <div style={{ fontSize: '11px', color: '#666', marginBottom: '6px' }}>Quick questions:</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '16px' }}>
            {SAMPLE_QUERIES.map(q => (
              <button
                key={q}
                onClick={() => setQuestion(q)}
                style={{
                  textAlign: 'left', padding: '6px 10px',
                  background: '#E8F0F7', border: '1px solid #b0c4de',
                  borderRadius: '3px', fontSize: '11px',
                  color: '#003366', cursor: 'pointer'
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <button
            onClick={() => handleAsk()}
            disabled={!location || !question.trim() || loading}
            style={{
              width: '100%', padding: '12px',
              background: location && question.trim() && !loading ? '#FF9933' : '#aaa',
              color: 'white', border: 'none', borderRadius: '3px',
              cursor: location && question.trim() && !loading ? 'pointer' : 'not-allowed',
              fontSize: '14px', fontWeight: 'bold'
            }}
          >
            {loading ? 'Getting answer...' : 'Get Ocean Advisory'}
          </button>
        </div>

        {/* Answer panel */}
        <div style={{
          background: 'white', border: '1px solid #d0d7de',
          borderTop: '4px solid #138808', borderRadius: '4px', padding: '20px'
        }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '16px' }}>
            Advisory Response
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>&#9875;</div>
              <div style={{ fontSize: '13px', color: '#444', marginBottom: '4px' }}>
                Reading ocean data for {location}...
              </div>
              <div style={{ fontSize: '11px', color: '#888' }}>
                Checking SST, species zones, safety conditions
              </div>
            </div>
          )}

          {error && (
            <div style={{
              background: '#fff0f0', border: '1px solid #ffaaaa',
              borderRadius: '4px', padding: '14px',
              color: '#CC0000', fontSize: '13px'
            }}>
              {error}
            </div>
          )}

          {answer && !loading && (
            <div>
              <div style={{ fontSize: '11px', color: '#666', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Location: {location}
              </div>
              <div style={{ fontSize: '11px', color: '#666', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Language: {LANGUAGES.find(l => l.code === language)?.label}
              </div>

              <div style={{
                background: '#f0fff4', border: '1px solid #138808',
                borderRadius: '4px', padding: '20px',
                fontSize: '15px', lineHeight: '1.9',
                color: '#003366', marginBottom: '16px'
              }}>
                {answer}
              </div>

              {/* Speak button */}
              <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                {!speaking ? (
                  <button
                    onClick={() => speakAnswer(answer)}
                    style={{
                      flex: 1, padding: '10px',
                      background: '#0056A2', color: 'white',
                      border: 'none', borderRadius: '3px',
                      cursor: 'pointer', fontSize: '13px', fontWeight: 'bold'
                    }}
                  >
                    Read Answer Aloud
                  </button>
                ) : (
                  <button
                    onClick={stopSpeaking}
                    style={{
                      flex: 1, padding: '10px',
                      background: '#CC0000', color: 'white',
                      border: 'none', borderRadius: '3px',
                      cursor: 'pointer', fontSize: '13px', fontWeight: 'bold'
                    }}
                  >
                    Stop Speaking
                  </button>
                )}
              </div>

              <div style={{
                background: '#fff3e6', border: '1px solid #FF9933',
                borderRadius: '4px', padding: '10px 14px',
                fontSize: '11px', color: '#664400'
              }}>
                Advisory based on CMLRE species records, NOAA WOA23 oceanographic data,
                and Indian Ocean biodiversity database. Always check with local fisheries
                department before venturing into deep sea.
              </div>
            </div>
          )}

          {!answer && !loading && !error && (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888' }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>&#9875;</div>
              <div style={{ fontSize: '13px' }}>
                Select your location, choose a language,<br />
                hold the mic button and speak your question.
              </div>
            </div>
          )}
        </div>
      </div>

      {/* How it works */}
      <div style={{
        background: 'white', border: '1px solid #d0d7de',
        borderTop: '4px solid #0056A2', borderRadius: '4px', padding: '20px'
      }}>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '14px' }}>
          How Fisher's Voice works
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' }}>
          {[
            { step: '01', title: 'Press and speak', desc: 'Hold the mic button and ask in Malayalam, Tamil, Telugu, Hindi, Kannada or English' },
            { step: '02', title: 'Platform reads data', desc: 'Cross-references SST, species distribution, ocean currents and safety alerts for that coastal zone' },
            { step: '03', title: 'Answer in your language', desc: 'Simple, jargon-free advisory delivered as text and read aloud automatically' },
            { step: '04', title: 'Fisher goes informed', desc: 'Knows where to fish, what to expect, and whether conditions are safe before leaving shore' },
          ].map(s => (
            <div key={s.step} style={{ borderLeft: '3px solid #FF9933', paddingLeft: '12px' }}>
              <div style={{ fontSize: '10px', color: '#FF9933', fontWeight: 'bold', marginBottom: '4px' }}>
                STEP {s.step}
              </div>
              <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#003366', marginBottom: '6px' }}>
                {s.title}
              </div>
              <div style={{ fontSize: '11px', color: '#555', lineHeight: '1.6' }}>
                {s.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
