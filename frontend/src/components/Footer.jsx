import React from 'react'

export default function Footer() {
  return (
    <footer>
      <div style={{ display: 'flex', height: '4px' }}>
        <div style={{ flex: 1, background: '#FF9933' }} />
        <div style={{ flex: 1, background: '#FFFFFF', border: '1px solid #ddd' }} />
        <div style={{ flex: 1, background: '#138808' }} />
      </div>

      <div style={{
        background: '#003366',
        color: '#cce0ff',
        padding: '20px',
        fontSize: '12px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px', marginBottom: '16px' }}>
            <div>
              <div style={{ color: '#FFD700', fontWeight: 'bold', marginBottom: '8px' }}>About</div>
              <p style={{ lineHeight: '1.6' }}>
                CMLRE Marine Intelligence Platform — an AI-driven unified
                data platform for oceanographic, fisheries and molecular
                biodiversity insights across the Indian EEZ.
              </p>
            </div>
            <div>
              <div style={{ color: '#FFD700', fontWeight: 'bold', marginBottom: '8px' }}>Data Sources</div>
              <p style={{ lineHeight: '1.6' }}>
                OBIS · IndOBIS · NOAA World Ocean Atlas 2023 ·
                INCOIS · NCBI GenBank · FAO Fisheries
              </p>
            </div>
            <div>
              <div style={{ color: '#FFD700', fontWeight: 'bold', marginBottom: '8px' }}>Platform</div>
              <p style={{ lineHeight: '1.6' }}>
                Built by Divyansh Rangari<br />
                IIIT Naya Raipur<br />
                Stack: React · FastAPI · PostgreSQL · Groq AI
              </p>
            </div>
          </div>

          <div style={{
            borderTop: '1px solid rgba(255,255,255,0.15)',
            paddingTop: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>© 2025 Divyansh Rangari, IIIT Naya Raipur</span>
            <span style={{ color: '#FFD700' }}>
              Content owned and maintained by CMLRE
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}