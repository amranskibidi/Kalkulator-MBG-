'use client'
import { useState, useCallback } from 'react'
import BubbleBackground from '../components/BubbleBackground'
import OmprengCharacter from '../components/OmprengCharacter'
import InputSection from '../components/InputSection'
import ResultsSection from '../components/ResultsSection'
import { calculateMBG, formatRupiah, MBG_CONSTANTS } from '../lib/mbgCalculator'

const S = {
  page: { minHeight: '100vh', position: 'relative', background: '#F0F6FF' },
  header: {
    background: 'linear-gradient(150deg, #1E3A8A 0%, #2563EB 45%, #3B82F6 75%, #93C5FD 100%)',
    position: 'relative', zIndex: 10, overflow: 'hidden', paddingBottom: 40,
  },
  headerInner: {
    maxWidth: 900, margin: '0 auto', padding: '40px 24px 20px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24,
  },
  badge: {
    display: 'inline-flex', alignItems: 'center', gap: 8,
    background: 'rgba(255,255,255,0.2)', color: 'white',
    fontSize: 12, fontWeight: 700, padding: '6px 14px', borderRadius: 999,
    border: '1px solid rgba(255,255,255,0.3)', marginBottom: 16, backdropFilter: 'blur(8px)',
  },
  dot: {
    width: 8, height: 8, background: '#4ADE80', borderRadius: '50',
    boxShadow: '0 0 6px #4ADE80', animation: 'pulse 2s infinite',
  },
  h1: { fontSize: 48, fontWeight: 900, color: 'white', lineHeight: 1.1, marginBottom: 12 },
  h1span: { color: '#BAE6FD', display: 'block' },
  desc: { color: 'rgba(255,255,255,0.85)', fontSize: 15, lineHeight: 1.6, maxWidth: 440, marginBottom: 20 },
  descBold: { color: 'white', fontWeight: 700 },
  statsRow: { display: 'flex', gap: 12, flexWrap: 'wrap' },
  statPill: {
    background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
    border: '1px solid rgba(255,255,255,0.25)', borderRadius: 14,
    padding: '10px 18px', textAlign: 'center', minWidth: 90,
  },
  statPillNum: { color: 'white', fontWeight: 900, fontSize: 18, fontFamily: 'monospace' },
  statPillLabel: { color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: 600, marginTop: 2 },
  wave: { position: 'absolute', bottom: 0, left: 0, right: 0 },
  main: { position: 'relative', zIndex: 10, maxWidth: 900, margin: '0 auto', padding: '32px 20px 60px' },
  emptyCard: {
    background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)',
    border: '1px solid rgba(59,130,246,0.15)',
    boxShadow: '0 8px 32px rgba(30,58,138,0.08)',
    borderRadius: 28, padding: '56px 32px', textAlign: 'center',
  },
  emptyTitle: { fontSize: 20, fontWeight: 700, color: '#475569', marginBottom: 10, marginTop: 16 },
  emptyDesc: { fontSize: 14, color: '#94A3B8', lineHeight: 1.6, maxWidth: 380, margin: '0 auto' },
  footer: {
    background: 'linear-gradient(160deg, #0F172A, #1E3A8A)',
    padding: '40px 24px', textAlign: 'center', position: 'relative', zIndex: 10,
  },
  footerData: { color: '#93C5FD', fontSize: 12, marginBottom: 16, lineHeight: 1.8 },
  footerDivider: { height: 1, background: 'rgba(255,255,255,0.1)', margin: '16px auto', maxWidth: 400 },
  footerTitle: { color: 'white', fontWeight: 900, fontSize: 20, marginBottom: 4 },
  footerBy: { color: '#93C5FD', fontSize: 14, marginTop: 4 },
  footerByBold: { color: 'white', fontWeight: 900 },
  footerDisclaimer: { color: '#475569', fontSize: 11, marginTop: 16 },
}

export default function Home() {
  const [result, setResult] = useState(null)
  const handleCalculate = useCallback((val) => {
    setResult(val > 0 ? calculateMBG(val) : null)
  }, [])
  const C = MBG_CONSTANTS

  return (
    <div style={S.page}>
      <BubbleBackground />
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }
        @media(max-width:640px){
          .header-inner { flex-direction: column !important; text-align: center; }
          .header-h1 { font-size: 36px !important; }
          .stats-row { justify-content: center; }
          .char-wrap { display: none; }
        }
      `}</style>

      {/* Hero */}
      <header style={S.header}>
        <div style={S.headerInner} className="header-inner">
          <div>
            <div style={S.badge}>
              <span style={S.dot}></span>
              Program Nasional • Indonesia 🇮🇩
            </div>
            <h1 style={S.h1} className="header-h1">
              Kalkulator
              <span style={S.h1span}>MBG</span>
            </h1>
            <p style={S.desc}>
              Simulasi investasi program <span style={S.descBold}>Makan Bergizi Gratis</span> — hitung
              return, durasi, dan balik modal layaknya investor saham!
            </p>
            <div style={S.statsRow} className="stats-row">
              {[
                { v: '26.362', l: 'Total SPPG' },
                { v: '3.000', l: 'Ompreng/SPPG' },
                { v: 'Rp1,2T', l: 'Anggaran/Hari' },
              ].map(s => (
                <div key={s.l} style={S.statPill}>
                  <div style={S.statPillNum}>{s.v}</div>
                  <div style={S.statPillLabel}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="char-wrap">
            <OmprengCharacter size={200} />
          </div>
        </div>
        <div style={S.wave}>
          <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{display:'block',width:'100%'}}>
            <path d="M0 48 L0 28 Q360 4 720 24 Q1080 44 1440 20 L1440 48 Z" fill="#F0F6FF"/>
          </svg>
        </div>
      </header>

      {/* Main */}
      <main style={S.main}>
        <InputSection onCalculate={handleCalculate} />

        <div style={{ height: 24 }} />

        {result && result.investasi > 0
          ? <ResultsSection result={result} />
          : (
            <div style={S.emptyCard} className="slide-in">
              <OmprengCharacter size={110} />
              <h3 style={S.emptyTitle}>Belum ada simulasi</h3>
              <p style={S.emptyDesc}>
                Masukkan jumlah dana di atas, lalu lihat berapa lama MBG bisa jalan
                dan berapa return investasi kamu!
              </p>
            </div>
          )
        }
      </main>

      {/* Footer */}
      <footer style={S.footer}>
        <OmprengCharacter size={64} />
        <p style={S.footerData}>
          Total SPPG: {(26362).toLocaleString('id-ID')} • Ompreng/SPPG: 3.000 •
          Revenue: Rp1.000/ompreng • Modal: Rp6.000.000/SPPG/hari
        </p>
        <div style={S.footerDivider} />
        <div style={S.footerTitle}>Kalkulator MBG</div>
        <div style={S.footerBy}>
          by <span style={S.footerByBold}>amranskibidi</span> 🍱
        </div>
        <p style={S.footerDisclaimer}>
          Disclaimer: Simulasi ini bersifat edukatif. Angka aktual dapat berbeda sesuai kebijakan pemerintah.
        </p>
      </footer>
    </div>
  )
}
