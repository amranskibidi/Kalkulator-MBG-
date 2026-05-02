// MBG Constants
export const MBG_CONSTANTS = {
  TOTAL_SPPG: 26362,            // Total SPPG di seluruh Indonesia
  OMPRENG_PER_SPPG: 3000,       // Ompreng per SPPG per hari
  REVENUE_PER_OMPRENG: 1000,    // Pendapatan per ompreng (Rp)
  MODAL_PER_SPPG_PER_DAY: 6_000_000,  // Modal per SPPG per hari (Rp)
  TOTAL_MBG_PER_DAY: 1_200_000_000_000, // Total anggaran MBG per hari (Rp 1.2T)
  DAYS_PER_YEAR: 365,
  SCHOOL_DAYS_PER_YEAR: 220,    // Hari sekolah aktif ~220 hari
}

// Revenue calculations per SPPG per day
// 3000 ompreng × Rp1.000 = Rp3.000.000/hari per SPPG
// Modal per SPPG: Rp6.000.000/hari
// Net per SPPG: Rp3.000.000 - Rp6.000.000 = -Rp3.000.000/hari (loss) → covered by govt subsidy

export function formatRupiah(amount) {
  if (amount >= 1_000_000_000_000) {
    return `Rp ${(amount / 1_000_000_000_000).toFixed(2)} T`
  }
  if (amount >= 1_000_000_000) {
    return `Rp ${(amount / 1_000_000_000).toFixed(2)} M`
  }
  if (amount >= 1_000_000) {
    return `Rp ${(amount / 1_000_000).toFixed(2)} Jt`
  }
  return `Rp ${amount.toLocaleString('id-ID')}`
}

export function formatRupiahFull(amount) {
  return `Rp ${Math.round(amount).toLocaleString('id-ID')}`
}

export function formatNumber(num) {
  return num.toLocaleString('id-ID')
}

export function formatPercent(num) {
  return `${num.toFixed(2)}%`
}

export function calculateMBG(investasiInput) {
  const C = MBG_CONSTANTS

  // Berapa banyak SPPG yang bisa dibiayai dengan dana investor
  // Anggap investor menanggung subsidi gap per SPPG
  // Gap per SPPG per hari = modal (6jt) - revenue (3jt) = 3jt → subsidi pemerintah
  // Investor mendapat share dari revenue per SPPG

  // Revenue per SPPG per hari
  const revenuePerSPPGPerDay = C.OMPRENG_PER_SPPG * C.REVENUE_PER_OMPRENG // 3.000.000

  // Modal per SPPG per hari
  const modalPerSPPGPerDay = C.MODAL_PER_SPPG_PER_DAY // 6.000.000

  // Total revenue jika invest ke SPPG (asumsi invest = modal yang dikontribusikan)
  // Berapa SPPG yang bisa disponsori investor dengan investasi mereka (1 tahun)
  const sppgDisponsor = Math.floor(investasiInput / (modalPerSPPGPerDay * C.SCHOOL_DAYS_PER_YEAR))
  const sppgActual = Math.min(sppgDisponsor, C.TOTAL_SPPG)

  // Total ompreng per hari dari SPPG yang disponsori
  const totalOmprengPerDay = sppgActual * C.OMPRENG_PER_SPPG

  // Revenue per hari dari SPPG yang disponsori
  const revenuePerDay = totalOmprengPerDay * C.REVENUE_PER_OMPRENG

  // Total revenue setahun (school days)
  const totalRevenueSetahun = revenuePerDay * C.SCHOOL_DAYS_PER_YEAR

  // Return on Investment
  const roi = investasiInput > 0 ? (totalRevenueSetahun / investasiInput) * 100 : 0

  // Berapa lama balik modal (dalam tahun sekolah)
  const balikModalTahun = roi > 0 ? 100 / roi : Infinity
  const balikModalHari = balikModalTahun * C.SCHOOL_DAYS_PER_YEAR

  // MBG bertahan berapa hari dengan dana tersebut (total per hari seluruh indonesia)
  const mbgBertahanHari = C.TOTAL_MBG_PER_DAY > 0 ? investasiInput / C.TOTAL_MBG_PER_DAY : 0
  const mbgBertahanBulan = mbgBertahanHari / 30
  const mbgBertahanTahun = mbgBertahanHari / 365

  // Andaikan investor = presiden (spend 1M dana ke MBG)
  // Berapa total ompreng yang bisa dibeli
  const totalOmprengBisa = Math.floor(investasiInput / C.REVENUE_PER_OMPRENG)

  // Analogikan dengan saham: jika invest 1M di MBG
  // Dividen per hari = revenue dari SPPG yang disponsori
  // Dividend yield annual
  const dividendYieldAnnual = roi

  // Total nilai SPPG yang dimiliki investor
  const nilaiSPPGdimiliki = sppgActual * modalPerSPPGPerDay * C.SCHOOL_DAYS_PER_YEAR

  // Persentase kepemilikan dari seluruh ekosistem MBG
  const persenKepemilikan = (sppgActual / C.TOTAL_SPPG) * 100

  return {
    // Input echo
    investasi: investasiInput,

    // SPPG metrics
    sppgDisponsor: sppgActual,
    sppgPersenTotal: persenKepemilikan,

    // Ompreng metrics
    totalOmprengPerDay,
    totalOmprengSetahun: totalOmprengPerDay * C.SCHOOL_DAYS_PER_YEAR,
    totalOmprengBisa,

    // Revenue
    revenuePerDay,
    totalRevenueSetahun,

    // ROI saham-like
    roi,
    dividendYieldAnnual,

    // Balik modal
    balikModalTahun,
    balikModalHari,

    // MBG durasi
    mbgBertahanHari,
    mbgBertahanBulan,
    mbgBertahanTahun,

    // Nilai aset
    nilaiSPPGdimiliki,

    // Constants used
    revenuePerSPPGPerDay,
    modalPerSPPGPerDay,
  }
}

export function getInvestmentLevel(investasi) {
  if (investasi >= 1_000_000_000_000) return { label: 'Sultan Negara 👑', color: '#F59E0B', emoji: '👑' }
  if (investasi >= 100_000_000_000) return { label: 'Konglomerat 💎', color: '#8B5CF6', emoji: '💎' }
  if (investasi >= 10_000_000_000) return { label: 'Pengusaha Besar 🚀', color: '#3B82F6', emoji: '🚀' }
  if (investasi >= 1_000_000_000) return { label: 'Investor Presiden 🏛️', color: '#2563EB', emoji: '🏛️' }
  if (investasi >= 100_000_000) return { label: 'Investor Aktif 📈', color: '#10B981', emoji: '📈' }
  if (investasi >= 10_000_000) return { label: 'Investor Pemula 🌱', color: '#6EE7B7', emoji: '🌱' }
  return { label: 'Penabung Setia 🐷', color: '#94A3B8', emoji: '🐷' }
}
