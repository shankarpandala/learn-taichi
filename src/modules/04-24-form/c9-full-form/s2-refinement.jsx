import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function Refinement() {
  return (
    <SectionLayout>
      <h2>Refinement and Common Mistakes</h2>

      <PoseIllustration
        pose="wuji"
        label="Check Your Alignment"
        annotations={[
          { x: 50, y: 10, tx: 75, ty: 10, label: 'Head upright, eyes forward' },
          { x: 50, y: 25, tx: 80, ty: 25, label: 'Shoulders dropped, not shrugged' },
          { x: 50, y: 50, tx: 80, ty: 50, label: 'Waist drives all movement' },
          { x: 50, y: 70, tx: 80, ty: 70, label: 'Knees never past toes' },
          { x: 50, y: 90, tx: 75, ty: 90, label: 'Feet shoulder-width apart' },
        ]}
      />

      <h3>Top 8 Common Mistakes</h3>

      <TipBlock variant="warning" title="1. Narrow Stance">
        Keep feet shoulder-width apart. Walk along a floor line with feet on either side.
      </TipBlock>
      <TipBlock variant="warning" title="2. Tense Shoulders">
        Shrug and release repeatedly. Shoulders should feel heavy and sunk at all times.
      </TipBlock>
      <TipBlock variant="warning" title="3. Knee Past Toes">
        In bow stance, sit back slightly and engage the rear leg to protect the knee joint.
      </TipBlock>
      <TipBlock variant="warning" title="4. Disconnected Movement">
        Every gesture originates from the waist and travels outward. If only the arms move, the movement is empty.
      </TipBlock>
      <TipBlock variant="warning" title="5. Looking Down">
        Eyes follow the lead hand or look forward. Looking at the floor breaks posture.
      </TipBlock>
      <TipBlock variant="warning" title="6. Rushing">
        The form should take 5-6 minutes minimum. Use a timer to track pace.
      </TipBlock>
      <TipBlock variant="warning" title="7. Holding Breath">
        Breathe naturally and continuously. Inhale on gathering, exhale on extending, but never force a rigid pattern.
      </TipBlock>
      <TipBlock variant="warning" title="8. Leaning">
        Torso upright and centered over the hips. Practice near a wall to develop vertical awareness.
      </TipBlock>

      <h3>Refinement Process</h3>
      <ul>
        <li><strong>Record yourself</strong> — video reveals mistakes you cannot feel while moving.</li>
        <li><strong>One principle per week</strong> — shoulder relaxation one week, waist-driven movement the next.</li>
        <li><strong>Seek feedback</strong> — an instructor spots in minutes what takes months to self-discover.</li>
        <li><strong>Practice slowly</strong> — the slower you go, the more mistakes become visible.</li>
      </ul>

      <TipBlock variant="tip" title="The Video Test">
        Record yourself from front and side. You will immediately see things you cannot feel while moving.
      </TipBlock>

      <TipBlock variant="tip" title="The Eyes-Closed Test">
        Once memorized, try the form with eyes closed. This removes visual crutches and reveals where balance is weakest.
      </TipBlock>
    </SectionLayout>
  )
}
