import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

const CLOSING_MOVEMENTS = [
  { chinese: '上步七星', pinyin: 'Shàng Bù Qī Xīng', english: 'Step Up to Seven Stars', description: 'Step forward with crossed fists — referencing the Big Dipper.' },
  { chinese: '退步跨虎', pinyin: 'Tuì Bù Kuà Hǔ', english: 'Step Back to Ride the Tiger', description: 'Step backward into a low one-leg posture.' },
  { chinese: '转身摆莲', pinyin: 'Zhuǎnshēn Bǎi Lián', english: 'Turn Body, Sweep Lotus', description: 'Spin 360 degrees, sweep foot in circular kick.' },
  { chinese: '弯弓射虎', pinyin: 'Wān Gōng Shè Hǔ', english: 'Draw Bow to Shoot Tiger', description: 'Powerful punching posture, drawing a bow.' },
  { chinese: '合太极', pinyin: 'Hé Tàijí', english: 'Closing / Return to Wuji', description: 'Gather energy, settle Qi, return to stillness.' },
]

export default function SevenStars() {
  return (
    <SectionLayout>
      <h2>Seven Stars to Closing</h2>

      <p>
        The final section contains the form's most dramatic and challenging
        movements — advanced postures requiring excellent balance, flexibility,
        and martial spirit.
      </p>

      <MovementList movements={CLOSING_MOVEMENTS} startNumber={1} />

      <MovementSequence
        title="Final Sequence Flow"
        color="indigo"
        steps={[
          { pose: 'bow', label: 'Seven Stars', note: 'Crossed fists, step forward' },
          { pose: 'crane', label: 'Ride Tiger', note: 'Low one-leg stance' },
          { pose: 'crane', label: 'Sweep Lotus', note: '360-degree spin kick' },
          { pose: 'wuji', label: 'Closing', note: 'Return to Wuji stillness' },
        ]}
      />

      <TipBlock variant="note">
        Seven Stars references the Big Dipper (北斗七星), pointing to the
        North Star — the fixed center around which all else revolves. Like
        that star, your center remains still while the body moves.
      </TipBlock>

      <TipBlock variant="tip">
        After the full 108-form (20-30 minutes), stand in Wuji for 2-3
        minutes. This closing meditation integrates the practice.
      </TipBlock>
    </SectionLayout>
  )
}
