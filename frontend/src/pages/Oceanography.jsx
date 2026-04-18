import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
const API = 'https://cmlre-platform-production.up.railway.app'

export default function Oceanography() {
  const [stations, setStations] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    axios.get(`${API}/api/ocean/stats`).then(r => setStats(r.data)).catch(() => {})
    axios.get(`${API}/api/ocean/stations?limit=200&min_lat=0&max_lat=30&min_lon=60&max_lon=100`)
      .then(r => setStations(r.data))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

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

  const tempData = stations
    .filter(s => s.temperature !== null && s.latitude !== null)
    .slice(0, 100)
    .map(s => ({ lat: parseFloat(s.latitude?.toFixed(1)), temp: s.temperature, sal: s.salinity }))
    .sort((a, b) => a.lat - b.lat)

  return (
    <div>
      <div style={sectionBar}>Oceanography — Physical & Chemical Parameters, Indian EEZ</div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Total Stations', value: stats?.total_stations, unit: '', color: '#0056A2' },
          { label: 'Avg Temperature', value: stats?.avg_temperature, unit: ' °C', color: '#CC0000' },
          { label: 'Min Temperature', value: stats?.min_temperature, unit: ' °C', color: '#138808' },
          { label: 'Max Temperature', value: stats?.max_temperature, unit: ' °C', color: '#FF9933' },
        ].map(s => (
          <div key={s.label} style={{ background: 'white', border: `1px solid #d0d7de`, borderLeft: `5px solid ${s.color}`, padding: '14px 18px', borderRadius: '4px' }}>
            <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>{s.label}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#003366' }}>
              {s.value !== undefined && s.value !== null ? `${s.value}${s.unit}` : '—'}
            </div>
            <div style={{ fontSize: '10px', color: '#888' }}>WOA23 Indian Ocean</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #0056A2', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '16px' }}>
          Sea Surface Temperature by Latitude — Indian Ocean (0°–30°N)
        </div>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>Loading chart data...</div>
        ) : tempData.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>No data loaded yet. Run the data ingestion script first.</div>
        ) : (
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={tempData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="lat" label={{ value: 'Latitude (°N)', position: 'insideBottom', offset: -5 }} tick={{ fontSize: 11 }} />
              <YAxis label={{ value: 'Temperature (°C)', angle: -90, position: 'insideLeft' }} tick={{ fontSize: 11 }} />
              <Tooltip formatter={(v) => [`${v} °C`, 'Temperature']} />
              <Legend />
              <Line type="monotone" dataKey="temp" stroke="#0056A2" dot={false} name="Temperature (°C)" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Data table */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ background: '#003366', color: 'white', padding: '10px 14px', fontSize: '13px', fontWeight: 'bold' }}>
          Station Data — World Ocean Atlas 2023
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ background: '#E8F0F7' }}>
                {['Latitude', 'Longitude', 'Temperature (°C)', 'Salinity', 'Dissolved O₂', 'Depth (m)', 'Source'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', borderBottom: '2px solid #0056A2', color: '#003366', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan="7" style={{ padding: '30px', textAlign: 'center', color: '#666' }}>Loading...</td></tr>
              ) : stations.length === 0 ? (
                <tr><td colSpan="7" style={{ padding: '30px', textAlign: 'center', color: '#666' }}>No data loaded yet.</td></tr>
              ) : stations.slice(0, 50).map((s, i) => (
                <tr key={s.id} style={{ background: i % 2 === 0 ? '#f8f9ff' : 'white', borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '7px 12px' }}>{s.latitude?.toFixed(3)}</td>
                  <td style={{ padding: '7px 12px' }}>{s.longitude?.toFixed(3)}</td>
                  <td style={{ padding: '7px 12px', color: '#CC0000', fontWeight: 'bold' }}>{s.temperature?.toFixed(2) ?? '—'}</td>
                  <td style={{ padding: '7px 12px' }}>{s.salinity?.toFixed(2) ?? '—'}</td>
                  <td style={{ padding: '7px 12px' }}>{s.dissolved_oxygen?.toFixed(2) ?? '—'}</td>
                  <td style={{ padding: '7px 12px' }}>{s.depth ?? '—'}</td>
                  <td style={{ padding: '7px 12px', color: '#666' }}>{s.source ?? 'WOA23'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '8px' }}>
        Source: NOAA World Ocean Atlas 2023 · Indian Ocean subset (0°–30°N, 60°–100°E)
      </div>
    </div>
  )
}
