import React, { useEffect, useState } from 'react'
import { MapContainer, TileLayer, CircleMarker, Popup, LayersControl } from 'react-leaflet'
import axios from 'axios'
import 'leaflet/dist/leaflet.css'

const API = 'https://cmlre-platform-production.up.railway.app'

export default function Map() {
  const [speciesData, setSpeciesData] = useState([])
  const [oceanData, setOceanData] = useState([])
  const [activeLayer, setActiveLayer] = useState('both')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({})

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/api/species/map`),
      axios.get(`${API}/api/ocean/map`)
    ]).then(([s, o]) => {
      setSpeciesData(s.data)
      setOceanData(o.data)
      setStats({
        species: s.data.length,
        ocean: o.data.length
      })
    }).catch(() => {}).finally(() => setLoading(false))
  }, [])

  const getTempColor = (temp) => {
    if (!temp) return '#888888'
    if (temp >= 30) return '#CC0000'
    if (temp >= 28) return '#FF6600'
    if (temp >= 26) return '#FF9933'
    if (temp >= 24) return '#FFD700'
    if (temp >= 22) return '#138808'
    return '#0056A2'
  }

  const sectionBar = {
    background: '#E8F0F7',
    border: '1px solid #c0d0e0',
    borderLeft: '5px solid #0056A2',
    padding: '8px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#003366'
  }

  return (
    <div>
      <div style={sectionBar}>
        Interactive Map — Indian EEZ Survey Stations & Species Distribution
      </div>

      {/* Stats + controls */}
      <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderLeft: '5px solid #0056A2', padding: '10px 16px', borderRadius: '4px' }}>
          <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase' }}>Ocean Stations</div>
          <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#003366' }}>{stats.ocean ?? '—'}</div>
        </div>
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderLeft: '5px solid #138808', padding: '10px 16px', borderRadius: '4px' }}>
          <div style={{ fontSize: '10px', color: '#666', textTransform: 'uppercase' }}>Species Records</div>
          <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#003366' }}>{stats.species ?? '—'}</div>
        </div>

        {/* Layer toggle */}
        <div style={{ display: 'flex', gap: '6px', marginLeft: 'auto' }}>
          {['both', 'ocean', 'species'].map(l => (
            <button
              key={l}
              onClick={() => setActiveLayer(l)}
              style={{
                padding: '6px 14px',
                background: activeLayer === l ? '#0056A2' : 'white',
                color: activeLayer === l ? 'white' : '#003366',
                border: '1px solid #0056A2',
                borderRadius: '3px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: activeLayer === l ? 'bold' : 'normal',
                textTransform: 'capitalize'
              }}
            >
              {l === 'both' ? 'Show All' : l === 'ocean' ? 'Ocean Stations' : 'Species'}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div style={{ border: '2px solid #003366', borderRadius: '4px', overflow: 'hidden', marginBottom: '16px' }}>
        {loading ? (
          <div style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#e8f0f7', fontSize: '14px', color: '#003366' }}>
            Loading map data...
          </div>
        ) : (
          <MapContainer
            center={[12, 76]}
            zoom={5}
            style={{ height: '500px', width: '100%' }}
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />

            {/* Ocean stations */}
            {(activeLayer === 'both' || activeLayer === 'ocean') && oceanData.map((s, i) => (
              <CircleMarker
                key={`ocean-${i}`}
                center={[s.lat, s.lon]}
                radius={5}
                fillColor={getTempColor(s.temperature)}
                color="#333"
                weight={0.5}
                fillOpacity={0.8}
              >
                <Popup>
                  <div style={{ fontSize: '12px' }}>
                    <strong>Ocean Station</strong><br />
                    Lat: {s.lat?.toFixed(2)}, Lon: {s.lon?.toFixed(2)}<br />
                    Temperature: {s.temperature?.toFixed(1) ?? '—'} degC<br />
                    Salinity: {s.salinity?.toFixed(2) ?? '—'}<br />
                    Source: WOA23
                  </div>
                </Popup>
              </CircleMarker>
            ))}

            {/* Species records */}
            {(activeLayer === 'both' || activeLayer === 'species') && speciesData.map((s, i) => (
              <CircleMarker
                key={`species-${i}`}
                center={[s.lat, s.lon]}
                radius={4}
                fillColor="#6A0DAD"
                color="#333"
                weight={0.5}
                fillOpacity={0.6}
              >
                <Popup>
                  <div style={{ fontSize: '12px' }}>
                    <strong style={{ fontStyle: 'italic' }}>{s.species}</strong><br />
                    Family: {s.family ?? '—'}<br />
                    Lat: {s.lat?.toFixed(2)}, Lon: {s.lon?.toFixed(2)}<br />
                    Source: CMLRE IndOBIS
                  </div>
                </Popup>
              </CircleMarker>
            ))}
          </MapContainer>
        )}
      </div>

      {/* Legend */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', padding: '16px', display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#003366' }}>Legend:</div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '11px', color: '#444', fontWeight: 'bold' }}>SST (degC):</span>
          {[['>=30', '#CC0000'], ['28-30', '#FF6600'], ['26-28', '#FF9933'], ['24-26', '#FFD700'], ['22-24', '#138808'], ['<22', '#0056A2']].map(([label, color]) => (
            <span key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
              <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: color, display: 'inline-block', border: '1px solid #333' }} />
              {label}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px' }}>
          <span style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#6A0DAD', display: 'inline-block', border: '1px solid #333' }} />
          Species occurrence (CMLRE)
        </div>
      </div>
    </div>
  )
}