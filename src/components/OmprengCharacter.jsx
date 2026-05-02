'use client'

export default function OmprengCharacter({ size = 180, className = '' }) {
  return (
    <div className={`ompreng-char ${className}`} style={{ width: size, height: size }}>
      <svg
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
      >
        {/* Plate / Ompreng body */}
        <ellipse cx="90" cy="128" rx="72" ry="18" fill="#CBD5E1" opacity="0.4" />
        
        {/* Tray base */}
        <rect x="22" y="100" width="136" height="52" rx="12" fill="#1E3A8A" />
        <rect x="26" y="104" width="128" height="44" rx="10" fill="#2563EB" />
        
        {/* Food compartments */}
        <rect x="30" y="108" width="74" height="36" rx="8" fill="#EFF6FF" />
        <rect x="108" y="108" width="42" height="16" rx="6" fill="#EFF6FF" />
        <rect x="108" y="128" width="42" height="16" rx="6" fill="#EFF6FF" />
        
        {/* Rice in main compartment */}
        <ellipse cx="67" cy="126" rx="32" ry="10" fill="white" />
        <ellipse cx="60" cy="122" rx="6" ry="4" fill="#F1F5F9" />
        <ellipse cx="72" cy="120" rx="5" ry="3" fill="#F1F5F9" />
        <ellipse cx="67" cy="130" rx="4" ry="3" fill="#F1F5F9" />
        
        {/* Chicken in main compartment */}
        <ellipse cx="55" cy="118" rx="10" ry="7" fill="#F59E0B" />
        <ellipse cx="50" cy="115" rx="6" ry="4" fill="#D97706" />
        <ellipse cx="58" cy="113" rx="4" ry="3" fill="#FBBF24" />
        
        {/* Veggie side compartment */}
        <ellipse cx="129" cy="116" rx="14" ry="6" fill="#10B981" />
        <ellipse cx="125" cy="113" rx="5" ry="3" fill="#059669" />
        <ellipse cx="133" cy="114" rx="4" ry="2.5" fill="#34D399" />
        
        {/* Fruit side compartment */}
        <ellipse cx="129" cy="136" rx="14" ry="6" fill="#F97316" />
        <ellipse cx="124" cy="133" rx="4" ry="3" fill="#EA580C" />
        <ellipse cx="134" cy="134" rx="3" ry="2" fill="#FB923C" />
        
        {/* Tray handle left */}
        <rect x="14" y="108" width="12" height="28" rx="6" fill="#1E3A8A" />
        {/* Tray handle right */}
        <rect x="154" y="108" width="12" height="28" rx="6" fill="#1E3A8A" />
        
        {/* Character face on tray front */}
        {/* Eyes */}
        <circle cx="72" cy="112" r="5" fill="white" />
        <circle cx="88" cy="112" r="5" fill="white" />
        <circle cx="73.5" cy="112" r="3" fill="#0F172A" />
        <circle cx="89.5" cy="112" r="3" fill="#0F172A" />
        {/* Eye shine */}
        <circle cx="74.5" cy="111" r="1" fill="white" />
        <circle cx="90.5" cy="111" r="1" fill="white" />
        
        {/* Blush */}
        <ellipse cx="66" cy="117" rx="6" ry="3" fill="#FCA5A5" opacity="0.6" />
        <ellipse cx="94" cy="117" rx="6" ry="3" fill="#FCA5A5" opacity="0.6" />
        
        {/* Mouth eating / happy */}
        <path d="M75 119 Q80 124 85 119" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" fill="none" className="eating-anim" />
        
        {/* Chopsticks */}
        <line x1="95" y1="70" x2="115" y2="100" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        <line x1="100" y1="68" x2="118" y2="98" stroke="#92400E" strokeWidth="3" strokeLinecap="round" />
        {/* Food on chopstick */}
        <ellipse cx="113" cy="97" rx="5" ry="4" fill="#FBBF24" />
        
        {/* Arms */}
        <path d="M30 118 Q20 110 24 100 Q28 94 35 98" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M150 118 Q160 110 156 100 Q152 94 145 98" stroke="#1E3A8A" strokeWidth="5" strokeLinecap="round" fill="none" />
        
        {/* Steam from food */}
        <path d="M55 100 Q52 90 55 80" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" fill="none" className="steam-1" opacity="0.7" />
        <path d="M68 98 Q65 88 68 78" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" fill="none" className="steam-2" opacity="0.7" />
        <path d="M80 100 Q77 90 80 80" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" fill="none" className="steam-3" opacity="0.7" />

        {/* Stars / sparkles decoration */}
        <g opacity="0.8">
          <path d="M140 70 L142 66 L144 70 L148 72 L144 74 L142 78 L140 74 L136 72 Z" fill="#F59E0B" />
          <path d="M25 75 L26.5 72 L28 75 L31 76.5 L28 78 L26.5 81 L25 78 L22 76.5 Z" fill="#3B82F6" />
          <circle cx="148" cy="92" r="2" fill="#BAE6FD" />
          <circle cx="20" cy="96" r="2" fill="#BAE6FD" />
          <circle cx="155" cy="78" r="1.5" fill="#F59E0B" />
        </g>
        
        {/* Bow tie / ribbon on top */}
        <path d="M82 60 L90 66 L98 60 L90 54 Z" fill="#EF4444" />
        <circle cx="90" cy="60" r="3" fill="#DC2626" />
        
        {/* Head / hat area */}
        <ellipse cx="90" cy="55" rx="22" ry="15" fill="#1E3A8A" />
        <ellipse cx="90" cy="50" rx="18" ry="12" fill="#2563EB" />
        {/* Chef hat */}
        <ellipse cx="90" cy="42" rx="20" ry="6" fill="white" />
        <rect x="76" y="28" width="28" height="16" rx="14" fill="white" />
        <ellipse cx="90" cy="28" rx="14" ry="8" fill="white" />
        {/* Hat band */}
        <rect x="74" y="42" width="32" height="5" rx="2" fill="#E2E8F0" />
      </svg>
    </div>
  )
}
