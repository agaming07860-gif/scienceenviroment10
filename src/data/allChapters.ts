import { Chapter, SubjectId, UploadedResource } from '../types';
import { physicsChapters } from './physicsChapters';
import { chemistryChapters } from './chemistryChapters';
import { biologyChapters } from './biologyChapters';
import { allNCERTActivities } from './ncertActivities';

export { allNCERTActivities };

const rawChapters: Chapter[] = [
  ...physicsChapters,
  ...chemistryChapters,
  ...biologyChapters,
];

// Enrich each chapter with its sequence of NCERT activities
export const allChapters: Chapter[] = rawChapters.map((ch) => ({
  ...ch,
  activities: allNCERTActivities.filter((act) => act.chapterId === ch.id),
}));

// Canonical textbook chapter sequence (Chapter 1 to Chapter 16)
export const chapterSequenceOrder: string[] = [
  'chemical-reactions-equations',      // Ch 1
  'acids-bases-salts',                 // Ch 2
  'metals-and-non-metals',             // Ch 3
  'carbon-and-its-compounds',          // Ch 4
  'periodic-classification-elements',  // Ch 5
  'life-processes',                    // Ch 6
  'control-and-coordination',          // Ch 7
  'how-do-organisms-reproduce',        // Ch 8
  'heredity',                          // Ch 9
  'light-reflection-refraction',       // Ch 10 / Ch 9 Physics
  'human-eye-colourful-world',         // Ch 11 / Ch 10 Physics
  'electricity',                       // Ch 12 / Ch 11 Physics
  'magnetic-effects-electric-current', // Ch 13 / Ch 12 Physics
  'sources-of-energy',                 // Ch 14 Physics
  'our-environment',                   // Ch 15 Biology
  'sustainable-management-resources',  // Ch 16 Biology
];

// Returns chapters in exact textbook sequence
export const getChaptersInSequence = (): Chapter[] => {
  return [...allChapters].sort((a, b) => {
    const idxA = chapterSequenceOrder.indexOf(a.id);
    const idxB = chapterSequenceOrder.indexOf(b.id);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    return a.chapterNumber - b.chapterNumber;
  });
};

export const subjectMetadata: Record<
  SubjectId,
  {
    name: string;
    icon: string;
    description: string;
    chaptersCount: number;
    colorTheme: {
      primary: string;
      secondary: string;
      border: string;
      badge: string;
      text: string;
      lightBg: string;
      gradient: string;
    };
    keyTopics: string[];
  }
> = {
  physics: {
    name: 'Physics',
    icon: '⚛️',
    description: 'Master ray optics, circuits, electromagnetism, and energy physics with verified formulas & diagrams.',
    chaptersCount: 5,
    colorTheme: {
      primary: 'bg-[#2563EB] hover:bg-blue-700 text-white',
      secondary: 'bg-blue-50 text-[#2563EB] border-blue-200',
      border: 'border-[#2563EB]/40',
      badge: 'bg-blue-100 text-[#2563EB] border-blue-200',
      text: 'text-[#2563EB]',
      lightBg: 'bg-blue-50/70',
      gradient: 'from-[#2563EB] to-blue-800',
    },
    keyTopics: ['Light & Lenses', 'Human Eye', 'Electricity & Ohm’s Law', 'Magnetic Effects', 'Sources of Energy'],
  },
  chemistry: {
    name: 'Chemistry',
    icon: '🧪',
    description: 'Chemical equations balancing, pH indicators, metals reactivity, carbon compounds & periodic trends.',
    chaptersCount: 5,
    colorTheme: {
      primary: 'bg-[#059669] hover:bg-emerald-700 text-white',
      secondary: 'bg-emerald-50 text-[#059669] border-emerald-200',
      border: 'border-[#059669]/40',
      badge: 'bg-emerald-100 text-[#059669] border-emerald-200',
      text: 'text-[#059669]',
      lightBg: 'bg-emerald-50/70',
      gradient: 'from-[#059669] to-emerald-800',
    },
    keyTopics: ['Chemical Reactions', 'Acids, Bases & Salts', 'Metals & Metallurgy', 'Carbon & Compounds', 'Periodic Table'],
  },
  biology: {
    name: 'Biology',
    icon: '🧬',
    description: 'High-yield diagrams of heart & nephron, life processes, reflex action, reproduction & heredity laws.',
    chaptersCount: 6,
    colorTheme: {
      primary: 'bg-[#E11D48] hover:bg-rose-700 text-white',
      secondary: 'bg-rose-50 text-[#E11D48] border-rose-200',
      border: 'border-[#E11D48]/40',
      badge: 'bg-rose-100 text-[#E11D48] border-rose-200',
      text: 'text-[#E11D48]',
      lightBg: 'bg-rose-50/70',
      gradient: 'from-[#E11D48] to-rose-800',
    },
    keyTopics: ['Life Processes (Heart/Nephron)', 'Control & Brain', 'Reproduction', 'Heredity & Mendel Crosses', 'Environment & 10% Law', 'Natural Resources'],
  },
};

