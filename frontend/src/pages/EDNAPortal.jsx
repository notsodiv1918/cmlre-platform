import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://cmlre-platform-production.up.railway.app'

export default function EDNAPortal() {
  const [file, setFile] = useState(null)
  const [sequence, setSequence] = useState('')
  const [matches, setMatches] = useState(null)
  const [loading, setLoading] = useState(false)
  const [records, setRecords] = useState([])
  const [stats, setStats] = useState(null)

  useEffect(() => {
    axios.get(`${API}/api/ingest/edna?limit=20`).then(r => setRecords(r.data)).catch(() => {})
    axios.get(`${API}/api/ingest/stats`).then(r => setStats(r.data)).catch(() => {})
  }, [])

  const handleFileChange = (e) => {
    const f = e.target.files[0]
    setFile(f)
    if (f) {
      const reader = new FileReader()
      reader.onload = (ev) => setSequence(ev.target.result?.slice(0, 800) || '')
      reader.readAsText(f)
    }
  }

  const handleMatch = async () => {
    if (!sequence.trim()) return
    setLoading(true)
    setMatches(null)
    const lines = sequence.split('\n').filter(l => !l.startsWith('>'))
    const cleanSeq = lines.join('').trim()
    try {
      const r = await axios.post(`${API}/api/ingest/edna/match`, { sequence: cleanSeq })
      setMatches(r.data.matches)
    } catch { setMatches([]) }
    setLoading(false)
  }

  const sectionBar = (color) => ({
    background: '#E8F0F7',
    border: '1px solid #c0d0e0',
    borderLeft: `5px solid ${color}`,
    padding: '8px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#003366'
  })

  return (
    <div>
      <div style={sectionBar('#B8860B')}>
        eDNA Portal — Environmental DNA Sequence Analysis & Species Matching
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px', marginBottom: '20px' }}>
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderLeft: '5px solid #B8860B', padding: '14px 18px', borderRadius: '4px' }}>
          <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>Total Sequences</div>
          <div style={{ fontSize: '28px', fontWeight: 'bold', color: '#003366' }}>
            {stats?.total_edna_records?.toLocaleString() ?? '—'}
          </div>
          <div style={{ fontSize: '11px', color: '#888' }}>Loaded from NCBI GenBank</div>
        </div>
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderLeft: '5px solid #0056A2', padding: '14px 18px', borderRadius: '4px' }}>
          <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>Matching Method</div>
          <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#003366' }}>K-mer similarity</div>
          <div style={{ fontSize: '11px', color: '#888' }}>15-mer overlapping windows</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        {/* Upload */}
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #B8860B', borderRadius: '4px', padding: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '14px' }}>
            Upload or Paste Sequence
          </div>
          <div
            onClick={() => document.getElementById('fasta-input').click()}
            style={{
              border: '2px dashed #aaa', borderRadius: '4px', padding: '24px',
              textAlign: 'center', marginBottom: '14px',
              background: file ? '#f0fff4' : '#fafafa',
              borderColor: file ? '#138808' : '#aaa', cursor: 'pointer'
            }}
          >
            <div style={{ fontSize: '13px', color: '#444', marginBottom: '4px' }}>
              {file ? file.name : 'Click to upload FASTA file'}
            </div>
            <div style={{ fontSize: '11px', color: '#888' }}>.fasta .fastq .fa .txt</div>
            <input
              id="fasta-input" type="file"
              accept=".fasta,.fastq,.fa,.fq,.txt"
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />
          </div>

          <div style={{ fontSize: '12px', color: '#444', marginBottom: '6px', fontWeight: 'bold' }}>
            Or paste sequence:
          </div>
          <textarea
            value={sequence}
            onChange={e => setSequence(e.target.value)}
            placeholder={">Sequence_ID\nATGCTTACCAAAGCATGGAGAAGATAG..."}
            rows={6}
            style={{
              width: '100%', padding: '8px',
              border: '1px solid #aaa', borderRadius: '3px',
              fontSize: '12px', fontFamily: 'monospace', resize: 'vertical'
            }}
          />
          <button
            onClick={handleMatch}
            disabled={!sequence.trim() || loading}
            style={{
              marginTop: '12px', width: '100%',
              background: sequence.trim() && !loading ? '#0056A2' : '#aaa',
              color: 'white', border: 'none', padding: '10px',
              borderRadius: '3px',
              cursor: sequence.trim() && !loading ? 'pointer' : 'not-allowed',
              fontSize: '13px', fontWeight: 'bold'
            }}
          >
            {loading ? 'Matching sequences...' : 'Run Sequence Match'}
          </button>
        </div>

        {/* Results */}
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #138808', borderRadius: '4px', padding: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '14px' }}>
            Match Results
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '13px' }}>
              Scanning {stats?.total_edna_records} sequences...
            </div>
          )}

          {matches && matches.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666', fontSize: '13px' }}>
              No significant matches found.
            </div>
          )}

          {matches && matches.length > 0 && matches.map((m, i) => (
            <div key={i} style={{
              padding: '12px', border: '1px solid #e0e0e0',
              borderRadius: '4px', marginBottom: '8px',
              background: i === 0 ? '#f0fff4' : 'white',
              borderLeftWidth: i === 0 ? '4px' : '1px',
              borderLeftColor: i === 0 ? '#138808' : '#e0e0e0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#003366' }}>
                  {m.sequence_id.slice(0, 40)}
                </div>
                <div style={{ fontSize: '12px', fontWeight: 'bold', color: '#138808' }}>
                  {m.similarity}%
                </div>
              </div>
              <div style={{ background: '#e0e0e0', borderRadius: '3px', height: '6px', overflow: 'hidden', marginBottom: '6px' }}>
                <div style={{ width: `${m.similarity}%`, height: '100%', background: '#138808', borderRadius: '3px' }} />
              </div>
              <div style={{ fontSize: '10px', color: '#666', fontFamily: 'monospace' }}>
                {m.sequence_preview}...
              </div>
            </div>
          ))}

          {!matches && !loading && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#888', fontSize: '12px' }}>
              Upload a FASTA file or paste a sequence and click Run Sequence Match
            </div>
          )}
        </div>
      </div>

      {/* Database preview */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
        <div style={{ background: '#003366', color: 'white', padding: '10px 14px', fontSize: '13px', fontWeight: 'bold' }}>
          Sequence Database — Sample Records
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr style={{ background: '#E8F0F7' }}>
              {['Sequence ID', 'Length (bp)', 'Station', 'Preview'].map(h => (
                <th key={h} style={{ padding: '8px 12px', textAlign: 'left', borderBottom: '2px solid #0056A2', color: '#003366' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {records.length === 0 ? (
              <tr><td colSpan="4" style={{ padding: '20px', textAlign: 'center', color: '#666' }}>No records loaded</td></tr>
            ) : records.map((r, i) => (
              <tr key={r.id} style={{ background: i % 2 === 0 ? '#f8f9ff' : 'white', borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: '11px', color: '#003366' }}>
                  {r.sequence_id.slice(0, 35)}
                </td>
                <td style={{ padding: '8px 12px' }}>{r.sequence?.length ?? '—'}</td>
                <td style={{ padding: '8px 12px', color: '#666' }}>{r.station ?? '—'}</td>
                <td style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: '10px', color: '#888' }}>
                  {r.sequence?.slice(0, 40)}...
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}