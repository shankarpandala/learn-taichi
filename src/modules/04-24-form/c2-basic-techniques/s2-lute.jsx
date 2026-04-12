import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function PlayingTheLute() {
  return (
    <SectionLayout>
      <h2>Movement 5: Playing the Lute</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '手挥琵琶', pinyin: 'Shǒu Huī Pí Pa', english: 'Playing the Lute (Pipa)' },
          { chinese: '琵琶', pinyin: 'Pí Pa', english: 'Chinese lute (pear-shaped stringed instrument)' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance' },
        ]}
      />

      <PoseIllustration
        pose="empty"
        label="Play the Lute"
        caption="Cat stance — both hands frame the centerline"
      />

      <MovementList
        movements={[
          { chinese: '跟步', pinyin: 'Gēn Bù', english: 'Follow Step', description: 'From Brush Knee bow stance, bring right foot a half-step forward, shifting weight onto it.' },
          { chinese: '虚步挥琵琶', pinyin: 'Xū Bù Huī Pí Pa', english: 'Empty Stance, Play the Lute', description: 'Left foot sets on heel, toes raised. Left hand rises to nose height (palm right), right hand draws back to face left elbow (palm left).' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>Weight almost entirely on back (right) leg — left heel barely touches.</li>
        <li>Hands face each other as if cradling a lute between them.</li>
        <li>Shoulders relaxed, both elbows slightly sunk.</li>
        <li>A moment of stillness — embrace the pause.</li>
      </ul>

      <TipBlock variant="warning" title="Hands Too Far Apart">
        The lute shape requires hands to relate to each other. Imagine holding a round instrument between your palms.
      </TipBlock>

      <TipBlock variant="tip" title="Balance Check">
        Hold the empty stance 10 seconds. If you sway, your root needs work.
      </TipBlock>
    </SectionLayout>
  )
}
