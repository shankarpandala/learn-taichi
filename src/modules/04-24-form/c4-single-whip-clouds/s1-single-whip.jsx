import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function SingleWhip() {
  return (
    <SectionLayout>
      <h2>Movement 9: Single Whip</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '单鞭', pinyin: 'Dān Biān', english: 'Single Whip' },
          { chinese: '勾手', pinyin: 'Gōu Shǒu', english: 'Hook Hand' },
          { chinese: '弓步', pinyin: 'Gōng Bù', english: 'Bow Stance' },
        ]}
      />

      <PoseIllustration
        pose="bow"
        label="Single Whip"
        caption="Hook hand, bow stance"
      />

      <MovementSequence
        title="Single Whip Sequence"
        steps={[
          { pose: 'embrace', label: 'Gather', note: 'Close to center' },
          { pose: 'bow', label: 'Extend', note: 'Hook and push' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Hook hand</strong> — fingertips gather softly, wrist relaxed. No gripping.</li>
        <li><strong>Wide stance</strong> — wider than typical bow stance. Both feet firmly grounded.</li>
        <li><strong>Energy extends both ways</strong> — through the hook and through the open palm.</li>
        <li><strong>Body faces forward</strong> — halfway between the two hands.</li>
        <li><strong>Shoulders level and dropped</strong> — wide posture tends to pull one up.</li>
      </ul>

      <TipBlock variant="warning" title="Tense Hook Hand">
        Let the fingers gather softly, as if holding a small bead. Squeezing creates tension up the arm.
      </TipBlock>

      <TipBlock variant="tip" title="Feel the Whip Line">
        Imagine energy flowing from hook hand, through your back, and out the open palm — one continuous thread.
      </TipBlock>
    </SectionLayout>
  )
}
