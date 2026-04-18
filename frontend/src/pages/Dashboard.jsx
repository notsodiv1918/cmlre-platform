import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet'
import axios from 'axios'
import 'leaflet/dist/leaflet.css'

const API = 'https://cmlre-platform-production.up.railway.app'

const kpiStyle = {
  background: 'white',
  border: '1px solid #d0d7de',
  borderLeft: '5px solid #0056A2',
  borderRadius: '4px',
  padding: '16px 20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '4px'
}

const cardStyle = {
  background: 'white',
  border: '1px solid #d0d7de',
  borderTop: '4px solid #0056A2',
  borderRadius: '4px',
  padding: '20px',
  boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
}

export default function Dashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState(null)
  const [speciesStats, setSpeciesStats] = useState(null)
  const [oceanStats, setOceanStats] = useState(null)
  const [tickerPos, setTickerPos] = useState(0)

  useEffect(() => {
    axios.get(`${API}/api/ingest/stats`).then(r => setStats(r.data)).catch(() => {})
    axios.get(`${API}/api/species/stats`).then(r => setSpeciesStats(r.data)).catch(() => {})
    axios.get(`${API}/api/ocean/stats`).then(r => setOceanStats(r.data)).catch(() => {})
  }, [])

  // Ticker animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTickerPos(p => p - 1)
    }, 30)
    return () => clearInterval(interval)
  }, [])

  const tickerItems = [
    `Species Records: ${speciesStats?.total_records?.toLocaleString() ?? '...'}`,
    `Ocean Stations: ${oceanStats?.total_stations?.toLocaleString() ?? '...'}`,
    `Unique Families: ${speciesStats?.unique_families ?? '...'}`,
    `Avg SST: ${oceanStats?.avg_temperature ?? '...'} deg C`,
    `Reports Digitized: ${stats?.total_reports ?? '...'}`,
    `eDNA Sequences: ${stats?.total_edna_records?.toLocaleString() ?? '...'}`,
    `Indian EEZ: 2.02 million km²`,
    `Data Sources: CMLRE · OBIS · NOAA WOA23 · NCBI GenBank`,
    `Platform: CMLRE Marine Intelligence Platform · Ministry of Earth Sciences`,
  ]

  const tickerText = tickerItems.join('   ·   ')

  const modules = [
    { title: "Fisher's Voice", desc: 'Ocean advisory in 6 Indian languages — voice input and output', path: '/fishers-voice', color: '#FF9933', icon: 'FV' },
    { title: 'Interactive Map', desc: 'Indian EEZ — ocean stations and species distribution', path: '/map', color: '#0056A2', icon: 'MAP' },
    { title: 'Oceanography', desc: 'SST, salinity, dissolved oxygen, depth profiles', path: '/oceanography', color: '#0A5F7A', icon: 'OCN' },
    { title: 'Fisheries', desc: 'Abundance, biomass estimates, catch statistics', path: '/fisheries', color: '#138808', icon: 'FSH' },
    { title: 'Species Taxonomy', desc: 'Marine species catalogue, occurrence records', path: '/species', color: '#6A0DAD', icon: 'SPE' },
    { title: 'eDNA Portal', desc: 'Sequence upload, k-mer matching, biodiversity', path: '/edna', color: '#B8860B', icon: 'DNA' },
    { title: 'Report Digitizer', desc: 'AI extracts data from scanned cruise reports', path: '/digitizer', color: '#CC0000', icon: 'PDF' },
    { title: 'AI Query Engine', desc: 'Ask any question — AI reads the real database', path: '/query', color: '#003366', icon: 'AI' },
  ]

  return (
    <div>
      {/* Live ticker */}
      <div style={{
        background: '#003366',
        color: '#aaccff',
        fontSize: '11px',
        padding: '6px 0',
        overflow: 'hidden',
        marginBottom: '20px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center'
      }}>
        <div style={{
          background: '#FF9933',
          color: 'white',
          padding: '0 12px',
          fontSize: '10px',
          fontWeight: 'bold',
          letterSpacing: '0.08em',
          flexShrink: 0,
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          marginRight: '12px',
          alignSelf: 'stretch',
          justifyContent: 'center'
        }}>
          LIVE DATA
        </div>
        <div style={{ overflow: 'hidden', flex: 1 }}>
          <div style={{
            whiteSpace: 'nowrap',
            transform: `translateX(${tickerPos % (tickerText.length * 7)}px)`,
            display: 'inline-block'
          }}>
            {tickerText} &nbsp;&nbsp;&nbsp; {tickerText}
          </div>
        </div>
      </div>

      {/* Page title */}
      <div style={{
        background: '#E8F0F7', border: '1px solid #c0d0e0',
        borderLeft: '5px solid #0056A2', padding: '10px 16px',
        marginBottom: '20px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#003366' }}>
            Dashboard — Marine Intelligence Platform
          </div>
          <div style={{ fontSize: '12px', color: '#555', marginTop: '2px' }}>
            Unified data platform for oceanographic, fisheries and molecular biodiversity insights
          </div>
        </div>
        <div style={{ fontSize: '12px', color: '#555' }}>
          Indian Exclusive Economic Zone · 2.02 million km²
        </div>
      </div>

      {/* KPIs + Mini map side by side */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '16px', marginBottom: '24px', alignItems: 'start' }}>

        {/* Left — KPIs + mission */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '16px' }}>
            <div style={kpiStyle}>
              <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Species Records</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#003366', lineHeight: 1.1 }}>
                {speciesStats?.total_records?.toLocaleString() ?? '—'}
              </div>
              <div style={{ fontSize: '11px', color: '#0056A2' }}>CMLRE and OBIS datasets</div>
            </div>
            <div style={{ ...kpiStyle, borderLeftColor: '#138808' }}>
              <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Unique Families</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#003366', lineHeight: 1.1 }}>
                {speciesStats?.unique_families?.toLocaleString() ?? '—'}
              </div>
              <div style={{ fontSize: '11px', color: '#138808' }}>Taxonomic families</div>
            </div>
            <div style={{ ...kpiStyle, borderLeftColor: '#B8860B' }}>
              <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ocean Stations</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#003366', lineHeight: 1.1 }}>
                {oceanStats?.total_stations?.toLocaleString() ?? '—'}
              </div>
              <div style={{ fontSize: '11px', color: '#B8860B' }}>WOA23 data points</div>
            </div>
            <div style={{ ...kpiStyle, borderLeftColor: '#CC0000' }}>
              <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reports Digitized</div>
              <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#003366', lineHeight: 1.1 }}>
                {stats?.total_reports ?? '—'}
              </div>
              <div style={{ fontSize: '11px', color: '#CC0000' }}>AI processed PDFs</div>
            </div>
          </div>

          {/* Mission */}
          <div style={{ ...cardStyle, borderTopColor: '#FF9933', background: '#FFFBF0' }}>
            <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '8px' }}>
              Platform Mission
            </div>
            <p style={{ fontSize: '12px', color: '#555', lineHeight: '1.8', margin: 0 }}>
              India's marine data backbone — integrating 30+ years of oceanographic,
              fisheries, taxonomic, and molecular biodiversity data into a single unified system.
              From scanned cruise reports to real-time ocean queries, from laboratory sequences
              to fishermen's voice advisories — all in one platform.
            </p>
          </div>
        </div>

        {/* Right — Mini map */}
        <div style={{
          background: 'white',
          border: '1px solid #d0d7de',
          borderTop: '4px solid #0056A2',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            padding: '10px 14px',
            background: '#E8F0F7',
            borderBottom: '1px solid #d0d7de',
            fontSize: '12px',
            fontWeight: 'bold',
            color: '#003366',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <span>Indian EEZ</span>
            <span
              onClick={() => navigate('/map')}
              style={{ fontSize: '11px', color: '#0056A2', cursor: 'pointer' }}
            >
              Full map &rarr;
            </span>
          </div>
          <MapContainer
            center={[10, 76]}
            zoom={4}
            style={{ height: '320px', width: '100%' }}
            zoomControl={false}
            dragging={false}
            scrollWheelZoom={false}
            doubleClickZoom={false}
            attributionControl={false}
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          </MapContainer>
          <div style={{
            padding: '8px 14px',
            fontSize: '10px',
            color: '#888',
            borderTop: '1px solid #eee',
            display: 'flex',
            justifyContent: 'space-between'
          }}>
            <span>Indian Ocean · Bay of Bengal · Arabian Sea</span>
            <span>Click for full map</span>
          </div>
        </div>
      </div>

      {/* Modules */}
      <div style={{ marginBottom: '8px', fontSize: '13px', fontWeight: 'bold', color: '#003366' }}>
        Platform Modules
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px', marginBottom: '24px' }}>
        {modules.map(m => (
          <div
            key={m.path}
            onClick={() => navigate(m.path)}
            style={{
              background: 'white', border: '1px solid #d0d7de',
              borderTop: `4px solid ${m.color}`, borderRadius: '4px',
              padding: '14px', cursor: 'pointer',
              transition: 'box-shadow 0.2s, transform 0.2s'
            }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'translateY(0)' }}
          >
            <div style={{
              display: 'inline-block', background: m.color, color: 'white',
              padding: '2px 7px', borderRadius: '3px', fontSize: '10px',
              fontWeight: 'bold', letterSpacing: '0.05em', marginBottom: '8px'
            }}>
              {m.icon}
            </div>
            <div style={{ fontSize: '12px', fontWeight: 'bold', color: m.color, marginBottom: '5px' }}>
              {m.title}
            </div>
            <div style={{ fontSize: '11px', color: '#666', lineHeight: '1.6' }}>{m.desc}</div>
            <div style={{ marginTop: '10px', fontSize: '11px', color: m.color, fontWeight: 'bold' }}>
              Open &rarr;
            </div>
          </div>
        ))}
      </div>

      {/* Data sources */}
      <div style={{ ...cardStyle, borderTopColor: '#138808' }}>
        <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#003366', marginBottom: '10px' }}>
          Integrated Data Sources
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {['CMLRE Voucher Specimens', 'OBIS IndOBIS', 'NOAA World Ocean Atlas 2023', 'INCOIS LAS', 'NCBI GenBank', 'FAO Fisheries', 'Copernicus Marine'].map(s => (
            <span key={s} style={{
              background: '#E8F0F7', border: '1px solid #b0c4de',
              borderRadius: '3px', padding: '3px 10px',
              fontSize: '11px', color: '#003366'
            }}>{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
