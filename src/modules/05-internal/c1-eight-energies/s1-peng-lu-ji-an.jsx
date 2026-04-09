import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1PengLuJiAn() {
  return (
    <SectionLayout>
      <h2>The Four Primary Energies</h2>

      <p>
        The eight energies (Ba Jin) form the martial heart of Tai Chi. The first
        four — Peng, Lu, Ji, and An — are considered the primary or cardinal
        energies. Every movement in any Tai Chi form can be understood as an
        expression of one or more of these forces. Mastering them transforms Tai
        Chi from choreography into a living, responsive art.
      </p>

      <ChineseTermBlock
        title="The Four Primary Energies"
        terms={[
          { chinese: '掤', pinyin: 'Péng', english: 'Ward Off', extra: 'Expanding, outward energy — like an inflated ball that cannot be compressed', extraLabel: 'Direction' },
          { chinese: '捋', pinyin: 'Lǚ', english: 'Roll Back', extra: 'Yielding, redirecting energy — draws incoming force sideways and down', extraLabel: 'Direction' },
          { chinese: '挤', pinyin: 'Jǐ', english: 'Press', extra: 'Forward, squeezing energy — delivered with both hands working together', extraLabel: 'Direction' },
          { chinese: '按', pinyin: 'Àn', english: 'Push', extra: 'Downward then forward energy — uproots the opponent with a two-handed press', extraLabel: 'Direction' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="The Four Primary Energies" />

      <h3>Understanding Each Energy</h3>

      <p>
        <strong>Peng</strong> is the most fundamental energy. It is an expansive,
        buoyant force present in every posture. Without Peng, the body collapses
        under incoming pressure. Think of it as a sphere of resilience that
        surrounds your frame at all times.
      </p>

      <p>
        <strong>Lu</strong> is the art of yielding without losing contact. When
        force arrives, Lu redirects it past your center, turning the opponent's
        strength into emptiness. The torso rotates while the arms guide the
        incoming energy aside.
      </p>

      <p>
        <strong>Ji</strong> combines two forces into one. Typically the rear hand
        presses into the wrist or forearm of the lead hand, creating a focused
        forward surge. It is used after Lu has disrupted the opponent's balance.
      </p>

      <p>
        <strong>An</strong> sinks first, then pushes forward and slightly upward,
        uprooting the opponent. Both palms press outward from the chest, powered
        by the legs and waist rather than the arms alone.
      </p>

      <h3>Training the Four Energies</h3>

      <ul>
        <li><strong>Single-hand Peng drill:</strong> With a partner, maintain Ward Off position while they push gently. Learn to absorb force through structure, not muscle.</li>
        <li><strong>Four-direction push hands:</strong> The classic circle of Peng, Lu, Ji, An practiced with a partner builds sensitivity to each transition.</li>
        <li><strong>Solo form awareness:</strong> As you practice any form, label each posture's dominant energy. This deepens understanding beyond the physical shape.</li>
      </ul>

      <TipBlock variant="tip" title="Peng Is Always Present">
        <p>
          Even when you express Lu, Ji, or An, a foundation of Peng energy must
          remain in your structure. Without Peng, the body becomes limp and
          vulnerable. Think of Peng as the constant hum beneath every melody.
        </p>
      </TipBlock>

      <blockquote>
        "Peng, Lu, Ji, An must be taken seriously. Upper and lower follow each
        other, and the opponent finds it difficult to enter."
        — Wang Zongyue, Tai Chi Classics
      </blockquote>
    </SectionLayout>
  )
}
