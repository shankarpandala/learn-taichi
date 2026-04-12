import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

const ALL_MOVEMENTS = [
  { chinese: '起势', pinyin: 'Qǐ Shì', english: 'Commencing Form' },
  { chinese: '左右野马分鬃', pinyin: 'Zuǒyòu Yěmǎ Fēnzōng', english: "Part the Wild Horse's Mane" },
  { chinese: '白鹤亮翅', pinyin: 'Báihè Liàngchì', english: 'White Crane Spreads Wings' },
  { chinese: '左右搂膝拗步', pinyin: 'Zuǒyòu Lōuxī Àobù', english: 'Brush Knee and Step Forward' },
  { chinese: '手挥琵琶', pinyin: 'Shǒuhuī Pípá', english: 'Playing the Lute' },
  { chinese: '左右倒卷肱', pinyin: 'Zuǒyòu Dào Juǎn Gōng', english: 'Repulse Monkey' },
  { chinese: '左揽雀尾', pinyin: 'Zuǒ Lǎn Què Wěi', english: "Left Grasp Sparrow's Tail" },
  { chinese: '右揽雀尾', pinyin: 'Yòu Lǎn Què Wěi', english: "Right Grasp Sparrow's Tail" },
  { chinese: '单鞭', pinyin: 'Dān Biān', english: 'Single Whip' },
  { chinese: '云手', pinyin: 'Yún Shǒu', english: 'Cloud Hands' },
  { chinese: '单鞭', pinyin: 'Dān Biān', english: 'Single Whip' },
  { chinese: '高探马', pinyin: 'Gāo Tàn Mǎ', english: 'High Pat on Horse' },
  { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick' },
  { chinese: '双峰贯耳', pinyin: 'Shuāng Fēng Guàn Ěr', english: 'Strike to Ears with Both Fists' },
  { chinese: '转身左蹬脚', pinyin: 'Zhuǎnshēn Zuǒ Dēng Jiǎo', english: 'Turn and Left Heel Kick' },
  { chinese: '左下势独立', pinyin: 'Zuǒ Xià Shì Dúlì', english: 'Left Lower Body, Stand on One Leg' },
  { chinese: '右下势独立', pinyin: 'Yòu Xià Shì Dúlì', english: 'Right Lower Body, Stand on One Leg' },
  { chinese: '玉女穿梭', pinyin: 'Yùnǚ Chuānsuō', english: 'Fair Lady Works at Shuttles' },
  { chinese: '海底针', pinyin: 'Hǎidǐ Zhēn', english: 'Needle at Sea Bottom' },
  { chinese: '闪通臂', pinyin: 'Shǎn Tōng Bì', english: 'Flash Arms' },
  { chinese: '转身搬拦捶', pinyin: 'Zhuǎnshēn Bān Lán Chuí', english: 'Turn, Deflect, Parry, Punch' },
  { chinese: '如封似闭', pinyin: 'Rúfēng Sìbì', english: 'Apparent Close' },
  { chinese: '十字手', pinyin: 'Shízì Shǒu', english: 'Cross Hands' },
  { chinese: '收势', pinyin: 'Shōu Shì', english: 'Closing Form' },
]

export default function Linking() {
  return (
    <SectionLayout>
      <h2>Linking All 24 Movements</h2>

      <MovementSequence
        title="The Arc of the Form"
        steps={[
          { pose: 'wuji', label: 'Commence' },
          { pose: 'bow', label: 'Movement' },
          { pose: 'wuji', label: 'Close' },
        ]}
      />

      <p>
        The complete form takes 5-6 minutes. The challenge is no longer remembering
        postures — it is maintaining quality, continuity, and presence throughout.
      </p>

      <h3>Complete Movement List</h3>
      <MovementList movements={ALL_MOVEMENTS} startNumber={1} />

      <h3>Practice Strategy</h3>
      <ul>
        <li>Practice in sections first (1-6, 7-11, 12-17, 18-24)</li>
        <li>Run each section 3 times before linking to the next</li>
        <li>Maintain consistent speed — do not rush easy parts</li>
        <li>Every transition is part of the form — no empty moments</li>
      </ul>

      <TipBlock variant="tip" title="Transitions Matter Most">
        The quality of your form is revealed in how smoothly one movement flows into the next. Every moment is Tai Chi.
      </TipBlock>

      <TipBlock variant="tip" title="Daily Practice">
        Aim for the complete form at least once daily. Two or three repetitions deepen awareness further.
      </TipBlock>
    </SectionLayout>
  )
}
