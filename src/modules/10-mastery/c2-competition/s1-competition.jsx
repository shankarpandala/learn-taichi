import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Competition() {
  return (
    <SectionLayout>
      <h2>Competition Forms and Standards</h2>

      <p>
        Standardized forms designed for international Wushu competition. Even
        if you never compete, they offer exposure to multi-style techniques.
      </p>

      <PoseIllustration
        pose="bow"
        pose2="horse"
        label="42-Form (Combined)"
        label2="56-Form (Chen)"
        caption="Competition forms showcase versatility across styles"
        color="amber"
      />

      <h3>The 42-Form Combined Taijiquan</h3>

      <ul>
        <li>Yang-style: expansive, flowing postures</li>
        <li>Chen-style: explosive fajin, low stances</li>
        <li>Wu-style: compact, angled techniques</li>
        <li>Sun-style: agile stepping, open-close hands</li>
      </ul>

      <h3>The 56-Form Chen Competition</h3>

      <p>
        Condenses essential Chen techniques into a demanding 4-minute routine
        with fajin, jumping kicks, low sweeps, and silk reeling sequences.
      </p>

      <h3>IWUF Scoring</h3>

      <ol>
        <li><strong>Quality:</strong> Correct postures, clear techniques, proper mechanics (largest portion).</li>
        <li><strong>Performance:</strong> Rhythm, spirit, style expression, breath coordination.</li>
        <li><strong>Difficulty:</strong> Optional high-difficulty moves earn bonus but risk deductions.</li>
      </ol>

      <TipBlock variant="note" title="Competition Is Optional">
        Many excellent practitioners never compete. If you do, treat it as
        a way to sharpen practice under pressure, not as the ultimate measure.
      </TipBlock>
    </SectionLayout>
  )
}
