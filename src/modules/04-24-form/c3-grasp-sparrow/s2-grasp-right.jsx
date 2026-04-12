import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function GraspSparrowRight() {
  return (
    <SectionLayout>
      <h2>Movement 8: Right Grasp the Sparrow's Tail</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '右揽雀尾', pinyin: 'Yòu Lán Què Wěi', english: "Right Grasp the Sparrow's Tail" },
          { chinese: '转体', pinyin: 'Zhuǎn Tǐ', english: 'Turn the Body' },
          { chinese: '抱球过渡', pinyin: 'Bào Qiú Guò Dù', english: 'Transitional Ball-Holding' },
        ]}
      />

      <PoseIllustration
        pose="wardOff"
        pose2="pushHands"
        label="Ward Off (Peng)"
        label2="Press (Ji)"
      />

      <p>
        Mirrors the left side — same four energies (Peng, Lu, Ji, An), reversed
        orientation. The key challenge is the transition: a smooth pivot, weight
        shift, and direction change from the left side.
      </p>

      <h3>Key Points</h3>
      <ul>
        <li><strong>Smooth transition</strong> — the pivot from left to right is where the form often breaks down.</li>
        <li><strong>Pivot on the heel</strong> — do not lift and replace the foot.</li>
        <li><strong>Same principles, mirrored</strong> — all four energies follow the left-side rules.</li>
        <li><strong>Consistent speed</strong> — do not rush the right side because it feels like repetition.</li>
      </ul>

      <TipBlock variant="warning" title="Sloppy Transition">
        Each degree of pivot rotation matters. Incomplete pivot misaligns all four energies on the right side.
      </TipBlock>

      <TipBlock variant="tip" title="Focus on the Pivot">
        Isolate the transition: practice going from final An on the left into Peng on the right, repeatedly. Pivot, weight shift, and ball-holding should become one seamless action.
      </TipBlock>
    </SectionLayout>
  )
}
