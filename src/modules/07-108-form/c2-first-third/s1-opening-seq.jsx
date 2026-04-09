import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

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
      <p>The 108-form begins with the same Wuji standing and Commencing Form as the 24-form, but quickly expands into longer, more detailed sequences. The opening section establishes the fundamental movements that will be repeated and varied throughout the form.</p>
      <VideoEmbed videoId="bcpelNJTDbY" title="108-Form Opening Sequences" />
      <MovementList movements={MOVEMENTS} startNumber={1} />
      <h3>Key Differences from the 24-Form</h3>
      <ul>
        <li>Movements are repeated more times on each side</li>
        <li>Transitions are more detailed with additional intermediate postures</li>
        <li>The pace is generally slower, allowing deeper internal work</li>
      </ul>
      <TipBlock variant="tip">Take your time learning the long form. It is common to spend 6-12 months on just the first third. There is no rush — depth matters more than breadth.</TipBlock>
    </SectionLayout>
  )
}
