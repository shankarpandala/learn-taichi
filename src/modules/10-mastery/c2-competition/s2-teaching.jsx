import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S2Teaching() {
  return (
    <SectionLayout>
      <h2>Teaching Tai Chi</h2>

      <p>
        Teaching deepens your own understanding. Explaining a principle forces
        true comprehension. Observing students reveals subtleties you may
        have missed in your own body.
      </p>

      <PoseIllustration
        pose="wuji"
        label="The Teacher's Stance"
        caption="Leading from stillness — demonstrate with clarity, correct with kindness"
        color="emerald"
      />

      <h3>Group Leadership Skills</h3>

      <ul>
        <li><strong>Mirroring:</strong> Demonstrate reversed (facing students) so they can follow directly.</li>
        <li><strong>Pacing:</strong> Move at the speed of your slowest student.</li>
        <li><strong>Verbal cueing:</strong> Clear, concise instructions. One correction at a time.</li>
      </ul>

      <h3>Class Structure</h3>

      <ol>
        <li>Warm-up: qigong and joint-loosening (10-15 min)</li>
        <li>Review previously learned material (10-15 min)</li>
        <li>Introduce new material with detail (15-20 min)</li>
        <li>Guided practice of full sequence (10-15 min)</li>
        <li>Cool-down: standing meditation or stretching (5 min)</li>
      </ol>

      <h3>Making Corrections</h3>

      <p>
        Lead with what the student does well. Use hands-on adjustments only
        with permission. Explain the <strong>why</strong> behind each correction.
      </p>

      <TipBlock variant="tip" title="Never Stop Being a Student">
        The best teachers continue learning from their own teacher. Teaching
        without continued study leads to stagnation.
      </TipBlock>
    </SectionLayout>
  )
}
