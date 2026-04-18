import React, { useEffect, useState } from 'react'

export default function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0)
  const [step, setStep] = useState(0)

  const steps = [
    'Connecting to CMLRE database...',
    'Loading Indian Ocean data...',
    'Initialising species records...',
    'Preparing oceanographic data...',
    'Platform ready.',
  ]

  useEffect(() => {
    let p = 0
    const interval = setInterval(() => {
      p += 2
      setProgress(p)
      setStep(Math.floor((p / 100) * steps.length))
      if (p >= 100) {
        clearInterval(interval)
        setTimeout(() => onDone(), 400)
      }
    }, 30)
    return () => clearInterval(interval)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0,
      background: '#003366',
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      zIndex: 9999
    }}>
      {/* Tricolor top */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', height: '6px' }}>
        <div style={{ flex: 1, background: '#FF9933' }} />
        <div style={{ flex: 1, background: '#FFFFFF' }} />
        <div style={{ flex: 1, background: '#138808' }} />
      </div>

      {/* Logo circle */}
      <div style={{
        width: '100px', height: '100px',
        background: 'white', borderRadius: '50%',
        overflow: 'hidden', border: '3px solid #FFD700',
        marginBottom: '24px'
      }}>
        <img
          src="/Gemini_Generated_Image_dd34s3dd34s3dd34.png"
          alt="CMLRE"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* Title */}
      <div style={{ fontSize: '11px', color: '#FFD700', marginBottom: '14px', letterSpacing: '0.08em' }}>
        पृथ्वी विज्ञान मंत्रालय | Ministry of Earth Sciences
      </div>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'white', marginBottom: '4px', letterSpacing: '0.5px' }}>
        CMLRE Marine Intelligence Platform
      </div>
      <div style={{ fontSize: '13px', color: '#aaccff', marginBottom: '40px' }}>
        Centre for Marine Living Resources & Ecology
      </div>

      {/* Progress bar */}
      <div style={{ width: '320px', marginBottom: '14px' }}>
        <div style={{
          background: 'rgba(255,255,255,0.15)',
          borderRadius: '4px', height: '6px', overflow: 'hidden'
        }}>
          <div style={{
            width: `${progress}%`, height: '100%',
            background: '#FF9933',
            borderRadius: '4px',
            transition: 'width 0.03s linear'
          }} />
        </div>
      </div>

      {/* Step text */}
      <div style={{ fontSize: '12px', color: '#aaccff', height: '18px' }}>
        {steps[Math.min(step, steps.length - 1)]}
      </div>

      {/* Tricolor bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, display: 'flex', height: '4px' }}>
        <div style={{ flex: 1, background: '#FF9933' }} />
        <div style={{ flex: 1, background: '#FFFFFF' }} />
        <div style={{ flex: 1, background: '#138808' }} />
      </div>
    </div>
  )
}
