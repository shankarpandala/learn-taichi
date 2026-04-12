import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1BrushKnee() {
  return (
    <SectionLayout>
      <h2>Movement 4: Brush Knee and Step Forward (Lou Xi Ao Bu)</h2>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '搂膝拗步', pinyin: 'Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step' },
          { chinese: '搂', pinyin: 'Lōu', english: 'To brush / to sweep aside' },
          { chinese: '推掌', pinyin: 'Tuī Zhǎng', english: 'Push palm — the forward pressing hand' },
        ]}
      />

      <MovementSequence
        title="Brush Knee Sequence"
        steps={[
          { pose: 'empty', label: 'Gather', note: 'Weight shifts back' },
          { pose: 'bow', label: 'Brush & Push', note: 'Step into bow stance' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Opposite hand, opposite foot</strong> — left foot steps, right hand pushes.</li>
        <li><strong>The brush is real</strong> — sweeping hand deflects a low strike. Keep it deliberate.</li>
        <li><strong>Push from the back foot</strong> — power travels through waist rotation to the palm.</li>
        <li><strong>Heel-first stepping</strong> — foot lands heel-first, rolls down as weight shifts.</li>
      </ul>

      <TipBlock variant="tip" title="Martial Application">
        Brushing hand sweeps a low kick aside while pushing hand strikes the chest simultaneously.
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        Walk across the room doing only Brush Knee steps. Maintain consistent height and tempo. Ten lengths builds solid repetition.
      </TipBlock>
    </SectionLayout>
  )
}
