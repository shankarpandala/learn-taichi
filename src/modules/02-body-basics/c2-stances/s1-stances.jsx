import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function Stances() {
  return (
    <SectionLayout>
      <h2>Fundamental Tai Chi Stances</h2>

      <p>
        Each stance defines weight distribution, hip orientation, and what
        transitions are possible. Master these and you have the vocabulary
        for any form.
      </p>

      <ChineseTermBlock
        title="Stance Vocabulary"
        terms={[
          { chinese: '步', pinyin: 'Bu', english: 'Step / Stance' },
          { chinese: '虚', pinyin: 'Xu', english: 'Empty / Insubstantial' },
          { chinese: '实', pinyin: 'Shi', english: 'Full / Substantial' },
          { chinese: '重心', pinyin: 'Zhong Xin', english: 'Center of Gravity' },
        ]}
      />

      <h3>The Six Key Stances</h3>

      <PoseIllustration
        pose="wuji"
        label="Wuji (50/50)"
        caption="Neutral starting position — feet parallel, weight even, arms at sides"
      />

      <PoseIllustration
        pose="bow"
        label="Bow Stance (70/30)"
        caption="Front knee bent over toes, rear leg extended. Powers most forward movements."
      />

      <PoseIllustration
        pose="horse"
        label="Horse Stance (50/50)"
        caption="Wide stance, both knees bent equally, spine vertical. Builds leg endurance."
      />

      <PoseIllustration
        pose="empty"
        label="Empty Stance (10/90)"
        caption="Nearly all weight on the back leg. Front foot free to kick, step, or retreat instantly."
      />

      <PoseIllustration
        pose="crane"
        label="Crane Stance (0/100)"
        caption="All weight on one leg, opposite knee lifted. Develops balance and rooting."
      />

      <PoseIllustration
        pose="snakeCreeps"
        label="Drop Stance"
        caption="Deep low stance — one leg fully bent, the other extended. Demands hip flexibility."
      />

      <h3>Weight Distribution Comparison</h3>

      <PoseIllustration
        pose="bow"
        pose2="empty"
        label="Full Leg"
        label2="Empty Leg"
        caption="Weight distribution: feel the difference"
      />

      <TipBlock variant="safety" title="Protect Your Knees">
        Knees never extend past the toes and always point the same direction
        as the foot. If you feel sharp pain, rise slightly. Depth comes with time.
      </TipBlock>
    </SectionLayout>
  )
}
