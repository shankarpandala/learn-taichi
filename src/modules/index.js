/**
 * Curriculum registry for Learn Tai Chi.
 * Defines all 10 modules, their chapters, and lessons.
 * Single source of truth for navigation, sidebar, and routing.
 */

export const CURRICULUM = [
  {
    id: '01-foundations',
    title: 'Philosophy & Foundations',
    icon: '☯',
    colorHex: '#059669',
    description: 'The history, philosophy, and core principles of Tai Chi — Yin and Yang, Qi, the Dao, and the four major styles.',
    prerequisites: [],
    difficulty: 'beginner',
    estimatedWeeks: 3,
    chapters: [
      {
        id: 'c1-what-is-taichi',
        title: 'What Is Tai Chi?',
        description: 'Origins, meaning, and how Tai Chi functions as martial art, meditation, and health practice.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-origins', title: 'Origins & History', difficulty: 'beginner', minutes: 15, description: 'From Chen Village to the modern world.' },
          { id: 's2-philosophy', title: 'Philosophical Foundations', difficulty: 'beginner', minutes: 20, description: 'Dao, Wuji, Taiji, Yin-Yang, Qi, and Dantian.' },
          { id: 's3-styles', title: 'The Four Major Styles', difficulty: 'beginner', minutes: 15, description: 'Chen, Yang, Wu, and Sun — characteristics and differences.' },
        ],
      },
      {
        id: 'c2-principles',
        title: 'Core Principles',
        description: 'Yang Chengfu\'s Ten Essential Principles and the connection to Traditional Chinese Medicine.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-ten-principles', title: 'Ten Essential Principles', difficulty: 'beginner', minutes: 25, description: 'The foundational guidelines accepted across all Tai Chi styles.' },
          { id: 's2-tcm', title: 'Tai Chi & Traditional Chinese Medicine', difficulty: 'beginner', minutes: 15, description: 'Meridians, Qi flow, and evidence-based health benefits.' },
        ],
      },
    ],
  },
  {
    id: '02-body-basics',
    title: 'Body Basics',
    icon: '🧘',
    colorHex: '#0d9488',
    description: 'Posture, stances, breathing, and walking — the physical vocabulary needed before learning any form.',
    prerequisites: ['01-foundations'],
    difficulty: 'beginner',
    estimatedWeeks: 4,
    chapters: [
      {
        id: 'c1-standing',
        title: 'Standing & Alignment',
        description: 'Zhan Zhuang meditation, body alignment, and the importance of rooting.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-zhan-zhuang', title: 'Standing Meditation (Zhan Zhuang)', difficulty: 'beginner', minutes: 15, description: 'Standing like a tree — the foundation of all internal arts.' },
          { id: 's2-alignment', title: 'Body Alignment Checklist', difficulty: 'beginner', minutes: 15, description: 'Head, shoulders, chest, waist, knees — point by point.' },
        ],
      },
      {
        id: 'c2-stances',
        title: 'Fundamental Stances',
        description: 'The seven key stances used across all Tai Chi forms.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-stances', title: 'Seven Key Stances', difficulty: 'beginner', minutes: 20, description: 'Wuji, Bow, Horse, Empty, Crane, Cross, and Drop stances.' },
        ],
      },
      {
        id: 'c3-breathing-walking',
        title: 'Breathing & Walking',
        description: 'Abdominal breathing, movement-breath coordination, and Tai Chi walking.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-breathing', title: 'Breathing Techniques', difficulty: 'beginner', minutes: 15, description: 'Abdominal breathing, nose breathing, and coordination with movement.' },
          { id: 's2-walking', title: 'Tai Chi Walking', difficulty: 'beginner', minutes: 15, description: 'Weight shift, empty stepping, heel-first and toe-first placement.' },
        ],
      },
    ],
  },
  {
    id: '03-qigong',
    title: 'Warm-Up & Qigong',
    icon: '🌬️',
    colorHex: '#0891b2',
    description: 'Joint loosening, Baduanjin (Eight Brocades), silk reeling, and complementary Qigong sets.',
    prerequisites: ['02-body-basics'],
    difficulty: 'beginner',
    estimatedWeeks: 4,
    chapters: [
      {
        id: 'c1-warmup',
        title: 'Warm-Up Routine',
        description: 'Systematic joint loosening from head to feet, plus self-massage.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-joint-loosening', title: 'Joint Loosening Exercises', difficulty: 'beginner', minutes: 15, description: 'Neck, shoulders, wrists, waist, hips, knees, and ankles.' },
          { id: 's2-self-massage', title: 'Self-Massage (Zi Wo An Mo)', difficulty: 'beginner', minutes: 10, description: 'Face rubbing, patting meridians, shaking hands.' },
        ],
      },
      {
        id: 'c2-baduanjin',
        title: 'Eight Pieces of Brocade',
        description: 'Baduanjin — the most important complementary Qigong set for Tai Chi.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-brocade-1-4', title: 'Brocade Pieces 1-4', difficulty: 'beginner', minutes: 20, description: 'Hold Up the Sky, Draw the Bow, Separate Heaven and Earth, Wise Owl.' },
          { id: 's2-brocade-5-8', title: 'Brocade Pieces 5-8', difficulty: 'beginner', minutes: 20, description: 'Sway Head and Tail, Hold the Feet, Clench Fists, Bounce on Toes.' },
        ],
      },
      {
        id: 'c3-silk-reeling',
        title: 'Silk Reeling (Chan Si Gong)',
        description: 'Spiral energy exercises that develop whole-body coordination.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-silk-reeling-basics', title: 'Silk Reeling Fundamentals', difficulty: 'intermediate', minutes: 20, description: 'Single-hand, double-hand, and full-body coiling exercises.' },
        ],
      },
    ],
  },
  {
    id: '04-24-form',
    title: 'The 24-Form',
    icon: '🌊',
    colorHex: '#d97706',
    description: 'The Simplified 24-Form (1956) — the universal starting form, based on Yang style. 5-6 minutes to perform.',
    prerequisites: ['03-qigong'],
    difficulty: 'beginner',
    estimatedWeeks: 12,
    chapters: [
      {
        id: 'c1-opening',
        title: 'Section 1: Opening',
        description: 'Movements 1-3 — Commencing, Wild Horse\'s Mane, White Crane.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-commencing', title: '1. Commencing Form (Qi Shi)', difficulty: 'beginner', minutes: 15, description: 'The opening posture that sets intention and alignment.' },
          { id: 's2-wild-horse', title: '2. Part the Wild Horse\'s Mane', difficulty: 'beginner', minutes: 20, description: 'Ye Ma Fen Zong — left and right, with bow stance transitions.' },
          { id: 's3-white-crane', title: '3. White Crane Spreads Wings', difficulty: 'beginner', minutes: 15, description: 'Bai He Liang Chi — balance, weight shift, and arm separation.' },
        ],
      },
      {
        id: 'c2-basic-techniques',
        title: 'Section 2: Basic Techniques',
        description: 'Movements 4-6 — Brush Knee, Playing the Lute, Repulse Monkey.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-brush-knee', title: '4. Brush Knee and Step Forward', difficulty: 'beginner', minutes: 20, description: 'Lou Xi Ao Bu — coordinating push-hand with knee brush.' },
          { id: 's2-lute', title: '5. Playing the Lute (Strum the Pipa)', difficulty: 'beginner', minutes: 15, description: 'Shou Hui Pi Pa — empty stance, hands in lute position.' },
          { id: 's3-repulse-monkey', title: '6. Repulse Monkey', difficulty: 'beginner', minutes: 20, description: 'Dao Juan Gong — stepping backward while pushing forward.' },
        ],
      },
      {
        id: 'c3-grasp-sparrow',
        title: 'Section 3: Grasp Sparrow\'s Tail',
        description: 'Movements 7-8 — the core four energies: Ward Off, Roll Back, Press, Push.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-grasp-left', title: '7. Left Grasp Sparrow\'s Tail', difficulty: 'intermediate', minutes: 25, description: 'Peng, Lu, Ji, An — the four primary energies, left side.' },
          { id: 's2-grasp-right', title: '8. Right Grasp Sparrow\'s Tail', difficulty: 'intermediate', minutes: 25, description: 'Peng, Lu, Ji, An — the four primary energies, right side.' },
        ],
      },
      {
        id: 'c4-single-whip-clouds',
        title: 'Section 4: Single Whip & Cloud Hands',
        description: 'Movements 9-11 — iconic Tai Chi postures and flowing transitions.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-single-whip', title: '9. Single Whip (Dan Bian)', difficulty: 'intermediate', minutes: 20, description: 'The hook hand, weight shift, and expansive posture.' },
          { id: 's2-cloud-hands', title: '10. Cloud Hands (Yun Shou)', difficulty: 'intermediate', minutes: 20, description: 'Side-stepping with flowing circular arm movements.' },
        ],
      },
      {
        id: 'c5-kicks-strikes',
        title: 'Section 5: Kicks & Strikes',
        description: 'Movements 12-15 — balance challenges with heel kicks and double strikes.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-high-pat', title: '12. High Pat on Horse', difficulty: 'intermediate', minutes: 15, description: 'Gao Tan Ma — transitional posture testing balance.' },
          { id: 's2-kicks', title: '13-15. Kicks & Double Strike', difficulty: 'intermediate', minutes: 25, description: 'Right heel kick, strike to ears, turn and left heel kick.' },
        ],
      },
      {
        id: 'c6-balance',
        title: 'Section 6: Balance & Low Postures',
        description: 'Movements 16-17 — Snake Creeps Down and Golden Rooster.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-low-postures', title: '16-17. Lower Body & Stand on One Leg', difficulty: 'intermediate', minutes: 20, description: 'Xia Shi Du Li — deep squats and single-leg balance.' },
        ],
      },
      {
        id: 'c7-advanced-combo',
        title: 'Section 7: Advanced Combinations',
        description: 'Movements 18-20 — complex direction changes and extended movements.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-fair-lady', title: '18. Fair Lady Works at Shuttles', difficulty: 'intermediate', minutes: 20, description: 'Yu Nu Chuan Suo — turning with simultaneous block and strike.' },
          { id: 's2-needle-flash', title: '19-20. Needle at Sea Bottom & Flash Arms', difficulty: 'intermediate', minutes: 20, description: 'Low reach followed by expansive upward arm movement.' },
        ],
      },
      {
        id: 'c8-closing',
        title: 'Section 8: Closing',
        description: 'Movements 21-24 — punch sequence, withdraw and push, cross hands, closing.',
        difficulty: 'beginner',
        lessons: [
          { id: 's1-punch-close', title: '21-24. Punch, Close, Cross Hands, Closing', difficulty: 'beginner', minutes: 20, description: 'Turn, deflect, parry, punch — then gently close the form.' },
        ],
      },
      {
        id: 'c9-full-form',
        title: 'Full Form Practice',
        description: 'Linking all 24 movements into a continuous flow.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-linking', title: 'Linking All Sections', difficulty: 'intermediate', minutes: 25, description: 'Practicing the complete form with smooth transitions.' },
          { id: 's2-refinement', title: 'Refinement & Common Mistakes', difficulty: 'intermediate', minutes: 20, description: 'Correcting common errors and polishing transitions.' },
        ],
      },
    ],
  },
  {
    id: '05-internal',
    title: 'Internal Development',
    icon: '🔮',
    colorHex: '#7c3aed',
    description: 'Deepen your practice with the Eight Energies, Five Steps, and internal cultivation stages.',
    prerequisites: ['04-24-form'],
    difficulty: 'intermediate',
    estimatedWeeks: 24,
    chapters: [
      {
        id: 'c1-eight-energies',
        title: 'The Eight Energies (Ba Men)',
        description: 'The eight fundamental techniques that form the core of Tai Chi martial art.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-peng-lu-ji-an', title: 'Peng, Lu, Ji, An — The Four Primary', difficulty: 'intermediate', minutes: 25, description: 'Ward Off, Roll Back, Press, Push — felt in Grasp Sparrow\'s Tail.' },
          { id: 's2-cai-lie-zhou-kao', title: 'Cai, Lie, Zhou, Kao — The Four Secondary', difficulty: 'intermediate', minutes: 25, description: 'Pluck, Split, Elbow, Shoulder — diagonal energies.' },
        ],
      },
      {
        id: 'c2-five-steps',
        title: 'The Five Steps (Wu Bu)',
        description: 'Advance, Retreat, Look Left, Gaze Right, Central Equilibrium.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-thirteen-postures', title: 'The Thirteen Postures', difficulty: 'intermediate', minutes: 20, description: '8 energies + 5 steps = the foundation of all Tai Chi.' },
        ],
      },
      {
        id: 'c3-cultivation',
        title: 'Internal Cultivation',
        description: 'The five stages from body regulation to spirit cultivation.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-five-regulations', title: 'Five Stages of Cultivation', difficulty: 'intermediate', minutes: 20, description: 'Body, Breath, Mind, Qi, Spirit — progressive deepening.' },
          { id: 's2-fajin', title: 'Understanding Fajin', difficulty: 'advanced', minutes: 20, description: 'Explosive power release — theory and preparation.' },
        ],
      },
    ],
  },
  {
    id: '06-48-form',
    title: 'The 48-Form',
    icon: '🌀',
    colorHex: '#dc2626',
    description: 'The Combined 48-Form (1976) blends Yang, Chen, Wu, and Sun styles into a richer, 10-12 minute form.',
    prerequisites: ['05-internal'],
    difficulty: 'intermediate',
    estimatedWeeks: 24,
    chapters: [
      {
        id: 'c1-introduction',
        title: 'Introduction to the 48-Form',
        description: 'History, structure, and how it differs from the 24-Form.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-overview', title: '48-Form Overview', difficulty: 'intermediate', minutes: 15, description: 'Multi-style origins and structural differences from the 24-Form.' },
        ],
      },
      {
        id: 'c2-sections-1-3',
        title: 'Sections 1-3 (Movements 1-23)',
        description: 'Familiar movements with new style variations and challenging additions.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-section-1', title: 'Section 1: Movements 1-7', difficulty: 'intermediate', minutes: 25, description: 'White Crane, Brush Knee, Single Whip, Strum Lute, and more.' },
          { id: 's2-section-2', title: 'Section 2: Movements 8-15', difficulty: 'intermediate', minutes: 25, description: 'Lean Obliquely, Fist Under Elbow, White Snake, Subdue Tiger.' },
          { id: 's3-section-3', title: 'Section 3: Movements 16-23', difficulty: 'intermediate', minutes: 25, description: 'Dragon movements, sweeps, and advanced kicks.' },
        ],
      },
      {
        id: 'c3-sections-4-6',
        title: 'Sections 4-6 (Movements 24-48)',
        description: 'The culmination of the form with complex combinations.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-section-4', title: 'Section 4: Movements 24-31', difficulty: 'intermediate', minutes: 25, description: 'Extended push hands sequences and turning techniques.' },
          { id: 's2-section-5', title: 'Section 5: Movements 32-38', difficulty: 'intermediate', minutes: 25, description: 'Advanced balance and coordination challenges.' },
          { id: 's3-section-6', title: 'Section 6: Movements 39-48', difficulty: 'intermediate', minutes: 25, description: 'Final section through Cross Hands and Closing.' },
        ],
      },
    ],
  },
  {
    id: '07-108-form',
    title: 'Yang 108 Long Form',
    icon: '🏔️',
    colorHex: '#b45309',
    description: 'The traditional Yang family long form — 20-30 minutes of deep practice with every movement the style offers.',
    prerequisites: ['05-internal'],
    difficulty: 'advanced',
    estimatedWeeks: 48,
    chapters: [
      {
        id: 'c1-overview',
        title: 'Long Form Introduction',
        description: 'Structure, counting methods, and relationship to the 24-Form.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-introduction', title: 'Long Form Overview', difficulty: 'advanced', minutes: 15, description: 'History, structure, and why the long form matters.' },
        ],
      },
      {
        id: 'c2-first-third',
        title: 'First Third (Movements 1-36)',
        description: 'Opening sequences including repeated Grasp Sparrow\'s Tail and new postures.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-opening-seq', title: 'Opening Sequences', difficulty: 'advanced', minutes: 30, description: 'Commencing through the first Single Whip and beyond.' },
          { id: 's2-middle-first', title: 'Raise Hands to Cross Hands', difficulty: 'advanced', minutes: 30, description: 'White Crane, Brush Knee repetitions, Strum Lute, Punch, Close.' },
          { id: 's3-embrace-tiger', title: 'Embrace Tiger, Return to Mountain', difficulty: 'advanced', minutes: 30, description: 'Diagonal Grasp Sparrow\'s Tail and new sequences.' },
        ],
      },
      {
        id: 'c3-second-third',
        title: 'Second Third (Movements 37-72)',
        description: 'Cloud Hands, kicks, Snake Creeps Down, and Golden Rooster.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-cloud-kicks', title: 'Cloud Hands & Kicks', difficulty: 'advanced', minutes: 30, description: 'Extended Cloud Hands, separation kicks, and strikes.' },
          { id: 's2-snake-rooster', title: 'Snake Creeps Down & Golden Rooster', difficulty: 'advanced', minutes: 30, description: 'Deep postures and challenging single-leg balances.' },
        ],
      },
      {
        id: 'c4-final-third',
        title: 'Final Third (Movements 73-108)',
        description: 'Fair Lady at four corners, Seven Stars, Ride the Tiger, and the closing.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-four-corners', title: 'Fair Lady at Four Corners', difficulty: 'advanced', minutes: 30, description: 'Yu Nu Chuan Suo at all four diagonal directions.' },
          { id: 's2-seven-stars', title: 'Seven Stars to Closing', difficulty: 'advanced', minutes: 30, description: 'Step Up to Seven Stars, Ride the Tiger, Sweep Lotus, Closing.' },
        ],
      },
    ],
  },
  {
    id: '08-push-hands',
    title: 'Push Hands (Tui Shou)',
    icon: '🤝',
    colorHex: '#2563eb',
    description: 'Partner training for sensitivity, leverage, and the martial application of Tai Chi principles.',
    prerequisites: ['05-internal'],
    difficulty: 'intermediate',
    estimatedWeeks: 24,
    chapters: [
      {
        id: 'c1-fundamentals',
        title: 'Push Hands Fundamentals',
        description: 'The purpose, etiquette, and basic drills of two-person practice.',
        difficulty: 'intermediate',
        lessons: [
          { id: 's1-introduction', title: 'What Is Push Hands?', difficulty: 'intermediate', minutes: 15, description: 'Purpose, safety, listening energy (Ting Jin).' },
          { id: 's2-single-hand', title: 'Single-Hand Push Hands', difficulty: 'intermediate', minutes: 20, description: 'Fixed stance, one-hand contact, sensitivity drills.' },
        ],
      },
      {
        id: 'c2-advanced-push',
        title: 'Advanced Push Hands',
        description: 'Double-hand, moving patterns, and freestyle practice.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-double-hand', title: 'Double-Hand Push Hands', difficulty: 'advanced', minutes: 20, description: 'Two-hand circular patterns with Peng and Lu.' },
          { id: 's2-moving-freestyle', title: 'Moving & Freestyle', difficulty: 'advanced', minutes: 20, description: 'Adding steps, open-format practice, and martial applications.' },
        ],
      },
    ],
  },
  {
    id: '09-weapons',
    title: 'Weapons Forms',
    icon: '⚔️',
    colorHex: '#dc2626',
    description: 'Tai Chi Sword (Jian), Saber (Dao), Fan, and other weapons as extensions of the body.',
    prerequisites: ['05-internal'],
    difficulty: 'advanced',
    estimatedWeeks: 48,
    chapters: [
      {
        id: 'c1-introduction',
        title: 'Introduction to Weapons',
        description: 'Why weapons practice deepens body mechanics and Tai Chi understanding.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-overview', title: 'Weapons Overview', difficulty: 'advanced', minutes: 15, description: 'How the weapon becomes an extension of the body.' },
        ],
      },
      {
        id: 'c2-sword',
        title: 'Tai Chi Sword (Jian)',
        description: 'The premier Tai Chi weapon — double-edged straight sword.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-sword-basics', title: 'Sword Fundamentals & Grips', difficulty: 'advanced', minutes: 20, description: 'Holding, basic cuts, thrusts, and the sword finger.' },
          { id: 's2-32-sword', title: '32-Sword Form', difficulty: 'advanced', minutes: 25, description: 'The standard Yang-style sword form overview.' },
        ],
      },
      {
        id: 'c3-other-weapons',
        title: 'Saber, Fan & More',
        description: 'Broadsword, fan, and training weapons.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-dao', title: 'Tai Chi Saber (Dao)', difficulty: 'advanced', minutes: 20, description: 'Single-edged saber — powerful chopping and slicing.' },
          { id: 's2-fan', title: 'Tai Chi Fan (Shan)', difficulty: 'advanced', minutes: 15, description: 'Open-close mechanics with body coordination.' },
        ],
      },
    ],
  },
  {
    id: '10-mastery',
    title: 'Advanced Mastery',
    icon: '🐉',
    colorHex: '#9333ea',
    description: 'Chen style study, competition forms, teaching methodology, and the lifelong path of Tai Chi.',
    prerequisites: ['07-108-form'],
    difficulty: 'advanced',
    estimatedWeeks: 96,
    chapters: [
      {
        id: 'c1-chen-style',
        title: 'Chen Style Tai Chi',
        description: 'The oldest style — silk reeling, Fajin, and the Laojia Yi Lu.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-chen-fundamentals', title: 'Chen Style Fundamentals', difficulty: 'advanced', minutes: 25, description: 'Dynamic tempo, explosive power, and low stances.' },
          { id: 's2-laojia', title: 'Laojia Yi Lu Overview', difficulty: 'advanced', minutes: 25, description: 'The Old Frame First Routine — 74 movements.' },
        ],
      },
      {
        id: 'c2-competition',
        title: 'Competition & Teaching',
        description: 'Competition forms, judging criteria, and sharing your knowledge.',
        difficulty: 'advanced',
        lessons: [
          { id: 's1-competition', title: 'Competition Forms', difficulty: 'advanced', minutes: 20, description: '42-Form Combined and 56-Form Chen competition standards.' },
          { id: 's2-teaching', title: 'Teaching Methodology', difficulty: 'advanced', minutes: 20, description: 'Leading practice, developing lesson plans, and mentoring.' },
          { id: 's3-lifelong', title: 'The Lifelong Path', difficulty: 'advanced', minutes: 15, description: 'Same movements, ever-deeper understanding — the Dao.' },
        ],
      },
    ],
  },
]

