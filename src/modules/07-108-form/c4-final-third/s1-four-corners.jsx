import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function FourCorners() {
  return (
    <SectionLayout>
      <h2>Fair Lady at Four Corners</h2>

      <p className="text-lg">
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">玉女穿梭</span>{' '}
        <em>Yù Nǚ Chuān Suō</em>
      </p>

      <p>
        In the 24-form this is done to two corners. The 108-form performs it to
        all four diagonal corners — a much more complex and demanding sequence.
      </p>

      <MovementSequence
        title="The Four Diagonal Corners"
        color="amber"
        steps={[
          { pose: 'bow', label: 'SE Corner', note: 'Right hand up, left push' },
          { pose: 'bow', label: 'NE Corner', note: 'Left hand up, right push' },
          { pose: 'bow', label: 'NW Corner', note: 'Right hand up, left push' },
          { pose: 'bow', label: 'SW Corner', note: 'Left hand up, right push' },
        ]}
      />

      <p>
        Each corner requires a smooth turn and weight shift. The challenge is
        maintaining consistent quality across all four while changing direction.
      </p>

      <TipBlock variant="tip">
        Practice turns slowly. Mark the four corners of your space so you
        know exactly which direction to face.
      </TipBlock>
    </SectionLayout>
  )
}
