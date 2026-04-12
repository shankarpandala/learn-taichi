import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S232Sword() {
  return (
    <SectionLayout>
      <h2>The Yang 32-Sword Form</h2>

      <p>
        The most widely practiced Tai Chi sword form. Created in 1957, it
        distills Yang-style sword work into an elegant 3-4 minute sequence.
      </p>

      <PoseIllustration
        pose="swordStance"
        label="32-Sword Form"
        caption="Precision, lightness, and flow — the three defining qualities"
        color="indigo"
      />

      <MovementSequence
        title="Four Sections of the 32-Sword"
        color="indigo"
        steps={[
          { pose: 'swordStance', label: 'Section 1', note: 'Thrust, intercept, chop' },
          { pose: 'swordStance', label: 'Section 2', note: 'Sweeps, upward cuts, turns' },
          { pose: 'swordStance', label: 'Section 3', note: 'Complex combos, balance' },
          { pose: 'swordStance', label: 'Section 4', note: 'Advanced sequences, closing' },
        ]}
      />

      <h3>Three Defining Qualities</h3>

      <ul>
        <li><strong>Precision:</strong> Exact blade angle, trajectory, and target for each technique.</li>
        <li><strong>Lightness:</strong> The sword should feel weightless. Let the waist guide the blade.</li>
        <li><strong>Flow:</strong> Continuous arcs and spirals without pause.</li>
      </ul>

      <TipBlock variant="tip" title="Sword Finger Coordination">
        The non-sword hand must coordinate precisely with the blade at all
        times. Practice sword finger positions separately before combining
        with blade techniques.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="32-Sword Form Demonstration"
        start={0}
        end={240}
      />
    </SectionLayout>
  )
}
