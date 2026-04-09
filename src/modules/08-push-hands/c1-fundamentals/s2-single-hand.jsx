import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2SingleHand() {
  return (
    <SectionLayout>
      <h2>Single-Hand Push Hands</h2>

      <p>
        Single-hand push hands (单推手, dān tuī shǒu) is the first
        partner exercise most students learn. Both partners stand in a fixed
        bow stance facing each other, making contact through one wrist.
        The simplicity of this format — one hand, no stepping — allows you
        to focus entirely on developing sensitivity and correct body
        mechanics without the complexity of footwork.
      </p>

      <h3>Setting Up the Practice</h3>

      <p>
        Stand facing your partner in a comfortable bow stance with your
        lead feet parallel and approximately one forearm's length apart.
        Make contact at the back of the wrists. The touch should be{' '}
        <strong>light and sustained</strong> — just enough pressure to
        maintain a continuous connection, like resting your hand on a
        floating balloon.
      </p>

      <h3>The Circular Pattern</h3>

      <p>
        Begin with a simple horizontal circle. One partner gently pushes
        forward toward the other's center while the receiving partner
        yields by turning the waist, redirecting the incoming force to the
        side. The circle reverses and roles switch. Maintain these key
        principles throughout:
      </p>

      <ol>
        <li>Keep your elbow sunk and weighted — never let it float up.</li>
        <li>Generate all movement from the waist and legs, not the arm.</li>
        <li>Maintain even, consistent contact pressure throughout the circle.</li>
        <li>Breathe naturally and keep your shoulders relaxed.</li>
      </ol>

      <ChineseTermBlock
        title="Listening Energy"
        terms={[
          { chinese: '听劲', pinyin: 'tīng jìn', english: 'Listening energy — sensing your partner\'s force and intention through touch' },
          { chinese: '懂劲', pinyin: 'dǒng jìn', english: 'Understanding energy — interpreting what you feel and responding appropriately' },
          { chinese: '单推手', pinyin: 'dān tuī shǒu', english: 'Single-hand push hands' },
        ]}
      />

      <TipBlock variant="tip" title="The Mirror Principle">
        Think of your contact point as a mirror. Whatever force arrives,
        reflect it back along the same angle. Do not absorb it into your
        body and do not block it — simply redirect it. If you feel muscular
        tension building in your arm or shoulder, you are using too much
        local strength.
      </TipBlock>

      <p>
        Practice single-hand push hands for at least several weeks before
        moving on to double-hand patterns. The sensitivity you develop here
        is the foundation for everything that follows.
      </p>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Single-Hand Push Hands"
      />
    </SectionLayout>
  )
}
