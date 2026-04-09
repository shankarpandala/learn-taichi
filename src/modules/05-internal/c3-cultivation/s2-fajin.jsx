import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S2Fajin() {
  return (
    <SectionLayout>
      <h2>Fajin: Explosive Power in Tai Chi</h2>

      <p>
        Fajin (发劲) is the sudden, explosive release of whole-body power that
        distinguishes Tai Chi as a martial art. Unlike brute muscular force,
        Fajin is generated through precise coordination of the entire kinetic
        chain — originating from the ground, traveling through the legs, directed
        by the waist, and expressed through the hands. It is often described as
        a whip crack: relaxed and soft until the instant of release.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '发劲', pinyin: 'Fā Jìn', english: 'Issuing Power / Explosive Release' },
          { chinese: '松', pinyin: 'Sōng', english: 'Deep relaxation — the prerequisite for Fajin' },
          { chinese: '丹田', pinyin: 'Dān Tián', english: 'Energy center below the navel — the power source' },
          { chinese: '整劲', pinyin: 'Zhěng Jìn', english: 'Whole-body unified power' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Understanding Fajin" />

      <h3>The Mechanics of Fajin</h3>

      <ol>
        <li><strong>Root into the ground:</strong> Power begins at the feet. The rear foot presses into the earth, creating a reactive force that travels upward.</li>
        <li><strong>Transfer through the legs:</strong> The legs act as springs, converting the ground reaction force into upward and forward momentum.</li>
        <li><strong>Governed by the waist:</strong> The waist (yao) rotates to amplify and direct the force. Without waist involvement, the power is fragmented.</li>
        <li><strong>Expressed through the extremities:</strong> The arms and hands remain relaxed until the final instant, when the accumulated force is released like the tip of a cracking whip.</li>
      </ol>

      <h3>Prerequisites for Fajin Training</h3>

      <p>
        Fajin cannot be rushed. It requires years of dedicated practice in soft,
        slow form work to develop the necessary relaxation (Song), root, and
        whole-body connection. Attempting Fajin without this foundation results
        in stiff, muscular striking that can damage joints and contradicts Tai
        Chi principles.
      </p>

      <ul>
        <li>A minimum of several years of daily form practice</li>
        <li>Deep understanding of Song (relaxation) in every joint</li>
        <li>Established root and Central Equilibrium</li>
        <li>Push hands experience to develop sensitivity and timing</li>
      </ul>

      <TipBlock variant="safety" title="Important Safety Warning">
        <p>
          Never attempt Fajin training without the guidance of a qualified
          instructor. Incorrect practice can cause serious injury to the
          lower back, knees, and shoulders. Fajin drills involve high-speed
          joint loading and should only be performed after thorough warm-up
          and with proper supervision.
        </p>
      </TipBlock>

      <TipBlock variant="tip" title="The Paradox of Softness">
        <p>
          The greatest Fajin comes from the deepest relaxation. If you want
          to develop explosive power, focus on becoming softer. The more
          tension you release, the faster and more powerful your release
          will ultimately become.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
