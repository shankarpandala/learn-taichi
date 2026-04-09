import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

const CLOSING_MOVEMENTS = [
  { chinese: '上步七星', pinyin: 'Shàng Bù Qī Xīng', english: 'Step Up to Seven Stars', description: 'Step forward with crossed fists — referencing the Big Dipper constellation.' },
  { chinese: '退步跨虎', pinyin: 'Tuì Bù Kuà Hǔ', english: 'Step Back to Ride the Tiger', description: 'Step backward into a low one-leg posture — riding the tiger of your energy.' },
  { chinese: '转身摆莲', pinyin: 'Zhuǎnshēn Bǎi Lián', english: 'Turn Body, Sweep Lotus', description: 'Spin 360 degrees and sweep the foot in a circular kick.' },
  { chinese: '弯弓射虎', pinyin: 'Wān Gōng Shè Hǔ', english: 'Draw Bow to Shoot Tiger', description: 'A powerful punching posture as if drawing a bow.' },
  { chinese: '合太极', pinyin: 'Hé Tàijí', english: 'Closing / Return to Wuji', description: 'Gather energy, settle the Qi, return to stillness.' },
]

export default function SevenStars() {
  return (
    <SectionLayout>
      <h2>Seven Stars to Closing</h2>
      <p>The final section of the 108-form contains some of its most dramatic and challenging movements. These are advanced postures requiring excellent balance, flexibility, and martial spirit.</p>
      <VideoEmbed videoId="bcpelNJTDbY" title="Seven Stars to Closing" />
      <MovementList movements={CLOSING_MOVEMENTS} startNumber={1} />
      <h3>The Closing</h3>
      <p>The form ends as it began — in stillness. After the final movement, stand quietly for several breaths, allowing the Qi to settle to the Dantian. You have returned from movement (Taiji) to stillness (Wuji). This is the complete cycle.</p>
      <TipBlock variant="note">Step Up to Seven Stars references the Big Dipper constellation (北斗七星), which in Chinese cosmology points to the North Star — the fixed center around which all else revolves. Like the North Star, your center remains still while the body moves.</TipBlock>
      <TipBlock variant="tip">After completing the full 108-form (20-30 minutes), stand in Wuji for at least 2-3 minutes. This closing meditation integrates the practice.</TipBlock>
    </SectionLayout>
  )
}
