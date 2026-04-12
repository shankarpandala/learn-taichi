import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function CloudKicks() {
  return (
    <SectionLayout>
      <h2>Cloud Hands and Kicks</h2>

      <p>
        The second third features extended Cloud Hands (5-7 repetitions),
        multiple kicks, and Strike to Ears. More stamina and balance required.
      </p>

      <MovementSequence
        title="Second Third — Key Sequences"
        color="sky"
        steps={[
          { pose: 'wardOff', label: 'Cloud Hands', note: '5-7 reps, deep rhythm' },
          { pose: 'crane', label: 'Separation Kicks', note: 'Toe kicks left and right' },
          { pose: 'crane', label: 'Heel Kicks', note: 'Pull-back toes' },
          { pose: 'bow', label: 'Turn and Kick', note: 'Pivoting — excellent balance needed' },
        ]}
      />

      <h3>Extended Cloud Hands</h3>

      <p>
        Where the 24-form has 3 repetitions, the long form has 5-7. This builds
        deeper rhythm and meditative quality. Let each repetition refine the
        waist spiral.
      </p>

      <h3>Kick Sequences</h3>

      <ul>
        <li><strong>Separation Kicks (Fen Jiao)</strong> — Toe kicks to left and right</li>
        <li><strong>Heel Kicks (Deng Jiao)</strong> — With pull-back toes</li>
        <li><strong>Turn and Kick</strong> — Pivoting kicks requiring excellent balance</li>
      </ul>

      <TipBlock variant="tip">
        Repeated movements are not boring repetitions. The fifth Cloud Hands
        should feel different from the first.
      </TipBlock>
    </SectionLayout>
  )
}
