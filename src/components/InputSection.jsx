'use client'
import { useState, useCallback } from 'react'
import { formatRupiahFull } from '../lib/mbgCalculator'

const PRESETS = [
  { label: '10 Jt', value: 10_000_000 },
  { label: '100 Jt', value: 100_000_000 },
  { label: '1 M', value: 1_000_000_000 },
  { label: '10 M', value: 10_000_000_000 },
  { label: '100 M', value: 100_000_000_000 },
  { label: '1 T', value: 1_000_000_000_000 },
]

const card = {
  background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
  border: '1px solid rgba(59,130,246,0.15)',
  boxShadow: '0 8px 32px rgba(30,58,138,0.08)',
  borderRadius: 28, padding: '32px 28px',
  animation: 'slideUp 0.6s ease-out both',
}

export default function InputSection({ onCalculate }) {
  const [rawInput, setRawInput] = useState('')
  const [sliderVal, setSliderVal] = useState(6)
  const [active, setActive] = useState(null)

  const updateFromValue = useCallback((val) => {
    setRawInput(val.toString())
    if (val > 0) setSliderVal(Math.log10(val))
    onCalculate(val)
    setActive(val)
  }, [onCalculate])

  const handleInputChange = (e) => {
    const raw = e.target.value.replace(/[^0-9]/g, '')
    setRawInput(raw)
    const num = parseInt(raw) || 0
    if (num > 0) setSliderVal(Math.log10(num))
    onCalculate(num)
    setActive(null)
  }

  const handleSlider = (e) => {
    const log = parseFloat(e.target.value)
    setSliderVal(log)
    const val = Math.round(Math.pow(10, log))
    setRawInput(val.toString())
    onCalculate(val)
    setActive(null)
  }

  const displayVal = rawInput ? parseInt(rawInput) : 0
  const sliderPct = ((sliderVal - 6) / 7) * 100

  return (
    <div style={card}>
      <h2 style={{ fontSize: 20, fontWeight: 800, color: '#1E3A8A', marginBottom: 6, display:'flex', alignItems:'center', gap:8 }}>
        💰 Masukkan Dana Investasi
      </h2>
      <p style={{ fontSize: 13, color: '#94A3B8', marginBottom: 24 }}>
        Simulasikan dana kamu, ibarat jadi presiden yang nge-spend ke MBG!
      </p>

      {/* Input */}
      <div style={{ position: 'relative', marginBottom: 12 }}>
        <span style={{
          position: 'absolute', left: 18, top: '50%', transform: 'translateY(-50%)',
          color: '#2563EB', fontWeight: 800, fontSize: 18, pointerEvents: 'none',
        }}>Rp</span>
        <input
          type="text"
          inputMode="numeric"
          value={displayVal > 0 ? displayVal.toLocaleString('id-ID') : ''}
          onChange={handleInputChange}
          placeholder="1.000.000.000"
          style={{
            width: '100%', paddingLeft: 52, paddingRight: 20,
            paddingTop: 18, paddingBottom: 18,
            borderRadius: 16, border: '2px solid #BFDBFE',
            background: '#F8FAFF', fontSize: 22, fontWeight: 800,
            color: '#1E3A8A', fontFamily: 'monospace',
            transition: 'border-color 0.2s, box-shadow 0.2s',
            outline: 'none',
          }}
          onFocus={e => { e.target.style.borderColor = '#2563EB'; e.target.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.12)' }}
          onBlur={e => { e.target.style.borderColor = '#BFDBFE'; e.target.style.boxShadow = 'none' }}
        />
      </div>

      {displayVal > 0 && (
        <div style={{ textAlign: 'center', color: '#3B82F6', fontWeight: 700, fontSize: 13, marginBottom: 16 }}>
          = {formatRupiahFull(displayVal)}
        </div>
      )}

      {/* Slider */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: '#94A3B8', marginBottom: 8, fontWeight: 600 }}>
          <span>Rp 1 Jt</span><span>Rp 10 T</span>
        </div>
        <input
          type="range" min="6" max="13" step="0.05"
          value={sliderVal} onChange={handleSlider}
          style={{
            background: `linear-gradient(to right, #2563EB 0%, #2563EB ${sliderPct}%, #DBEAFE ${sliderPct}%, #DBEAFE 100%)`
          }}
        />
      </div>

      {/* Presets */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 10 }}>
        {PRESETS.map(p => (
          <button
            key={p.value}
            onClick={() => updateFromValue(p.value)}
            style={{
              padding: '10px 4px', borderRadius: 12, border: 'none',
              fontWeight: 800, fontSize: 13, cursor: 'pointer',
              transition: 'all 0.2s',
              background: active === p.value ? '#2563EB' : '#EFF6FF',
              color: active === p.value ? 'white' : '#1D4ED8',
              boxShadow: active === p.value ? '0 4px 14px rgba(37,99,235,0.4)' : 'none',
              transform: active === p.value ? 'scale(1.05)' : 'scale(1)',
            }}
            onMouseEnter={e => { if (active !== p.value) e.target.style.background = '#DBEAFE' }}
            onMouseLeave={e => { if (active !== p.value) e.target.style.background = '#EFF6FF' }}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  )
}
