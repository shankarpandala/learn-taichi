import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Section2() {
  return (
    <SectionLayout>
      <h2>48-Form Section 2: Movements 8-15</h2>

      <p>
        This section introduces multi-style techniques: Wu-style oblique postures,
        Chen-style elbow work, and the familiar Repulse Monkey backward stepping.
      </p>

      <MovementList
        startNumber={8}
        movements={[
          { chinese: '斜身靠', pinyin: 'Xié Shēn Kào', english: 'Lean Obliquely', description: 'Diagonal shift with shoulder energy (Kao), Wu style.' },
          { chinese: '肘底捶', pinyin: 'Zhǒu Dǐ Chuí', english: 'Fist Under Elbow', description: 'Compact, protective posture with fist tucked under elbow.' },
          { chinese: '倒卷肱', pinyin: 'Dào Juǎn Gōng', english: 'Repulse Monkey (Left and Right)', description: 'Step backward alternately with hand exchanges.' },
          { chinese: '转身推掌', pinyin: 'Zhuǎn Shēn Tuī Zhǎng', english: 'Turn Body and Push Palm', description: 'Pivot on rear foot and push with opposite palm.' },
          { chinese: '右琵琶势', pinyin: 'Yòu Pí Pa Shì', english: 'Strum the Lute (Right)', description: 'Right-side mirror, training balance and symmetry.' },
          { chinese: '搂膝栽捶', pinyin: 'Lōu Xī Zāi Chuí', english: 'Brush Knee and Punch Downward', description: 'Sweep past knee, deliver a descending fist.' },
          { chinese: '白蛇吐信', pinyin: 'Bái Shé Tǔ Xìn', english: 'White Snake Spits Tongue', description: 'Piercing palm strike extending forward.' },
          { chinese: '拍脚伏虎', pinyin: 'Pāi Jiǎo Fú Hǔ', english: 'Slap Foot and Tame the Tiger', description: 'Slap raised foot, then sink into a low crouch.' },
        ]}
      />

      <MovementSequence
        title="Section 2 Key Poses"
        color="amber"
        steps={[
          { pose: 'bow', label: 'Lean Obliquely', note: 'Shoulder energy (Kao)' },
          { pose: 'empty', label: 'Repulse Monkey', note: 'Controlled retreat' },
          { pose: 'snakeCreeps', label: 'White Snake', note: 'Piercing palm' },
          { pose: 'horse', label: 'Tame Tiger', note: 'Deep crouch' },
        ]}
      />

      <h3>Training Focus</h3>

      <ul>
        <li><strong>Backward stepping:</strong> Place each foot deliberately before shifting weight.</li>
        <li><strong>Rotational awareness:</strong> Keep central axis vertical through turns.</li>
        <li><strong>Low postures:</strong> Only go as low as your knees allow comfortably.</li>
      </ul>

      <TipBlock variant="warning" title="Protect Your Knees">
        Movement 15 requires a deep squat. Never let the knee extend past
        the toes. If you lack flexibility, use a higher version and deepen
        gradually.
      </TipBlock>
    </SectionLayout>
  )
}
