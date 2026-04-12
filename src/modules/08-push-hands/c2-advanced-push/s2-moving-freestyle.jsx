import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S2MovingFreestyle() {
  return (
    <SectionLayout>
      <h2>Moving and Freestyle Push Hands</h2>

      <p>
        Adding footwork transforms push hands from a controlled drill into
        something resembling real martial interaction.
      </p>

      <MovementSequence
        title="Moving Push Hands — Three-Step Pattern"
        color="rose"
        steps={[
          { pose: 'bow', label: 'Advance 1', note: 'Partner A steps forward' },
          { pose: 'bow', label: 'Advance 2-3', note: 'Continue forward pressure' },
          { pose: 'empty', label: 'Retreat 1', note: 'Roles reverse' },
          { pose: 'empty', label: 'Retreat 2-3', note: 'Controlled withdrawal' },
        ]}
      />

      <h3>Stepping Principles</h3>

      <ul>
        <li>Step lightly — never commit full weight until foot is placed.</li>
        <li>Maintain root through transitions; no bobbing.</li>
        <li>Keep central axis vertical while moving.</li>
        <li>Coordinate hands and feet as a unified whole.</li>
      </ul>

      <h3>Freestyle Push Hands</h3>

      <p>
        Removes predetermined patterns. Both partners move freely, applying
        any of the eight energies as opportunities arise.
      </p>

      <PoseIllustration
        pose="pushHands"
        label="Freestyle"
        caption="The proving ground for all eight martial energies"
        color="rose"
      />

      <ChineseTermBlock
        title="The Eight Energies"
        terms={[
          { chinese: '掤', pinyin: 'péng', english: 'Ward Off — expansive, deflecting' },
          { chinese: '捋', pinyin: 'lǚ', english: 'Roll Back — yielding, redirecting' },
          { chinese: '挤', pinyin: 'jǐ', english: 'Press — closing, squeezing' },
          { chinese: '按', pinyin: 'àn', english: 'Push — downward-rooting, issuing' },
          { chinese: '采', pinyin: 'cǎi', english: 'Pluck — seizing, pulling' },
          { chinese: '挒', pinyin: 'liè', english: 'Split — twisting, rending' },
          { chinese: '肘', pinyin: 'zhǒu', english: 'Elbow — close-range striking' },
          { chinese: '靠', pinyin: 'kào', english: 'Shoulder — whole-body bumping' },
        ]}
      />

      <TipBlock variant="warning" title="Control Your Competitive Instinct">
        The goal is mutual development, not winning. If you find yourself
        using brute force, slow down, soften, refocus on technique.
      </TipBlock>
    </SectionLayout>
  )
}
