import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2SingleHand() {
  return (
    <SectionLayout>
      <h2>Single-Hand Push Hands</h2>

      <p>
        The first partner exercise. Both stand in a fixed bow stance, making
        contact through one wrist. One hand, no stepping — pure sensitivity
        and body mechanics.
      </p>

      <PoseIllustration
        pose="pushHands"
        label="Single-Hand Contact"
        caption="Light, sustained contact at the wrists — like resting a hand on a floating balloon"
        color="blue"
      />

      <h3>The Circular Pattern</h3>

      <MovementSequence
        title="Single-Hand Circle"
        color="blue"
        steps={[
          { pose: 'pushHands', label: 'Push', note: 'One partner pushes toward center' },
          { pose: 'embrace', label: 'Yield', note: 'Receiver turns waist, redirects' },
          { pose: 'pushHands', label: 'Return', note: 'Circle reverses, roles switch' },
          { pose: 'embrace', label: 'Yield', note: 'Continuous flow maintained' },
        ]}
      />

      <ol>
        <li>Keep elbow sunk and weighted — never let it float up.</li>
        <li>Generate all movement from waist and legs, not the arm.</li>
        <li>Maintain even, consistent contact pressure throughout.</li>
        <li>Breathe naturally, shoulders relaxed.</li>
      </ol>

      <ChineseTermBlock
        title="Listening Energy"
        terms={[
          { chinese: '听劲', pinyin: 'tīng jìn', english: 'Listening energy — sensing through touch' },
          { chinese: '懂劲', pinyin: 'dǒng jìn', english: 'Understanding energy — interpreting and responding' },
          { chinese: '单推手', pinyin: 'dān tuī shǒu', english: 'Single-hand push hands' },
        ]}
      />

      <TipBlock variant="tip" title="The Mirror Principle">
        Think of your contact point as a mirror. Whatever force arrives,
        reflect it back. If you feel tension building, you are using too
        much local strength.
      </TipBlock>
    </SectionLayout>
  )
}
