import React from 'react'

export default function Header() {
  return (
    <div>
      <div style={{ display: 'flex', height: '6px' }}>
        <div style={{ flex: 1, background: '#FF9933' }} />
        <div style={{ flex: 1, background: '#FFFFFF', border: '1px solid #ddd' }} />
        <div style={{ flex: 1, background: '#138808' }} />
      </div>

      <div style={{
        background: '#003366',
        color: 'white',
        padding: '12px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
      }}>

        <div style={{
          width: '70px',
          height: '70px',
          background: 'white',
          borderRadius: '50%',
          overflow: 'hidden',
          flexShrink: 0,
          border: '2px solid #FFD700'
        }}>
          <img
            src="/Gemini_Generated_Image_dd34s3dd34s3dd34.png"
            alt="CMLRE Emblem"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '22px', fontWeight: 'bold', letterSpacing: '0.5px', lineHeight: '1.2' }}>
            CMLRE Marine Intelligence Platform
          </div>
          <div style={{ fontSize: '12px', color: '#6da0ec', marginTop: '4px' }}>
            Centre for Marine Living Resources & Ecology
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-end',
          gap: '6px',
          flexShrink: 0
        }}>
          <div style={{
            background: '#FF9933',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '3px',
            fontSize: '11px',
            fontWeight: 'bold'
          }}>
            Smart India Hackathon 2025
          </div>
          <div style={{
            background: '#138808',
            color: 'white',
            padding: '4px 12px',
            borderRadius: '3px',
            fontSize: '11px'
          }}>
            PS ID: 25041
          </div>
          <div style={{ fontSize: '11px', color: '#aaccff' }}>
            Indian EEZ — 2.02 million km²
          </div>
        </div>

      </div>

      <div style={{ background: '#0056A2', height: '4px' }} />
    </div>
  )
}