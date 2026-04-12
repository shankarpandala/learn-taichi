import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Commencing() {
  return (
    <SectionLayout>
      <h2>Movement 1: Commencing Form (Qi Shi)</h2>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '起势', pinyin: 'Qǐ Shì', english: 'Commencing Form / Opening Posture' },
          { chinese: '无极', pinyin: 'Wú Jí', english: 'Wuji — the state of stillness before movement' },
          { chinese: '气', pinyin: 'Qì', english: 'Vital energy / breath' },
        ]}
      />

      <MovementSequence
        title="Commencing Form Sequence"
        steps={[
          { pose: 'wuji', label: 'Wuji', note: 'Feet together' },
          { pose: 'wuji', label: 'Prepare', note: 'Feet shoulder-width' },
          { pose: 'embrace', label: 'Raise Arms', note: 'Inhale' },
          { pose: 'wuji', label: 'Press Down', note: 'Exhale, sink' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Commencing Form - Qi Shi" start={0} end={60} />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Relax the shoulders</strong> — they must not rise as the arms lift.</li>
        <li><strong>Coordinate breath</strong> — inhale arms up, exhale arms down.</li>
        <li><strong>Wrists stay relaxed</strong> — hands float as if resting on rising water.</li>
        <li><strong>Sink the weight</strong> — root into the earth as arms descend.</li>
      </ul>

      <PoseIllustration
        pose="wuji"
        label="Wuji Standing"
        caption="Feet shoulder-width, arms relaxed, knees soft"
      />

      <TipBlock variant="tip" title="Finding Wuji">
        Stand quietly 10 seconds before starting. Release jaw, soften chest, unlock knees.
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        Repeat the Commencing Form 5-10 times. Move slower each rep.
      </TipBlock>
    </SectionLayout>
  )
}
