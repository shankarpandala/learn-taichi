import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function FairLady() {
  return (
    <SectionLayout>
      <h2>Movement 18: Fair Lady Works at Shuttles</h2>
      <p>
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">玉女穿梭</span>{' '}
        <em>Yù Nǚ Chuān Suō</em>
      </p>

      <MovementSequence
        title="Four Diagonal Corners"
        steps={[
          { pose: 'bow', label: 'NE Corner' },
          { pose: 'bow', label: 'NW Corner' },
          { pose: 'bow', label: 'SE Corner' },
          { pose: 'bow', label: 'SW Corner' },
        ]}
      />

      <p>
        Turn to diagonal directions while blocking overhead with one arm and striking
        forward with the other. The diagonal stepping creates a weaving pattern that
        develops spatial awareness.
      </p>

      <h3>Key Points</h3>
      <ul>
        <li><strong>Turn from the waist</strong> — not the shoulders.</li>
        <li><strong>Block and strike simultaneously</strong> — they are one action.</li>
        <li><strong>Clear 45-degree diagonals</strong> — each step commits to the angle.</li>
        <li><strong>Overhead hand</strong> — one fist-width above forehead, like an umbrella. Not reaching for the sky.</li>
        <li><strong>Body stays upright</strong> through each direction change.</li>
      </ul>

      <TipBlock variant="warning" title="Losing the Diagonal">
        Students often step straight ahead instead of on a clear diagonal. Mark diagonals on the floor with tape during practice.
      </TipBlock>

      <TipBlock variant="tip" title="Isolate the Block-Push Combo">
        Stand in a stationary bow stance and practice the simultaneous block and push 20 times each side before adding footwork.
      </TipBlock>
    </SectionLayout>
  )
}
