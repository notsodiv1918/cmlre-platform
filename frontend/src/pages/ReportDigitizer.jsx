import React, { useState, useEffect } from 'react'
import axios from 'axios'

const API = 'https://cmlre-platform-production.up.railway.app'

export default function ReportDigitizer() {
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const [reports, setReports] = useState([])

  useEffect(() => {
    axios.get(`${API}/api/ingest/reports`).then(r => setReports(r.data)).catch(() => {})
  }, [result])

  const handleUpload = async () => {
    if (!file) return
    setLoading(true)
    setError(null)
    setResult(null)
    const form = new FormData()
    form.append('file', file)
    try {
      const r = await axios.post(`${API}/api/ingest/pdf`, form, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setResult(r.data)
    } catch (e) {
      setError(e.response?.data?.detail || 'Upload failed. Check the backend is running.')
    }
    setLoading(false)
  }

  const sectionBar = {
    background: '#E8F0F7', border: '1px solid #c0d0e0',
    borderLeft: '5px solid #CC0000', padding: '8px 14px',
    marginBottom: '16px', fontSize: '14px',
    fontWeight: 'bold', color: '#003366'
  }

  return (
    <div>
      <div style={sectionBar}>Report Digitizer — AI-Powered Physical Report to Digital Data</div>

      <div style={{
        background: '#FFFBF0', border: '1px solid #FFD700',
        borderLeft: '5px solid #FF9933', borderRadius: '4px',
        padding: '14px 18px', marginBottom: '20px',
        fontSize: '13px', color: '#444', lineHeight: '1.7'
      }}>
        <strong style={{ color: '#003366' }}>How it works:</strong> Upload any scanned marine survey
        report, cruise report, or annual report PDF. The AI reads the document, extracts structured
        data (cruise ID, vessel, stations, species found, key findings), and saves it to the
        database — turning decades of locked paper knowledge into searchable, queryable records.
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #CC0000', borderRadius: '4px', padding: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '14px' }}>
            Upload Report PDF
          </div>
          <div
            onClick={() => document.getElementById('pdf-input').click()}
            style={{
              border: '2px dashed #aaa', borderRadius: '4px', padding: '40px 20px',
              textAlign: 'center', cursor: 'pointer', marginBottom: '16px',
              background: file ? '#f0fff4' : '#fafafa',
              borderColor: file ? '#138808' : '#aaa'
            }}
          >
            <div style={{ fontSize: '32px', color: '#CC0000', marginBottom: '8px', fontWeight: 'bold' }}>[PDF]</div>
            <div style={{ fontSize: '13px', color: '#444', marginBottom: '4px' }}>
              {file ? file.name : 'Click to select PDF report'}
            </div>
            <div style={{ fontSize: '11px', color: '#888' }}>
              Cruise reports · Annual reports · Survey documents
            </div>
            <input
              id="pdf-input" type="file" accept=".pdf"
              onChange={e => { setFile(e.target.files[0]); setResult(null); setError(null) }}
              style={{ display: 'none' }}
            />
          </div>

          {file && (
            <div style={{ fontSize: '12px', color: '#444', marginBottom: '12px', padding: '8px', background: '#f0f0f0', borderRadius: '3px' }}>
              <strong>File:</strong> {file.name}<br />
              <strong>Size:</strong> {(file.size / 1024).toFixed(1)} KB
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            style={{
              width: '100%', padding: '11px',
              background: file && !loading ? '#CC0000' : '#aaa',
              color: 'white', border: 'none', borderRadius: '3px',
              cursor: file && !loading ? 'pointer' : 'not-allowed',
              fontSize: '13px', fontWeight: 'bold'
            }}
          >
            {loading ? 'AI is reading the document...' : 'Digitize with AI'}
          </button>

          {error && (
            <div style={{ marginTop: '12px', padding: '10px', background: '#fff0f0', border: '1px solid #ffaaaa', borderRadius: '3px', fontSize: '12px', color: '#CC0000' }}>
              {error}
            </div>
          )}
        </div>

        <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #138808', borderRadius: '4px', padding: '20px' }}>
          <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '14px' }}>
            Extracted Data
          </div>

          {loading && (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <div style={{ fontSize: '32px', color: '#0056A2', marginBottom: '12px', fontWeight: 'bold' }}>[AI]</div>
              <div style={{ fontSize: '13px', color: '#444', marginBottom: '4px' }}>Reading the document...</div>
              <div style={{ fontSize: '11px', color: '#888' }}>Extracting cruise ID, stations, species, findings</div>
            </div>
          )}

          {result && !loading && (
            <div>
              <div style={{ background: '#f0fff4', border: '1px solid #138808', borderRadius: '3px', padding: '8px 12px', marginBottom: '14px', fontSize: '12px', color: '#138808', fontWeight: 'bold' }}>
                Successfully digitized — Report ID #{result.report_id}
              </div>
              {result.data && Object.entries(result.data).map(([key, value]) => (
                value && (Array.isArray(value) ? value.length > 0 : true) ? (
                  <div key={key} style={{ marginBottom: '10px' }}>
                    <div style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#666', marginBottom: '3px' }}>
                      {key.replace(/_/g, ' ')}
                    </div>
                    <div style={{ fontSize: '12px', color: '#333', background: '#f8f8f8', padding: '6px 10px', borderRadius: '3px', borderLeft: '3px solid #0056A2' }}>
                      {Array.isArray(value) ? value.join(', ') || '—' : value || '—'}
                    </div>
                  </div>
                ) : null
              ))}
            </div>
          )}

          {!result && !loading && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#888', fontSize: '12px' }}>
              Upload a PDF and click Digitize with AI to see extracted data here
            </div>
          )}
        </div>
      </div>

      {reports.length > 0 && (
        <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{ background: '#003366', color: 'white', padding: '10px 14px', fontSize: '13px', fontWeight: 'bold' }}>
            Previously Digitized Reports
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
            <thead>
              <tr style={{ background: '#E8F0F7' }}>
                {['ID', 'Filename', 'Status', 'Digitized On'].map(h => (
                  <th key={h} style={{ padding: '8px 12px', textAlign: 'left', borderBottom: '2px solid #0056A2', color: '#003366' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {reports.map((r, i) => (
                <tr key={r.id} style={{ background: i % 2 === 0 ? '#f8f9ff' : 'white', borderBottom: '1px solid #eee' }}>
                  <td style={{ padding: '8px 12px', color: '#666' }}>#{r.id}</td>
                  <td style={{ padding: '8px 12px' }}>{r.original_filename}</td>
                  <td style={{ padding: '8px 12px' }}>
                    <span style={{
                      background: r.status === 'complete' ? '#e6ffe6' : r.status === 'error' ? '#ffe6e6' : '#fff3e6',
                      color: r.status === 'complete' ? '#138808' : r.status === 'error' ? '#CC0000' : '#FF9933',
                      padding: '2px 8px', borderRadius: '3px', fontSize: '11px', fontWeight: 'bold'
                    }}>
                      {r.status}
                    </span>
                  </td>
                  <td style={{ padding: '8px 12px', color: '#666' }}>
                    {r.created_at ? new Date(r.created_at).toLocaleDateString('en-IN') : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
