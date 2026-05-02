'use client'
import { formatRupiah, formatRupiahFull, formatNumber, formatPercent, getInvestmentLevel, MBG_CONSTANTS } from '../lib/mbgCalculator'
import StatCard from './StatCard'

const card = (extra = {}) => ({
  background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
  border: '1px solid rgba(59,130,246,0.15)',
  boxShadow: '0 8px 32px rgba(30,58,138,0.07)',
  borderRadius: 28, padding: '28px 24px',
  marginBottom: 20,
  animation: 'slideUp 0.6s ease-out both',
  ...extra,
})

const sectionTitle = { fontSize: 17, fontWeight: 800, color: '#1E3A8A', marginBottom: 18, display:'flex', alignItems:'center', gap: 8 }

function ProgressBar({ value, max, color = '#2563EB', label }) {
  const pct = Math.min((value / max) * 100, 100)
  return (
    <div style={{ marginBottom: 12 }}>
      {label && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
          <span>{label}</span>
          <span style={{ color, fontWeight: 800 }}>{pct.toFixed(2)}%</span>
        </div>
      )}
      <div style={{ height: 10, background: '#EFF6FF', borderRadius: 5, overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: 5, width: `${pct}%`,
          background: `linear-gradient(90deg, ${color}, ${color}99)`,
          transition: 'width 1.2s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }} />
      </div>
    </div>
  )
}

function DurasiBox({ value, label }) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',
      border: '1px solid #BFDBFE', borderRadius: 18,
      padding: '20px 12px', textAlign: 'center', flex: 1,
    }}>
      <div style={{ fontSize: 28, fontWeight: 900, color: '#1E40AF', fontFamily: 'monospace' }}>{value}</div>
      <div style={{ fontSize: 12, color: '#3B82F6', fontWeight: 700, marginTop: 4 }}>{label}</div>
    </div>
  )
}

