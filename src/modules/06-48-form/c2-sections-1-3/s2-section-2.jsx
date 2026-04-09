import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S2Section2() {
  return (
    <SectionLayout>
      <h2>48-Form Section 2: Movements 8-15</h2>

      <p>
        The second section introduces techniques drawn from multiple Tai Chi
        lineages. You will encounter the oblique posture characteristic of Wu
        style, elbow techniques that hint at Chen style's martial depth, and the
        familiar Repulse Monkey sequence that trains backward stepping. This
        section demands careful attention to directional changes and rotational
        balance.
      </p>

      <MovementList
        startNumber={8}
        movements={[
          { chinese: '斜身靠', pinyin: 'Xié Shēn Kào', english: 'Lean Obliquely', description: 'Shift the body diagonally with shoulder energy (Kao), borrowing from Wu style.' },
          { chinese: '肘底捶', pinyin: 'Zhǒu Dǐ Chuí', english: 'Fist Under Elbow', description: 'Tuck the right fist beneath the left elbow in a compact, protective posture.' },
          { chinese: '倒卷肱', pinyin: 'Dào Juǎn Gōng', english: 'Repulse Monkey (Left and Right)', description: 'Step backward alternately while the hands exchange forward push and rear withdrawal.' },
          { chinese: '转身推掌', pinyin: 'Zhuǎn Shēn Tuī Zhǎng', english: 'Turn Body and Push Palm', description: 'Pivot on the rear foot and push with the opposite palm through the turn.' },
          { chinese: '右琵琶势', pinyin: 'Yòu Pí Pa Shì', english: 'Strum the Lute (Right)', description: 'Mirror of the left version, training balance and symmetry on the right side.' },
          { chinese: '搂膝栽捶', pinyin: 'Lōu Xī Zāi Chuí', english: 'Brush Knee and Punch Downward', description: 'Sweep past the knee and deliver a descending fist toward the ground.' },
          { chinese: '白蛇吐信', pinyin: 'Bái Shé Tǔ Xìn', english: 'White Snake Spits Tongue', description: 'A piercing palm strike that extends forward like a striking serpent.' },
          { chinese: '拍脚伏虎', pinyin: 'Pāi Jiǎo Fú Hǔ', english: 'Slap Foot and Tame the Tiger', description: 'Slap the sole of the raised foot, then sink into a low crouching posture.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 2" />

      <h3>Training Focus</h3>

      <ul>
        <li><strong>Backward stepping:</strong> Repulse Monkey requires smooth, controlled retreat. Place each foot deliberately and shift weight only after the foot is secure.</li>
        <li><strong>Rotational awareness:</strong> Turn Body and Push Palm involves a full pivot. Keep the central axis vertical and let the waist initiate the turn.</li>
        <li><strong>Low postures:</strong> Slap Foot and Tame the Tiger drops into a deep crouch. Only go as low as your knees allow comfortably.</li>
      </ul>

      <TipBlock variant="warning" title="Protect Your Knees in Low Postures">
        <p>
          Movement 15 requires a deep squat. Never allow the knee to extend
          past the toes, and avoid collapsing inward. If you lack the
          flexibility for a full crouch, perform a higher version and gradually
          deepen over weeks of practice. Forcing depth causes lasting injury.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
