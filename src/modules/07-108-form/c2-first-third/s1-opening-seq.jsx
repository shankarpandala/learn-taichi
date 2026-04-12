import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

const MOVEMENTS = [
  { chinese: '预备势', pinyin: 'Yùbèi Shì', english: 'Preparatory Posture' },
  { chinese: '起势', pinyin: 'Qǐ Shì', english: 'Commencing Form' },
  { chinese: '揽雀尾', pinyin: 'Lǎn Què Wěi', english: "Grasp Sparrow's Tail" },
  { chinese: '单鞭', pinyin: 'Dān Biān', english: 'Single Whip' },
  { chinese: '提手上势', pinyin: 'Tí Shǒu Shàng Shì', english: 'Raise Hands' },
  { chinese: '白鹤亮翅', pinyin: 'Báihè Liàngchì', english: 'White Crane Spreads Wings' },
  { chinese: '搂膝拗步', pinyin: 'Lōuxī Àobù', english: 'Brush Knee and Twist Step' },
]

export default function OpeningSequence() {
  return (
    <SectionLayout>
      <h2>Opening Sequences</h2>

      <p>
        The 108-form begins like the 24-form but quickly expands into longer,
        more detailed sequences with additional intermediate postures.
      </p>

      <MovementList movements={MOVEMENTS} startNumber={1} />

      <MovementSequence
        title="Opening Flow"
        color="emerald"
        steps={[
          { pose: 'wuji', label: 'Preparatory', note: 'Wuji standing' },
          { pose: 'wardOff', label: "Sparrow's Tail", note: 'Four energies' },
          { pose: 'bow', label: 'Single Whip', note: 'Wide extension' },
          { pose: 'crane', label: 'White Crane', note: 'Open and settle' },
        ]}
      />

      <h3>Key Differences from the 24-Form</h3>

      <ul>
        <li>More repetitions on each side</li>
        <li>More detailed transitions with intermediate postures</li>
        <li>Generally slower pace for deeper internal work</li>
      </ul>

      <TipBlock variant="tip">
        Spend 6-12 months on just the first third. Depth matters more than breadth.
      </TipBlock>
    </SectionLayout>
  )
}
