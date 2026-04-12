import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function CloudHands() {
  return (
    <SectionLayout>
      <h2>Movement 10: Cloud Hands</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '云手', pinyin: 'Yún Shǒu', english: 'Cloud Hands' },
          { chinese: '侧行步', pinyin: 'Cè Xíng Bù', english: 'Side-Stepping' },
          { chinese: '划圆', pinyin: 'Huà Yuán', english: 'Drawing Circles' },
        ]}
      />

      <MovementSequence
        title="Cloud Hands Sequence"
        steps={[
          { pose: 'horse', label: 'Cloud Left', note: 'Weight shifts left' },
          { pose: 'horse', label: 'Center', note: 'Hands cross' },
          { pose: 'horse', label: 'Cloud Right', note: 'Weight shifts right' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Cloud Hands" start={0} end={90} />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Waist drives everything</strong> — hands follow waist rotation, never move independently.</li>
        <li><strong>Vertical ovals</strong> — hand circles are traced in front of the body, not horizontal sweeps.</li>
        <li><strong>Small, precise steps</strong> — feet stay parallel, maintaining consistent width.</li>
        <li><strong>Constant height</strong> — no bobbing. Head glides level throughout.</li>
        <li><strong>Seamless transitions</strong> — left and right clouds flow like clock hands.</li>
      </ul>

      <TipBlock variant="warning" title="Arms Moving Independently">
        If the waist stops, the hands stop. Every inch of hand movement is driven by waist rotation.
      </TipBlock>

      <TipBlock variant="tip" title="Standalone Exercise">
        Cloud Hands can be practiced as a continuous 5-minute exercise. Walk it back and forth across the room for deep waist flexibility work.
      </TipBlock>
    </SectionLayout>
  )
}
