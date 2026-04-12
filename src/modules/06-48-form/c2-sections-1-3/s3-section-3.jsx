import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S3Section3() {
  return (
    <SectionLayout>
      <h2>48-Form Section 3: Movements 16-23</h2>

      <p>
        The midpoint of the 48-Form. Dynamic kicks, balance challenges, and
        directional changes demand more from your legs and core.
      </p>

      <MovementList
        startNumber={16}
        movements={[
          { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'Extend right leg forward, arms open for balance.' },
          { chinese: '左蹬脚', pinyin: 'Zuǒ Dēng Jiǎo', english: 'Left Heel Kick', description: 'Mirror on the left without setting right foot down.' },
          { chinese: '左右搂膝拗步', pinyin: 'Zuǒ Yòu Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Both Sides)', description: 'Alternating brush knee, traveling forward.' },
          { chinese: '穿掌下势', pinyin: 'Chuān Zhǎng Xià Shì', english: 'Thread Palm and Lower Body', description: 'Thread hand past the other as body drops low.' },
          { chinese: '金鸡独立', pinyin: 'Jīn Jī Dú Lì', english: 'Golden Rooster Stands on One Leg', description: 'Rise onto one leg, opposite knee and hand lift together.' },
          { chinese: '右单鞭', pinyin: 'Yòu Dān Biān', english: 'Single Whip (Right)', description: 'Right-side variation of the classic posture.' },
          { chinese: '右云手', pinyin: 'Yòu Yún Shǒu', english: 'Cloud Hands (Right)', description: 'Circular hands with lateral stepping right.' },
          { chinese: '左右分鬃', pinyin: 'Zuǒ Yòu Fēn Zōng', english: 'Part the Wild Horse\'s Mane (Both Sides)', description: 'Alternating diagonal arm separations with bow steps.' },
        ]}
      />

      <MovementSequence
        title="Section 3 Key Poses"
        color="sky"
        steps={[
          { pose: 'crane', label: 'Heel Kicks', note: 'Stable, controlled' },
          { pose: 'snakeCreeps', label: 'Thread Palm', note: 'Drop low' },
          { pose: 'crane', label: 'Golden Rooster', note: 'One-leg balance' },
          { pose: 'wardOff', label: 'Cloud Hands', note: 'Flowing circles' },
        ]}
      />

      <h3>Practice Guidance</h3>

      <ul>
        <li><strong>Kicks:</strong> Focus on control, not height. A low stable kick beats a high wobbly one.</li>
        <li><strong>Golden Rooster:</strong> Use a wall for support in early practice if needed.</li>
        <li><strong>Cloud Hands:</strong> Hands and feet must move in unison.</li>
      </ul>

      <TipBlock variant="tip" title="Building Kicking Stability">
        Drill each heel kick 10 times per side. Hold extended position 2-3
        seconds before retracting.
      </TipBlock>

      <TipBlock variant="note" title="Halfway Checkpoint">
        After Section 3, review Sections 1-3 as a continuous sequence
        before advancing.
      </TipBlock>
    </SectionLayout>
  )
}
