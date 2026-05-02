'use client'

export default function StatCard({ icon, label, value, sub, color = '#2563EB', highlight = false }) {
  return (
    <div style={{
      background: highlight ? 'linear-gradient(135deg, #EFF6FF, #DBEAFE)' : '#F8FAFF',
      border: highlight ? '2px solid #93C5FD' : '1px solid #E2E8F0',
      borderRadius: 20, padding: '18px 20px',
      transition: 'transform 0.25s, box-shadow 0.25s',
      cursor: 'default',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(30,58,138,0.12)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 20 }}>{icon}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: '#94A3B8', lineHeight: 1.3 }}>{label}</span>
      </div>
      <div style={{ fontSize: 22, fontWeight: 900, color, fontFamily: 'monospace', marginBottom: 4 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 11, color: '#CBD5E1', fontWeight: 600 }}>{sub}</div>}
    </div>
  )
}
