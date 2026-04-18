import React, { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', path: '/' },
  { label: "Fisher's Voice", path: '/fishers-voice' },
  { label: 'Map', path: '/map' },
  { label: 'Oceanography', path: '/oceanography' },
  { label: 'Fisheries', path: '/fisheries' },
  { label: 'Species Taxonomy', path: '/species' },
  { label: 'eDNA Portal', path: '/edna' },
  { label: 'Report Digitizer', path: '/digitizer' },
  { label: 'AI Query', path: '/query' },
]
export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const [hovered, setHovered] = useState(null)

  return (
    <nav style={{
      background: '#0056A2',
      display: 'flex',
      alignItems: 'center',
      padding: '0',
      borderBottom: '3px solid #FF9933'
    }}>
      {navItems.map((item) => {
        const isActive = location.pathname === item.path
        const isHovered = hovered === item.path
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            onMouseEnter={() => setHovered(item.path)}
            onMouseLeave={() => setHovered(null)}
            style={{
              background: isActive ? '#FF9933' : isHovered ? '#003d82' : 'transparent',
              color: 'white',
              border: 'none',
              padding: '12px 18px',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: isActive ? 'bold' : 'normal',
              borderRight: '1px solid rgba(255,255,255,0.15)',
              transition: 'background 0.2s',
              whiteSpace: 'nowrap'
            }}
          >
            {item.label}
          </button>
        )
      })}

      {/* Right side status */}
      <div style={{ marginLeft: 'auto', padding: '0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00ff88' }} />
        <span style={{ color: '#cce0ff', fontSize: '11px' }}>API Connected</span>
      </div>
    </nav>
  )
}
