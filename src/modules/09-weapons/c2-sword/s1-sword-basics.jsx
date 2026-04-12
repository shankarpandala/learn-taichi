import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1SwordBasics() {
  return (
    <SectionLayout>
      <h2>Taijijian: Straight Sword Fundamentals</h2>

      <p>
        The "gentleman's weapon." The double-edged straight sword demands
        precision, subtlety, and lightness — it pierces, slices, and flicks
        with surgical accuracy.
      </p>

      <PoseIllustration
        pose="swordStance"
        label="Sword Stance"
        caption="Blade length: 75-85 cm. Both edges sharpened. Tip is the primary thrusting point."
        color="indigo"
        annotations={[
          { x: 30, y: 30, tx: 5, ty: 20, label: 'Sword finger (Jian Zhi) guides intent' },
          { x: 70, y: 40, tx: 85, ty: 30, label: 'Relaxed grip — thumb, index, middle' },
          { x: 50, y: 80, tx: 75, ty: 85, label: 'Power from waist, not arm' },
        ]}
      />

      <h3>The Grip</h3>

      <p>
        Hold with thumb, index, and middle fingers. Ring and little fingers
        give gentle support. Firm enough for control, loose enough for wrist
        articulation. A death grip makes everything stiff and slow.
      </p>

      <h3>The Sword Finger</h3>

      <p>
        Non-sword hand: index and middle fingers extended, ring and little
        fingers curled, thumb over them. Serves as counterbalance, intent
        guide, and secondary striking tool.
      </p>

      <ChineseTermBlock
        title="Basic Sword Techniques"
        terms={[
          { chinese: '刺', pinyin: 'cì', english: 'Thrust — stabbing forward with the tip' },
          { chinese: '劈', pinyin: 'pī', english: 'Chop — cutting downward with edge' },
          { chinese: '撩', pinyin: 'liáo', english: 'Upward cut — slicing upward' },
          { chinese: '点', pinyin: 'diǎn', english: 'Dot/Flick — quick small tip movement' },
          { chinese: '崩', pinyin: 'bēng', english: 'Snap — sharp upward flick' },
          { chinese: '剑指', pinyin: 'jiàn zhǐ', english: 'Sword finger — non-sword hand formation' },
        ]}
      />

      <TipBlock variant="note" title="Lead with the Body">
        Every sword technique must originate from the waist and legs. The
        sword is an extension of your arm, which is driven by your torso
        and root.
      </TipBlock>
    </SectionLayout>
  )
}
