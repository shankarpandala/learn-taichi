import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function GraspSparrowLeft() {
  return (
    <SectionLayout>
      <h2>Movement 7: Left Grasp the Sparrow's Tail</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '左揽雀尾', pinyin: 'Zuǒ Lán Què Wěi', english: "Left Grasp the Sparrow's Tail" },
          { chinese: '掤', pinyin: 'Péng', english: 'Ward Off (expanding energy)' },
          { chinese: '捋', pinyin: 'Lǚ', english: 'Roll Back (yielding energy)' },
          { chinese: '挤', pinyin: 'Jǐ', english: 'Press (squeezing energy)' },
          { chinese: '按', pinyin: 'Àn', english: 'Push (downward-forward energy)' },
        ]}
      />

      <MovementSequence
        title="Grasp Sparrow's Tail — The Four Energies"
        steps={[
          { pose: 'wardOff', label: 'Ward Off', note: 'Peng' },
          { pose: 'embrace', label: 'Roll Back', note: 'Lu' },
          { pose: 'pushHands', label: 'Press', note: 'Ji' },
          { pose: 'bow', label: 'Push', note: 'An' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Grasp Sparrow's Tail — The Four Energies" start={0} end={120} />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Peng</strong> — outward, expanding energy. Arm feels buoyant, not rigid.</li>
        <li><strong>Lu</strong> — redirects force to the side. Turn the whole body, not just arms.</li>
        <li><strong>Ji</strong> — both hands press forward as one unit. Maintain roundness.</li>
        <li><strong>An</strong> — uses gravity and body weight. No shoulder tension.</li>
        <li>Each transition flows seamlessly — no sharp breaks between energies.</li>
      </ul>

      <TipBlock variant="warning" title="Collapsing Peng Structure">
        The Peng arm must stay rounded. If the elbow drops, you lose ward-off energy. Imagine your forearm resting on an inflated ball.
      </TipBlock>

      <TipBlock variant="tip" title="Drill Each Energy Separately">
        Repeat Peng 20 times, then Lu 20 times, and so on. Once each feels natural, link them together.
      </TipBlock>
    </SectionLayout>
  )
}
