import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1PengLuJiAn() {
  return (
    <SectionLayout>
      <h2>The Four Primary Energies</h2>

      <p>
        The first four of the eight energies (Ba Jin) are the cardinal forces
        of Tai Chi. Every movement expresses one or more of them.
      </p>

      <ChineseTermBlock
        title="The Four Primary Energies"
        terms={[
          { chinese: '掤', pinyin: 'Péng', english: 'Ward Off', extra: 'Expanding, outward energy — like an inflated ball', extraLabel: 'Direction' },
          { chinese: '捋', pinyin: 'Lǚ', english: 'Roll Back', extra: 'Yielding, redirecting energy — draws force sideways and down', extraLabel: 'Direction' },
          { chinese: '挤', pinyin: 'Jǐ', english: 'Press', extra: 'Forward, squeezing energy — both hands working together', extraLabel: 'Direction' },
          { chinese: '按', pinyin: 'Àn', english: 'Push', extra: 'Downward then forward energy — uproots the opponent', extraLabel: 'Direction' },
        ]}
      />

      <MovementSequence
        title="The Peng-Lu-Ji-An Cycle"
        color="emerald"
        steps={[
          { pose: 'wardOff', label: 'Peng', note: 'Ward Off — expand outward' },
          { pose: 'embrace', label: 'Lu', note: 'Roll Back — yield and redirect' },
          { pose: 'pushHands', label: 'Ji', note: 'Press — squeeze forward' },
          { pose: 'bow', label: 'An', note: 'Push — sink then uproot' },
        ]}
      />

      <h3>Key Qualities</h3>

      <ul>
        <li><strong>Peng:</strong> Buoyant, resilient. Present in every posture as your structural foundation.</li>
        <li><strong>Lu:</strong> Yields without losing contact. The torso turns while arms guide force aside.</li>
        <li><strong>Ji:</strong> Rear hand presses into lead forearm, creating a focused forward surge.</li>
        <li><strong>An:</strong> Sinks first, then pushes forward. Powered by legs and waist, not arms.</li>
      </ul>

      <TipBlock variant="tip" title="Peng Is Always Present">
        Even when expressing Lu, Ji, or An, Peng energy must remain in your
        structure. Without it, the body collapses. Peng is the constant hum
        beneath every melody.
      </TipBlock>

      <blockquote>
        "Peng, Lu, Ji, An must be taken seriously. Upper and lower follow each
        other, and the opponent finds it difficult to enter."
        — Wang Zongyue, Tai Chi Classics
      </blockquote>
    </SectionLayout>
  )
}
