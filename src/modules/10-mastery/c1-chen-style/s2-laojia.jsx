import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Laojia() {
  return (
    <SectionLayout>
      <h2>Laojia Yi Lu: The Old Frame First Routine</h2>

      <p>
        The foundational Chen-style form. 74 movements, 15-20 minutes. The
        complete system of Tai Chi principles encoded in a single routine.
      </p>

      <MovementSequence
        title="Laojia Yi Lu Structure"
        color="red"
        steps={[
          { pose: 'horse', label: 'Opening', note: "Buddha's Warrior, silk reeling basics" },
          { pose: 'bow', label: 'Middle', note: 'Lazy Tying Coat, Six Sealing, slow/fast' },
          { pose: 'crane', label: 'Final', note: 'Canon Fist, tornado kicks, sweeps' },
        ]}
      />

      <PoseIllustration
        pose="horse"
        label="Laojia Yi Lu"
        caption="A lifetime's study in 74 movements — rooting, silk reeling, fajin, the eight energies"
        color="red"
      />

      <h3>Structure</h3>

      <ul>
        <li><strong>Opening:</strong> Centering, silk reeling basics, Buddha's Warrior Pounds Mortar as reset point.</li>
        <li><strong>Middle:</strong> Increasingly complex techniques with slow and fast passages.</li>
        <li><strong>Final:</strong> Most demanding — Canon Fist, tornado kicks, ground-level sweeps.</li>
      </ul>

      <TipBlock variant="note" title="First Routine, Then Second">
        Laojia Er Lu (Cannon Fist) is far more explosive. Traditionally,
        students spend years on Yi Lu first. Do not rush.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Laojia Yi Lu — Chen Style Old Frame"
        start={0}
        end={300}
      />
    </SectionLayout>
  )
}
