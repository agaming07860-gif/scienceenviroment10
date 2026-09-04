import React, { useState } from 'react';

interface InteractiveDiagramViewerProps {
  svgType: string;
  title: string;
}

export const InteractiveDiagramViewer: React.FC<InteractiveDiagramViewerProps> = ({ svgType, title }) => {
  const [activePart, setActivePart] = useState<string | null>(null);

  // Render dedicated crisp vector SVG based on concept
  if (svgType === 'heart') {
    return (
      <div className="w-full flex flex-col items-center">
        <svg viewBox="0 0 360 260" className="w-full max-w-sm h-auto select-none">
          {/* Background Card */}
          <rect width="360" height="260" rx="6" fill="#111C2D" stroke="#273852" strokeWidth="1" />
          
          {/* Superior & Inferior Vena Cava (Blue) */}
          <path d="M 80 40 L 80 100 L 110 100 L 110 40 Z" fill="#3B82F6" opacity="0.85" />
          <text x="50" y="32" fontSize="10" fontWeight="bold" fill="#1E40AF">Vena Cava (Blue/Deox)</text>
          <line x1="80" y1="35" x2="95" y2="50" stroke="#3B82F6" strokeWidth="1.5" />

          {/* Aorta Arch (Red) */}
          <path d="M 160 30 C 190 20, 240 30, 250 80 L 225 85 C 220 55, 185 45, 160 50 Z" fill="#EF4444" />
          <path d="M 180 32 L 180 18 M 200 28 L 200 16 M 220 32 L 220 20" stroke="#EF4444" strokeWidth="6" strokeLinecap="round" />
          <text x="250" y="24" fontSize="10" fontWeight="bold" fill="#B91C1C">Aorta (Oxygenated)</text>

          {/* Pulmonary Artery (Blue) */}
          <path d="M 140 60 C 140 40, 110 40, 80 70 L 95 85 C 115 65, 130 65, 140 75 Z" fill="#60A5FA" />
          <text x="20" y="80" fontSize="9" fontWeight="bold" fill="#2563EB">Pulmonary Artery</text>

          {/* Heart Chambers Main Body */}
          {/* Right Atrium (Deoxygenated - Blue) */}
          <path
            d="M 80 100 C 70 140, 100 160, 130 160 L 130 100 Z"
            fill={activePart === 'ra' ? '#2563EB' : '#93C5FD'}
            stroke="#1D4ED8"
            strokeWidth="2"
            className="cursor-pointer transition-colors"
            onMouseEnter={() => setActivePart('ra')}
            onMouseLeave={() => setActivePart(null)}
          />
          <text x="90" y="130" fontSize="10" fontWeight="bold" fill="#1E3A8A">RA</text>

          {/* Left Atrium (Oxygenated - Red) */}
          <path
            d="M 230 100 C 240 140, 210 160, 180 160 L 180 100 Z"
            fill={activePart === 'la' ? '#DC2626' : '#FCA5A5'}
            stroke="#B91C1C"
            strokeWidth="2"
            className="cursor-pointer transition-colors"
            onMouseEnter={() => setActivePart('la')}
            onMouseLeave={() => setActivePart(null)}
          />
          <text x="200" y="130" fontSize="10" fontWeight="bold" fill="#7F1D1D">LA</text>

          {/* Right Ventricle */}
          <path
            d="M 100 160 C 110 210, 140 240, 155 240 L 155 160 Z"
            fill={activePart === 'rv' ? '#1D4ED8' : '#60A5FA'}
            stroke="#1E40AF"
            strokeWidth="2"
            className="cursor-pointer transition-colors"
            onMouseEnter={() => setActivePart('rv')}
            onMouseLeave={() => setActivePart(null)}
          />
          <text x="120" y="195" fontSize="10" fontWeight="bold" fill="#1E3A8A">RV</text>

          {/* Left Ventricle (Thick muscular wall) */}
          <path
            d="M 210 160 C 200 220, 165 245, 155 245 L 155 160 Z"
            fill={activePart === 'lv' ? '#B91C1C' : '#F87171'}
            stroke="#991B1B"
            strokeWidth="3"
            className="cursor-pointer transition-colors"
            onMouseEnter={() => setActivePart('lv')}
            onMouseLeave={() => setActivePart(null)}
          />
          <text x="175" y="195" fontSize="10" fontWeight="bold" fill="#7F1D1D">LV (Thick)</text>

          {/* Septum */}
          <line x1="155" y1="90" x2="155" y2="245" stroke="#94A3B8" strokeWidth="4" strokeDasharray="2 2" />
          <text x="110" y="255" fontSize="9" fontWeight="bold" fill="#94A3B8">Interventricular Septum</text>

          {/* Pulmonary Veins (Red) */}
          <rect x="235" y="70" width="40" height="15" rx="3" fill="#EF4444" />
          <text x="240" y="82" fontSize="9" fontWeight="bold" fill="#111C2D">Pulm. Veins</text>
        </svg>
        <div className="text-[11px] text-slate-400 mt-1 font-medium text-center">
          💡 <span className="font-semibold text-[#F8FAFC]">Exam Note:</span> Left Ventricle (LV) has the thickest muscular wall to pump blood to entire systemic circulation.
        </div>
      </div>
    );
  }

  if (svgType === 'nephron') {
    return (
      <div className="w-full flex flex-col items-center">
        <svg viewBox="0 0 360 240" className="w-full max-w-sm h-auto select-none">
          <rect width="360" height="240" rx="6" fill="#111C2D" stroke="#273852" strokeWidth="1" />
          
          {/* Glomerulus knot & Bowman's Capsule */}
          <circle cx="80" cy="70" r="30" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <circle cx="80" cy="70" r="18" fill="#F87171" opacity="0.8" />
          <text x="40" y="30" fontSize="10" fontWeight="bold" fill="#B45309">Bowman's Capsule</text>
          <text x="48" y="74" fontSize="9" fontWeight="bold" fill="#111C2D">Glomerulus</text>

          {/* Afferent & Efferent Arteriole */}
          <path d="M 40 55 L 70 65 M 40 85 L 70 75" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <text x="10" y="60" fontSize="8" fill="#DC2626" fontWeight="bold">Renal Ariole</text>

          {/* PCT (Proximal Convoluted Tubule) */}
          <path d="M 110 70 C 130 50, 150 90, 160 70" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <text x="120" y="45" fontSize="9" fontWeight="bold" fill="#B45309">PCT (Reabsorption)</text>

          {/* Loop of Henle (U-turn) */}
          <path d="M 160 70 L 160 180 C 160 210, 200 210, 200 180 L 200 70" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <text x="140" y="225" fontSize="9" fontWeight="bold" fill="#B45309">Loop of Henle</text>

          {/* DCT (Distal Convoluted Tubule) */}
          <path d="M 200 70 C 210 50, 240 90, 260 70" fill="none" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
          <text x="210" y="45" fontSize="9" fontWeight="bold" fill="#B45309">DCT</text>

          {/* Collecting Duct (Straight vertical tube) */}
          <path d="M 260 30 L 260 210" fill="none" stroke="#10B981" strokeWidth="10" strokeLinecap="round" />
          <text x="275" y="110" fontSize="10" fontWeight="bold" fill="#047857">Collecting Duct</text>
          <text x="275" y="125" fontSize="8" fill="#065F46">→ to Ureter</text>

          {/* Blood Capillary Network Wrap */}
          <path d="M 90 75 Q 150 140 180 180" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
        <div className="text-[11px] text-slate-400 mt-1 font-medium text-center">
          💡 <span className="font-semibold text-[#F8FAFC]">Exam Note:</span> Glucose, amino acids, and major water are reabsorbed in the PCT capillaries.
        </div>
      </div>
    );
  }

  if (svgType === 'prism') {
    return (
      <div className="w-full flex flex-col items-center">
        <svg viewBox="0 0 360 220" className="w-full max-w-sm h-auto select-none">
          <rect width="360" height="220" rx="6" fill="#1C1A17" />

          {/* Glass Prism Triangle */}
          <polygon points="170,30 80,180 260,180" fill="#292524" stroke="#78716C" strokeWidth="2" opacity="0.9" />
          <text x="155" y="25" fontSize="11" fontWeight="bold" fill="#090E17">A (Angle of Prism)</text>

          {/* Incident White Light Ray */}
          <line x1="20" y1="130" x2="115" y2="120" stroke="#111C2D" strokeWidth="3" />
          <text x="20" y="115" fontSize="10" fontWeight="bold" fill="#111C2D">White Light</text>

          {/* Dispersion Spectrum Rays inside & emerging */}
          {/* Red (Least Deviated) */}
          <line x1="115" y1="120" x2="200" y2="125" stroke="#EF4444" strokeWidth="2" />
          <line x1="200" y1="125" x2="330" y2="110" stroke="#EF4444" strokeWidth="2.5" />
          <text x="335" y="114" fontSize="10" fontWeight="bold" fill="#EF4444">R (Least deviated)</text>

          {/* Orange & Yellow */}
          <line x1="115" y1="120" x2="200" y2="132" stroke="#F59E0B" strokeWidth="1.5" />
          <line x1="200" y1="132" x2="330" y2="125" stroke="#F59E0B" strokeWidth="2" />

          {/* Green */}
          <line x1="115" y1="120" x2="200" y2="138" stroke="#10B981" strokeWidth="1.5" />
          <line x1="200" y1="138" x2="330" y2="140" stroke="#10B981" strokeWidth="2" />

          {/* Blue */}
          <line x1="115" y1="120" x2="200" y2="144" stroke="#3B82F6" strokeWidth="1.5" />
          <line x1="200" y1="144" x2="330" y2="155" stroke="#3B82F6" strokeWidth="2" />

          {/* Violet (Most Deviated) */}
          <line x1="115" y1="120" x2="200" y2="152" stroke="#8B5CF6" strokeWidth="2" />
          <line x1="200" y1="152" x2="330" y2="175" stroke="#8B5CF6" strokeWidth="2.5" />
          <text x="335" y="179" fontSize="10" fontWeight="bold" fill="#A78BFA">V (Most deviated)</text>

          {/* Spectrum Label */}
          <text x="310" y="80" fontSize="11" fontWeight="bold" fill="#FBBF24">VIBGYOR</text>
        </svg>
        <div className="text-[11px] text-slate-400 mt-1 font-medium text-center">
          💡 <span className="font-semibold text-[#F8FAFC]">Prism Rule:</span> Red light has longest wavelength and travels fastest in glass → bends least. Violet bends most.
        </div>
      </div>
    );
  }

  if (svgType === 'circuit') {
    return (
      <div className="w-full flex flex-col items-center">
        <svg viewBox="0 0 360 200" className="w-full max-w-sm h-auto select-none">
          <rect width="360" height="200" rx="6" fill="#111C2D" stroke="#273852" strokeWidth="1" />

          {/* Main Circuit Wires */}
          <rect x="40" y="40" width="280" height="120" fill="none" stroke="#334155" strokeWidth="3" rx="8" />

          {/* Battery / Cell */}
          <g transform="translate(140, 160)">
            <line x1="0" y1="-15" x2="0" y2="15" stroke="#000" strokeWidth="4" />
            <line x1="10" y1="-8" x2="10" y2="8" stroke="#000" strokeWidth="2" />
            <line x1="20" y1="-15" x2="20" y2="15" stroke="#000" strokeWidth="4" />
            <line x1="30" y1="-8" x2="30" y2="8" stroke="#000" strokeWidth="2" />
            <text x="-15" y="5" fontSize="11" fontWeight="bold" fill="#DC2626">+</text>
            <text x="38" y="5" fontSize="11" fontWeight="bold" fill="#2563EB">-</text>
            <text x="5" y="30" fontSize="9" fontWeight="bold" fill="#94A3B8">Battery (V)</text>
          </g>

          {/* Resistor R (Top) */}
          <path d="M 140 40 L 150 30 L 160 50 L 170 30 L 180 50 L 190 30 L 200 50 L 210 40" fill="none" stroke="#2563EB" strokeWidth="3" />
          <text x="165" y="24" fontSize="10" fontWeight="bold" fill="#1D4ED8">Resistor R</text>

          {/* Voltmeter (Parallel to Resistor) */}
          <path d="M 130 40 L 130 10 L 220 10 L 220 40" fill="none" stroke="#DC2626" strokeWidth="2" />
          <circle cx="175" cy="10" r="12" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="171" y="14" fontSize="10" fontWeight="bold" fill="#B91C1C">V</text>
          <text x="228" y="14" fontSize="8" fontWeight="bold" fill="#DC2626">(Parallel)</text>

          {/* Ammeter (Series on right) */}
          <circle cx="320" cy="100" r="14" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
          <text x="315" y="104" fontSize="11" fontWeight="bold" fill="#1E40AF">A</text>
          <text x="260" y="104" fontSize="8" fontWeight="bold" fill="#2563EB">(Series)</text>

          {/* Key / Switch */}
          <g transform="translate(60, 160)">
            <circle cx="0" cy="0" r="3" fill="#000" />
            <circle cx="20" cy="0" r="3" fill="#000" />
            <circle cx="10" cy="0" r="2" fill="#10B981" />
            <text x="-5" y="20" fontSize="9" fontWeight="bold" fill="#94A3B8">Plug Key (K)</text>
          </g>

          {/* Rheostat (Variable resistor) */}
          <g transform="translate(40, 90)">
            <rect x="-10" y="-8" width="20" height="16" fill="#19263E" stroke="#273852" strokeWidth="1.5" />
            <line x1="-15" y1="12" x2="15" y2="-12" stroke="#D97706" strokeWidth="2" />
            <text x="-15" y="30" fontSize="9" fontWeight="bold" fill="#D97706">Rheostat (Rh)</text>
          </g>
        </svg>
        <div className="text-[11px] text-slate-400 mt-1 font-medium text-center">
          💡 <span className="font-semibold text-[#F8FAFC]">Golden Rule:</span> Ammeter connects in Series; Voltmeter connects in Parallel across resistor.
        </div>
      </div>
    );
  }

  // Fallback generic schematic
  return (
    <div className="w-full p-6 bg-[#19263E] border border-[#273852] rounded-none flex flex-col items-center justify-center text-center">
      <span className="text-3xl mb-2">🔬</span>
      <p className="text-xs font-bold text-[#F8FAFC]">{title}</p>
      <p className="text-[11px] text-slate-400 mt-1">High-definition NCERT Class 10 vector illustration</p>
    </div>
  );
};
