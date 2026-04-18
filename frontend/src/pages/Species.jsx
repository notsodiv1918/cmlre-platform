import React, { useEffect, useState } from 'react'
import axios from 'axios'

const API = 'https://cmlre-platform-production.up.railway.app'

export default function Species() {
  const [species, setSpecies] = useState([])
  const [stats, setStats] = useState(null)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    axios.get(`${API}/api/species/stats`).then(r => setStats(r.data)).catch(() => {})
    fetchSpecies()
  }, [])

  const fetchSpecies = async (q = '') => {
    setLoading(true)
    try {
      const url = q
        ? `${API}/api/species/search?q=${q}`
        : `${API}/api/species/?limit=100`
      const r = await axios.get(url)
      setSpecies(r.data)
    } catch { setSpecies([]) }
    setLoading(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (search.length >= 2) fetchSpecies(search)
    else fetchSpecies()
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
      <div style={sectionBar}>Species Taxonomy — Marine Biodiversity Catalogue</div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Total Records', value: stats?.total_records, color: '#0056A2' },
          { label: 'Unique Families', value: stats?.unique_families, color: '#138808' },
          { label: 'Unique Genera', value: stats?.unique_genera, color: '#6A0DAD' },
        ].map(s => (
          <div key={s.label} style={{ background: 'white', border: `1px solid #d0d7de`, borderLeft: `5px solid ${s.color}`, padding: '14px 18px', borderRadius: '4px' }}>
            <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>{s.label}</div>
            <div style={{ fontSize: '26px', fontWeight: 'bold', color: '#003366' }}>{s.value?.toLocaleString() ?? '—'}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by species name, family, genus..."
          style={{
            flex: 1, padding: '8px 12px', border: '1px solid #aaa',
            borderRadius: '3px', fontSize: '13px'
          }}
        />
        <button type="submit" style={{
          background: '#0056A2', color: 'white', border: 'none',
          padding: '8px 20px', borderRadius: '3px', cursor: 'pointer', fontSize: '13px'
        }}>Search</button>
        <button type="button" onClick={() => { setSearch(''); fetchSpecies() }} style={{
          background: '#666', color: 'white', border: 'none',
          padding: '8px 16px', borderRadius: '3px', cursor: 'pointer', fontSize: '13px'
        }}>Reset</button>
      </form>

      {/* Table */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr style={{ background: '#003366', color: 'white' }}>
              {['#', 'Scientific Name', 'Family', 'Genus', 'Locality', 'Latitude', 'Longitude', 'Date Collected'].map(h => (
                <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 'normal', whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="8" style={{ padding: '30px', textAlign: 'center', color: '#666' }}>Loading...</td></tr>
            ) : species.length === 0 ? (
              <tr><td colSpan="8" style={{ padding: '30px', textAlign: 'center', color: '#666' }}>No data loaded yet. Run the data ingestion script first.</td></tr>
            ) : species.map((s, i) => (
              <tr key={s.id} style={{ background: i % 2 === 0 ? '#f8f9ff' : 'white', borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px 12px', color: '#666' }}>{i + 1}</td>
                <td style={{ padding: '8px 12px', fontStyle: 'italic', color: '#003366' }}>{s.scientific_name}</td>
                <td style={{ padding: '8px 12px' }}>{s.family ?? '—'}</td>
                <td style={{ padding: '8px 12px' }}>{s.genus ?? '—'}</td>
                <td style={{ padding: '8px 12px' }}>{s.locality ?? '—'}</td>
                <td style={{ padding: '8px 12px' }}>{s.latitude?.toFixed(3) ?? '—'}</td>
                <td style={{ padding: '8px 12px' }}>{s.longitude?.toFixed(3) ?? '—'}</td>
                <td style={{ padding: '8px 12px' }}>{s.date_collected ?? '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '8px' }}>
        Showing {species.length} records · Source: CMLRE Voucher Specimens (IndOBIS) + OBIS Indian Ocean
      </div>
    </div>
  )
}
