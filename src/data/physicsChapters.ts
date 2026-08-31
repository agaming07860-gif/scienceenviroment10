import { Chapter } from '../types';

export const physicsChapters: Chapter[] = [
  {
    id: 'light-reflection-refraction',
    subject: 'physics',
    chapterNumber: 9, // NCERT standard chapter 9/10
    title: 'Light – Reflection and Refraction',
    tagline: 'Spherical mirrors, lenses, refraction laws, Snell’s law, mirror & lens formula',
    boardWeightage: '7 – 9 Marks',
    subtopics: [
      'Reflection of light & Spherical Mirrors',
      'Image formation by Concave & Convex Mirrors',
      'Sign Convention (Cartesian)',
      'Mirror Formula & Magnification',
      'Refraction & Laws of Refraction (Snell’s Law)',
      'Refractive Index & Optical Density',
      'Refraction through Spherical Lenses',
      'Lens Formula, Magnification & Power of Lens',
    ],
    summary:
      'Light travels in straight lines. Reflection occurs from polished surfaces obeying laws of reflection. Refraction is the bending of light when entering another medium due to speed change. Mirrors form images by reflection; lenses form images by refraction.',
    notes: [
      {
        id: 'light-sec-1',
        title: '1. Reflection of Light & Spherical Mirrors',
        subheading: 'Laws of reflection & Mirror types',
        content:
          'Reflection is the phenomenon of bouncing back of light rays in the same medium upon striking a polished surface. Angle of incidence equals angle of reflection (∠i = ∠r). The incident ray, reflected ray, and normal lie in the same plane.',
        keyPoints: [
          'Concave Mirror: Converging mirror. Forms real & inverted images (except when object is between pole P and focus F → forms virtual & erect image behind mirror).',
          'Convex Mirror: Diverging mirror. Always forms virtual, erect, and diminished images. Field of view is wide, hence used as rear-view mirrors in vehicles.',
          'Focus (F) & Radius of Curvature (R): For spherical mirrors of small aperture, Focal Length f = R / 2.',
        ],
        boardExamTip:
          'Remember: When object is placed between Focus (F) and Pole (P) of a concave mirror, image is virtual, erect, magnified, and formed BEHIND the mirror (Used by dentists and for shaving).',
        formulaOrReaction: 'f = R / 2',
      },
      {
        id: 'light-sec-2',
        title: '2. Sign Convention & Mirror Formula',
        subheading: 'New Cartesian Sign Convention',
        content:
          'All distances are measured from the Pole (P). Distances in direction of incident ray (+x) are positive; opposite to incident light (-x) are negative. Heights upward (+y) are positive; downward (-y) are negative. Object distance (u) is ALWAYS negative.',
        keyPoints: [
          'Concave Mirror: Focal length (f) is always NEGATIVE.',
          'Convex Mirror: Focal length (f) is always POSITIVE.',
          'Mirror Formula: (1/f) = (1/v) + (1/u)',
          'Magnification (m): m = (Height of image h\') / (Height of object h) = -v / u',
          'If m is negative: Image is Real & Inverted. If m is positive: Image is Virtual & Erect.',
        ],
        boardExamTip:
          'In numericals, never forget to substitute u with a negative sign (e.g. u = -20 cm). If m = -1, object is at Center of Curvature C (v = -2f).',
        formulaOrReaction: '1/f = 1/v + 1/u   |   m = h\'/h = -v/u',
      },
      {
        id: 'light-sec-3',
        title: '3. Refraction of Light & Snell’s Law',
        subheading: 'Bending of light across optical boundaries',
        content:
          'When light travels from one transparent medium to another obliquely, its direction and speed change at the interface. Light bending towards normal: Rarer to Denser (speed decreases). Light bending away from normal: Denser to Rarer (speed increases).',
        keyPoints: [
          'First Law: Incident ray, refracted ray, and normal at point of incidence lie in same plane.',
          'Snell’s Law: The ratio of sine of angle of incidence to sine of angle of refraction is constant for a given pair of media: sin(i) / sin(r) = n₂₁ (Constant).',
          'Absolute Refractive Index (n): n = c / v, where c = 3 × 10⁸ m/s (speed of light in vacuum) and v = speed in medium.',
          'Medium with higher refractive index is optically denser, but not necessarily mass-dense (e.g. Kerosene has higher n than water though lighter).',
        ],
        boardExamTip:
          'Refractive index has NO units because it is a ratio of two identical physical quantities (speeds).',
        formulaOrReaction: 'n₂₁ = sin(i) / sin(r) = v₁ / v₂   |   n = c / v',
      },
      {
        id: 'light-sec-4',
        title: '4. Lenses, Lens Formula & Power',
        subheading: 'Convex lens, Concave lens, and Optical Power',
        content:
          'Convex lens is thicker in the middle (converging), focal length is POSITIVE. Concave lens is thinner in the middle (diverging), focal length is NEGATIVE.',
        keyPoints: [
          'Lens Formula: (1/f) = (1/v) - (1/u)',
          'Magnification for lens: m = h\' / h = +v / u (Notice positive sign unlike mirror formula).',
          'Power of a Lens (P): P = 1 / f (in metres). Unit is Dioptre (D). 1 D = 1 m⁻¹.',
          'Power of convex lens is positive (+D); Power of concave lens is negative (-D).',
          'Combination of lenses in contact: P = P₁ + P₂ + P₃...',
        ],
        boardExamTip:
          'Convert focal length into METRES before calculating power P = 1/f(m). If f = -20 cm, f = -0.2 m → P = 1/(-0.2) = -5 D (Concave lens for myopia).',
        formulaOrReaction: '1/f = 1/v - 1/u   |   P = 1/f(in metres)   |   P_net = P₁ + P₂',
      },
    ],
    formulas: [
      {
        id: 'f-1',
        name: 'Mirror Formula',
        formula: '1/f = 1/v + 1/u',
        variables: ['f = Focal length', 'v = Image distance', 'u = Object distance'],
        unit: 'cm or m (consistent)',
        examApplication: 'Calculating image position in spherical mirror ray optics problems.',
        keyTip: 'u is always negative for real objects. f is negative for concave, positive for convex.',
      },
      {
        id: 'f-2',
        name: 'Mirror Magnification',
        formula: 'm = h\'/h = -v/u',
        variables: ['h\' = Image height', 'h = Object height', 'v = Image distance', 'u = Object distance'],
        unit: 'Dimensionless',
        examApplication: 'Finding image size and nature (real/inverted vs virtual/erect).',
        keyTip: 'm < 0 means inverted (real); m > 0 means erect (virtual).',
      },
      {
        id: 'f-3',
        name: 'Snell’s Law of Refraction',
        formula: 'n₂₁ = sin(i) / sin(r) = v₁ / v₂ = n₂ / n₁',
        variables: ['i = Angle of incidence', 'r = Angle of refraction', 'n = Refractive index'],
        unit: 'Dimensionless ratio',
        examApplication: 'Determining ray deviation at medium interface.',
        keyTip: 'Light going from rarer (n₁) to denser (n₂): bends towards normal, ∠r < ∠i.',
      },
      {
        id: 'f-4',
        name: 'Lens Formula & Power',
        formula: '1/f = 1/v - 1/u  and  P = 1/f (in meters)',
        variables: ['f = Focal length', 'v = Image distance', 'u = Object distance', 'P = Optical power in Dioptres (D)'],
        unit: 'Dioptre (D) for Power; cm/m for focal length',
        examApplication: 'Prescription lenses, spectacles correction, optical instruments.',
        keyTip: 'Always convert f in cm to metres: P = 100 / f(in cm).',
      },
    ],
    diagrams: [
      {
        id: 'd-1',
        title: 'Ray Diagram: Concave Mirror (Object at C vs Object between P & F)',
        description: 'Standard 2-ray rules for concave mirror image formation.',
        svgType: 'ray_diagram',
        keyLabels: [
          { label: 'Principal Axis', description: 'Straight line passing through Pole and Centre of Curvature' },
          { label: 'Focus (F)', description: 'Point where parallel rays converge after reflection' },
          { label: 'Center of Curvature (C)', description: 'Center of sphere of which mirror is part (R = 2f)' },
          { label: 'Pole (P)', description: 'Geometric center of reflecting surface' },
        ],
        drawingTips: [
          'Use ruler: parallel ray passes through focus.',
          'Ray passing through center of curvature retraces its path.',
          'Dotted lines denote virtual rays behind mirror.',
        ],
      },
    ],
    questions: [
      {
        id: 'q-light-1',
        type: 'mcq',
        marks: 1,
        question: 'Which of the following lenses would you prefer to use while reading small letters found in a dictionary?',
        options: [
          'A convex lens of focal length 50 cm',
          'A concave lens of focal length 50 cm',
          'A convex lens of focal length 5 cm',
          'A concave lens of focal length 5 cm',
        ],
        correctOptionIndex: 2,
        answer: 'A convex lens of focal length 5 cm.',
        markingSchemeSteps: [
          'Convex lens acts as magnifying glass when object is within focal length.',
          'Magnification is higher for shorter focal length (m ≈ 1 + D/f). Hence f = 5 cm convex lens is preferred.',
        ],
        pyqBadge: 'CBSE 2023, 2019',
        keyConcept: 'Simple Magnifier Principle',
      },
      {
        id: 'q-light-2',
        type: 'assertion_reason',
        marks: 1,
        question: 'Assertion (A): Convex mirrors are commonly used as rear-view mirrors in vehicles.\nReason (R): Convex mirrors give an erect, diminished image and have a wider field of view.',
        options: [
          'Both A and R are true and R is correct explanation of A',
          'Both A and R are true but R is not correct explanation of A',
          'A is true but R is false',
          'A is false but R is true',
        ],
        correctOptionIndex: 0,
        answer: 'Both A and R are true and R is the correct explanation of A.',
        markingSchemeSteps: [
          'Convex mirrors curve outwards giving broad panorama and always produce upright (erect) though reduced images.',
        ],
        pyqBadge: 'CBSE Sample Paper 2024',
        keyConcept: 'Applications of Convex Mirrors',
      },
      {
        id: 'q-light-3',
        type: 'short_3m',
        marks: 3,
        question: 'An object 4.0 cm in size is placed at 25.0 cm in front of a concave mirror of focal length 15.0 cm. At what distance from the mirror should a screen be placed in order to obtain a sharp image? Find the size and nature of the image.',
        answer: 'Screen should be placed at 37.5 cm in front of the mirror (v = -37.5 cm). Image size h\' = -6.0 cm (Real, Inverted, and Enlarged).',
        markingSchemeSteps: [
          'Given: u = -25 cm, f = -15 cm, h = +4 cm.',
          'Using 1/f = 1/v + 1/u → 1/v = 1/(-15) - 1/(-25) = -1/15 + 1/25 = (-5 + 3)/75 = -2/75.',
          'v = -75/2 = -37.5 cm (1 Mark for image distance).',
          'Magnification m = -v/u = -(-37.5)/(-25) = -1.5 (1 Mark).',
          'h\' = m × h = -1.5 × 4.0 = -6.0 cm. Nature: Real, inverted and magnified (1 Mark).',
        ],
        pyqBadge: 'CBSE 2022 Board Exam',
        keyConcept: 'Mirror Formula Numericals',
      },
      {
        id: 'q-light-4',
        type: 'long_5m',
        marks: 5,
        question: '(a) Define absolute refractive index of a medium. (b) State Snell’s law of refraction. (c) A doctor prescribes a corrective lens of power -2.0 D. Find the focal length of the lens. Is the prescribed lens diverging or converging? What defect of vision is it correcting?',
        answer: 'Refractive index is c/v. Snell\'s law: sin(i)/sin(r) = constant. Focal length is -0.5 m (-50 cm). Lens is concave (diverging) and corrects Myopia.',
        markingSchemeSteps: [
          '(a) Absolute refractive index n = Speed of light in vacuum (c) / Speed of light in medium (v) [1 Mark].',
          '(b) Ratio of sine of incidence to sine of refraction is constant for given pair of media: sin i / sin r = constant [1 Mark].',
          '(c) P = -2.0 D → f = 1/P = 1/(-2.0) = -0.5 m = -50 cm [1.5 Marks].',
          'Negative power indicates Concave (Diverging) Lens [0.5 Mark].',
          'Concave lens corrects Myopia (Short-sightedness) [1 Mark].',
        ],
        pyqBadge: 'CBSE 2024 Main Paper',
        keyConcept: 'Power of Lens & Vision Defects',
      },
    ],
    revisionOneShot: {
      keyTakeaways: [
        'Convex mirror & Concave lens ALWAYS form virtual, erect, and diminished images.',
        'Concave mirror can form real (magnified/same/diminished) and virtual magnified image (when object between F & P).',
        'Refraction occurs due to change in speed of light across media.',
        'Optical Power P = 1 / f(m) in Dioptres (D).',
      ],
      quickFormulasOrRules: [
        'Mirror: 1/f = 1/v + 1/u ; m = -v/u',
        'Lens: 1/f = 1/v - 1/u ; m = +v/u',
        'Power: P = 100 / f(cm)',
        'Speed of light in vacuum c = 3 × 10⁸ m/s',
      ],
      commonMistakesToAvoid: [
        'Confusing signs: m = -v/u for mirrors but m = +v/u for lenses.',
        'Forgetting to put negative sign for object distance u.',
        'Using focal length in cm directly in P = 1/f without converting to metres.',
      ],
      highYieldExamTriggers: [
        'Dentist mirror / Shaving mirror → Concave mirror with object inside focus.',
        'Rear-view mirror / Street security mirror → Convex mirror (wide field of view).',
        'Burning paper with sun ray → Concave mirror / Convex lens focusing parallel solar rays at Principal Focus F.',
      ],
    },
    handwrittenHighlights: [
      {
        title: 'Ray Tracing Super Rules',
        points: [
          'Ray 1: Parallel to axis → passes through Focus (or appears to diverge).',
          'Ray 2: Through Focus → emerges parallel to principal axis.',
          'Ray 3: Through Optical Center (O) or Center (C) → passes straight without deviation.',
        ],
        visualBadge: '⭐ Must-Memorize Table',
        topperNote: 'Draw crisp straight lines with arrows indicating direction of ray propagation for full marks in CBSE!',
      },
      {
        title: 'Sign Convention Golden Matrix',
        points: [
          'u is ALWAYS -ve',
          'Concave Mirror / Concave Lens: f is -ve',
          'Convex Mirror / Convex Lens: f is +ve',
          'Real image: v is -ve (mirror) / +ve (lens); m is -ve',
          'Virtual image: v is +ve (mirror) / -ve (lens); m is +ve',
        ],
        visualBadge: '💯 Exam Cheat Sheet',
        topperNote: 'Check your final answer sign with the physical nature of image formed.',
      },
    ],
    pdfMeta: {
      title: 'Class 10 Physics Chapter 9 – Light Complete Board Revision PDF',
      pages: 14,
      size: '2.4 MB',
      downloadName: 'Class10_Physics_Ch9_Light_CBSE_Notes.pdf',
      sectionsCovered: ['Theory & Definitions', 'Ray Diagrams', 'Formula Derivations', 'Solved Numericals', '10 Years PYQs'],
    },
  },
  {
    id: 'human-eye-colourful-world',
    subject: 'physics',
    chapterNumber: 10,
    title: 'Human Eye and the Colourful World',
    tagline: 'Defects of vision & corrections, Prism dispersion, Atmospheric refraction & Tyndall effect',
    boardWeightage: '4 – 6 Marks',
    subtopics: [
      'Structure and Functioning of Human Eye',
      'Power of Accommodation & Near/Far Points',
      'Defects of Vision: Myopia, Hypermetropia, Presbyopia',
      'Refraction through a Glass Prism',
      'Dispersion of White Light & Rainbow Formation',
      'Atmospheric Refraction (Twinkling of stars, Advanced sunrise)',
      'Scattering of Light & Tyndall Effect (Blue sky, Reddish sunrise)',
    ],
    summary:
      'The human eye acts like a camera using a convex crystalline lens. Ciliary muscles adjust lens curvature (accommodation). Defects are corrected using spherical lenses. Natural optical spectacles like rainbows, twinkling stars, and red sunsets arise from dispersion, refraction, and scattering.',
    notes: [
      {
        id: 'eye-sec-1',
        title: '1. Human Eye & Power of Accommodation',
        subheading: 'Cornea, Iris, Pupil, Ciliary Muscles, Retina',
        content:
          'Light enters through the cornea. Iris controls the size of pupil to regulate light amount. The crystalline convex lens forms an inverted real image on the retina. Rods (detect light intensity) and Cones (detect colour) generate electrical signals sent via optic nerve to the brain.',
        keyPoints: [
          'Power of Accommodation: Ability of eye lens to adjust its focal length using ciliary muscles.',
          'Viewing distant objects: Ciliary muscles relax → lens becomes thin → focal length increases.',
          'Viewing nearby objects: Ciliary muscles contract → lens becomes thick → focal length decreases.',
          'Near Point (Least distance of distinct vision): 25 cm for normal young adult.',
          'Far Point: Infinity (∞) for a normal eye.',
        ],
        boardExamTip: 'Normal range of vision for a healthy eye is 25 cm to infinity.',
      },
      {
        id: 'eye-sec-2',
        title: '2. Defects of Vision & Correction',
        subheading: 'Myopia, Hypermetropia, and Presbyopia',
        content:
          'Vision defects occur when the eye lens cannot focus images properly on the retina.',
        keyPoints: [
          'Myopia (Near-sightedness): Can see nearby clearly, but distant objects blurred. Causes: Excessive curvature of lens or elongation of eyeball. Image forms IN FRONT of retina. Correction: Concave lens of suitable focal length.',
          'Hypermetropia (Far-sightedness): Can see distant clearly, nearby blurred. Causes: Focal length too long or eyeball too short. Image forms BEHIND retina. Correction: Convex lens of suitable focal length.',
          'Presbyopia (Old-age hypermetropia): Gradual weakening of ciliary muscles and diminishing flexibility of eye lens. Correction: Bifocal lenses (upper part concave for distant, lower part convex for reading).',
          'Astigmatism & Cataract: Cataract is clouding of crystalline lens, treated by surgical lens replacement.',
        ],
        boardExamTip:
          'Remember: Myopia = image IN FRONT of retina → use Concave lens. Hypermetropia = image BEHIND retina → use Convex lens.',
      },
      {
        id: 'eye-sec-3',
        title: '3. Dispersion, Atmospheric Refraction & Scattering',
        subheading: 'Prism optics & Atmospheric optical phenomena',
        content:
          'Prism splits white light into VIBGYOR because different wavelengths travel at different speeds in glass (Red deviates least, Violet deviates most). Atmospheric refraction occurs due to continuous variation in refractive index of air layers.',
        keyPoints: [
          'Rainbow Formation: Caused by dispersion, refraction, and internal reflection of sunlight by tiny water droplets acting as prisms.',
          'Twinkling of Stars: Point source light passes through turbulent air layers of varying refractive index causing apparent position and brightness to fluctuate.',
          'Planets do not twinkle because they are extended sources (closer to Earth), and variations average out to zero.',
          'Early Sunrise & Delayed Sunset: Sun is visible ~2 minutes before actual sunrise and ~2 minutes after actual sunset due to atmospheric refraction.',
          'Tyndall Effect: Scattering of light by colloidal particles in a mist or dusty room.',
          'Blue Sky: Fine air molecules scatter shorter wavelengths (blue) more strongly (Rayleigh scattering ∝ 1/λ⁴).',
          'Red Sunset/Sunrise: Sunlight travels longer path through atmosphere; shorter blue light is scattered away, leaving longer red wavelength to reach eyes.',
        ],
        boardExamTip:
          'Why sky appears dark to an astronaut? Because in outer space there is no atmosphere to scatter sunlight.',
      },
    ],
    diagrams: [
      {
        id: 'd-eye-1',
        title: 'Refraction and Dispersion through Glass Prism',
        description: 'Ray path showing Angle of Prism (A), Angle of Incidence (i), Angle of Emergence (e), and Angle of Deviation (D).',
        svgType: 'prism',
        keyLabels: [
          { label: 'Angle of Prism (A)', description: 'Angle between two refracting faces of prism' },
          { label: 'Angle of Deviation (D)', description: 'Angle between extended incident ray and emergent ray' },
          { label: 'VIBGYOR spectrum', description: 'Violet deviates most (bottom), Red deviates least (top)' },
        ],
        drawingTips: ['Label ∠i, ∠r, ∠e and ∠D clearly. Show A + D = i + e.'],
      },
    ],
    questions: [
      {
        id: 'q-eye-1',
        type: 'mcq',
        marks: 1,
        question: 'A person cannot see clearly objects closer than 75 cm. The nature and focal length of the corrective lens required is:',
        options: ['Convex, +37.5 cm', 'Concave, -75 cm', 'Convex, +37.5 m', 'Concave, -37.5 cm'],
        correctOptionIndex: 0,
        answer: 'Convex lens, f = +37.5 cm',
        markingSchemeSteps: [
          'Defect is Hypermetropia (near point shifted to 75 cm instead of 25 cm).',
          'u = -25 cm, v = -75 cm. 1/f = 1/v - 1/u = 1/(-75) - 1/(-25) = -1/75 + 1/25 = 2/75.',
          'f = +75/2 = +37.5 cm. Convex lens.',
        ],
        pyqBadge: 'CBSE 2023',
        keyConcept: 'Hypermetropia Correction Calculation',
      },
      {
        id: 'q-eye-2',
        type: 'short_3m',
        marks: 3,
        question: 'Why does the clear sky appear blue during daytime and reddish during sunrise and sunset? Explain on the basis of scattering of light.',
        answer: 'Blue during daytime due to Rayleigh scattering of short wavelengths by air molecules. Reddish at horizon because longer path scatters out blue, letting red reach our eyes.',
        markingSchemeSteps: [
          'Molecules of air have size smaller than wavelength of visible light [1 Mark].',
          'They are more effective in scattering shorter wavelengths at the blue end than longer red light [1 Mark].',
          'Near horizon at sunrise/sunset, sunlight travels greater atmospheric thickness; blue light is scattered away, only unscattered red light reaches observer [1 Mark].',
        ],
        pyqBadge: 'CBSE 2020, 2018',
        keyConcept: 'Rayleigh Scattering of Light',
      },
    ],
    revisionOneShot: {
      keyTakeaways: [
        'Near point = 25 cm; Far point = infinity.',
        'Myopia: Can\'t see far → Eye too long / high curvature → Concave lens.',
        'Hypermetropia: Can\'t see near → Eye too short / low curvature → Convex lens.',
        'Twinkling = Atmospheric refraction. Blue sky = Rayleigh scattering.',
        'Rainbow = Dispersion + Refraction + Total Internal Reflection in water droplets.',
      ],
      quickFormulasOrRules: [
        'Prism equation: A + D = i + e',
        'Myopia correction: f = -d_far',
        'Hypermetropia correction: 1/f = 1/v - 1/(-25)',
      ],
      commonMistakesToAvoid: [
        'Saying stars twinkle because they change brightness at source (it is atmospheric refraction!).',
        'Writing "reflection" instead of "dispersion and internal reflection" for rainbow formation.',
      ],
      highYieldExamTriggers: [
        'Bifocal lens question for old age presbyopia.',
        'Why danger signals are red (Red has longest wavelength in visible spectrum, least scattered by smoke/fog).',
      ],
    },
    handwrittenHighlights: [
      {
        title: 'Defects Comparison Quick Table',
        points: [
          'Myopia: Focal length of eye is too short. Corrected with Concave lens (-D).',
          'Hypermetropia: Focal length of eye is too long. Corrected with Convex lens (+D).',
          'Presbyopia: Loss of elasticity in ciliary muscles. Corrected with Bifocal lens.',
        ],
        visualBadge: '⭐ 100% Board Question',
        topperNote: 'Always draw both defective ray diagram and corrected ray diagram side by side.',
      },
    ],
    pdfMeta: {
      title: 'Class 10 Physics Chapter 10 – Human Eye & Colourful World PDF',
      pages: 10,
      size: '1.9 MB',
      downloadName: 'Class10_Physics_Ch10_HumanEye_Notes.pdf',
      sectionsCovered: ['Eye Anatomy', 'Defect Diagrams & Numericals', 'Prism Ray Optics', 'Phenomena Explanations'],
    },
  },
  {
    id: 'electricity',
    subject: 'physics',
    chapterNumber: 11,
    title: 'Electricity',
    tagline: 'Electric charge, Ohm’s Law, Resistance factors, Series & Parallel circuits, Joule’s Heating, Power',
    boardWeightage: '8 – 10 Marks',
    subtopics: [
      'Electric Current & Charge (Q = I·t)',
      'Electric Potential & Potential Difference (V = W/Q)',
      'Ohm’s Law & V-I Graphs',
      'Resistance, Resistivity & Factors affecting Resistance',
      'Resistors in Series (R_s = R₁ + R₂ + ...)',
      'Resistors in Parallel (1/R_p = 1/R₁ + 1/R₂ + ...)',
      'Heating Effect of Current (Joule’s Law: H = I²Rt)',
      'Electric Power (P = VI = I²R = V²/R) & Commercial Units (kWh)',
    ],
    summary:
      'Electric current is the rate of flow of electric charges. Potential difference drives current through conductors as governed by Ohm’s Law (V = IR). Resistance depends on length, cross-sectional area, and material resistivity. Series circuits maintain current; parallel circuits maintain voltage.',
    notes: [
      {
        id: 'elec-sec-1',
        title: '1. Electric Current, Charge & Potential Difference',
        subheading: 'Fundamental quantities and units',
        content:
          'Electric current (I) is defined as the amount of charge (Q) flowing through a particular cross-section in unit time (t). Unit: Ampere (A). 1 A = 1 C / 1 s. 1 Coulomb = charge on 6.25 × 10¹⁸ electrons. Direction of conventional current is opposite to flow of electrons.',
        keyPoints: [
          'Ammeter: Measures current, connected in SERIES (has very low resistance).',
          'Potential Difference (V): Work done (W) to move a unit positive charge from one point to another. V = W / Q. Unit: Volt (V). 1 V = 1 J / 1 C.',
          'Voltmeter: Measures potential difference, connected in PARALLEL (has very high resistance).',
        ],
        boardExamTip:
          'Always remember: Ammeter in SERIES (low resistance), Voltmeter in PARALLEL (high resistance).',
        formulaOrReaction: 'I = Q / t   |   V = W / Q   |   Q = n·e (e = 1.6 × 10⁻¹⁹ C)',
      },
      {
        id: 'elec-sec-2',
        title: '2. Ohm’s Law, Resistance & Resistivity',
        subheading: 'V = IR and material parameters',
        content:
          'Ohm’s Law states that at constant temperature, current flowing through a conductor is directly proportional to the potential difference across its ends: V ∝ I → V = IR. The slope of V-I graph gives Resistance (R).',
        keyPoints: [
          'Resistance (R) depends on: (1) Length l (R ∝ l), (2) Area of cross-section A (R ∝ 1/A), (3) Nature of material (ρ), and (4) Temperature.',
          'Resistivity (ρ): R = ρ·(l / A) → ρ = (R·A) / l. SI Unit: Ohm-meter (Ω·m).',
          'Resistivity is an intrinsic material property; it does NOT change with length or thickness.',
          'Metals have low resistivity (10⁻⁸ Ωm); Alloys (Nichrome, Manganin) have higher resistivity and do not oxidize easily at high temperatures (used in heating elements); Insulators have very high resistivity (10¹² to 10¹⁷ Ωm).',
        ],
        boardExamTip:
          'If a wire is stretched to double its length, its volume remains constant: length becomes 2l, area becomes A/2 → new resistance R\' = 4R.',
        formulaOrReaction: 'V = I·R   |   R = ρ·(l / A)   |   Unit of ρ: Ω·m',
      },
      {
        id: 'elec-sec-3',
        title: '3. Resistors in Series & Parallel',
        subheading: 'Equivalent resistance formulas & domestic circuit advantages',
        content:
          'In series combination, current remains same across all resistors, while voltage divides (V = V₁ + V₂ + V₃). In parallel combination, voltage remains same across all resistors, while current divides (I = I₁ + I₂ + I₃).',
        keyPoints: [
          'Series Equivalent: R_s = R₁ + R₂ + R₃ ... (Equivalent resistance is greater than the largest individual resistance).',
          'Parallel Equivalent: 1/R_p = 1/R₁ + 1/R₂ + 1/R₃ ... (Equivalent resistance is less than the smallest individual resistance).',
          'Why parallel combination is used in household circuits:',
          '1. Each appliance gets full voltage (220 V).',
          '2. Each appliance has independent switch and current requirement.',
          '3. If one appliance fails, other appliances continue working uninterrupted.',
          '4. Overall resistance is low, allowing adequate current drawn from mains.',
        ],
        boardExamTip:
          'For two resistors in parallel: R_p = (R₁ × R₂) / (R₁ + R₂).',
        formulaOrReaction: 'R_s = R₁ + R₂ + R₃   |   1/R_p = 1/R₁ + 1/R₂ + 1/R₃',
      },
      {
        id: 'elec-sec-4',
        title: '4. Heating Effect & Electric Power',
        subheading: 'Joule’s Law and commercial energy billing',
        content:
          'Joule’s Law of Heating states that heat produced in a resistor is directly proportional to: (1) Square of current (I²), (2) Resistance (R), and (3) Time (t). H = I²Rt.',
        keyPoints: [
          'Electric Power (P): Rate of electrical energy consumption. P = V·I = I²R = V² / R. Unit: Watt (W). 1 W = 1 V × 1 A = 1 J/s.',
          'Commercial Unit of Energy: Kilowatt-hour (kWh), commonly called 1 "Unit" of electricity.',
          '1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ Joules.',
          'Electric Fuse: Safety device made of lead-tin alloy with low melting point; operates on heating effect of current to prevent overloading and short-circuits.',
        ],
        boardExamTip:
          'Conversion factor: 1 kWh = 3.6 × 10⁶ J (Frequently asked 1-mark conversion in CBSE Board exam).',
        formulaOrReaction: 'H = I²Rt   |   P = VI = I²R = V²/R   |   1 kWh = 3.6 × 10⁶ J',
      },
    ],
    formulas: [
      {
        id: 'fe-1',
        name: 'Ohm’s Law',
        formula: 'V = I × R',
        variables: ['V = Potential Difference (V)', 'I = Current (A)', 'R = Resistance (Ω)'],
        unit: 'Volt (V)',
        examApplication: 'Calculating current, voltage drops, and circuit resistances.',
        keyTip: 'Applicable when physical conditions like temperature remain constant.',
      },
      {
        id: 'fe-2',
        name: 'Resistance in terms of Resistivity',
        formula: 'R = ρ × (l / A)',
        variables: ['R = Resistance (Ω)', 'ρ = Resistivity (Ω·m)', 'l = Length (m)', 'A = Area = πr² (m²)'],
        unit: 'Ohm (Ω)',
        examApplication: 'Wire stretching, compression, and diameter alteration problems.',
        keyTip: 'When wire is stretched n times: R_new = n² × R_old.',
      },
      {
        id: 'fe-3',
        name: 'Joule’s Heating Law',
        formula: 'H = I² × R × t = V × I × t = (V² / R) × t',
        variables: ['H = Heat generated (Joules)', 'I = Current (A)', 'R = Resistance (Ω)', 't = Time (s)'],
        unit: 'Joule (J)',
        examApplication: 'Electric heater, iron, toaster thermal energy calculation.',
        keyTip: 'Ensure time is in seconds (convert minutes/hours to seconds!).',
      },
      {
        id: 'fe-4',
        name: 'Electric Power & Energy Units',
        formula: 'P = V·I = I²R = V²/R  and  E = P(kW) × t(hours)',
        variables: ['P = Power in Watts (W)', 'E = Energy in kWh (Board units)'],
        unit: 'Watt (W) and kWh',
        examApplication: 'Electricity bill estimation and power ratings of lamps in series/parallel.',
        keyTip: 'In series, higher resistance bulb glows brighter; in parallel, lower resistance bulb glows brighter.',
      },
    ],
    diagrams: [
      {
        id: 'd-elec-1',
        title: 'Ohm’s Law Verification Circuit & V-I Graph',
        description: 'Standard circuit with battery, ammeter in series, voltmeter in parallel across resistor R, rheostat, and key.',
        svgType: 'circuit',
        keyLabels: [
          { label: 'Ammeter (A)', description: 'Connected in series with polarity matched' },
          { label: 'Voltmeter (V)', description: 'Connected in parallel across resistor' },
          { label: 'Rheostat (Rh)', description: 'Variable resistance to change current in steps' },
          { label: 'Slope of V-I graph', description: 'ΔV / ΔI = Resistance R' },
        ],
        drawingTips: ['Show ammeter positive terminal connected to positive of battery. Show voltmeter across resistor only.'],
      },
    ],
    questions: [
      {
        id: 'q-elec-1',
        type: 'mcq',
        marks: 1,
        question: 'A cylindrical conductor of length l and uniform area of cross-section A has resistance R. Another conductor of length 2.5 l and resistance 0.5 R of the same material has area of cross-section:',
        options: ['5 A', '2.5 A', '0.5 A', '1/5 A'],
        correctOptionIndex: 0,
        answer: '5 A',
        markingSchemeSteps: [
          'R = ρ(l/A). For second wire: R\' = ρ(l\'/A\') → 0.5 R = ρ(2.5 l / A\').',
          'Dividing equations: 0.5 = (2.5 / A\') × A → A\' = (2.5 / 0.5) A = 5 A.',
        ],
        pyqBadge: 'CBSE 2020',
        keyConcept: 'Resistivity and Dimensions',
      },
      {
        id: 'q-elec-2',
        type: 'short_3m',
        marks: 3,
        question: 'Three resistors of 5 Ω, 10 Ω, and 30 Ω are connected in parallel across a 12 V battery. Calculate: (a) Total effective resistance, (b) Total current drawn from battery, (c) Current through 5 Ω resistor.',
        answer: '(a) R_p = 3 Ω, (b) Total Current I = 4 A, (c) Current in 5 Ω resistor I₁ = 2.4 A.',
        markingSchemeSteps: [
          '(a) 1/R_p = 1/5 + 1/10 + 1/30 = (6 + 3 + 1)/30 = 10/30 = 1/3 → R_p = 3 Ω [1 Mark].',
          '(b) Total Current I = V / R_p = 12 V / 3 Ω = 4 A [1 Mark].',
          '(c) Current through 5 Ω resistor I₁ = V / R₁ = 12 / 5 = 2.4 A [1 Mark].',
        ],
        pyqBadge: 'CBSE 2023, 2019',
        keyConcept: 'Parallel Circuit Analysis',
      },
      {
        id: 'q-elec-3',
        type: 'long_5m',
        marks: 5,
        question: '(a) State Joule’s law of heating. Write its mathematical expression. (b) An electric refrigerator rated 400 W operates 8 hours/day and an electric television rated 100 W operates 6 hours/day. Calculate the cost of energy to operate them for 30 days at ₹ 3.00 per unit (kWh).',
        answer: 'Total electrical energy = 114 kWh. Total cost = ₹ 342.00.',
        markingSchemeSteps: [
          '(a) Statement of Joule\'s Law: Heat produced in resistor is H = I²Rt [1.5 Marks].',
          '(b) Energy consumed by refrigerator per day = 400 W × 8 h = 3200 Wh = 3.2 kWh [1 Mark].',
          'Energy consumed by TV per day = 100 W × 6 h = 600 Wh = 0.6 kWh [0.5 Mark].',
          'Total energy per day = 3.2 + 0.6 = 3.8 kWh. For 30 days = 3.8 × 30 = 114 kWh [1 Mark].',
          'Total Cost = 114 units × ₹ 3.00 = ₹ 342.00 [1 Mark].',
        ],
        pyqBadge: 'CBSE 2024 Board Exam',
        keyConcept: 'Commercial Energy Billing Numericals',
      },
    ],
    revisionOneShot: {
      keyTakeaways: [
        'Current is rate of flow of charge: I = Q/t = ne/t.',
        'Ohm’s Law: V = IR. R depends on l, A, material (ρ), and temperature.',
        'Series: Current I is constant, R_s = R₁ + R₂ + R₃.',
        'Parallel: Voltage V is constant, 1/R_p = 1/R₁ + 1/R₂ + 1/R₃.',
        'Power: P = VI = I²R = V²/R. Energy = P × t.',
        '1 kWh = 3.6 × 10⁶ J = 1 Board Unit.',
      ],
      quickFormulasOrRules: [
        'V = IR',
        'R = ρ(l/A)',
        'H = I²Rt',
        'P = VI = I²R = V²/R',
        'Commercial energy (kWh) = (Power in Watts × Hours) / 1000',
      ],
      commonMistakesToAvoid: [
        'Adding resistances directly when connected in parallel.',
        'Forgetting that resistivity ρ does NOT change when wire is cut or stretched.',
        'Connecting Ammeter in parallel (which can blow the meter fuse due to low resistance).',
      ],
      highYieldExamTriggers: [
        'Why alloys like Nichrome are used in heating elements (High resistivity & do not oxidize at red heat).',
        'Wire stretched to n times length → new resistance is n² R.',
      ],
    },
    handwrittenHighlights: [
      {
        title: 'Electricity Formula Mastercard',
        points: [
          'Charge: Q = I·t = n·e',
          'Potential: V = W / Q',
          'Resistance: R = ρ·l / A',
          'Power: P = V·I = I²R = V²/R',
          'Energy: E = P·t = I²Rt',
        ],
        visualBadge: '⚡ High-Yield Formulator',
        topperNote: 'Memorize all 3 power formulas: P = VI, P = I²R, P = V²/R. Choose based on series (I same) or parallel (V same).',
      },
    ],
    pdfMeta: {
      title: 'Class 10 Physics Chapter 11 – Electricity Master Notes PDF',
      pages: 16,
      size: '2.8 MB',
      downloadName: 'Class10_Physics_Ch11_Electricity_CBSE_Notes.pdf',
      sectionsCovered: ['Theory & Formulas', 'Series-Parallel Step-by-Step Numericals', 'Joule Heating & Power', 'PYQs 2014-2024'],
    },
  },
  {
    id: 'magnetic-effects-electric-current',
    subject: 'physics',
    chapterNumber: 12,
    title: 'Magnetic Effects of Electric Current',
    tagline: 'Magnetic field lines, Right Hand Thumb Rule, Solenoid, Fleming’s Left Hand Rule, Domestic circuits',
    boardWeightage: '6 – 8 Marks',
    subtopics: [
      'Magnetic Field & Field Lines (Properties)',
      'Field due to Current-Carrying Straight Conductor & Circular Loop',
      'Right-Hand Thumb Rule (Maxwell’s Corkscrew Rule)',
      'Magnetic Field in a Solenoid & Electromagnet',
      'Force on a Current-Carrying Conductor in a Magnetic Field',
      'Fleming’s Left-Hand Rule (Motor Rule)',
      'Domestic Electric Circuits (Live, Neutral, Earth wires, Earthing, Short-circuit, Overloading)',
    ],
    summary:
      'Hans Christian Oersted discovered that electric currents create magnetic fields. Field lines emerge from North pole and enter South pole. A current-carrying conductor in a magnetic field experiences a mechanical force given by Fleming’s Left-Hand Rule.',
    notes: [
      {
        id: 'mag-sec-1',
        title: '1. Magnetic Field & Field Lines',
        subheading: 'Properties of magnetic field lines',
        content:
          'A magnetic field is the region around a magnet where its magnetic force can be experienced. It is a vector quantity having both magnitude and direction.',
        keyPoints: [
          'Field lines emerge from North pole and merge at South pole outside the magnet (Inside magnet: South to North).',
          'They form continuous closed loops.',
          'Degree of closeness of field lines represents the strength of the magnetic field.',
          'Two magnetic field lines NEVER intersect each other (because at point of intersection, compass needle would point in two directions simultaneously, which is impossible).',
        ],
        boardExamTip:
          'Question "Why do two magnetic field lines never intersect?" is asked almost every alternate year in CBSE board exams!',
      },
      {
        id: 'mag-sec-2',
        title: '2. Solenoid, Electromagnet & Rules',
        subheading: 'Right-Hand Thumb Rule & Fleming’s Left-Hand Rule',
        content:
          'A coil of many circular turns of insulated copper wire wrapped closely in shape of a cylinder is called a solenoid. Field pattern inside a solenoid is uniform and parallel straight lines.',
        keyPoints: [
          'Right-Hand Thumb Rule: Point right thumb in direction of current; curled fingers give direction of magnetic field lines.',
          'Solenoid field is identical to that of a bar magnet. Strength increases with: (1) Current I, (2) Number of turns N, (3) Soft iron core inside.',
          'Electromagnet: Soft iron core placed inside a solenoid; loses magnetism when current is switched off (temporary magnet).',
          'Fleming’s Left-Hand Rule: Stretch Thumb, Forefinger, and Middle finger mutually perpendicular: Forefinger = Field (B), Middle finger = Current (I), Thumb = Force/Motion (F). [F-B-I rule].',
        ],
        boardExamTip: 'Mnemonic: Thumb = Force, Forefinger = Field, Center finger = Current (Father, Mother, Child = F-M-C or F-B-I).',
      },
      {
        id: 'mag-sec-3',
        title: '3. Domestic Electric Circuits & Safety',
        subheading: 'Color codes, Earthing, Short circuit & Overloading',
        content:
          'In India, electricity is supplied at 220 V AC with frequency of 50 Hz. Household appliances are connected in parallel with separate switches.',
        keyPoints: [
          'Live Wire (Red/Brown insulation): High potential (+220 V).',
          'Neutral Wire (Black/Blue insulation): Zero potential (0 V).',
          'Earth Wire (Green/Yellow insulation): Connected to a metal plate deep in ground. Provides low-resistance path for leakage current to prevent electric shocks.',
          'Short Circuit: When live wire and neutral wire come in direct contact due to damaged insulation, resistance drops to near zero and huge current flows.',
          'Overloading: When too many high-power appliances are switched on simultaneously, current drawn exceeds safe rating of wires.',
          'Fuse wire: Connected strictly in the LIVE wire to disconnect supply instantly during overcurrent.',
        ],
        boardExamTip:
          'Why must an electric fuse always be placed in the LIVE wire? If placed in neutral wire, fuse might blow but appliance remains live at 220 V, posing a lethal shock hazard.',
      },
    ],
    questions: [
      {
        id: 'q-mag-1',
        type: 'short_2m',
        marks: 2,
        question: 'Why do two magnetic field lines never cross each other? Explain.',
        answer: 'If they intersect, at point of intersection the magnetic field would have two different directions, which is physically impossible as a compass needle can only point in one resultant direction.',
        markingSchemeSteps: [
          'Tangent at any point on field line gives direction of magnetic field [1 Mark].',
          'At point of intersection, compass would show two directions simultaneously, which is impossible [1 Mark].',
        ],
        pyqBadge: 'CBSE 2023, 2021',
        keyConcept: 'Properties of Magnetic Field Lines',
      },
      {
        id: 'q-mag-2',
        type: 'short_3m',
        marks: 3,
        question: '(a) State Fleming’s Left-Hand Rule. (b) A positively charged particle (alpha particle) projected towards west is deflected towards north by a magnetic field. What is the direction of the magnetic field?',
        answer: '(a) FBI rule statement. (b) Upward (out of the page).',
        markingSchemeSteps: [
          '(a) Correct statement of mutually perpendicular Forefinger (Field), Middle (Current), Thumb (Force) [1.5 Marks].',
          '(b) Direction of current = West (motion of positive charge). Force = North. Using Fleming\'s Left-Hand rule, Magnetic field points UPWARD / OUT OF PLANE [1.5 Marks].',
        ],
        pyqBadge: 'CBSE 2020 Main Exam',
        keyConcept: 'Fleming’s Left-Hand Rule Application',
      },
    ],
    revisionOneShot: {
      keyTakeaways: [
        'Field lines form continuous closed loops from N to S outside magnet.',
        'Solenoid field is uniform inside and behaves like a bar magnet.',
        'Force on current conductor: F = B·I·L·sin(θ) (Max when perpendicular).',
        'Earth wire prevents electric shocks by safely channeling leakage current to ground.',
        'AC supply in India: 220 V, 50 Hz (changes direction every 1/100 s).',
      ],
      quickFormulasOrRules: [
        'Right Hand Thumb: Current (Thumb) → Field (Curled fingers)',
        'Fleming Left Hand: Thumb (Force), Forefinger (Field), Middle (Current)',
        'Clock Face Rule: Clockwise current = South Pole; Anti-clockwise = North Pole',
      ],
      commonMistakesToAvoid: [
        'Using Fleming’s Right Hand rule when Left Hand rule is required (Left Hand is for motor/force; Right Hand is for induced current).',
        'Connecting fuse in the neutral wire instead of the live wire.',
      ],
      highYieldExamTriggers: [
        'Function of earth wire and importance of metallic casing earthing.',
        'Difference between Short-circuit (contact between live and neutral) and Overloading (too many appliances at once).',
      ],
    },
    handwrittenHighlights: [
      {
        title: 'Rules Cheat Sheet',
        points: [
          'Right Hand Thumb Rule: Straight wire & Solenoid magnetic field direction.',
          'Fleming\'s Left-Hand Rule: Mechanical force on moving charge/conductor.',
          'Clock Rule: End with clockwise current = South; Anti-clockwise = North.',
        ],
        visualBadge: '🧲 Rule Master',
        topperNote: 'State the rule verbatim as given in NCERT text for maximum score.',
      },
    ],
    pdfMeta: {
      title: 'Class 10 Physics Chapter 12 – Magnetic Effects Notes PDF',
      pages: 12,
      size: '2.1 MB',
      downloadName: 'Class10_Physics_Ch12_MagneticEffects_Notes.pdf',
      sectionsCovered: ['Field Lines & Solenoid', 'Fleming Rules & Applications', 'Domestic Circuit Safety', 'Board Questions'],
    },
  },
  {
    id: 'sources-of-energy',
    subject: 'physics',
    chapterNumber: 14,
    title: 'Sources of Energy',
    tagline: 'Conventional vs Non-conventional sources, Solar energy, Biomass, Wind, Nuclear energy & environmental impact',
    boardWeightage: '3 – 4 Marks',
    subtopics: [
      'Good Source of Energy Criteria',
      'Conventional Sources: Fossil fuels, Thermal, Hydro power plants',
      'Improvements in Technology: Biomass & Biogas plant, Wind energy',
      'Non-Conventional Sources: Solar energy (cookers, cells), Energy from Sea (Tidal, Wave, OTEC)',
      'Geothermal Energy & Nuclear Energy (Fission & Fusion)',
      'Environmental Consequences & Sustainability',
    ],
    summary:
      'Energy sources are classified into renewable and non-renewable. A good source gives high heat output per unit mass, is easily accessible, transportable, and pollution-free. Transitioning towards clean solar, wind, and biomass energy is essential for sustainability.',
    notes: [
      {
        id: 'src-sec-1',
        title: '1. Criteria & Conventional Sources',
        subheading: 'Fossil fuels, Hydroelectric & Thermal plants',
        content:
          'A good fuel has high calorific value, moderate ignition temperature, leaves little ash, and causes minimum pollution. Fossil fuels (coal, petroleum) are non-renewable and cause acid rain and greenhouse effect.',
        keyPoints: [
          'Thermal Power Plant: Fuel burned to heat water into steam that turns turbine to generate electricity.',
          'Hydro Power Plant: Potential energy of water stored in dams converted into kinetic energy and then electricity (Renewable, but disrupts ecological habitats and causes methane emission from decaying submerged vegetation).',
          'Biogas Plant: Anaerobic decomposition of cow dung (gobar) and biomass produces biogas containing ~75% Methane (CH₄). Excellent smokeless fuel and leftover slurry is rich nitrogen/phosphorus manure.',
        ],
        boardExamTip: 'Biogas contains ~75% methane, making it an exceptional high-efficiency smokeless fuel.',
      },
      {
        id: 'src-sec-2',
        title: '2. Non-Conventional & Clean Energy',
        subheading: 'Solar, Ocean, Geothermal and Nuclear energy',
        content:
          'Renewable alternatives harness natural energetic cycles like sun, wind, waves, and Earth’s internal geothermal heat.',
        keyPoints: [
          'Solar Cells: Made of semiconductors (Silicon) doped with impurities. A typical single cell generates ~0.5–1 V and 0.7 W power. Connected in solar panels using Silver connectors.',
          'OTEC (Ocean Thermal Energy Conversion): Operates using temperature difference of at least 20°C between warm surface water and cold deep water to vaporize volatile liquids like Ammonia.',
          'Nuclear Energy: Tremendous energy released in Nuclear Fission (splitting of Uranium-235/Plutonium by thermal neutrons). Main hazards: Nuclear waste disposal, radiation leakage risk.',
        ],
        boardExamTip: 'Why is silver used to connect solar cells in a solar panel despite being expensive? Due to its extremely low electrical resistance.',
      },
    ],
    questions: [
      {
        id: 'q-src-1',
        type: 'short_3m',
        marks: 3,
        question: 'Why is biogas considered an ideal domestic fuel? Write any three reasons.',
        answer: 'High calorific value (~75% methane), burns without smoke leaving no residue, and provides rich organic manure.',
        markingSchemeSteps: [
          '1. High heating capacity because it contains up to 75% methane [1 Mark].',
          '2. Burns cleanly without smoke or ash, causing no air pollution [1 Mark].',
          '3. Spent slurry is rich in nitrogen and phosphorus, serving as excellent organic manure [1 Mark].',
        ],
        pyqBadge: 'CBSE 2020',
        keyConcept: 'Biogas Composition and Benefits',
      },
    ],
    revisionOneShot: {
      keyTakeaways: [
        'Good fuel: High calorific value, clean burning, easy storage.',
        'Biogas = 75% Methane (CH₄) + CO₂ + H₂ + H₂S.',
        'Solar cell material = Silicon (Si); Interconnects = Silver (Ag).',
        'OTEC requires min 20°C temperature difference between surface and deep sea.',
      ],
      quickFormulasOrRules: [
        'E = Δm · c² (Einstein nuclear energy relation)',
      ],
      commonMistakesToAvoid: [
        'Writing that solar cells use gold (they use high purity Silicon with Silver interconnects).',
      ],
      highYieldExamTriggers: [
        'Environmental impacts of constructing large hydroelectric dams.',
        'Solar cooker glass sheet function (Greenhouse effect trapping infrared rays).',
      ],
    },
    handwrittenHighlights: [
      {
        title: 'Energy Comparison Table',
        points: [
          'Renewable: Solar, Wind, Biomass, Hydro, Ocean, Geothermal.',
          'Non-renewable: Coal, Petroleum, Natural Gas, Nuclear fuels.',
          'Eco-friendly ranking: Solar & Wind top the safety charts.',
        ],
        visualBadge: '🌱 Eco Sheet',
        topperNote: 'Mention environmental impacts like greenhouse emissions and ecological displacement in essay questions.',
      },
    ],
    pdfMeta: {
      title: 'Class 10 Physics Chapter 14 – Sources of Energy Quick Revision PDF',
      pages: 8,
      size: '1.4 MB',
      downloadName: 'Class10_Physics_Ch14_EnergySources_Notes.pdf',
      sectionsCovered: ['Conventional vs Non-conventional', 'Biogas & Solar Cells', 'Nuclear Fission vs Fusion', 'Sample Questions'],
    },
  },
];
