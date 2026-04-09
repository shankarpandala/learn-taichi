import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2MovingFreestyle() {
  return (
    <SectionLayout>
      <h2>Moving and Freestyle Push Hands</h2>

      <p>
        Once you have developed sensitivity and structural integrity in
        fixed-stance push hands, the next progression is{' '}
        <strong>moving push hands</strong> (活步推手, huó bù tuī shǒu).
        Adding footwork transforms the exercise from a controlled drill
        into something that begins to resemble real martial interaction.
      </p>

      <h3>Stepping Patterns</h3>

      <p>
        Moving push hands typically begins with structured stepping
        patterns. The most common is the three-step pattern: one partner
        advances three steps while the other retreats three steps, then
        roles reverse. Key principles for stepping include:
      </p>

      <ul>
        <li>Step lightly — never commit your full weight until the foot is placed.</li>
        <li>Maintain your root through transitions; do not bob up and down.</li>
        <li>Keep your central axis vertical even while moving forward or back.</li>
        <li>Coordinate hand techniques with footwork as a unified whole.</li>
      </ul>

      <h3>Freestyle Push Hands</h3>

      <p>
        Freestyle push hands (散推手, sàn tuī shǒu) removes the
        predetermined patterns entirely. Both partners move freely,
        applying any of the eight energies as opportunities arise. This
        is where you discover whether your skills truly function under
        unpredictable conditions.
      </p>

      <h3>The Eight Energies in Application</h3>

      <p>
        Freestyle practice is the proving ground for all eight martial
        energies (八法, bā fǎ) of Tai Chi:
      </p>

      <ChineseTermBlock
        title="The Eight Energies"
        terms={[
          { chinese: '掤', pinyin: 'péng', english: 'Ward Off — expansive, deflecting energy' },
          { chinese: '捋', pinyin: 'lǚ', english: 'Roll Back — yielding, redirecting energy' },
          { chinese: '挤', pinyin: 'jǐ', english: 'Press — closing, squeezing energy' },
          { chinese: '按', pinyin: 'àn', english: 'Push — downward-rooting, issuing energy' },
          { chinese: '采', pinyin: 'cǎi', english: 'Pluck — seizing, pulling energy' },
          { chinese: '挒', pinyin: 'liè', english: 'Split — twisting, rending energy' },
          { chinese: '肘', pinyin: 'zhǒu', english: 'Elbow — close-range striking energy' },
          { chinese: '靠', pinyin: 'kào', english: 'Shoulder — whole-body bumping energy' },
        ]}
      />

      <TipBlock variant="warning" title="Control Your Competitive Instinct">
        Freestyle push hands can easily become a wrestling match if egos
        take over. Remember that the goal is mutual development, not
        winning. If you find yourself using brute force, slow down,
        soften, and refocus on technique. A good session leaves both
        partners smiling and having learned something.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Moving and Freestyle Push Hands"
      />
    </SectionLayout>
  )
}
