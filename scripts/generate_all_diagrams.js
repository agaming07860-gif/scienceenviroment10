import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import JSZip from 'jszip';
import { additionalDiagrams } from './all_diagrams_data.js';

const outputDir = path.join(process.cwd(), 'public', 'diagrams');
const downloadsDir = path.join(process.cwd(), 'public', 'downloads');

if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });
if (!fs.existsSync(downloadsDir)) fs.mkdirSync(downloadsDir, { recursive: true });

function escapeXml(unsafe) {
  return String(unsafe)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createSvgWrapper(title, chapter, subtitle, content, examTip) {
  const safeChapter = escapeXml(chapter.toUpperCase());
  const safeTitle = escapeXml(title);
  const safeSubtitle = escapeXml(subtitle.toUpperCase());
  const safeExamTip = escapeXml(examTip);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 700" width="1000" height="700">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#090E17"/>
        <stop offset="100%" stop-color="#111C2D"/>
      </linearGradient>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#F59E0B"/>
        <stop offset="100%" stop-color="#FCD34D"/>
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#273852" stroke-width="0.75" opacity="0.3"/>
      </pattern>
    </defs>

    <!-- Background -->
    <rect width="1000" height="700" fill="url(#bg)"/>
    <rect width="1000" height="700" fill="url(#grid)"/>

    <!-- Outer Frame -->
    <rect x="20" y="20" width="960" height="660" fill="none" stroke="#273852" stroke-width="2"/>
    <rect x="26" y="26" width="948" height="648" fill="none" stroke="#1E293B" stroke-width="1"/>

    <!-- Header Banner -->
    <rect x="20" y="20" width="960" height="75" fill="#111C2D" stroke="#273852" stroke-width="2"/>
    <rect x="20" y="20" width="6" height="75" fill="#3B82F6"/>
    
    <text x="45" y="48" fill="#94A3B8" font-family="system-ui, sans-serif" font-size="13" font-weight="700" letter-spacing="2">NCERT CLASS 10 SCIENCE • ${safeChapter}</text>
    <text x="45" y="75" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="22" font-weight="800">${safeTitle}</text>
    
    <rect x="760" y="38" width="200" height="36" fill="#19263E" stroke="#3B82F6" stroke-width="1" rx="4"/>
    <text x="860" y="61" fill="#60A5FA" font-family="system-ui, sans-serif" font-size="12" font-weight="700" text-anchor="middle">${safeSubtitle}</text>

    <!-- Main Diagram Drawing Area -->
    <g transform="translate(40, 110)">
      ${content}
    </g>

    <!-- Footer Exam Tip -->
    <g transform="translate(40, 620)">
      <rect width="920" height="46" fill="#19263E" stroke="#F59E0B" stroke-width="1" rx="4"/>
      <rect width="6" height="46" fill="#F59E0B" rx="2"/>
      <text x="25" y="28" fill="#FCD34D" font-family="system-ui, sans-serif" font-size="14" font-weight="800">BOARD EXAM KEY:</text>
      <text x="175" y="28" fill="#E2E8F0" font-family="system-ui, sans-serif" font-size="13" font-weight="500">${safeExamTip}</text>
    </g>
  </svg>`;
}

const diagrams = [
  // 1. CHEMISTRY: Activity 1.1 Burning of Magnesium Ribbon
  {
    filename: 'chem_act_1_1_magnesium_ribbon.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 1: Chemical Reactions & Equations',
    title: 'Activity 1.1: Burning of Magnesium Ribbon in Air',
    subtitle: 'Combination Reaction',
    examTip: 'Magnesium burns with dazzling white flame forming white powder MgO: 2Mg + O2 → 2MgO. Clean with sandpaper to remove protective oxide layer.',
    content: `
      <!-- Pair of Tongs holding ribbon -->
      <path d="M 100 280 L 300 240 L 350 250" stroke="#94A3B8" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M 100 290 L 300 255 L 350 250" stroke="#64748B" stroke-width="10" stroke-linecap="round" fill="none"/>
      <circle cx="300" cy="248" r="7" fill="#334155"/>
      <text x="80" y="325" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="bold">Pair of Tongs</text>
      <line x1="160" y1="315" x2="250" y2="260" stroke="#94A3B8" stroke-dasharray="3 3"/>

      <!-- Magnesium Ribbon burning -->
      <path d="M 350 250 L 440 250 L 460 270" stroke="#E2E8F0" stroke-width="6" fill="none"/>
      <text x="360" y="230" fill="#E2E8F0" font-family="sans-serif" font-size="14" font-weight="bold">Magnesium Ribbon</text>

      <!-- Dazzling Flame -->
      <circle cx="460" cy="270" r="35" fill="#FEF08A" opacity="0.8"/>
      <polygon points="460,200 480,260 520,270 470,290 460,330 440,285 410,270 445,250" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="460" cy="270" r="14" fill="#FFFFFF"/>
      <text x="490" y="235" fill="#FBBF24" font-family="sans-serif" font-size="15" font-weight="bold">Dazzling White Flame</text>

      <!-- Spirit Lamp / Burner -->
      <rect x="520" y="340" width="90" height="90" rx="10" fill="#334155" stroke="#475569" stroke-width="2"/>
      <rect x="555" y="320" width="20" height="20" fill="#94A3B8"/>
      <polygon points="565,280 550,320 580,320" fill="#F97316"/>
      <polygon points="565,290 555,320 575,320" fill="#FEF08A"/>
      <text x="630" y="390" fill="#94A3B8" font-family="sans-serif" font-size="14">Burner / Spirit Lamp</text>
      <line x1="620" y1="385" x2="590" y2="370" stroke="#94A3B8" stroke-dasharray="3 3"/>

      <!-- Watch Glass with MgO powder -->
      <ellipse cx="460" cy="420" rx="90" ry="25" fill="#1E293B" stroke="#94A3B8" stroke-width="3"/>
      <ellipse cx="460" cy="416" rx="55" ry="12" fill="#F8FAFC" opacity="0.9"/>
      <text x="460" y="475" fill="#F8FAFC" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">White Powder: Magnesium Oxide (MgO)</text>
      <text x="460" y="495" fill="#94A3B8" font-family="sans-serif" font-size="13" text-anchor="middle">Collected in Watch Glass</text>
    `
  },

  // 2. CHEMISTRY: Activity 1.7 Electrolysis of Water
  {
    filename: 'chem_act_1_7_electrolysis_of_water.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 1: Chemical Reactions & Equations',
    title: 'Activity 1.7: Electrolysis of Water (2:1 Ratio)',
    subtitle: 'Decomposition Reaction',
    examTip: 'H2 gas volume collected at Cathode (-) is exactly TWICE the volume of O2 collected at Anode (+). 2H2O(l) → 2H2(g) + O2(g).',
    content: `
      <!-- Plastic Mug container -->
      <rect x="250" y="100" width="400" height="340" rx="15" fill="#1E293B" stroke="#3B82F6" stroke-width="3" opacity="0.9"/>
      <rect x="260" y="180" width="380" height="250" fill="#1D4ED8" opacity="0.25"/>
      <text x="140" y="260" fill="#60A5FA" font-family="sans-serif" font-size="14" font-weight="bold">Acidified Water</text>
      <line x1="240" y1="255" x2="300" y2="255" stroke="#60A5FA"/>

      <!-- Rubber stoppers -->
      <rect x="340" y="435" width="45" height="25" fill="#0F172A" stroke="#475569" stroke-width="2"/>
      <rect x="515" y="435" width="45" height="25" fill="#0F172A" stroke="#475569" stroke-width="2"/>

      <!-- Test Tube 1: Cathode (H2, Double volume) -->
      <rect x="335" y="80" width="55" height="280" rx="25" fill="none" stroke="#E2E8F0" stroke-width="2"/>
      <rect x="337" y="180" width="51" height="175" fill="#3B82F6" opacity="0.3"/>
      <!-- Carbon electrode inside -->
      <rect x="357" y="200" width="12" height="240" fill="#475569"/>
      <!-- Bubbles -->
      <circle cx="363" cy="160" r="4" fill="#E2E8F0"/>
      <circle cx="360" cy="140" r="5" fill="#E2E8F0"/>
      <circle cx="365" cy="115" r="6" fill="#E2E8F0"/>
      <text x="362" y="60" fill="#38BDF8" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">H2 Gas (2 Volumes)</text>
      <line x1="362" y1="65" x2="362" y2="95" stroke="#38BDF8" stroke-width="1.5"/>

      <!-- Test Tube 2: Anode (O2, Single volume) -->
      <rect x="510" y="80" width="55" height="280" rx="25" fill="none" stroke="#E2E8F0" stroke-width="2"/>
      <rect x="512" y="130" width="51" height="225" fill="#3B82F6" opacity="0.3"/>
      <!-- Carbon electrode inside -->
      <rect x="532" y="200" width="12" height="240" fill="#475569"/>
      <!-- Bubbles -->
      <circle cx="538" cy="120" r="4" fill="#F43F5E"/>
      <circle cx="535" cy="100" r="5" fill="#F43F5E"/>
      <text x="537" y="60" fill="#F43F5E" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">O2 Gas (1 Volume)</text>
      <line x1="537" y1="65" x2="537" y2="90" stroke="#F43F5E" stroke-width="1.5"/>

      <!-- Wiring to 6V Battery -->
      <path d="M 363 460 L 363 500 L 400 500" stroke="#38BDF8" stroke-width="3" fill="none"/>
      <path d="M 537 460 L 537 500 L 500 500" stroke="#F43F5E" stroke-width="3" fill="none"/>

      <!-- 6V Battery Symbol -->
      <g transform="translate(410, 485)">
        <line x1="10" y1="0" x2="10" y2="30" stroke="#38BDF8" stroke-width="3"/>
        <line x1="25" y1="-8" x2="25" y2="38" stroke="#38BDF8" stroke-width="5"/>
        <line x1="40" y1="0" x2="40" y2="30" stroke="#F43F5E" stroke-width="3"/>
        <line x1="55" y1="-8" x2="55" y2="38" stroke="#F43F5E" stroke-width="5"/>
        <text x="-35" y="20" fill="#38BDF8" font-family="sans-serif" font-size="13" font-weight="bold">Cathode (-)</text>
        <text x="65" y="20" fill="#F43F5E" font-family="sans-serif" font-size="13" font-weight="bold">Anode (+)</text>
        <text x="35" y="55" fill="#FCD34D" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">6V Battery</text>
      </g>
    `
  },

  // 3. CHEMISTRY: Activity 2.3 Reaction of Zinc with Acid & Soap Bubble Test
  {
    filename: 'chem_act_2_3_zinc_acid_pop_test.png',
    folder: '01_Chemistry_Activities',
    chapter: 'Chapter 2: Acids, Bases and Salts',
    title: 'Activity 2.3: Metal + Acid Reaction & Hydrogen Pop Test',
    subtitle: 'Gas Evolution Test',
    examTip: 'Zn + H2SO4 → ZnSO4 + H2↑. Hydrogen gas is insoluble in soap water; bubbles rise and burn with a characteristic "POP" sound.',
    content: `
      <!-- Stand and Boiling Tube -->
      <rect x="80" y="50" width="10" height="420" fill="#64748B"/>
      <rect x="40" y="470" width="160" height="15" fill="#334155"/>
      <rect x="90" y="160" width="60" height="10" fill="#475569"/>

      <!-- Boiling tube with Zn granules & dil H2SO4 -->
      <rect x="140" y="100" width="45" height="220" rx="20" fill="#1E293B" stroke="#94A3B8" stroke-width="2"/>
      <rect x="142" y="220" width="41" height="95" fill="#3B82F6" opacity="0.35"/>
      <!-- Zinc Granules -->
      <circle cx="155" cy="295" r="7" fill="#94A3B8"/>
      <circle cx="170" cy="298" r="6" fill="#94A3B8"/>
      <circle cx="160" cy="305" r="6" fill="#64748B"/>
      <text x="40" y="305" fill="#CBD5E1" font-family="sans-serif" font-size="13" font-weight="bold">Zinc Granules</text>
      <line x1="125" y1="300" x2="150" y2="300" stroke="#94A3B8"/>

      <text x="40" y="240" fill="#60A5FA" font-family="sans-serif" font-size="13" font-weight="bold">Dilute H2SO4</text>
      <line x1="120" y1="235" x2="145" y2="235" stroke="#60A5FA"/>

      <!-- Rubber cork & Delivery tube -->
      <rect x="143" y="95" width="39" height="20" fill="#0F172A"/>
      <path d="M 162 100 L 162 50 L 450 50 L 450 360" fill="none" stroke="#94A3B8" stroke-width="6" stroke-linecap="round"/>
      <text x="240" y="40" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="bold">Glass Delivery Tube</text>

      <!-- Soap Solution Trough -->
      <rect x="400" y="340" width="180" height="90" rx="10" fill="#1E293B" stroke="#3B82F6" stroke-width="2"/>
      <rect x="405" y="360" width="170" height="65" fill="#0284C7" opacity="0.4"/>
      <text x="490" y="455" fill="#38BDF8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Soap Solution Trough</text>

      <!-- Soap Bubbles filled with H2 -->
      <circle cx="500" cy="310" r="15" fill="none" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="530" cy="260" r="18" fill="none" stroke="#38BDF8" stroke-width="2"/>
      <circle cx="570" cy="200" r="22" fill="none" stroke="#38BDF8" stroke-width="2"/>
      <text x="595" y="240" fill="#38BDF8" font-family="sans-serif" font-size="13" font-weight="bold">H2 Filled Soap Bubble</text>

      <!-- Burning Candle & POP burst -->
      <g transform="translate(680, 150)">
        <rect x="0" y="50" width="20" height="70" fill="#F8FAFC" stroke="#94A3B8"/>
        <!-- Flame -->
        <polygon points="10,20 0,50 20,50" fill="#F59E0B"/>
        <polygon points="10,28 5,50 15,50" fill="#FEF08A"/>
        <text x="35" y="90" fill="#F8FAFC" font-family="sans-serif" font-size="13">Burning Candle</text>
        <!-- Pop burst symbol -->
        <polygon points="-50,10 -35,-5 -20,10 -15,-10 0,0 -15,20 -35,30 -30,15" fill="#EF4444"/>
        <text x="-40" y="-20" fill="#FCD34D" font-family="sans-serif" font-size="20" font-weight="900">"POP!" SOUND</text>
      </g>
    `
  },

  // 4. BIOLOGY: Human Heart Structure
  {
    filename: 'bio_human_heart_circulation.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 5: Life Processes',
    title: 'Schematic Diagram: Human Heart & Double Circulation',
    subtitle: 'Circulatory System',
    examTip: 'Left Ventricle has the thickest myocardium to generate high pressure. Pulmonary artery carries deox blood; Pulmonary vein carries ox blood.',
    content: `
      <!-- Main Heart Canvas Outline -->
      <rect x="180" y="40" width="560" height="420" rx="20" fill="#111C2D" stroke="#273852" stroke-width="2"/>

      <!-- Deox Superior/Inferior Vena Cava -->
      <rect x="220" y="20" width="40" height="90" fill="#2563EB" rx="6"/>
      <text x="130" y="50" fill="#60A5FA" font-family="sans-serif" font-size="13" font-weight="bold">Superior Vena Cava</text>
      <line x1="210" y1="45" x2="230" y2="45" stroke="#60A5FA"/>

      <!-- Ox Aorta Arch -->
      <path d="M 400 30 C 440 10, 520 10, 540 80 L 500 85 C 490 50, 440 40, 400 60 Z" fill="#DC2626"/>
      <text x="560" y="45" fill="#F87171" font-family="sans-serif" font-size="14" font-weight="bold">Aorta (to Body)</text>
      <line x1="550" y1="45" x2="520" y2="60" stroke="#F87171"/>

      <!-- Pulmonary Artery (Blue - to Lungs) -->
      <path d="M 330 60 C 330 30, 290 30, 270 70 L 290 85 C 300 65, 320 65, 330 80 Z" fill="#3B82F6"/>
      <text x="170" y="100" fill="#60A5FA" font-family="sans-serif" font-size="13" font-weight="bold">Pulmonary Artery (to Lungs)</text>

      <!-- Right Atrium (RA) -->
      <rect x="250" y="120" width="160" height="130" rx="10" fill="#1E3A8A" stroke="#3B82F6" stroke-width="2"/>
      <text x="330" y="170" fill="#93C5FD" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Right Atrium</text>
      <text x="330" y="195" fill="#60A5FA" font-family="sans-serif" font-size="13" text-anchor="middle">(Deoxygenated Blood)</text>

      <!-- Left Atrium (LA) -->
      <rect x="470" y="120" width="160" height="130" rx="10" fill="#991B1B" stroke="#EF4444" stroke-width="2"/>
      <text x="550" y="170" fill="#FCA5A5" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Left Atrium</text>
      <text x="550" y="195" fill="#F87171" font-family="sans-serif" font-size="13" text-anchor="middle">(Oxygenated Blood)</text>

      <!-- Right Ventricle (RV) -->
      <rect x="250" y="270" width="160" height="150" rx="10" fill="#1E40AF" stroke="#3B82F6" stroke-width="2"/>
      <text x="330" y="335" fill="#93C5FD" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Right Ventricle</text>
      <text x="330" y="360" fill="#60A5FA" font-family="sans-serif" font-size="13" text-anchor="middle">(Pumps to Lungs)</text>

      <!-- Left Ventricle (LV) - Thick Muscle Wall Highlighted -->
      <rect x="470" y="270" width="160" height="150" rx="10" fill="#B91C1C" stroke="#EF4444" stroke-width="5"/>
      <text x="550" y="335" fill="#FEF2F2" font-family="sans-serif" font-size="18" font-weight="bold" text-anchor="middle">Left Ventricle</text>
      <text x="550" y="360" fill="#FECACA" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">★ THICKEST MYOCARDIUM</text>
      <text x="550" y="380" fill="#FECACA" font-family="sans-serif" font-size="12" text-anchor="middle">(High pressure to entire body)</text>

      <!-- Septum Divider -->
      <rect x="425" y="120" width="30" height="300" fill="#334155" stroke="#475569"/>
      <text x="440" y="280" fill="#94A3B8" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle" transform="rotate(-90 440 280)">INTERVENTRICULAR SEPTUM</text>
    `
  },

  // 5. BIOLOGY: Structure of a Nephron
  {
    filename: 'bio_nephron_structure.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 5: Life Processes',
    title: 'Structure of a Nephron (Functional Unit of Kidney)',
    subtitle: 'Excretory System',
    examTip: 'Ultrafiltration occurs at Glomerulus under high pressure. Selective reabsorption of glucose, amino acids & water takes place in PCT.',
    content: `
      <!-- Bowman's Capsule & Glomerulus knot -->
      <circle cx="160" cy="180" r="50" fill="#3B82F6" opacity="0.15" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="160" cy="180" r="30" fill="#EF4444" opacity="0.8"/>
      <text x="160" y="105" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Bowman's Capsule</text>
      <text x="160" y="185" fill="#FFFFFF" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">Glomerulus</text>

      <!-- Renal Artery / Arterioles -->
      <path d="M 80 150 L 135 170" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
      <text x="30" y="145" fill="#F87171" font-family="sans-serif" font-size="13" font-weight="bold">Afferent Arteriole (Wide)</text>
      <path d="M 185 170 L 240 150" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
      <text x="245" y="140" fill="#FCA5A5" font-family="sans-serif" font-size="13" font-weight="bold">Efferent Arteriole (Narrow)</text>

      <!-- PCT (Proximal Convoluted Tubule) -->
      <path d="M 205 200 C 250 170, 270 250, 310 200" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"/>
      <text x="270" y="270" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">PCT: Major Reabsorption</text>
      <text x="270" y="290" fill="#CBD5E1" font-family="sans-serif" font-size="12">(Glucose, Salts, Amino acids)</text>

      <!-- Loop of Henle (U-shaped Hairpin) -->
      <path d="M 310 200 L 310 400 C 310 470, 390 470, 390 400 L 390 200" fill="none" stroke="#F59E0B" stroke-width="10" stroke-linecap="round"/>
      <text x="350" y="495" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Loop of Henle (Hairpin)</text>

      <!-- DCT (Distal Convoluted Tubule) -->
      <path d="M 390 200 C 430 160, 480 230, 520 200" fill="none" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"/>
      <text x="440" y="145" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold">DCT (Tubular Secretion)</text>

      <!-- Collecting Duct -->
      <rect x="520" y="80" width="30" height="420" rx="6" fill="#10B981" stroke="#059669" stroke-width="2"/>
      <text x="570" y="200" fill="#34D399" font-family="sans-serif" font-size="15" font-weight="bold">Collecting Duct</text>
      <text x="570" y="225" fill="#94A3B8" font-family="sans-serif" font-size="13">Receives urine from many nephrons</text>
      <text x="570" y="480" fill="#10B981" font-family="sans-serif" font-size="14" font-weight="bold">→ To Ureter &amp; Bladder</text>
    `
  },

  // 6. BIOLOGY: Structure of a Neuron & Reflex Arc
  {
    filename: 'bio_neuron_and_reflex_arc.png',
    folder: '02_Biology_Diagrams',
    chapter: 'Chapter 6: Control and Coordination',
    title: 'Structure of a Neuron & Nerve Impulses',
    subtitle: 'Nervous System',
    examTip: 'Impulse transmission path: Dendrite → Cyton (Cell body) → Axon → Nerve ending → Synapse (Chemical neurotransmitter jump).',
    content: `
      <!-- Cyton / Cell Body -->
      <circle cx="160" cy="240" r="45" fill="#3B82F6" stroke="#1D4ED8" stroke-width="3"/>
      <circle cx="160" cy="240" r="16" fill="#FCD34D"/>
      <text x="160" y="245" fill="#0F172A" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">Nucleus</text>

      <!-- Dendrites branching out -->
      <path d="M 125 210 L 80 170 M 80 170 L 50 160 M 80 170 L 60 190" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>
      <path d="M 140 195 L 110 130 M 110 130 L 90 110 M 110 130 L 130 95" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>
      <path d="M 180 200 L 200 130 M 200 130 L 220 100 M 200 130 L 180 90" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>
      <path d="M 130 270 L 80 310 M 80 310 L 50 320" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/>
      <text x="40" y="130" fill="#60A5FA" font-family="sans-serif" font-size="15" font-weight="bold">Dendrites (Receptors)</text>

      <!-- Axon Cylinder with Myelin Sheath Schwann cells -->
      <line x1="205" y1="240" x2="650" y2="240" stroke="#F59E0B" stroke-width="10"/>
      <!-- Myelin blocks -->
      <rect x="230" y="215" width="70" height="50" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <rect x="320" y="215" width="70" height="50" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <rect x="410" y="215" width="70" height="50" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <rect x="500" y="215" width="70" height="50" rx="8" fill="#1E293B" stroke="#38BDF8" stroke-width="2"/>
      <text x="400" y="195" fill="#38BDF8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Myelin Sheath (Insulation)</text>
      <text x="400" y="295" fill="#FCD34D" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Axon (Conducts Electrical Signal)</text>

      <!-- Nerve Endings / Synapse -->
      <path d="M 650 240 L 720 180 M 720 180 L 750 170" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <path d="M 650 240 L 730 240 M 730 240 L 760 230" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <path d="M 650 240 L 720 300 M 720 300 L 750 310" stroke="#F59E0B" stroke-width="4" stroke-linecap="round"/>
      <circle cx="750" cy="170" r="5" fill="#EF4444"/>
      <circle cx="760" cy="230" r="5" fill="#EF4444"/>
      <circle cx="750" cy="310" r="5" fill="#EF4444"/>
      <text x="770" y="245" fill="#F87171" font-family="sans-serif" font-size="15" font-weight="bold">Nerve Endings / Synaptic Knobs</text>
    `
  },

  // 7. PHYSICS: Concave Mirror Ray Diagram (Object beyond C)
  {
    filename: 'phys_concave_mirror_ray_diagram.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 9: Light - Reflection and Refraction',
    title: 'Ray Diagram: Concave Mirror (Object Beyond C)',
    subtitle: 'Geometric Ray Optics',
    examTip: 'When object is beyond C: Image is formed between C & F; Nature is REAL, INVERTED, and DIMINISHED.',
    content: `
      <!-- Principal Axis -->
      <line x1="50" y1="260" x2="850" y2="260" stroke="#64748B" stroke-width="2"/>
      <text x="800" y="245" fill="#94A3B8" font-family="sans-serif" font-size="13">Principal Axis</text>

      <!-- Concave Mirror Arc -->
      <path d="M 700 80 A 300 300 0 0 1 700 440" fill="none" stroke="#38BDF8" stroke-width="5"/>
      <!-- Silvered back hatched lines -->
      <line x1="702" y1="90" x2="718" y2="80" stroke="#64748B" stroke-width="2"/>
      <line x1="715" y1="170" x2="730" y2="160" stroke="#64748B" stroke-width="2"/>
      <line x1="724" y1="250" x2="740" y2="240" stroke="#64748B" stroke-width="2"/>
      <line x1="715" y1="340" x2="730" y2="330" stroke="#64748B" stroke-width="2"/>
      <line x1="702" y1="430" x2="718" y2="420" stroke="#64748B" stroke-width="2"/>

      <!-- Pole P, Focus F, Centre of Curvature C -->
      <circle cx="725" cy="260" r="5" fill="#FFFFFF"/>
      <text x="735" y="280" fill="#FFFFFF" font-family="sans-serif" font-size="15" font-weight="bold">P</text>

      <circle cx="525" cy="260" r="5" fill="#FCD34D"/>
      <text x="525" y="290" fill="#FCD34D" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">F (Focus)</text>

      <circle cx="325" cy="260" r="5" fill="#38BDF8"/>
      <text x="325" y="290" fill="#38BDF8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">C (Curvature)</text>

      <!-- Object AB (Beyond C) -->
      <line x1="180" y1="260" x2="180" y2="120" stroke="#10B981" stroke-width="5"/>
      <polygon points="180,110 173,125 187,125" fill="#10B981"/>
      <text x="180" y="100" fill="#34D399" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Object (AB)</text>

      <!-- Ray 1: Parallel to axis -> Passes through Focus F -->
      <line x1="180" y1="120" x2="715" y2="120" stroke="#EF4444" stroke-width="2.5"/>
      <line x1="715" y1="120" x2="350" y2="380" stroke="#EF4444" stroke-width="2.5"/>
      <!-- Arrow on ray 1 -->
      <polygon points="450,115 465,120 450,125" fill="#EF4444"/>
      <polygon points="600,205 590,218 605,220" fill="#EF4444"/>

      <!-- Ray 2: Passing through C -> Reflected back along same path -->
      <line x1="180" y1="120" x2="710" y2="360" stroke="#F59E0B" stroke-width="2.5"/>
      <polygon points="260,180 270,190 255,195" fill="#F59E0B"/>

      <!-- Inverted Image A'B' (Between C and F) -->
      <line x1="440" y1="260" x2="440" y2="330" stroke="#EF4444" stroke-width="5"/>
      <polygon points="440,340 433,325 447,325" fill="#EF4444"/>
      <text x="440" y="370" fill="#F87171" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Image A'B' (Real, Inverted, Small)</text>
    `
  },

  // 8. PHYSICS: Glass Prism Dispersion & Spectrum
  {
    filename: 'phys_prism_dispersion_spectrum.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 10: Human Eye & Colourful World',
    title: 'Dispersion of White Light Through Glass Prism',
    subtitle: 'VIBGYOR Spectrum',
    examTip: 'Red light has the longest wavelength (λ) and highest speed in glass → bends LEAST. Violet has shortest λ → bends MOST.',
    content: `
      <!-- Prism Triangle -->
      <polygon points="420,80 180,440 660,440" fill="#1E293B" stroke="#94A3B8" stroke-width="3" opacity="0.9"/>
      <text x="420" y="60" fill="#FCD34D" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">A (Angle of Prism)</text>

      <!-- Incident Narrow Beam of White Light -->
      <line x1="50" y1="320" x2="260" y2="280" stroke="#FFFFFF" stroke-width="4"/>
      <text x="70" y="295" fill="#FFFFFF" font-family="sans-serif" font-size="16" font-weight="bold">Narrow Beam of White Light</text>

      <!-- Inside prism refraction paths -->
      <line x1="260" y1="280" x2="480" y2="290" stroke="#EF4444" stroke-width="2"/>
      <line x1="260" y1="280" x2="510" y2="350" stroke="#8B5CF6" stroke-width="2"/>

      <!-- Emerging Rays (VIBGYOR) hitting screen -->
      <!-- Red (Least deviated) -->
      <line x1="480" y1="290" x2="780" y2="230" stroke="#EF4444" stroke-width="3"/>
      <text x="800" y="235" fill="#EF4444" font-family="sans-serif" font-size="16" font-weight="bold">R (Red - Least Deviated)</text>

      <!-- Orange -->
      <line x1="485" y1="300" x2="780" y2="255" stroke="#F97316" stroke-width="2.5"/>
      <text x="800" y="260" fill="#F97316" font-family="sans-serif" font-size="15" font-weight="bold">O (Orange)</text>

      <!-- Yellow -->
      <line x1="490" y1="310" x2="780" y2="280" stroke="#FBBF24" stroke-width="2.5"/>
      <text x="800" y="285" fill="#FBBF24" font-family="sans-serif" font-size="15" font-weight="bold">Y (Yellow)</text>

      <!-- Green -->
      <line x1="495" y1="320" x2="780" y2="305" stroke="#10B981" stroke-width="2.5"/>
      <text x="800" y="310" fill="#10B981" font-family="sans-serif" font-size="15" font-weight="bold">G (Green)</text>

      <!-- Blue -->
      <line x1="500" y1="330" x2="780" y2="330" stroke="#3B82F6" stroke-width="2.5"/>
      <text x="800" y="335" fill="#3B82F6" font-family="sans-serif" font-size="15" font-weight="bold">B (Blue)</text>

      <!-- Indigo -->
      <line x1="505" y1="340" x2="780" y2="355" stroke="#6366F1" stroke-width="2.5"/>
      <text x="800" y="360" fill="#6366F1" font-family="sans-serif" font-size="15" font-weight="bold">I (Indigo)</text>

      <!-- Violet (Most deviated) -->
      <line x1="510" y1="350" x2="780" y2="380" stroke="#A855F7" stroke-width="3"/>
      <text x="800" y="385" fill="#A855F7" font-family="sans-serif" font-size="16" font-weight="bold">V (Violet - Most Deviated)</text>

      <!-- White Screen -->
      <rect x="770" y="200" width="12" height="210" fill="#F8FAFC" stroke="#94A3B8"/>
      <text x="730" y="180" fill="#E2E8F0" font-family="sans-serif" font-size="13">Screen</text>
    `
  },

  // 9. PHYSICS: Ohm's Law Circuit Diagram
  {
    filename: 'phys_ohms_law_circuit.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 11: Electricity',
    title: 'Electric Circuit for Verification of Ohm\'s Law (V = IR)',
    subtitle: 'Circuit Schematics',
    examTip: 'Ammeter is connected in SERIES (low resistance); Voltmeter is connected in PARALLEL across the resistor (high resistance).',
    content: `
      <!-- Main Circuit Loop Wires -->
      <rect x="120" y="80" width="650" height="340" rx="15" fill="none" stroke="#64748B" stroke-width="4"/>

      <!-- Battery on bottom -->
      <g transform="translate(380, 420)">
        <line x1="-30" y1="-25" x2="-30" y2="25" stroke="#F87171" stroke-width="5"/>
        <line x1="-15" y1="-12" x2="-15" y2="12" stroke="#60A5FA" stroke-width="3"/>
        <line x1="0" y1="-25" x2="0" y2="25" stroke="#F87171" stroke-width="5"/>
        <line x1="15" y1="-12" x2="15" y2="12" stroke="#60A5FA" stroke-width="3"/>
        <text x="-55" y="10" fill="#F87171" font-family="sans-serif" font-size="18" font-weight="bold">(+)</text>
        <text x="35" y="10" fill="#60A5FA" font-family="sans-serif" font-size="18" font-weight="bold">(-)</text>
        <text x="-5" y="55" fill="#FCD34D" font-family="sans-serif" font-size="15" font-weight="bold" text-anchor="middle">Battery (V)</text>
      </g>

      <!-- Plug Key (Closed) -->
      <g transform="translate(200, 420)">
        <circle cx="-15" cy="0" r="5" fill="#E2E8F0"/>
        <circle cx="15" cy="0" r="5" fill="#E2E8F0"/>
        <circle cx="0" cy="0" r="3" fill="#10B981"/>
        <text x="0" y="35" fill="#E2E8F0" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Plug Key (K)</text>
      </g>

      <!-- Rheostat (Variable Resistor) -->
      <g transform="translate(620, 420)">
        <rect x="-25" y="-12" width="50" height="24" fill="#1E293B" stroke="#F59E0B" stroke-width="2"/>
        <line x1="-30" y1="20" x2="30" y2="-20" stroke="#F59E0B" stroke-width="3"/>
        <text x="0" y="45" fill="#FCD34D" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Rheostat (Rh)</text>
      </g>

      <!-- Resistor R (Top center) -->
      <path d="M 360 80 L 375 60 L 390 100 L 405 60 L 420 100 L 435 60 L 450 100 L 465 80" fill="none" stroke="#38BDF8" stroke-width="5"/>
      <text x="412" y="45" fill="#38BDF8" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">Resistor (R)</text>

      <!-- Voltmeter (Parallel to R) -->
      <path d="M 340 80 L 340 180 L 490 180 L 490 80" fill="none" stroke="#EF4444" stroke-width="3"/>
      <circle cx="415" cy="180" r="25" fill="#1E293B" stroke="#EF4444" stroke-width="3"/>
      <text x="415" y="188" fill="#EF4444" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">V</text>
      <text x="415" y="230" fill="#F87171" font-family="sans-serif" font-size="13" font-weight="bold" text-anchor="middle">Voltmeter (Parallel)</text>

      <!-- Ammeter (Series on right) -->
      <circle cx="770" cy="240" r="25" fill="#1E293B" stroke="#3B82F6" stroke-width="3"/>
      <text x="770" y="248" fill="#3B82F6" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">A</text>
      <text x="820" y="245" fill="#60A5FA" font-family="sans-serif" font-size="13" font-weight="bold">Ammeter (Series)</text>

      <!-- Current Flow Arrow I -->
      <polygon points="120,220 115,235 125,235" fill="#34D399"/>
      <text x="90" y="230" fill="#34D399" font-family="sans-serif" font-size="15" font-weight="bold">I →</text>
    `
  },

  // 10. PHYSICS: Magnetic Field of a Solenoid
  {
    filename: 'phys_solenoid_magnetic_field.png',
    folder: '03_Physics_Optics_and_Circuits',
    chapter: 'Chapter 12: Magnetic Effects of Electric Current',
    title: 'Magnetic Field Pattern of a Current-Carrying Solenoid',
    subtitle: 'Electromagnetism',
    examTip: 'Field inside a long current-carrying solenoid is UNIFORM (parallel straight lines). Behaves identical to a bar magnet with N and S poles.',
    content: `
      <!-- Solenoid Coils -->
      <g transform="translate(240, 200)">
        <!-- Uniform internal magnetic field lines -->
        <line x1="-120" y1="35" x2="480" y2="35" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 4"/>
        <line x1="-120" y1="50" x2="480" y2="50" stroke="#38BDF8" stroke-width="3"/>
        <line x1="-120" y1="65" x2="480" y2="65" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 4"/>
        <text x="180" y="55" fill="#38BDF8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">★ UNIFORM FIELD INSIDE</text>

        <!-- Helical wire coils -->
        <ellipse cx="20" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>
        <ellipse cx="80" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>
        <ellipse cx="140" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>
        <ellipse cx="200" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>
        <ellipse cx="260" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>
        <ellipse cx="320" cy="50" rx="25" ry="55" fill="none" stroke="#F59E0B" stroke-width="6"/>

        <!-- North & South Poles -->
        <rect x="-80" y="25" width="50" height="50" rx="6" fill="#EF4444"/>
        <text x="-55" y="58" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">N</text>

        <rect x="370" y="25" width="50" height="50" rx="6" fill="#3B82F6"/>
        <text x="395" y="58" fill="#FFFFFF" font-family="sans-serif" font-size="24" font-weight="bold" text-anchor="middle">S</text>
      </g>

      <!-- External looping field lines N to S -->
      <path d="M 180 220 C 180 60, 600 60, 640 220" fill="none" stroke="#60A5FA" stroke-width="2.5"/>
      <polygon points="410,75 425,75 415,65" fill="#60A5FA"/>

      <path d="M 180 280 C 180 440, 600 440, 640 280" fill="none" stroke="#60A5FA" stroke-width="2.5"/>
      <polygon points="425,425 410,425 420,435" fill="#60A5FA"/>

      <text x="420" y="475" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Loops outside resemble Bar Magnet lines (N → S)</text>
    `
  }
];

async function generateAll() {
  console.log('Starting generation of Class 10 Science Activity Diagrams & Figures...');
  const zip = new JSZip();
  
  // Create folders inside ZIP
  const chemFolder = zip.folder('01_Chemistry_Activities_and_Figures');
  const bioFolder = zip.folder('02_Biology_Diagrams_and_Figures');
  const physFolder = zip.folder('03_Physics_Optics_and_Circuits');

  let readmeContent = `================================================================================
CLASS 10 NCERT SCIENCE COMPLETE ACTIVITY DIAGRAMS & FIGURES PACK (PNG FORMAT)
Created specifically for Class 10 Board Exam Aspirants & Practical Lab Prep
================================================================================

This archive contains high-definition (1000x700 PNG), textbook-accurate scientific
diagrams, lab apparatus setups, and optical ray diagrams for CBSE & State Boards.

CONTENTS INCLUDED:
--------------------------------------------------------------------------------
01_Chemistry_Activities_and_Figures/
  - chem_act_1_1_magnesium_ribbon.png (Burning Mg Ribbon, dazzling flame, MgO powder)
  - chem_act_1_7_electrolysis_of_water.png (Water electrolysis 2:1 volume H2:O2)
  - chem_act_2_3_zinc_acid_pop_test.png (Zn + H2SO4, soap bubbles, POP sound test)

02_Biology_Diagrams_and_Figures/
  - bio_human_heart_circulation.png (4 Chambers, thick LV wall, double circulation)
  - bio_nephron_structure.png (Bowman's capsule, Glomerulus, Loop of Henle, Collecting duct)
  - bio_neuron_and_reflex_arc.png (Cyton, dendrites, axon, myelin sheath, nerve endings)

03_Physics_Optics_and_Circuits/
  - phys_concave_mirror_ray_diagram.png (Object beyond C, Real inverted image at C & F)
  - phys_prism_dispersion_spectrum.png (VIBGYOR dispersion, wavelength deviation)
  - phys_ohms_law_circuit.png (V=IR, series Ammeter, parallel Voltmeter, rheostat)
  - phys_solenoid_magnetic_field.png (Uniform field inside, bar magnet resemblance)

FORMAT: 24-bit Lossless High-Resolution PNG
USAGE: Board exam revision, practical lab manual record sheets, school projects.
================================================================================
`;
  zip.file('README_CLASS_10_SCIENCE_DIAGRAMS.txt', readmeContent);

  const manifest = [];

  const allDiagramsList = [...diagrams, ...additionalDiagrams];

  for (const item of allDiagramsList) {
    const fullSvg = createSvgWrapper(item.title, item.chapter, item.subtitle, item.content, item.examTip);
    const pngPath = path.join(outputDir, item.filename);

    console.log(`Rendering ${item.filename}...`);
    const pngBuffer = await sharp(Buffer.from(fullSvg))
      .png({ quality: 100, compressionLevel: 9 })
      .toBuffer();

    fs.writeFileSync(pngPath, pngBuffer);

    // Add to appropriate folder in ZIP
    if (item.folder.startsWith('01_Chem')) {
      chemFolder.file(item.filename, pngBuffer);
    } else if (item.folder.startsWith('02_Bio')) {
      bioFolder.file(item.filename, pngBuffer);
    } else {
      physFolder.file(item.filename, pngBuffer);
    }

    manifest.push({
      filename: item.filename,
      title: item.title,
      chapter: item.chapter,
      subtitle: item.subtitle,
      url: `/diagrams/${item.filename}`
    });
  }

  // Generate ZIP file
  console.log('Creating ZIP archive...');
  const zipBuffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE', compressionOptions: { level: 9 } });
  const zipPath = path.join(downloadsDir, 'class_10_science_diagrams_and_figures.zip');
  fs.writeFileSync(zipPath, zipBuffer);
  console.log(`ZIP file successfully created at ${zipPath} (${(zipBuffer.length / 1024).toFixed(1)} KB)`);

  // Write a diagrams manifest JSON for the React frontend
  const manifestPath = path.join(process.cwd(), 'src', 'data', 'downloadableDiagrams.ts');
  const manifestTs = `export interface DownloadableDiagram {
  filename: string;
  title: string;
  chapter: string;
  subtitle: string;
  url: string;
}

export const CLASS_10_DIAGRAMS_ZIP_URL = '/downloads/class_10_science_diagrams_and_figures.zip';
export const CLASS_10_DIAGRAMS_COUNT = ${allDiagramsList.length};

export const DOWNLOADABLE_DIAGRAMS: DownloadableDiagram[] = ${JSON.stringify(manifest, null, 2)};
`;
  fs.writeFileSync(manifestPath, manifestTs);
  console.log('Manifest written to src/data/downloadableDiagrams.ts');
}

generateAll().catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
