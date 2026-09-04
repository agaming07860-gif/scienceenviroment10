export const additionalDiagrams = [
  // Ch 1: Activity 1.9 Displacement Reaction
  {
    filename: 'chem_act_1_9_displacement_iron_copper.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 1: Chemical Reactions & Equations',
    title: 'Activity 1.9: Displacement Reaction (Iron Nails in CuSO4)',
    subtitle: 'Reactivity Series',
    examTip: 'Fe is more reactive than Cu, displacing it: Fe(s) + CuSO4(aq) [Blue] → FeSO4(aq) [Pale Green] + Cu(s) [Brown deposit on nails].',
    content: `
      <!-- Stand and Test Tube A (Reaction) -->
      <rect x="150" y="80" width="8" height="380" fill="#64748B"/>
      <rect x="100" y="460" width="120" height="15" fill="#334155"/>
      <rect x="158" y="180" width="60" height="10" fill="#475569"/>

      <rect x="210" y="120" width="55" height="280" rx="25" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <rect x="212" y="220" width="51" height="175" fill="#10B981" opacity="0.4"/>
      <!-- Iron nail inside with brown coating -->
      <polygon points="232,180 242,180 242,340 237,355 232,340" fill="#78350F" stroke="#B45309" stroke-width="2"/>
      <text x="280" y="240" fill="#34D399" font-family="sans-serif" font-size="14" font-weight="bold">FeSO4 Solution (Pale Green)</text>
      <text x="280" y="320" fill="#F59E0B" font-family="sans-serif" font-size="14" font-weight="bold">Iron Nail with Reddish-Brown Copper Coat</text>
      <line x1="245" y1="315" x2="275" y2="315" stroke="#F59E0B"/>

      <!-- Thread holding nail -->
      <line x1="237" y1="80" x2="237" y2="180" stroke="#E2E8F0" stroke-width="1.5" stroke-dasharray="2 2"/>
      <text x="250" y="100" fill="#E2E8F0" font-family="sans-serif" font-size="13">Thread</text>

      <!-- Comparison Test Tube B (Original CuSO4) -->
      <rect x="520" y="120" width="55" height="280" rx="25" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <rect x="522" y="220" width="51" height="175" fill="#2563EB" opacity="0.6"/>
      <text x="590" y="260" fill="#60A5FA" font-family="sans-serif" font-size="15" font-weight="bold">Original CuSO4 Solution</text>
      <text x="590" y="285" fill="#93C5FD" font-family="sans-serif" font-size="13">(Intense Blue Color)</text>

      <!-- Unused Clean Iron Nail for comparison -->
      <g transform="translate(620, 360)">
        <polygon points="0,0 10,0 10,90 5,100 0,90" fill="#94A3B8" stroke="#475569" stroke-width="1.5" transform="rotate(45)"/>
        <text x="60" y="30" fill="#CBD5E1" font-family="sans-serif" font-size="14" font-weight="bold">Clean Iron Nail (Silvery Grey)</text>
      </g>
    `
  },

  // Ch 2: Activity 2.8 Acid Solution Conducting Electricity
  {
    filename: 'chem_act_2_8_acid_conductivity.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 2: Acids, Bases and Salts',
    title: 'Activity 2.8: Acid Solution Conducts Electricity (H+ Ions)',
    subtitle: 'Ionic Conduction',
    examTip: 'Acids dissociate into H+(aq) ions in water which carry electric current causing the bulb to GLOW. Glucose and alcohol do NOT produce ions → bulb does NOT glow.',
    content: `
      <!-- Beaker -->
      <rect x="280" y="140" width="280" height="280" rx="12" fill="#1E293B" stroke="#94A3B8" stroke-width="3"/>
      <!-- Acid solution level -->
      <rect x="285" y="220" width="270" height="195" fill="#0284C7" opacity="0.3"/>
      <text x="140" y="270" fill="#38BDF8" font-family="sans-serif" font-size="14" font-weight="bold">Dilute HCl Solution</text>
      <line x1="270" y1="265" x2="300" y2="265" stroke="#38BDF8"/>

      <!-- Rubber Cork & Iron Nails -->
      <rect x="370" y="380" width="100" height="30" fill="#0F172A" stroke="#475569" stroke-width="2"/>
      <rect x="390" y="300" width="8" height="90" fill="#94A3B8"/>
      <rect x="440" y="300" width="8" height="90" fill="#94A3B8"/>
      <text x="360" y="445" fill="#CBD5E1" font-family="sans-serif" font-size="13" font-weight="bold">Two Iron Nails on Rubber Cork</text>

      <!-- Circuit Wires -->
      <path d="M 394 390 L 394 480 L 160 480 L 160 80 L 480 80" fill="none" stroke="#F87171" stroke-width="3"/>
      <path d="M 444 390 L 444 480 L 680 480 L 680 80 L 560 80" fill="none" stroke="#60A5FA" stroke-width="3"/>

      <!-- 6V Battery -->
      <g transform="translate(480, 80)">
        <line x1="15" y1="-15" x2="15" y2="15" stroke="#F87171" stroke-width="4"/>
        <line x1="30" y1="-8" x2="30" y2="8" stroke="#60A5FA" stroke-width="2"/>
        <line x1="45" y1="-15" x2="45" y2="15" stroke="#F87171" stroke-width="4"/>
        <line x1="60" y1="-8" x2="60" y2="8" stroke="#60A5FA" stroke-width="2"/>
        <text x="35" y="-22" fill="#FCD34D" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">6V Battery</text>
      </g>

      <!-- Glowing Bulb -->
      <g transform="translate(160, 240)">
        <circle cx="0" cy="0" r="22" fill="#FEF08A" stroke="#F59E0B" stroke-width="2"/>
        <!-- Glow rays -->
        <line x1="-32" y1="0" x2="-24" y2="0" stroke="#FBBF24" stroke-width="2.5"/>
        <line x1="24" y1="0" x2="32" y2="0" stroke="#FBBF24" stroke-width="2.5"/>
        <line x1="0" y1="-32" x2="0" y2="-24" stroke="#FBBF24" stroke-width="2.5"/>
        <line x1="0" y1="24" x2="0" y2="32" stroke="#FBBF24" stroke-width="2.5"/>
        <text x="-120" y="5" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">Bulb GLOWS (H+ ions)</text>
      </g>

      <!-- Plug Key -->
      <g transform="translate(680, 240)">
        <circle cx="0" cy="-10" r="4" fill="#10B981"/>
        <circle cx="0" cy="10" r="4" fill="#10B981"/>
        <circle cx="0" cy="0" r="2.5" fill="#10B981"/>
        <text x="15" y="5" fill="#10B981" font-family="sans-serif" font-size="13" font-weight="bold">Switch ON</text>
      </g>
    `
  },

  // Ch 3: Electrolytic Refining of Copper
  {
    filename: 'chem_electrolytic_refining_copper.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 3: Metals and Non-metals',
    title: 'Electrolytic Refining of Impure Copper',
    subtitle: 'Metallurgy & Purification',
    examTip: 'Anode (+): Thick block of Impure Cu. Cathode (-): Thin strip of Pure Cu. Electrolyte: Acidified CuSO4. Insoluble impurities settle as "Anode Mud".',
    content: `
      <!-- Electrolytic Tank -->
      <rect x="220" y="100" width="460" height="340" rx="12" fill="#1E293B" stroke="#3B82F6" stroke-width="3"/>
      <rect x="225" y="180" width="450" height="255" fill="#1D4ED8" opacity="0.3"/>
      <text x="80" y="240" fill="#60A5FA" font-family="sans-serif" font-size="14" font-weight="bold">Acidified CuSO4 Solution</text>
      <text x="80" y="260" fill="#94A3B8" font-family="sans-serif" font-size="12">(Electrolyte)</text>
      <line x1="210" y1="240" x2="240" y2="240" stroke="#60A5FA"/>

      <!-- Anode (Thick Impure Copper Block) -->
      <rect x="300" y="140" width="45" height="260" rx="4" fill="#B45309" stroke="#F59E0B" stroke-width="2"/>
      <text x="322" y="80" fill="#F87171" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">ANODE (+)</text>
      <text x="322" y="100" fill="#FCD34D" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Thick Impure Cu</text>
      <line x1="322" y1="105" x2="322" y2="135" stroke="#F87171" stroke-width="2"/>

      <!-- Cathode (Thin Pure Copper Strip) -->
      <rect x="520" y="140" width="16" height="260" rx="2" fill="#F59E0B" stroke="#FDE68A" stroke-width="2"/>
      <text x="528" y="80" fill="#38BDF8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">CATHODE (-)</text>
      <text x="528" y="100" fill="#93C5FD" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Thin Pure Cu</text>
      <line x1="528" y1="105" x2="528" y2="135" stroke="#38BDF8" stroke-width="2"/>

      <!-- Cu2+ ions moving from Anode to Cathode -->
      <g transform="translate(410, 240)">
        <circle cx="0" cy="0" r="14" fill="#3B82F6"/>
        <text x="0" y="5" fill="#FFFFFF" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">Cu²⁺</text>
        <path d="M 20 0 L 60 0" stroke="#60A5FA" stroke-width="2.5" marker-end="url(#arrow)"/>
        <polygon points="55,-4 65,0 55,4" fill="#60A5FA"/>
      </g>

      <!-- Anode Mud settling at the bottom below Anode -->
      <ellipse cx="322" cy="425" rx="30" ry="10" fill="#475569" stroke="#334155"/>
      <text x="140" y="430" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="bold">Anode Mud</text>
      <text x="140" y="448" fill="#64748B" font-family="sans-serif" font-size="12">(Insoluble Au, Ag impurities)</text>
      <line x1="280" y1="428" x2="305" y2="428" stroke="#94A3B8"/>

      <!-- Circuit connection on top -->
      <path d="M 322 140 L 322 50 L 400 50" fill="none" stroke="#F87171" stroke-width="3"/>
      <path d="M 528 140 L 528 50 L 450 50" fill="none" stroke="#38BDF8" stroke-width="3"/>
      <!-- Battery -->
      <g transform="translate(410, 50)">
        <line x1="0" y1="-12" x2="0" y2="12" stroke="#F87171" stroke-width="4"/>
        <line x1="15" y1="-7" x2="15" y2="7" stroke="#38BDF8" stroke-width="2"/>
        <text x="-15" y="5" fill="#F87171" font-family="sans-serif" font-size="13" font-weight="bold">+</text>
        <text x="25" y="5" fill="#38BDF8" font-family="sans-serif" font-size="13" font-weight="bold">-</text>
      </g>
    `
  },

  // Ch 3: Conditions for Rusting of Iron (Three Test Tubes)
  {
    filename: 'chem_conditions_for_rusting_iron.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 3: Metals and Non-metals',
    title: 'Testing Conditions Necessary for Rusting of Iron',
    subtitle: 'Corrosion Study',
    examTip: 'Both AIR (O2) and WATER (Moisture) are simultaneously essential for rusting. In Tube B (no air) and Tube C (dry air), nails do NOT rust.',
    content: `
      <!-- Tube A: Air + Water (RUSTS) -->
      <g transform="translate(160, 100)">
        <rect x="0" y="0" width="60" height="280" rx="25" fill="#1E293B" stroke="#EF4444" stroke-width="3"/>
        <rect x="2" y="140" width="56" height="135" fill="#3B82F6" opacity="0.4"/>
        <polygon points="25,180 35,180 35,260 30,270 25,260" fill="#78350F" stroke="#B45309" stroke-width="2"/>
        <text x="30" y="315" fill="#EF4444" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">TUBE A</text>
        <text x="30" y="335" fill="#FCA5A5" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Air + Water</text>
        <rect x="-10" y="350" width="80" height="30" rx="4" fill="#991B1B"/>
        <text x="30" y="370" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">RUSTS ★</text>
      </g>

      <!-- Tube B: Boiled Water + Oil Layer (NO AIR) -->
      <g transform="translate(420, 100)">
        <rect x="0" y="0" width="60" height="280" rx="25" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
        <rect x="2" y="140" width="56" height="135" fill="#3B82F6" opacity="0.3"/>
        <!-- Oil Layer preventing air -->
        <rect x="2" y="130" width="56" height="15" fill="#F59E0B" opacity="0.9"/>
        <polygon points="25,180 35,180 35,260 30,270 25,260" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
        <text x="30" y="315" fill="#CBD5E1" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">TUBE B</text>
        <text x="30" y="335" fill="#94A3B8" font-family="sans-serif" font-size="13" text-anchor="middle">Boiled Water + Oil</text>
        <text x="30" y="370" fill="#10B981" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">NO RUST</text>
        <text x="75" y="140" fill="#FCD34D" font-family="sans-serif" font-size="12">← Layer of Oil (No Air)</text>
      </g>

      <!-- Tube C: Dry Air + Anhydrous CaCl2 (NO MOISTURE) -->
      <g transform="translate(680, 100)">
        <rect x="0" y="0" width="60" height="280" rx="25" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
        <!-- Rubber stopper -->
        <rect x="5" y="-5" width="50" height="20" fill="#0F172A"/>
        <!-- Anhydrous CaCl2 pellets at bottom -->
        <circle cx="20" cy="255" r="8" fill="#F8FAFC"/>
        <circle cx="35" cy="255" r="7" fill="#F8FAFC"/>
        <circle cx="28" cy="245" r="6" fill="#E2E8F0"/>
        <polygon points="25,140 35,140 35,220 30,230 25,220" fill="#94A3B8" stroke="#475569" stroke-width="1.5"/>
        <text x="30" y="315" fill="#CBD5E1" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">TUBE C</text>
        <text x="30" y="335" fill="#94A3B8" font-family="sans-serif" font-size="13" text-anchor="middle">Dry Air (CaCl2)</text>
        <text x="30" y="370" fill="#10B981" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">NO RUST</text>
        <text x="-125" y="255" fill="#E2E8F0" font-family="sans-serif" font-size="12">Anhydrous CaCl2 (Drying Agent) →</text>
      </g>
    `
  },

  // Ch 4: Soap Micelle Structure & Cleansing Action
  {
    filename: 'chem_soap_micelle_structure.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 4: Carbon and Its Compounds',
    title: 'Structure of a Soap Micelle & Cleansing Action',
    subtitle: 'Surface Chemistry',
    examTip: 'Soap molecule has two ends: Hydrophobic hydrocarbon tail (dissolves in oily dirt) and Hydrophilic ionic head (-COO⁻Na⁺, faces outwards into water).',
    content: `
      <!-- Central Oily Dirt Droplet -->
      <circle cx="450" cy="240" r="70" fill="#78350F" stroke="#D97706" stroke-width="3"/>
      <text x="450" y="240" fill="#FEF3C7" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Oily / Greasy</text>
      <text x="450" y="260" fill="#FEF3C7" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Dirt Droplet</text>

      <!-- Surrounding Soap Molecules in radial micelle circle -->
      <!-- Molecule 1 Top -->
      <path d="M 450 170 L 450 90" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="450" cy="80" r="14" fill="#3B82F6" stroke="#60A5FA" stroke-width="2"/>
      <text x="450" y="85" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Na⁺</text>

      <!-- Molecule 2 Bottom -->
      <path d="M 450 310 L 450 390" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="450" cy="400" r="14" fill="#3B82F6" stroke="#60A5FA" stroke-width="2"/>
      <text x="450" y="405" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Na⁺</text>

      <!-- Molecule 3 Left -->
      <path d="M 380 240 L 300 240" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="290" cy="240" r="14" fill="#3B82F6" stroke="#60A5FA" stroke-width="2"/>
      <text x="290" y="245" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Na⁺</text>

      <!-- Molecule 4 Right -->
      <path d="M 520 240 L 600 240" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="610" cy="240" r="14" fill="#3B82F6" stroke="#60A5FA" stroke-width="2"/>
      <text x="610" y="245" fill="#FFFFFF" font-family="sans-serif" font-size="10" font-weight="bold" text-anchor="middle">Na⁺</text>

      <!-- Diagonals -->
      <path d="M 400 190 L 340 130" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="330" cy="120" r="14" fill="#3B82F6"/>
      <path d="M 500 190 L 560 130" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="570" cy="120" r="14" fill="#3B82F6"/>
      <path d="M 400 290 L 340 350" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="330" cy="360" r="14" fill="#3B82F6"/>
      <path d="M 500 290 L 560 350" stroke="#F59E0B" stroke-width="5" stroke-dasharray="8 4"/>
      <circle cx="570" cy="360" r="14" fill="#3B82F6"/>

      <!-- Annotations -->
      <text x="80" y="80" fill="#38BDF8" font-family="sans-serif" font-size="15" font-weight="bold">Hydrophilic End (Polar Ionic Head)</text>
      <text x="80" y="100" fill="#93C5FD" font-family="sans-serif" font-size="13">Interacts with Water</text>
      <line x1="280" y1="85" x2="320" y2="110" stroke="#38BDF8"/>

      <text x="700" y="340" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">Hydrophobic End (Hydrocarbon Tail)</text>
      <text x="700" y="360" fill="#CBD5E1" font-family="sans-serif" font-size="13">Dissolves in Oil / Grease</text>
      <line x1="690" y1="345" x2="550" y2="330" stroke="#FCD34D"/>
    `
  },

  // Ch 5: Stomata (Open and Closed Guard Cells)
  {
    filename: 'bio_stomata_open_closed.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 5: Life Processes',
    title: 'Structure of Stomata: Open vs Closed Pore',
    subtitle: 'Plant Respiration & Transpiration',
    examTip: 'Guard cells swell when water flows into them causing the stomatal pore to OPEN. When they lose water and shrink, the pore CLOSES.',
    content: `
      <!-- OPEN STOMATA (LEFT) -->
      <g transform="translate(180, 60)">
        <rect x="-80" y="-20" width="280" height="340" rx="15" fill="#111C2D" stroke="#273852" stroke-width="2"/>
        <text x="60" y="15" fill="#34D399" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">OPEN STOMATA</text>

        <!-- Kidney shaped Guard cells -->
        <path d="M 40 70 C 10 100, 10 180, 40 210 C 60 180, 60 100, 40 70 Z" fill="#10B981" stroke="#047857" stroke-width="3"/>
        <path d="M 80 70 C 110 100, 110 180, 80 210 C 60 180, 60 100, 80 70 Z" fill="#10B981" stroke="#047857" stroke-width="3"/>
        <!-- Stomatal pore opening -->
        <ellipse cx="60" cy="140" rx="14" ry="40" fill="#090E17" stroke="#F59E0B" stroke-width="2"/>

        <!-- Chloroplasts & Nuclei inside guard cells -->
        <circle cx="30" cy="140" r="5" fill="#047857"/>
        <circle cx="32" cy="110" r="4" fill="#047857"/>
        <circle cx="32" cy="170" r="4" fill="#047857"/>
        <circle cx="90" cy="140" r="5" fill="#047857"/>
        <circle cx="88" cy="110" r="4" fill="#047857"/>
        <circle cx="88" cy="170" r="4" fill="#047857"/>

        <text x="60" y="255" fill="#FCD34D" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Pore Open (Turgid Cells)</text>
        <text x="60" y="275" fill="#CBD5E1" font-family="sans-serif" font-size="12" text-anchor="middle">CO2 Inflow &amp; Transpiration</text>
      </g>

      <!-- CLOSED STOMATA (RIGHT) -->
      <g transform="translate(560, 60)">
        <rect x="-80" y="-20" width="280" height="340" rx="15" fill="#111C2D" stroke="#273852" stroke-width="2"/>
        <text x="60" y="15" fill="#F87171" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">CLOSED STOMATA</text>

        <!-- Guard cells collapsed together -->
        <path d="M 50 70 C 20 100, 20 180, 50 210 C 58 180, 58 100, 50 70 Z" fill="#059669" stroke="#047857" stroke-width="3"/>
        <path d="M 70 70 C 100 100, 100 180, 70 210 C 62 180, 62 100, 70 70 Z" fill="#059669" stroke="#047857" stroke-width="3"/>
        <line x1="60" y1="80" x2="60" y2="200" stroke="#0F172A" stroke-width="4"/>

        <!-- Chloroplasts -->
        <circle cx="40" cy="140" r="5" fill="#047857"/>
        <circle cx="80" cy="140" r="5" fill="#047857"/>

        <text x="60" y="255" fill="#F87171" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Pore Closed (Flaccid Cells)</text>
        <text x="60" y="275" fill="#CBD5E1" font-family="sans-serif" font-size="12" text-anchor="middle">Prevents Excessive Water Loss</text>
      </g>
    `
  },

  // Ch 7: Longitudinal Section of a Flower
  {
    filename: 'bio_flower_longitudinal_section.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 7: How Do Organisms Reproduce?',
    title: 'Longitudinal Section (L.S.) of a Flower',
    subtitle: 'Plant Reproduction',
    examTip: 'Carpel/Pistil (Female): Stigma + Style + Ovary (contains ovule). Stamen (Male): Anther (pollen) + Filament.',
    content: `
      <!-- Thalamus & Pedicel -->
      <rect x="425" y="380" width="30" height="90" fill="#15803D" rx="4"/>
      <ellipse cx="440" cy="380" rx="60" ry="25" fill="#16A34A"/>
      <text x="440" y="490" fill="#86EFAC" font-family="sans-serif" font-size="14" text-anchor="middle">Thalamus &amp; Pedicel</text>

      <!-- Petals (Corolla) -->
      <path d="M 380 370 C 260 300, 200 140, 320 100 C 370 140, 390 260, 420 360 Z" fill="#EC4899" opacity="0.8"/>
      <path d="M 500 370 C 620 300, 680 140, 560 100 C 510 140, 490 260, 460 360 Z" fill="#EC4899" opacity="0.8"/>
      <text x="180" y="120" fill="#F472B6" font-family="sans-serif" font-size="16" font-weight="bold">Petal (Corolla)</text>

      <!-- Sepals (Calyx - Green) -->
      <path d="M 380 370 C 300 350, 280 400, 240 370 C 300 420, 370 390, 390 380 Z" fill="#15803D"/>
      <path d="M 500 370 C 580 350, 600 400, 640 370 C 580 420, 510 390, 490 380 Z" fill="#15803D"/>
      <text x="170" y="390" fill="#4ADE80" font-family="sans-serif" font-size="14" font-weight="bold">Sepal (Calyx)</text>

      <!-- Female Carpel / Pistil (Center) -->
      <!-- Ovary at base -->
      <ellipse cx="440" cy="330" rx="45" ry="50" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
      <!-- Ovule inside -->
      <circle cx="440" cy="330" r="20" fill="#FEF08A" stroke="#EAB308" stroke-width="2"/>
      <text x="440" y="335" fill="#854D0E" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">Ovule</text>
      <!-- Style neck -->
      <rect x="432" y="140" width="16" height="150" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>
      <!-- Stigma head -->
      <ellipse cx="440" cy="135" rx="25" ry="12" fill="#EAB308" stroke="#A16207" stroke-width="2"/>

      <text x="440" y="80" fill="#FCD34D" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Stigma (Sticky)</text>
      <line x1="440" y1="90" x2="440" y2="120" stroke="#FCD34D" stroke-width="2"/>

      <text x="530" y="210" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">Style</text>
      <line x1="520" y1="205" x2="455" y2="205" stroke="#FCD34D"/>

      <text x="530" y="335" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">Ovary (Swollen base)</text>
      <line x1="520" y1="330" x2="490" y2="330" stroke="#FCD34D"/>

      <!-- Male Stamen: Anther + Filament -->
      <path d="M 400 360 C 350 280, 320 200, 330 160" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <ellipse cx="330" cy="155" rx="14" ry="8" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
      <text x="250" y="160" fill="#FBBF24" font-family="sans-serif" font-size="14" font-weight="bold">Anther (Pollen)</text>

      <path d="M 480 360 C 530 280, 560 200, 550 160" fill="none" stroke="#F59E0B" stroke-width="3"/>
      <ellipse cx="550" cy="155" rx="14" ry="8" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
      <text x="575" y="160" fill="#FBBF24" font-family="sans-serif" font-size="14" font-weight="bold">Filament</text>
    `
  },

  // Ch 8: Sex Determination in Human Beings
  {
    filename: 'bio_sex_determination_human.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 8: Heredity',
    title: 'Sex Determination Mechanism in Human Beings',
    subtitle: 'Genetics & Inheritance',
    examTip: 'Father determines the sex of the child! Sperm carries either X or Y chromosome (50-50%). Egg always carries an X chromosome.',
    content: `
      <!-- Parents -->
      <g transform="translate(180, 60)">
        <rect x="0" y="0" width="180" height="90" rx="10" fill="#1E293B" stroke="#3B82F6" stroke-width="2"/>
        <text x="90" y="30" fill="#60A5FA" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">FATHER (Male)</text>
        <text x="90" y="65" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="900" text-anchor="middle">XY</text>
      </g>

      <g transform="translate(520, 60)">
        <rect x="0" y="0" width="180" height="90" rx="10" fill="#1E293B" stroke="#EC4899" stroke-width="2"/>
        <text x="90" y="30" fill="#F472B6" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">MOTHER (Female)</text>
        <text x="90" y="65" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="900" text-anchor="middle">XX</text>
      </g>

      <!-- Gametes -->
      <text x="80" y="210" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="bold">GAMETES:</text>

      <circle cx="210" cy="205" r="28" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
      <text x="210" y="213" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">X</text>

      <circle cx="310" cy="205" r="28" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
      <text x="310" y="213" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">Y</text>

      <circle cx="560" cy="205" r="28" fill="#831843" stroke="#EC4899" stroke-width="2"/>
      <text x="560" y="213" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">X</text>

      <circle cx="660" cy="205" r="28" fill="#831843" stroke="#EC4899" stroke-width="2"/>
      <text x="660" y="213" fill="#FFFFFF" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">X</text>

      <!-- Punnett Cross Lines & Offspring Boxes -->
      <!-- Child 1: XX (Girl) -->
      <g transform="translate(100, 340)">
        <rect x="0" y="0" width="160" height="90" rx="8" fill="#831843" stroke="#EC4899" stroke-width="2"/>
        <text x="80" y="35" fill="#FFFFFF" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">XX</text>
        <text x="80" y="65" fill="#F472B6" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">FEMALE (Girl)</text>
      </g>

      <!-- Child 2: XY (Boy) -->
      <g transform="translate(290, 340)">
        <rect x="0" y="0" width="160" height="90" rx="8" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
        <text x="80" y="35" fill="#FFFFFF" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">XY</text>
        <text x="80" y="65" fill="#60A5FA" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">MALE (Boy)</text>
      </g>

      <!-- Child 3: XX (Girl) -->
      <g transform="translate(480, 340)">
        <rect x="0" y="0" width="160" height="90" rx="8" fill="#831843" stroke="#EC4899" stroke-width="2"/>
        <text x="80" y="35" fill="#FFFFFF" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">XX</text>
        <text x="80" y="65" fill="#F472B6" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">FEMALE (Girl)</text>
      </g>

      <!-- Child 4: XY (Boy) -->
      <g transform="translate(670, 340)">
        <rect x="0" y="0" width="160" height="90" rx="8" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
        <text x="80" y="35" fill="#FFFFFF" font-family="sans-serif" font-size="22" font-weight="bold" text-anchor="middle">XY</text>
        <text x="80" y="65" fill="#60A5FA" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">MALE (Boy)</text>
      </g>

      <!-- Statistical Probability 50:50 -->
      <text x="440" y="470" fill="#FCD34D" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">EXACT 50% FEMALE : 50% MALE PROBABILITY AT EVERY CONCEPTION</text>
    `
  },

  // Ch 9: Refraction through Rectangular Glass Slab
  {
    filename: 'phys_refraction_glass_slab.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 9: Light - Reflection and Refraction',
    title: 'Refraction of Light Through a Rectangular Glass Slab',
    subtitle: 'Lateral Displacement',
    examTip: 'Angle of incidence (i) = Angle of emergence (e). The emergent ray is parallel to the incident ray but shifted sideways by Lateral Displacement (d).',
    content: `
      <!-- Glass Slab Outline -->
      <rect x="220" y="140" width="460" height="220" fill="#1E293B" stroke="#38BDF8" stroke-width="3" opacity="0.8"/>
      <text x="240" y="170" fill="#93C5FD" font-family="sans-serif" font-size="15" font-weight="bold">Glass Slab (Optically Denser, n)</text>

      <text x="240" y="100" fill="#CBD5E1" font-family="sans-serif" font-size="14">Air (Rarer Medium)</text>
      <text x="240" y="400" fill="#CBD5E1" font-family="sans-serif" font-size="14">Air (Rarer Medium)</text>

      <!-- Normal N1 at point of incidence O -->
      <line x1="360" y1="60" x2="360" y2="240" stroke="#64748B" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="365" y="80" fill="#94A3B8" font-family="sans-serif" font-size="12">Normal N1</text>

      <!-- Incident Ray -->
      <line x1="200" y1="40" x2="360" y2="140" stroke="#EF4444" stroke-width="3.5"/>
      <polygon points="275,82 285,90 273,95" fill="#EF4444"/>
      <text x="200" y="25" fill="#EF4444" font-family="sans-serif" font-size="15" font-weight="bold">Incident Ray</text>
      <text x="335" y="115" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">∠i</text>

      <!-- Refracted Ray inside glass (Bends toward normal) -->
      <line x1="360" y1="140" x2="480" y2="360" stroke="#EF4444" stroke-width="3.5"/>
      <polygon points="420,240 425,255 412,250" fill="#EF4444"/>
      <text x="375" y="180" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">∠r</text>
      <text x="440" y="240" fill="#FCA5A5" font-family="sans-serif" font-size="13">Refracted Ray</text>

      <!-- Normal N2 at point of emergence O' -->
      <line x1="480" y1="260" x2="480" y2="440" stroke="#64748B" stroke-width="2" stroke-dasharray="4 4"/>
      <text x="485" y="420" fill="#94A3B8" font-family="sans-serif" font-size="12">Normal N2</text>

      <!-- Emergent Ray (Bends away from normal) -->
      <line x1="480" y1="360" x2="640" y2="460" stroke="#EF4444" stroke-width="3.5"/>
      <polygon points="555,402 565,410 553,415" fill="#EF4444"/>
      <text x="650" y="465" fill="#EF4444" font-family="sans-serif" font-size="15" font-weight="bold">Emergent Ray (∠e = ∠i)</text>
      <text x="495" y="395" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">∠e</text>

      <!-- Undeviated original path extension (dashed) -->
      <line x1="360" y1="140" x2="680" y2="340" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4 4"/>

      <!-- Lateral Displacement (d) -->
      <line x1="560" y1="410" x2="615" y2="320" stroke="#F59E0B" stroke-width="3"/>
      <text x="630" y="360" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">Lateral Displacement (d)</text>
    `
  },

  // Ch 10: Human Eye Structure & Anatomy
  {
    filename: 'phys_human_eye_anatomy.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 10: Human Eye & Colourful World',
    title: 'Structure of the Human Eye (Anatomy & Optics)',
    subtitle: 'Sensory Organ',
    examTip: 'Cornea causes majority of refraction (~67%). Ciliary muscles alter focal length of the crystalline lens (Accommodation). Retina acts as the screen containing rods & cones.',
    content: `
      <!-- Eyeball Outer Sclera -->
      <circle cx="450" cy="240" r="170" fill="#111C2D" stroke="#38BDF8" stroke-width="3"/>

      <!-- Bulging Cornea on Left -->
      <path d="M 330 120 C 230 170, 230 310, 330 360" fill="none" stroke="#60A5FA" stroke-width="4"/>
      <text x="140" y="240" fill="#60A5FA" font-family="sans-serif" font-size="16" font-weight="bold">Cornea (Bulge)</text>
      <line x1="245" y1="235" x2="275" y2="235" stroke="#60A5FA"/>

      <!-- Iris & Pupil -->
      <rect x="335" y="140" width="8" height="60" rx="3" fill="#D97706"/>
      <rect x="335" y="280" width="8" height="60" rx="3" fill="#D97706"/>
      <text x="260" y="160" fill="#F59E0B" font-family="sans-serif" font-size="14" font-weight="bold">Iris (Dark muscular)</text>

      <text x="260" y="270" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">Pupil (Aperture)</text>
      <line x1="330" y1="240" x2="345" y2="240" stroke="#FCD34D"/>

      <!-- Crystalline Eye Lens (Convex) -->
      <path d="M 360 170 C 345 200, 345 280, 360 310 C 375 280, 375 200, 360 170 Z" fill="#93C5FD" stroke="#3B82F6" stroke-width="2" opacity="0.85"/>
      <text x="360" y="130" fill="#93C5FD" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Crystalline Lens</text>

      <!-- Ciliary Muscles holding lens -->
      <circle cx="360" cy="155" r="10" fill="#DC2626"/>
      <circle cx="360" cy="325" r="10" fill="#DC2626"/>
      <text x="420" y="150" fill="#F87171" font-family="sans-serif" font-size="14" font-weight="bold">Ciliary Muscles (Accommodation)</text>

      <!-- Retina (Inner back wall) -->
      <path d="M 520 100 C 620 160, 620 320, 520 380" fill="none" stroke="#F59E0B" stroke-width="5"/>
      <text x="640" y="220" fill="#FCD34D" font-family="sans-serif" font-size="16" font-weight="bold">Retina (Light screen)</text>

      <!-- Optic Nerve Exit -->
      <rect x="590" y="270" width="80" height="30" fill="#475569" rx="4"/>
      <text x="680" y="290" fill="#CBD5E1" font-family="sans-serif" font-size="14" font-weight="bold">Optic Nerve (to Brain)</text>
    `
  },

  // Ch 12: Right Hand Thumb Rule
  {
    filename: 'phys_right_hand_thumb_rule.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 12: Magnetic Effects of Electric Current',
    title: 'Magnetic Field Around Straight Wire & Right-Hand Thumb Rule',
    subtitle: 'Electromagnetism',
    examTip: 'Thumb points along electric current (I); Curled fingers give the direction of concentric circular magnetic field lines (B).',
    content: `
      <!-- Vertical Current Carrying Wire -->
      <rect x="445" y="40" width="10" height="420" fill="#EF4444" stroke="#DC2626"/>
      <!-- Upward Current Arrow -->
      <polygon points="450,20 440,50 460,50" fill="#EF4444"/>
      <text x="450" y="10" fill="#F87171" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Current (I) ↑</text>

      <!-- Concentric Magnetic Field Ellipses -->
      <ellipse cx="450" cy="240" rx="90" ry="35" fill="none" stroke="#38BDF8" stroke-width="3"/>
      <polygon points="360,240 365,230 355,230" fill="#38BDF8"/>
      <polygon points="540,240 535,250 545,250" fill="#38BDF8"/>

      <ellipse cx="450" cy="240" rx="170" ry="65" fill="none" stroke="#38BDF8" stroke-width="3"/>
      <polygon points="280,240 285,230 275,230" fill="#38BDF8"/>
      <polygon points="620,240 615,250 625,250" fill="#38BDF8"/>

      <ellipse cx="450" cy="240" rx="250" ry="95" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6 3"/>

      <!-- Text Annotations -->
      <text x="450" y="375" fill="#38BDF8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Concentric Magnetic Field Lines (B)</text>
      <text x="180" y="140" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">Right Hand Rule:</text>
      <text x="180" y="165" fill="#CBD5E1" font-family="sans-serif" font-size="13">• Thumb → Upward Current (I)</text>
      <text x="180" y="190" fill="#CBD5E1" font-family="sans-serif" font-size="13">• Curled Fingers → Anti-Clockwise Field (B)</text>
    `
  },

  // Ch 13: Trophic Levels & 10% Energy Pyramid
  {
    filename: 'env_trophic_levels_energy_flow.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 13: Our Environment',
    title: 'Trophic Levels & Lindeman\'s 10 Percent Law of Energy Flow',
    subtitle: 'Ecosystem Dynamics',
    examTip: 'Only 10% of energy is transferred to the next higher trophic level; 90% is lost as heat/metabolism. Energy flow in an ecosystem is always UNIDIRECTIONAL.',
    content: `
      <!-- Trophic Pyramid Tiers -->
      <!-- Tier 4: Tertiary Consumers (Top) -->
      <polygon points="450,60 380,140 520,140" fill="#DC2626" stroke="#EF4444" stroke-width="2"/>
      <text x="450" y="115" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Tertiary Consumers</text>
      <text x="540" y="115" fill="#F87171" font-family="sans-serif" font-size="15" font-weight="bold">★ 10 J (Top Carnivores)</text>

      <!-- Tier 3: Secondary Consumers -->
      <polygon points="380,140 520,140 580,230 320,230" fill="#F59E0B" stroke="#FBBF24" stroke-width="2"/>
      <text x="450" y="195" fill="#0F172A" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Secondary Consumers (Carnivores)</text>
      <text x="600" y="195" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold">100 J (Small fish/Frog)</text>

      <!-- Tier 2: Primary Consumers -->
      <polygon points="320,230 580,230 640,320 260,320" fill="#3B82F6" stroke="#60A5FA" stroke-width="2"/>
      <text x="450" y="285" fill="#FFFFFF" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Primary Consumers (Herbivores)</text>
      <text x="660" y="285" fill="#60A5FA" font-family="sans-serif" font-size="15" font-weight="bold">1,000 J (Deer/Zooplankton)</text>

      <!-- Tier 1: Producers (Base) -->
      <polygon points="260,320 640,320 700,420 200,420" fill="#16A34A" stroke="#4ADE80" stroke-width="2"/>
      <text x="450" y="380" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Producers (Green Plants / Autotrophs)</text>
      <text x="720" y="380" fill="#4ADE80" font-family="sans-serif" font-size="16" font-weight="bold">10,000 J (Sunlight Trapped)</text>

      <!-- Solar Energy Banner -->
      <rect x="250" y="445" width="400" height="35" rx="6" fill="#1E293B" stroke="#EAB308"/>
      <text x="450" y="468" fill="#FDE047" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Total Sunlight Incident = 1,000,000 J (Only 1% captured by plants)</text>
    `
  }
];
