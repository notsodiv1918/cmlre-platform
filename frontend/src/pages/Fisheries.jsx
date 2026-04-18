import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'

const API = 'https://cmlre-platform-production.up.railway.app'

const FISH_DATA = [
  { name: 'Indian Oil Sardine', family: 'Clupeidae', zone: 'Arabian Sea', biomass: 4.82, status: 'Stable', trend: '+3%' },
  { name: 'Indian Mackerel', family: 'Scombridae', zone: 'Malabar Coast', biomass: 5.23, status: 'Stable', trend: '+5%' },
  { name: 'Threadfin Bream', family: 'Nemipteridae', zone: 'All EEZ', biomass: 3.41, status: 'Stable', trend: '+1%' },
  { name: 'Banana Prawn', family: 'Penaeidae', zone: 'Bay of Bengal', biomass: 2.14, status: 'Stable', trend: '0%' },
  { name: 'Croaker', family: 'Sciaenidae', zone: 'Coromandel', biomass: 1.87, status: 'At Risk', trend: '-8%' },
  { name: 'Bombay Duck', family: 'Harpadontidae', zone: 'N. Arabian Sea', biomass: 0.92, status: 'Depleted', trend: '-14%' },
  { name: 'Yellowfin Tuna', family: 'Scombridae', zone: 'Lakshadweep', biomass: 3.91, status: 'Stable', trend: '+2%' },
  { name: 'Tiger Prawn', family: 'Penaeidae', zone: 'Bay of Bengal', biomass: 1.65, status: 'At Risk', trend: '-5%' },
]

const statusColor = { Stable: '#138808', 'At Risk': '#FF9933', Depleted: '#CC0000' }

export default function Fisheries() {
  const sectionBar = {
    background: '#E8F0F7',
    border: '1px solid #c0d0e0',
    borderLeft: '5px solid #138808',
    padding: '8px 14px',
    marginBottom: '16px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: '#003366'
  }

  return (
    <div>
      <div style={sectionBar}>Fisheries — Abundance, Distribution & Biomass Estimates</div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Total Catch Estimate', value: '3.8M tonnes', sub: '2024–25', color: '#138808' },
          { label: 'Species Surveyed', value: '214', sub: 'Demersal + pelagic', color: '#0056A2' },
          { label: 'At-Risk Species', value: '23', sub: 'Require monitoring', color: '#CC0000' },
          { label: 'Survey Stations', value: '312', sub: 'Across Indian EEZ', color: '#B8860B' },
        ].map(s => (
          <div key={s.label} style={{ background: 'white', border: `1px solid #d0d7de`, borderLeft: `5px solid ${s.color}`, padding: '14px 18px', borderRadius: '4px' }}>
            <div style={{ fontSize: '11px', color: '#666', textTransform: 'uppercase' }}>{s.label}</div>
            <div style={{ fontSize: '22px', fontWeight: 'bold', color: '#003366' }}>{s.value}</div>
            <div style={{ fontSize: '11px', color: '#888' }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderTop: '4px solid #138808', borderRadius: '4px', padding: '20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '13px', fontWeight: 'bold', color: '#003366', marginBottom: '16px' }}>
          Biomass Estimate by Species (tonnes/km²)
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={FISH_DATA} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
            <XAxis type="number" tick={{ fontSize: 11 }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={140} />
            <Tooltip formatter={(v) => [`${v} t/km²`, 'Biomass']} />
            <Bar dataKey="biomass" radius={[0, 3, 3, 0]}>
              {FISH_DATA.map((entry, i) => (
                <Cell key={i} fill={statusColor[entry.status]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '11px' }}>
          {Object.entries(statusColor).map(([k, v]) => (
            <span key={k} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '10px', height: '10px', background: v, display: 'inline-block', borderRadius: '2px' }} />
              {k}
            </span>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ background: 'white', border: '1px solid #d0d7de', borderRadius: '4px', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
          <thead>
            <tr style={{ background: '#003366', color: 'white' }}>
              {['Species', 'Family', 'Zone', 'Biomass (t/km²)', 'Conservation Status', 'Trend'].map(h => (
                <th key={h} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 'normal' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FISH_DATA.map((f, i) => (
              <tr key={f.name} style={{ background: i % 2 === 0 ? '#f8f9ff' : 'white', borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '9px 12px', fontWeight: 'bold', color: '#003366' }}>{f.name}</td>
                <td style={{ padding: '9px 12px', fontStyle: 'italic' }}>{f.family}</td>
                <td style={{ padding: '9px 12px' }}>{f.zone}</td>
                <td style={{ padding: '9px 12px', fontWeight: 'bold' }}>{f.biomass}</td>
                <td style={{ padding: '9px 12px' }}>
                  <span style={{ background: statusColor[f.status] + '22', color: statusColor[f.status], padding: '2px 8px', borderRadius: '3px', fontSize: '11px', fontWeight: 'bold' }}>
                    {f.status}
                  </span>
                </td>
                <td style={{ padding: '9px 12px', color: f.trend.startsWith('+') ? '#138808' : f.trend === '0%' ? '#666' : '#CC0000', fontWeight: 'bold' }}>
                  {f.trend}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ fontSize: '11px', color: '#666', marginTop: '8px' }}>
        Source: FAO Fisheries Statistics · CMLRE Survey Data · FORV Sagar Sampada Cruises
      </div>
    </div>
  )
}
