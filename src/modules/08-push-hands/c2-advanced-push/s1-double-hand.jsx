import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1DoubleHand() {
  return (
    <SectionLayout>
      <h2>Double-Hand Push Hands</h2>

      <p>
        Two points of contact. Now you can practice the full Peng-Lu-Ji-An
        cycle with your partner in a continuous, flowing circle.
      </p>

      <PoseIllustration
        pose="pushHands"
        label="Double-Hand Contact"
        caption="Two hands engaged — the full range of Tai Chi's core energies comes alive"
        color="emerald"
      />

      <MovementSequence
        title="The Four Hands Drill (Si Zheng Tui Shou)"
        color="emerald"
        steps={[
          { pose: 'wardOff', label: 'Ward Off', note: 'Expand outward, deflect' },
          { pose: 'embrace', label: 'Roll Back', note: 'Yield, redirect to side' },
          { pose: 'pushHands', label: 'Press', note: 'Both hands forward' },
          { pose: 'bow', label: 'Push', note: 'Settle, issue from legs' },
        ]}
      />

      <h3>Exploring Levels</h3>

      <ul>
        <li><strong>High circle:</strong> Emphasizes uprooting energy.</li>
        <li><strong>Low circle:</strong> Develops leg strength and downward neutralization.</li>
        <li><strong>Diagonal circles:</strong> Train redirection in any direction.</li>
      </ul>

      <TipBlock variant="note" title="Maintain the Connection">
        The circle must be continuous. If there is a gap, your partner can
        exploit it. If there is a collision, you used too much force. Aim
        for unbroken flow like water circling in a bowl.
      </TipBlock>
    </SectionLayout>
  )
}