/** Look up a module by its id. */
export function getModuleById(moduleId) {
  return CURRICULUM.find((m) => m.id === moduleId) || null
}

/** Look up a chapter within a module. */
export function getChapterById(moduleId, chapterId) {
  const mod = getModuleById(moduleId)
  return mod?.chapters?.find((c) => c.id === chapterId) || null
}

/** Look up a lesson within a chapter. */
export function getLessonById(moduleId, chapterId, lessonId) {
  const chapter = getChapterById(moduleId, chapterId)
  return chapter?.lessons?.find((l) => l.id === lessonId) || null
}

/** Total number of lessons in a module. */
export function getModuleLessonCount(moduleId) {
  const mod = getModuleById(moduleId)
  if (!mod) return 0
  return mod.chapters.reduce((acc, ch) => acc + (ch.lessons?.length || 0), 0)
}

/** Get adjacent lessons for prev/next navigation. */
export function getAdjacentLessons(moduleId, chapterId, lessonId) {
  const mod = getModuleById(moduleId)
  if (!mod) return { prev: null, next: null }

  const allLessons = []
  for (const ch of mod.chapters) {
    for (const lesson of ch.lessons || []) {
      allLessons.push({ moduleId, chapterId: ch.id, lessonId: lesson.id, title: lesson.title })
    }
  }

  const idx = allLessons.findIndex(
    (l) => l.chapterId === chapterId && l.lessonId === lessonId
  )

  return {
    prev: idx > 0 ? allLessons[idx - 1] : null,
    next: idx < allLessons.length - 1 ? allLessons[idx + 1] : null,
  }
}

export default CURRICULUM
