import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function MiddleFirst() {
  return (
    <SectionLayout>
      <h2>Raise Hands Through Cross Hands</h2>

      <p>
        The middle of the first third introduces postures not in the 24-form:
        Raise Hands, Strum the Lute, and the complete Deflect-Parry-Punch sequence.
      </p>

      <MovementSequence
        title="Middle First Third — Key Poses"
        color="blue"
        steps={[
          { pose: 'empty', label: 'Raise Hands', note: 'Empty stance, upper-body alignment' },
          { pose: 'empty', label: 'Strum Lute', note: 'Hands in lute position' },
          { pose: 'bow', label: 'Deflect-Parry-Punch', note: 'Complete martial sequence' },
          { pose: 'wuji', label: 'Cross Hands', note: 'Section marker — re-center' },
        ]}
      />

      <h3>Key Movements</h3>

      <ul>
        <li><strong>Raise Hands (Ti Shou)</strong> — Empty stance emphasizing alignment</li>
        <li><strong>Brush Knee (repeated)</strong> — Multiple repetitions deepen the pattern</li>
        <li><strong>Deflect, Parry, Punch</strong> — The complete martial sequence</li>
        <li><strong>Cross Hands</strong> — Section punctuation, a moment to re-center</li>
      </ul>

      <TipBlock variant="tip">
        When you reach Cross Hands, pause for a breath. Use it as a moment
        of quiet awareness before continuing.
      </TipBlock>
    </SectionLayout>
  )
}