export const sampleUploadedResources: UploadedResource[] = [
  {
    id: 'up-1',
    subject: 'physics',
    chapterId: 'electricity',
    type: 'handwritten',
    title: 'Electricity Master Circuit Sheet & Joule Numericals',
    description: 'Handwritten color-coded notes covering series-parallel derivations, resistance stretching formulas, and 15 solved numericals.',
    author: 'Aarav Sharma (CBSE 98.4%)',
    date: 'August 28, 2026',
    fileName: 'Electricity_Topper_Notes_Color.pdf',
    fileSize: '3.2 MB',
    likes: 1240,
    views: 4520,
    keyFormulas: [
      'Current (I): I = Q / t (1 Ampere = 1 Coulomb / 1 Second)',
      'Potential Difference (V): V = W / Q (1 Volt = 1 Joule / 1 Coulomb)',
      "Ohm's Law: V = I × R (at constant temperature)",
      'Resistance Formula: R = ρ × (l / A), where ρ is resistivity in Ω·m',
      'Wire Stretching Rule: If length stretched by n times, new resistance R\' = n² × R',
      'Series Combination: Rs = R1 + R2 + R3 (Current remains same, V divides: V = V1 + V2 + V3)',
      'Parallel Combination: 1/Rp = 1/R1 + 1/R2 + 1/R3 (Voltage remains same, I divides)',
      "Joule's Law of Heating: H = I² × R × t = V × I × t = (V² / R) × t",
      'Electric Power (P): P = V × I = I² × R = V² / R (Unit: Watt)',
      'Commercial Unit of Energy: 1 kWh = 1 Unit = 3.6 × 10⁶ Joules'
    ],
    examTips: [
      'In wire stretching numericals, remember that volume remains constant (V = A × l). If length is doubled (l\' = 2l), area halves (A\' = A/2), so new resistance is 4R!',
      'Ammeters must ALWAYS be connected in series (low resistance) and Voltmeters in parallel (high resistance).',
      'When calculating electricity bills, always convert power to Kilowatts (kW) and time to hours (h) before multiplying with the unit rate.',
      'Alloys like Nichrome are used in heating elements because they have high resistivity and do NOT oxidize (burn) easily at high temperatures.'
    ],
    notesText: `TOPPER HANDWRITTEN REVISION NOTES: ELECTRICITY
===================================================

1. ELECTRIC CURRENT & CHARGE:
• Electric current is the rate of flow of electric charges: I = Q / t
• SI unit of charge is Coulomb (C). Charge on one electron = 1.6 × 10⁻¹⁹ C.
• Number of electrons in 1 Coulomb = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons.
• Conventional current flows from positive to negative terminal, opposite to the direction of electron flow.

2. ELECTRIC POTENTIAL & POTENTIAL DIFFERENCE:
• Potential difference V between two points = Work done in moving unit positive charge from one point to another: V = W / Q.
• 1 Volt is defined as the potential difference between two points when 1 Joule of work is done in moving 1 Coulomb of charge: 1 V = 1 J / 1 C.
• Measured by Voltmeter (always connected in parallel across the resistor).

3. OHM'S LAW:
• At constant temperature, current flowing through a metallic conductor is directly proportional to potential difference across its ends: V ∝ I  =>  V = IR.
• Slope of V-I graph gives Resistance (R = V / I). Steeper slope means higher resistance!

4. FACTORS AFFECTING RESISTANCE:
• Resistance is directly proportional to length: R ∝ l
• Inversely proportional to area of cross-section: R ∝ 1/A
• Nature of material (Resistivity ρ) and Temperature (increases with temperature for metals).
• Formula: R = ρ (l / A). SI unit of resistivity ρ is Ohm-meter (Ω·m).
• Note: Resistivity is an intrinsic property of the material; it depends on temperature and nature of material, NOT on length or thickness!

5. SERIES vs PARALLEL COMBINATION DERIVATION:
A) Resistors in Series:
   - Same current (I) flows through each resistor.
   - Total potential difference: V = V1 + V2 + V3
   - By Ohm's law: I·Rs = I·R1 + I·R2 + I·R3
   - Therefore: Rs = R1 + R2 + R3.
   - Result: Equivalent resistance is greater than the largest individual resistance.

B) Resistors in Parallel:
   - Potential difference (V) is identical across each branch.
   - Total current divides: I = I1 + I2 + I3
   - By Ohm's law: V/Rp = V/R1 + V/R2 + V/R3
   - Therefore: 1/Rp = 1/R1 + 1/R2 + 1/R3.
   - Result: Equivalent resistance is smaller than the smallest individual resistance.
   - Advantage in domestic circuits: Each appliance operates independently at full 220V, and failure of one does not turn off others.

6. HEATING EFFECT & JOULE'S LAW:
• Heat produced H = I²Rt.
• Depends directly on square of current, resistance, and time of flow.
• Applications: Electric iron, toaster, electric kettle, safety fuse wire (low melting point, lead-tin alloy).

7. 10 HIGH-YIELD SOLVED NUMERICALS SUMMARY:
• Example 1: Wire of resistance 20 Ω is drawn out so that its length is increased to twice its original length. Calculate its new resistance.
  Solution: l' = 2l, A' = A/2. R' = ρ(2l / (A/2)) = 4 × ρ(l/A) = 4 × 20 Ω = 80 Ω.
• Example 2: Two lamps, one rated 100 W at 220 V and other 60 W at 220 V, are connected in parallel to 220 V mains. What current is drawn from the line?
  Solution: I1 = P1/V = 100/220 = 0.45 A. I2 = P2/V = 60/220 = 0.27 A. Total I = 0.45 + 0.27 = 0.72 A.`
  },
  {
    id: 'up-2',
    subject: 'chemistry',
    chapterId: 'chemical-reactions-equations',
    type: 'reactions',
    title: 'Top 35 Balanced Chemical Equations with Color Changes',
    description: 'Complete list of all NCERT activities reactions, observation notes, and precipitate colors for Board Exams.',
    author: 'Dr. Priya Mehta (Senior Science Faculty)',
    date: 'August 29, 2026',
    fileName: 'Chemistry_Reaction_Bank_Class10.pdf',
    fileSize: '1.8 MB',
    likes: 2180,
    views: 8930,
    keyFormulas: [
      'Burning Magnesium: 2Mg(s) + O₂(g) → 2MgO(s) (Dazzling white flame + White ash)',
      'Lead Nitrate Decomposition: 2Pb(NO₃)₂(s) —Δ→ 2PbO(s) + 4NO₂(g) + O₂(g) (Brown fumes of NO₂ + Yellow residue PbO)',
      'Ferrous Sulphate Heating: 2FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂(g) + SO₃(g) (Green crystals turn reddish-brown + pungent smell of burning sulphur)',
      'Slaking of Lime: CaO(s) + H₂O(l) → Ca(OH)₂(aq) + Heat (Vigorous exothermic reaction)',
      'Lime Water Test: Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s)↓ + H₂O(l) (Turns milky due to insoluble white CaCO₃)',
      'Excess CO₂ in Lime Water: CaCO₃(s) + H₂O(l) + CO₂(g) → Ca(HCO₃)₂(aq) (Milkiness disappears due to soluble calcium hydrogen carbonate)',
      'Precipitation Reaction: Na₂SO₄(aq) + BaCl₂(aq) → BaSO₄(s)↓ + 2NaCl(aq) (Insoluble white precipitate of BaSO₄)',
      'Lead Iodide Precipitation: Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq) (Bright yellow precipitate of PbI₂)',
      'Iron in Copper Sulphate: Fe(s) + CuSO₄(aq) → FeSO₄(aq) + Cu(s) (Blue solution turns pale green, reddish-brown copper deposits on nail)',
      'Black Copper Oxide Formation: 2Cu(s) + O₂(g) —Δ→ 2CuO(s) (Brown copper powder turns black)'
    ],
    examTips: [
      'In Board exam questions asking "What do you observe?", NEVER just write the reaction! You must state the physical observation: color change, evolution of gas (bubbles/fumes/smell), temperature change, or precipitate formation.',
      'Always remember: Ferrous sulphate crystals have 7 water molecules (FeSO₄·7H₂O - green vitriol). On gentle heating, it first loses water to become white anhydrous FeSO₄, and then decomposes on strong heating.',
      'Brown fumes are ALWAYS Nitrogen Dioxide gas (NO₂). Rotten egg smell is Hydrogen Sulphide (H₂S). Burning sulphur smell is Sulphur Dioxide (SO₂).'
    ],
    notesText: `NCERT CHEMICAL REACTIONS & OBSERVATION COMPENDIUM (CLASS 10 BOARDS)
===================================================================

CHAPTER 1: CHEMICAL REACTIONS AND EQUATIONS (ALL NCERT ACTIVITIES INCLUDED)

1. ACTIVITY 1.1: BURNING OF MAGNESIUM RIBBON
• Reaction: 2Mg(s) + O₂(g) → 2MgO(s) + Heat + Light
• Observation: Burns with a dazzling white flame. White powder of Magnesium Oxide (MgO) is formed.
• Nature of Oxide: Basic in nature (turns red litmus blue when dissolved in water: MgO + H₂O → Mg(OH)₂).
• Board Question: Why should a magnesium ribbon be cleaned before burning in air?
  Ans: To remove the protective layer of basic magnesium carbonate / oxide formed by reaction with atmospheric moisture and oxygen.

2. ACTIVITY 1.2: PRECIPITATION OF LEAD IODIDE
• Reaction: Pb(NO₃)₂(aq) + 2KI(aq) → PbI₂(s)↓ + 2KNO₃(aq)
• Reactants: Colorless solution of Lead Nitrate + Colorless solution of Potassium Iodide.
• Observation: Instant formation of a brilliant yellow precipitate of Lead(II) Iodide (PbI₂).
• Type: Double displacement and Precipitation reaction.

3. ACTIVITY 1.3: ZINC GRANULES WITH DILUTE ACID
• Reaction: Zn(s) + H₂SO₄(aq) → ZnSO₄(aq) + H₂(g) + Heat
• Observation: Effervescence with evolution of colorless, odorless Hydrogen gas. Flask feels warm (exothermic).
• Test for Gas: Hydrogen gas burns with a characteristic 'pop' sound when a burning candle is brought near the mouth of the test tube.

4. ACTIVITY 1.4: SLAKING OF QUICKLIME
• Reaction: CaO(s) (Quicklime) + H₂O(l) → Ca(OH)₂(aq) (Slaked lime) + Enormous Heat
• Observation: Hissing sound, water begins to boil, beaker becomes intensely hot.
• Type: Combination reaction and highly exothermic reaction.
• Whitewashing mechanism: Slaked lime Ca(OH)₂ applied on walls reacts slowly with atmospheric CO₂ to form a thin, shiny layer of Calcium Carbonate (CaCO₃) after two to three days:
  Ca(OH)₂(aq) + CO₂(g) → CaCO₃(s) + H₂O(l).

5. ACTIVITY 1.5: THERMAL DECOMPOSITION OF FERROUS SULPHATE
• Reaction 1 (Dehydration): FeSO₄·7H₂O(s) —Δ→ FeSO₄(s) + 7H₂O(g) (Green crystals turn white)
• Reaction 2 (Decomposition): 2FeSO₄(s) —Δ→ Fe₂O₃(s) + SO₂(g) + SO₃(g)
• Observations:
  1. Green color of crystals changes to reddish-brown Ferric Oxide (Fe₂O₃).
  2. Pungent suffocating smell of burning sulphur due to emission of SO₂ and SO₃ gases.
  3. Water droplets condense on the cooler inner parts of the boiling tube.

6. ACTIVITY 1.6: THERMAL DECOMPOSITION OF LEAD NITRATE
• Reaction: 2Pb(NO₃)₂(s) —Δ→ 2PbO(s) + 4NO₂(g) + O₂(g)
• Observations:
  1. White lead nitrate powder crackles on heating.
  2. Dense reddish-brown fumes of Nitrogen Dioxide (NO₂) gas are evolved.
  3. Yellow solid residue of Lead(II) Oxide (PbO) remains in the boiling tube (yellow when hot, reddish-yellow when cold).

7. ACTIVITY 1.7: ELECTROLYSIS OF WATER
• Reaction: 2H₂O(l) —electric current→ 2H₂(g) + O₂(g)
• Observations:
  - Gas at Cathode (-ve electrode): Hydrogen gas (H₂). Volume is twice that of oxygen!
  - Gas at Anode (+ve electrode): Oxygen gas (O₂).
  - Volume ratio H₂ : O₂ = 2 : 1 because water consists of 2 parts hydrogen and 1 part oxygen by volume (H₂O).

8. ACTIVITY 1.8: PHOTOCHEMICAL DECOMPOSITION OF SILVER SALTS
• Reaction 1: 2AgCl(s) (White) —Sunlight→ 2Ag(s) (Grey) + Cl₂(g) (Pungent yellowish-green gas)
• Reaction 2: 2AgBr(s) (Pale Yellow) —Sunlight→ 2Ag(s) (Grey) + Br₂(g) (Brown gas)
• Application: Used in black-and-white photography.`
  },
  {
    id: 'up-3',
    subject: 'biology',
    chapterId: 'life-processes',
    type: 'diagrams',
    title: 'Step-by-Step Labeled Diagrams: Heart, Nephron & Stomata',
    description: 'Neat hand-drawn sketches with exam labeling guidelines, common mistakes highlighted, and 5-mark answer template.',
    author: 'Rhea Patel (CBSE Science Topper)',
    date: 'August 26, 2026',
    fileName: 'LifeProcesses_Diagrams_ExamMaster.pdf',
    fileSize: '4.5 MB',
    likes: 3410,
    views: 12600,
    keyFormulas: [
      'Photosynthesis: 6CO₂ + 12H₂O —(Light/Chlorophyll)→ C₆H₁₂O₆ + 6O₂ + 6H₂O',
      'Aerobic Respiration: C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + 38 ATP (Occurs in Mitochondria)',
      'Anaerobic in Yeast: Glucose → Pyruvate (3C) → 2 Ethanol + 2 CO₂ + 2 ATP',
      'Anaerobic in Muscles: Glucose → Pyruvate (3C) → Lactic acid (3C) + 2 ATP (Causes cramps during sudden vigorous exercise)',
      'Nephron Filtration: Glomerular Filtration → Selective Reabsorption (glucose, amino acids, salts, water) → Tubular Secretion'
    ],
    examTips: [
      'In Human Heart diagrams: Left ventricle has the THICKEST muscular wall because it has to pump oxygenated blood to all distant tissues under high pressure!',
      'Ventricles have thicker walls than atria because atria only pump blood into adjacent ventricles, while ventricles pump blood to organs.',
      'Valves (Tricuspid, Bicuspid, Semilunar) ensure blood flows in only ONE direction and prevent backflow when atria or ventricles contract.',
      'In Nephron labeling: Always correctly identify Glomerulus (capillary knot), Bowman\'s capsule (cup-shaped structure), Henle\'s loop (hairpin loop), and Collecting duct.'
    ],
    notesText: `HIGH-YIELD DIAGRAM GUIDE & SCHEMATIC NOTES: LIFE PROCESSES
=========================================================

1. SECTIONAL VIEW OF THE HUMAN HEART (Double Circulation Mechanism):
• Structure & Chambers:
  - Right Atrium: Receives deoxygenated blood from superior and inferior vena cava.
  - Right Ventricle: Pumps deoxygenated blood via Pulmonary Artery to the lungs for oxygenation.
  - Left Atrium: Receives freshly oxygenated blood from lungs via Pulmonary Veins.
  - Left Ventricle: Pumps oxygenated blood through the Aorta to the entire body at high systolic pressure (~120 mm Hg).

• Double Circulation Pathway:
  1. Pulmonary Circulation:
     Right Ventricle -> Pulmonary Artery -> Lungs (capillaries oxygenate blood) -> Pulmonary Veins -> Left Atrium.
  2. Systemic Circulation:
     Left Ventricle -> Aorta -> Body Tissues -> Vena Cava -> Right Atrium.
  - Significance of Double Circulation: Completely separates oxygenated and deoxygenated blood, ensuring highly efficient oxygen delivery required for maintaining high body temperature in warm-blooded animals (birds and mammals).

2. STRUCTURE OF A NEPHRON (The Functional Unit of Kidney):
• 1 to 1.2 million nephrons exist in each human kidney.
• Key Labeled Parts:
  1. Bowman's Capsule: Double-walled cup enclosing the Glomerulus.
  2. Glomerulus: High-pressure capillary tuft branching from afferent renal arteriole. Performs ultrafiltration.
  3. Proximal Convoluted Tubule (PCT): Major site of selective reabsorption (100% glucose, amino acids, 85% water and salts).
  4. Loop of Henle: Descending limb permeable to water; ascending limb permeable to electrolytes. Concentrates urine.
  5. Distal Convoluted Tubule (DCT): Regulated reabsorption of water and secretion of ions (K⁺, H⁺).
  6. Collecting Duct: Receives processed urine from multiple nephrons and drains into the renal pelvis -> ureter.

3. OPEN AND CLOSED STOMATAL PORES:
• Guard Cells: Kidney/bean-shaped epidermal cells containing chloroplasts.
  - When water flows INTO guard cells -> Cells swell (become turgid) -> Outer thin wall bulges outwards -> Inner thick curved wall is pulled apart -> Stomatal pore OPENS.
  - When water flows OUT of guard cells -> Cells lose water (become flaccid) -> Elastic inner walls straighten -> Stomatal pore CLOSES.
• Function: Gas exchange (CO₂ in, O₂ out) and Transpiration pull for ascent of sap.

4. ALVEOLI - THE RESPIRATORY EXCHANGE SURFACE:
• Millions of balloon-like structures in lungs providing ~80 m² surface area (size of a tennis court!).
• Extremely thin walls (single cell thick) lined with extensive network of blood capillaries for rapid passive diffusion of gases.`
  },
  {
    id: 'up-4',
    subject: 'chemistry',
    chapterId: 'carbon-and-its-compounds',
    type: 'notes',
    title: 'Carbon Compounds One-Shot Revision & Micelle Guide',
    description: 'Concise summary of functional groups, homologous series, esterification & saponification step-by-step reactions.',
    author: 'Kunal Verma (Delhi Public School)',
    date: 'August 30, 2026',
    fileName: 'Carbon_Compounds_SuperSummary.pdf',
    fileSize: '2.1 MB',
    likes: 980,
    views: 3120,
    keyFormulas: [
      'Alkanes (Saturated Hydrocarbons): CnH2n+2 (Single covalent bonds only)',
      'Alkenes (Unsaturated Hydrocarbons): CnH2n (At least one C=C double bond)',
      'Alkynes (Unsaturated Hydrocarbons): CnH2n-2 (At least one C≡C triple bond)',
      'Esterification: CH₃COOH + C₂H₅OH —(conc. H₂SO₄)→ CH₃COOC₂H₅ (Ethyl ethanoate, sweet fruity smell) + H₂O',
      'Saponification: CH₃COOC₂H₅ + NaOH → CH₃COONa (Sodium ethanoate) + C₂H₅OH (Ethanol)',
      'Reaction of Ethanol with Sodium: 2C₂H₅OH + 2Na → 2C₂H₅ONa (Sodium ethoxide) + H₂↑ (Effervescence)',
      'Dehydration of Ethanol: C₂H₅OH —(Hot conc. H₂SO₄ at 443 K)→ CH₂=CH₂ (Ethene) + H₂O'
    ],
    examTips: [
      'Versatile nature of carbon is due to TWO unique reasons: Catenation (self-linking ability to form long chains, branched chains, and rings) and Tetravalency (combines with 4 other atoms).',
      'Difference between Saturated and Unsaturated: Saturated hydrocarbons burn with clean blue flame and give substitution reactions. Unsaturated burn with yellow sooty flame and decolorize bromine water (addition reaction).',
      'Conc. H₂SO₄ acts as a Dehydrating Agent in the conversion of ethanol to ethene by removing water molecules.'
    ],
    notesText: `SUPER SUMMARY & CONCEPT MAP: CARBON AND ITS COMPOUNDS
=====================================================

1. UNIQUE NATURE OF CARBON:
• Atomic Number: 6. Electronic Configuration: (2, 4).
• Cannot gain 4 electrons to form C⁴⁻ (difficult for nucleus with 6 protons to hold 10 electrons).
• Cannot lose 4 electrons to form C⁴⁺ (requires enormous ionization energy to remove 4 electrons).
• Solution: Carbon always shares its 4 valence electrons with other carbon or other elements to form strong COVALENT BONDS.

2. HOMOLOGOUS SERIES & CHARACTERISTICS:
• A family of organic compounds having the same functional group and similar chemical properties.
• Successive members differ by a -CH₂- unit.
• Difference in molecular mass between adjacent members = 14 atomic mass units (u).
• Show a regular gradation in physical properties (melting point, boiling point, density increase with molecular weight).

3. FUNCTIONAL GROUPS QUICK MATRIX:
• Haloalkane (-Cl, -Br): e.g., Chloromethane (CH₃Cl)
• Alcohol (-OH): Suffix '-ol', e.g., Ethanol (CH₃CH₂OH)
• Aldehyde (-CHO): Suffix '-al', e.g., Ethanal (CH₃CHO)
• Ketone (>C=O): Suffix '-one', e.g., Propanone (CH₃COCH₃ - smallest ketone, requires 3 carbons!)
• Carboxylic Acid (-COOH): Suffix '-oic acid', e.g., Ethanoic acid (CH₃COOH)

4. IMPORTANT CHEMICAL REACTIONS OF ETHANOL & ETHANOIC ACID:
A) Combustion:
   CH₃CH₂OH + 3O₂ → 2CO₂ + 3H₂O + Heat & Light
B) Controlled Oxidation with Alkaline KMnO₄ or Acidified K₂Cr₂O₇:
   CH₃CH₂OH —(Alkaline KMnO₄ + Heat)→ CH₃COOH (Ethanol oxidizes to Ethanoic Acid)
C) Reaction with Sodium Metal:
   2CH₃CH₂OH + 2Na → 2CH₃CH₂ONa (Sodium ethoxide) + H₂↑ (Rapid bubbling)
D) Esterification Reaction (Test for Carboxylic Acid & Alcohol):
   Heating ethanoic acid with absolute ethanol in presence of few drops of concentrated sulphuric acid gives Ethyl Ethanoate, which has a sweet fruity smell.
E) Saponification (Preparation of Soap):
   Esters react in the presence of an acid or a base to give back the alcohol and carboxylic acid salt. Alkaline hydrolysis of ester produces soap!

5. CLEANSING ACTION OF SOAPS & MICELLE FORMATION:
• Soap molecule is sodium or potassium salt of long-chain fatty acid: R-COO⁻ Na⁺.
• Dual nature of soap molecule:
  1. Hydrophobic tail (Hydrocarbon chain): Oil-loving, water-repelling. Dissolves in grease and dirt.
  2. Hydrophilic head (Ionic group -COO⁻ Na⁺): Water-loving, dissolves in water.
• Formation of Micelle:
  When soap is dispersed in water, the hydrocarbon tails point inwards toward the center of the sphere (trapping the oily dirt droplet), while the ionic heads point outwards facing the water.
• Emulsion: The oily dirt is pulled into water, forming a stable emulsion. Rinsing with water washes away the micelles containing the trapped dirt.`
  },
  {
    id: 'up-5',
    subject: 'physics',
    chapterId: 'light-reflection-refraction',
    type: 'formulas',
    title: 'Ray Optics Sign Convention Matrix & Lens Formula Sheet',
    description: 'All 6 concave mirror ray diagrams + 6 convex lens ray diagrams with object position vs image properties summary table.',
    author: 'Ananya Roy (Kendriya Vidyalaya)',
    date: 'August 31, 2026',
    fileName: 'Light_Ray_Diagrams_Formula_Sheet.pdf',
    fileSize: '2.6 MB',
    likes: 1850,
    views: 6740,
    keyFormulas: [
      'Mirror Formula: 1/f = 1/v + 1/u',
      'Mirror Magnification: m = h\'/h = -v/u',
      'Lens Formula: 1/f = 1/v - 1/u (Note: minus sign!)',
      'Lens Magnification: m = h\'/h = +v/u (Note: plus sign!)',
      'Power of Lens: P = 1 / f (in meters) (SI Unit: Dioptre, D)',
      'Combined Power: P_total = P1 + P2 + P3...',
      "Snell's Law: n = sin(i) / sin(r) = v1 / v2",
      'Absolute Refractive Index: n = c / v (where c = 3 × 10⁸ m/s)',
      'Relative Refractive Index: n21 = v1 / v2 = n2 / n1'
    ],
    examTips: [
      'New Cartesian Sign Convention Golden Rules: Object distance (u) is ALWAYS negative for all mirrors and lenses.',
      'Focal length (f) is ALWAYS NEGATIVE for Concave mirror and Concave lens.',
      'Focal length (f) is ALWAYS POSITIVE for Convex mirror and Convex lens.',
      'Magnification (m): If m is negative, image is REAL and INVERTED. If m is positive, image is VIRTUAL and ERECT. If |m| > 1, image is enlarged; if |m| < 1, diminished; if |m| = 1, same size.',
      'Always convert focal length to meters before calculating Power (P = 1/f). A lens of focal length +25 cm has P = 1/(+0.25 m) = +4 D.'
    ],
    notesText: `COMPLETE RAY OPTICS FORMULAS & SIGN CONVENTION GUIDE
===================================================

1. NEW CARTESIAN SIGN CONVENTION MATRIX:
• Pole (P) or Optical Centre (O) is taken as origin (0, 0).
• Principal axis is taken as the X-axis.
• Distance measured in the direction of incident light (+ve X-axis) is POSITIVE.
• Distance measured against incident light (-ve X-axis) is NEGATIVE.
• Height measured upwards perpendicular to principal axis (+Y) is POSITIVE.
• Height measured downwards perpendicular to principal axis (-Y) is NEGATIVE.

SIGN SUMMARY TABLE:
Parameter            | Concave Mirror | Convex Mirror | Convex Lens | Concave Lens
---------------------+----------------+---------------+-------------+--------------
Object dist (u)      | ALWAYS -ve     | ALWAYS -ve    | ALWAYS -ve  | ALWAYS -ve
Focal length (f)     | ALWAYS -ve     | ALWAYS +ve    | ALWAYS +ve  | ALWAYS -ve
Radius of curvature  | ALWAYS -ve     | ALWAYS +ve    | ALWAYS +ve  | ALWAYS -ve
Image dist (v) Real  | -ve (in front) | Never Real    | +ve (behind)| Never Real
Image dist (v) Virt  | +ve (behind)   | +ve (behind)  | -ve (same)  | -ve (same)

2. CONCAVE MIRROR - ALL 6 RAY DIAGRAM POSITIONS:
1. Object at Infinity: Image at Focus (F), Real & Inverted, Highly diminished (point size).
2. Object Beyond C: Image between F and C, Real & Inverted, Diminished.
3. Object at C: Image at C, Real & Inverted, SAME SIZE AS OBJECT! (m = -1).
4. Object between C and F: Image beyond C, Real & Inverted, Enlarged / Magnified.
5. Object at F: Image at Infinity, Real & Inverted, Highly enlarged.
6. Object between Pole (P) and F: Image BEHIND MIRROR, VIRTUAL & ERECT, ENLARGED! (Used in shaving/dentist mirrors).

3. CONVEX LENS - ALL 6 CASES:
1. Object at Infinity: Image at F2, Real & Inverted, Point sized.
2. Object Beyond 2F1: Image between F2 and 2F2, Real & Inverted, Diminished.
3. Object at 2F1: Image at 2F2, Real & Inverted, Same size as object (m = -1).
4. Object between F1 and 2F1: Image beyond 2F2, Real & Inverted, Enlarged.
5. Object at F1: Image at Infinity, Real & Inverted, Highly enlarged.
6. Object between Optical Center (O) and F1: Image on SAME SIDE, VIRTUAL & ERECT, ENLARGED! (Used as a simple magnifying glass).

4. REFRACTIVE INDEX & LAWS OF REFRACTION:
• Refraction occurs because speed of light changes when traveling from one medium to another.
• Light bends TOWARDS normal when traveling from optically rarer to denser medium (speed decreases).
• Light bends AWAY FROM normal when traveling from optically denser to rarer medium (speed increases).
• Lateral Displacement: Perpendicular distance between incident ray and emergent ray passing through a rectangular glass slab. Dependent on thickness of slab, refractive index, and angle of incidence.`
  },
  {
    id: 'up-6',
    subject: 'biology',
    chapterId: 'heredity',
    type: 'practice',
    title: 'Mendel Crosses & Sex Determination Practice Sheet with Punnett Squares',
    description: '30 high-probability genetics word problems with full step-by-step Punnett square solutions for 2026 Boards.',
    author: 'Vikram Singh (Army Public School)',
    date: 'August 25, 2026',
    fileName: 'Heredity_Punnett_Square_Worksheet.pdf',
    fileSize: '1.5 MB',
    likes: 1420,
    views: 5100,
    keyFormulas: [
      'Monohybrid F2 Phenotypic Ratio: 3 : 1 (3 Tall : 1 Dwarf)',
      'Monohybrid F2 Genotypic Ratio: 1 : 2 : 1 (1 TT : 2 Tt : 1 tt)',
      'Dihybrid F2 Phenotypic Ratio: 9 : 3 : 3 : 1 (Round Yellow : Round Green : Wrinkled Yellow : Wrinkled Green)',
      'Human Sex Chromosomes: Female = 44 + XX (Homogametic, all eggs carry X)',
      'Human Sex Chromosomes: Male = 44 + XY (Heterogametic, 50% sperm carry X, 50% carry Y)',
      'Probability of having a male or female child is always 50% (1 : 1)'
    ],
    examTips: [
      'Why did Mendel choose Garden Pea (Pisum sativum)? 1. Easy to grow with short life cycle. 2. Distinct, easily observable contrasting traits. 3. Bisexual flowers capable of both self-pollination and cross-pollination. 4. Produces large number of seeds in single generation.',
      'In sex determination questions: Father is ALWAYS responsible for sex of child because mother produces only X-bearing eggs, while sperm can carry either X or Y.',
      'In Punnett squares, always clearly state Gametes, Genotypes of offspring, Phenotypic ratio, and Genotypic ratio.'
    ],
    notesText: `GENETICS, MENDEL'S LAWS & SEX DETERMINATION MASTER SHEET
=========================================================

1. BASIC GENETICS TERMINOLOGY:
• Gene: Unit of inheritance located on chromosomes.
• Alleles: Alternative forms of a gene (e.g., T for tall, t for dwarf).
• Dominant Allele: Expresses itself in both homozygous (TT) and heterozygous (Tt) conditions.
• Recessive Allele: Expresses only in homozygous condition (tt).
• Phenotype: Observable physical appearance (Tall or Dwarf).
• Genotype: Genetic constitution (TT, Tt, or tt).

2. MONOHYBRID CROSS (Inheritance of ONE trait - Plant Height):
• Parents: Pure Tall (TT) × Pure Dwarf (tt)
• Gametes: T from tall, t from dwarf
• F1 Generation: All heterozygous Tall (Tt).
  Observation: No intermediate height plant appeared; only one parental trait was expressed!
• Selfing of F1 (Tt × Tt):
  Gametes: T, t from each parent.
  Offspring (Punnett Square):
          |   T   |   t   |
      ----+-------+-------+
        T |  TT   |  Tt   |
      ----+-------+-------+
        t |  Tt   |  tt   |
• Results in F2:
  - Phenotypic Ratio: 3 Tall : 1 Dwarf (75% tall, 25% dwarf)
  - Genotypic Ratio: 1 TT : 2 Tt : 1 tt (1 Homozygous Tall : 2 Heterozygous Tall : 1 Homozygous Dwarf)

3. DIHYBRID CROSS (Inheritance of TWO independent traits):
• Seed Shape (Round R / Wrinkled r) and Seed Color (Yellow Y / Green y).
• Parents: RRYY (Round Yellow) × rryy (Wrinkled Green)
• F1 Generation: All RrYy (Round Yellow).
• Selfing of F1 gives 16 combinations:
  - 9 Round Yellow (R_Y_)
  - 3 Round Green (R_yy)
  - 3 Wrinkled Yellow (rrY_)
  - 1 Wrinkled Green (rryy)
• Phenotypic Ratio = 9 : 3 : 3 : 1.
• Law of Independent Assortment: Alleles of two different genes assort independently of one another during gamete formation.

4. MECHANISM OF SEX DETERMINATION IN HUMANS:
• Total 23 pairs of chromosomes in each human body cell (46 chromosomes):
  - 22 pairs are Autosomes (identical in males and females).
  - 1 pair is Sex Chromosomes (Allosomes):
    * Females have a perfect pair: XX (Homogametic)
    * Males have a mismatched pair: XY (Heterogametic)
• Cross for Sex Determination:
  Mother (XX) produces ONLY ONE type of ovum: all containing 'X' chromosome.
  Father (XY) produces TWO types of sperms: 50% carrying 'X' and 50% carrying 'Y'.
  - If X-sperm fertilizes X-ovum -> Zygote is XX -> Female Child (Girl).
  - If Y-sperm fertilizes X-ovum -> Zygote is XY -> Male Child (Boy).
• Conclusion: The genetic sex of the child is determined purely by the type of sperm contributed by the father. There is a strictly 50:50 chance for either sex in every pregnancy.`
  },
];

export function getChapterById(id: string): Chapter | undefined {
  return allChapters.find((c) => c.id === id);
}

export function getChaptersBySubject(subject: SubjectId): Chapter[] {
  return allChapters.filter((c) => c.subject === subject);
}
