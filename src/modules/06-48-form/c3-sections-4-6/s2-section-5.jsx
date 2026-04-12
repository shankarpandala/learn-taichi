import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Section5() {
  return (
    <SectionLayout>
      <h2>48-Form Section 5: Movements 32-38</h2>

      <p>
        The most physically demanding section. Snake Creeps Down requires deep
        leg strength, and transitions challenge both flexibility and endurance.
      </p>

      <MovementList
        startNumber={32}
        movements={[
          { chinese: '右下势', pinyin: 'Yòu Xià Shì', english: 'Snake Creeps Down (Right)', description: 'Drop low on right leg, extend left, sweep hand along ground.' },
          { chinese: '左右独立', pinyin: 'Zuǒ Yòu Dú Lì', english: 'Stand on One Leg (Both Sides)', description: 'Rise from low posture into Golden Rooster, alternating.' },
          { chinese: '左右倒卷肱', pinyin: 'Zuǒ Yòu Dào Juǎn Gōng', english: 'Repulse Monkey (Both Sides)', description: 'Backward stepping with alternating palm pushes.' },
          { chinese: '右搂膝拗步', pinyin: 'Yòu Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Right)', description: 'Right-side brush knee, traveling forward.' },
          { chinese: '擦脚', pinyin: 'Cā Jiǎo', english: 'Lotus Sweep Kick', description: 'Horizontal leg arc, both hands slap the foot.' },
          { chinese: '搂膝栽捶', pinyin: 'Lōu Xī Zāi Chuí', english: 'Brush Knee and Punch Downward', description: 'Brush past knee, descending fist.' },
          { chinese: '右棚捋挤按', pinyin: 'Yòu Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Right)', description: 'Complete four-energy sequence on the right side.' },
        ]}
      />

      <MovementSequence
        title="Section 5 Key Poses"
        color="violet"
        steps={[
          { pose: 'snakeCreeps', label: 'Snake Creeps', note: 'Deep low posture' },
          { pose: 'crane', label: 'One Leg Stand', note: 'Rise from low to high' },
          { pose: 'empty', label: 'Repulse Monkey', note: 'Controlled retreat' },
          { pose: 'wardOff', label: "Bird's Tail", note: 'Four-energy cycle' },
        ]}
      />

      <h3>Training Notes</h3>

      <ul>
        <li><strong>Snake Creeps Down:</strong> Keep extended leg straight, toes up. Only descend as low as you can with upright torso.</li>
        <li><strong>Low-to-high transition:</strong> Use rising momentum smoothly rather than muscling through.</li>
        <li><strong>Lotus Sweep:</strong> The slap is a timing exercise, not a forceful strike.</li>
      </ul>

      <TipBlock variant="tip" title="Building Up">
        Practice half-depth Snake Creeps Down for several weeks. Lower by
        one inch per week. A wall helps build leg strength safely.
      </TipBlock>
    </SectionLayout>
  )
}