export default function ResultsSection({ result }) {
  if (!result || result.investasi <= 0) return null
  const level = getInvestmentLevel(result.investasi)
  const C = MBG_CONSTANTS
  const isInfinite = !isFinite(result.balikModalTahun)
  const balikModalText = isInfinite
    ? '∞ tahun'
    : result.balikModalTahun < 1
    ? `${(result.balikModalTahun * 12).toFixed(1)} bulan`
    : `${result.balikModalTahun.toFixed(1)} tahun`

  const roiColor = result.roi > 50 ? '#059669' : result.roi > 20 ? '#2563EB' : '#F59E0B'

  return (
    <div>
      {/* Level Badge */}
      <div style={{ ...card(), textAlign: 'center', background: 'linear-gradient(135deg, #EFF6FF 0%, white 60%, #FFF7ED 100%)' }}>
        <div style={{ fontSize: 52, marginBottom: 10 }}>{level.emoji}</div>
        <div style={{ fontSize: 24, fontWeight: 900, color: level.color, marginBottom: 6 }}>{level.label}</div>
        <div style={{ fontSize: 14, color: '#64748B' }}>
          Dana investasi kamu:{' '}
          <span style={{ fontWeight: 800, color: '#1E3A8A', fontFamily: 'monospace' }}>{formatRupiah(result.investasi)}</span>
        </div>
      </div>

      {/* Durasi MBG */}
      <div style={card()}>
        <h3 style={sectionTitle}><span>⏱️</span> Berapa Lama MBG Bertahan?</h3>
        <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
          <DurasiBox value={result.mbgBertahanHari < 1 ? '<1' : formatNumber(Math.floor(result.mbgBertahanHari))} label="Hari" />
          <DurasiBox value={result.mbgBertahanBulan < 1 ? '<1' : formatNumber(Math.floor(result.mbgBertahanBulan))} label="Bulan" />
          <DurasiBox value={result.mbgBertahanTahun < 0.1 ? '<0.1' : result.mbgBertahanTahun.toFixed(2)} label="Tahun" />
        </div>
        <div style={{ fontSize: 12, color: '#94A3B8', textAlign: 'center' }}>
          * Berdasarkan total anggaran MBG nasional{' '}
          <span style={{ fontWeight: 700, color: '#3B82F6' }}>{formatRupiah(C.TOTAL_MBG_PER_DAY)}/hari</span>
        </div>
      </div>

      {/* SPPG */}
      <div style={card()}>
        <h3 style={sectionTitle}><span>🏫</span> SPPG yang Bisa Dibiayai</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, marginBottom: 16 }}>
          <span style={{ fontSize: 44, fontWeight: 900, color: '#1E40AF', fontFamily: 'monospace' }}>
            {formatNumber(result.sppgDisponsor)}
          </span>
          <span style={{ fontSize: 13, color: '#94A3B8', marginBottom: 6, fontWeight: 600 }}>
            dari {formatNumber(C.TOTAL_SPPG)} SPPG nasional
          </span>
        </div>
        <ProgressBar value={result.sppgDisponsor} max={C.TOTAL_SPPG} color="#2563EB" label="Persentase dari total SPPG Indonesia" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 8 }}>
          {[
            { l: 'Ompreng per Hari', v: formatNumber(result.totalOmprengPerDay) },
            { l: 'Ompreng per Tahun', v: formatRupiah(result.totalOmprengSetahun).replace('Rp ', '') },
          ].map(d => (
            <div key={d.l} style={{ background: '#F8FAFF', borderRadius: 14, padding: '14px 16px', border: '1px solid #E2E8F0' }}>
              <div style={{ fontSize: 11, color: '#94A3B8', fontWeight: 600, marginBottom: 4 }}>{d.l}</div>
              <div style={{ fontSize: 18, fontWeight: 900, color: '#334155', fontFamily: 'monospace' }}>{d.v}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ROI */}
      <div style={card()}>
        <h3 style={sectionTitle}><span>📈</span> Return on Investment (Kayak Saham)</h3>
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <div style={{
            fontSize: 64, fontWeight: 900, fontFamily: 'monospace',
            background: `linear-gradient(135deg, ${roiColor}, ${roiColor}aa)`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            backgroundClip: 'text', lineHeight: 1.1, marginBottom: 6,
          }}>
            {formatPercent(result.roi)}
          </div>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600 }}>ROI Tahunan (Dividend Yield)</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
          <StatCard icon="💵" label="Revenue Per Hari" value={formatRupiah(result.revenuePerDay)} sub="Dari seluruh SPPG yang dibiayai" color="#059669" />
          <StatCard icon="📅" label="Total Revenue Setahun" value={formatRupiah(result.totalRevenueSetahun)} sub={`${C.SCHOOL_DAYS_PER_YEAR} hari sekolah aktif`} color="#2563EB" highlight />
          <StatCard icon="⏳" label="Estimasi Balik Modal" value={balikModalText} sub="Berdasarkan revenue dari ompreng" color={isInfinite ? '#EF4444' : '#F59E0B'} />
        </div>
      </div>

      {/* Analogi Presiden */}
      <div style={{ ...card(), background: 'linear-gradient(135deg, #EFF6FF, #F0FDF4)' }}>
        <h3 style={sectionTitle}><span>🏛️</span> Kalau Jadi Presiden</h3>
        <p style={{ fontSize: 13, color: '#64748B', marginBottom: 16 }}>
          Dengan <span style={{ fontWeight: 800, color: '#1E40AF' }}>{formatRupiah(result.investasi)}</span>, kamu bisa kasih makan ke...
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
          <div style={{ background: '#1E40AF', borderRadius: 20, padding: '20px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>🍱</div>
            <div style={{ color: 'white', fontWeight: 900, fontSize: 20, fontFamily: 'monospace' }}>
              {formatRupiah(result.totalOmprengBisa).replace('Rp ', '')}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 }}>Porsi / Ompreng</div>
          </div>
          <div style={{ background: '#1E3A8A', borderRadius: 20, padding: '20px 16px', textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>🏫</div>
            <div style={{ color: 'white', fontWeight: 900, fontSize: 20, fontFamily: 'monospace' }}>
              {formatNumber(result.sppgDisponsor)}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, marginTop: 4 }}>SPPG Dibiayai</div>
          </div>
        </div>

        {/* Breakdown */}
        <div style={{ background: '#0F172A', borderRadius: 18, padding: '18px 20px' }}>
          <div style={{ color: '#93C5FD', fontWeight: 700, fontSize: 13, marginBottom: 12 }}>📊 Breakdown per SPPG/hari:</div>
          {[
            { l: 'Revenue (3.000 × Rp1.000)', v: '+Rp 3.000.000', c: '#4ADE80' },
            { l: 'Modal operasional', v: '-Rp 6.000.000', c: '#F87171' },
            { l: 'Gap (subsidi APBN)', v: '-Rp 3.000.000', c: '#FCD34D', border: true },
          ].map(row => (
            <div key={row.l} style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '6px 0',
              borderTop: row.border ? '1px solid rgba(255,255,255,0.1)' : 'none',
              marginTop: row.border ? 6 : 0,
            }}>
              <span style={{ color: '#94A3B8', fontSize: 12 }}>{row.l}</span>
              <span style={{ color: row.c, fontWeight: 800, fontFamily: 'monospace', fontSize: 13 }}>{row.v}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Data Nasional */}
      <div style={card()}>
        <h3 style={sectionTitle}><span>🇮🇩</span> Data MBG Nasional</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[
            { icon: '🏫', l: 'Total SPPG', v: formatNumber(C.TOTAL_SPPG) },
            { icon: '🍱', l: 'Ompreng/SPPG/hari', v: formatNumber(C.OMPRENG_PER_SPPG) },
            { icon: '💰', l: 'Revenue/Ompreng', v: 'Rp 1.000' },
            { icon: '🏦', l: 'Modal/SPPG/hari', v: formatRupiah(C.MODAL_PER_SPPG_PER_DAY) },
            { icon: '📊', l: 'Anggaran/Hari', v: formatRupiah(C.TOTAL_MBG_PER_DAY) },
            { icon: '📅', l: 'Hari Sekolah/Tahun', v: `${C.SCHOOL_DAYS_PER_YEAR} hari` },
          ].map(d => (
            <div key={d.l} style={{ background: '#F8FAFF', borderRadius: 14, padding: '14px 12px', border: '1px solid #E2E8F0', textAlign: 'center' }}>
              <div style={{ fontSize: 18, marginBottom: 4 }}>{d.icon}</div>
              <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 600, marginBottom: 4 }}>{d.l}</div>
              <div style={{ fontWeight: 900, color: '#334155', fontFamily: 'monospace', fontSize: 13 }}>{d.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
