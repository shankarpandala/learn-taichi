import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S3WhiteCrane() {
  return (
    <SectionLayout>
      <h2>Movement 3: White Crane Spreads Wings (Bai He Liang Chi)</h2>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '白鹤亮翅', pinyin: 'Bái Hè Liàng Chì', english: 'White Crane Spreads Wings' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance — front foot touches lightly' },
          { chinese: '分', pinyin: 'Fēn', english: 'Separate / Divide' },
        ]}
      />

      <PoseIllustration
        pose="empty"
        label="White Crane Spreads Wings"
        caption="Empty stance, weight on rear leg"
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Shift weight completely</strong> — ~90% on back leg. Front foot should lift easily.</li>
        <li><strong>Vertical spine</strong> — do not lean backward as weight shifts.</li>
        <li><strong>Shoulder stays low</strong> — rising hand goes high, shoulder stays dropped.</li>
        <li><strong>Clear opposition</strong> — one hand rises, one sinks, like a seesaw.</li>
      </ul>

      <TipBlock variant="tip" title="Feel the Crane's Wings">
        Imagine threads pulling the right wrist up and left wrist down. The body is the axis between these forces.
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        Hold the final posture 30-60 seconds. Breathe naturally. This reveals any imbalance in weight distribution.
      </TipBlock>
    </SectionLayout>
  )
}
