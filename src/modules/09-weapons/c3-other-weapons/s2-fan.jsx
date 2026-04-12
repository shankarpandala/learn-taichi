import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Fan() {
  return (
    <SectionLayout>
      <h2>Tai Chi Fan</h2>

      <p>
        One of the most visually striking weapons. The folding fan was a
        concealed weapon of scholars — capable of blocking, striking, and
        trapping. Today, fan forms are among the most popular routines worldwide.
      </p>

      <PoseIllustration
        pose="swordStance"
        label="Fan Form"
        caption="Elegance combined with martial intent — open, close, strike"
        color="rose"
      />

      <MovementSequence
        title="Open and Close Mechanics"
        color="rose"
        steps={[
          { pose: 'wardOff', label: 'Open', note: 'Block, shield, slash with outer edge' },
          { pose: 'bow', label: 'Closed', note: 'Thrust, poke pressure points, trap' },
          { pose: 'wardOff', label: 'Snap Open', note: 'The snap itself is a technique' },
          { pose: 'embrace', label: 'Transition', note: 'Cover follow-up movements' },
        ]}
      />

      <h3>Fan Positions</h3>

      <ul>
        <li><strong>Open:</strong> Blocking, shielding, slashing with outer edge, visual misdirection.</li>
        <li><strong>Closed:</strong> Functions like a short stick for thrusting, trapping wrists.</li>
        <li><strong>Transition:</strong> The snap of opening/closing can strike, deflect, or distract.</li>
      </ul>

      <TipBlock variant="tip" title="Choosing a Practice Fan">
        Use a martial arts fan with reinforced bamboo or plastic ribs. Avoid
        decorative paper fans. A good fan should feel solid when closed and
        snap crisply when opened.
      </TipBlock>
    </SectionLayout>
  )
}
