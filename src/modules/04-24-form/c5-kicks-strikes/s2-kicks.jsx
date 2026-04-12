import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

const MOVEMENTS = [
  { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'Cross hands, separate arms, kick with the right heel.' },
  { chinese: '双峰贯耳', pinyin: 'Shuāng Fēng Guàn Ěr', english: 'Strike to Ears with Both Fists', description: 'Both fists arc toward the temples simultaneously.' },
  { chinese: '转身左蹬脚', pinyin: 'Zhuǎnshēn Zuǒ Dēng Jiǎo', english: 'Turn Body and Left Heel Kick', description: 'Pivot 180 degrees, then kick with the left heel.' },
]

export default function Kicks() {
  return (
    <SectionLayout>
      <h2>Movements 13-15: Kicks and Double Strike</h2>

      <MovementSequence
        title="Kick Sequence"
        steps={[
          { pose: 'crane', label: 'Right Kick', note: 'Toe kick' },
          { pose: 'crane', label: 'Left Kick', note: 'Heel kick' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Kicks and Strikes" start={0} end={60} />

      <MovementList movements={MOVEMENTS} startNumber={13} />

      <h3>Key Points</h3>
      <ul>
        <li>Kick with the heel, toes pulled back — no higher than waist level at first.</li>
        <li>Standing leg keeps a soft bend — never lock the knee.</li>
        <li>Arms and legs coordinate as one — hands separate as the heel extends.</li>
        <li>The 180-degree turn must be smooth and controlled, not a spin.</li>
        <li>Retract the kicking leg with the same control used to extend it.</li>
      </ul>

      <TipBlock variant="warning" title="Kicking Too High">
        A low, controlled kick beats a high, wobbly one. Kick only as high as you can while staying upright.
      </TipBlock>

      <TipBlock variant="safety" title="Knee Safety">
        Never lock or hyperextend the kicking knee. If you feel sharp pain, reduce kick height immediately.
      </TipBlock>

      <TipBlock variant="tip" title="Chair-Supported Practice">
        Lightly rest one hand on a chair while practicing kicks. Focus on correct mechanics, remove support as balance improves.
      </TipBlock>
    </SectionLayout>
  )
}
