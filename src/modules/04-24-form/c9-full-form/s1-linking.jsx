import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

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
      <p>
        Now that you have learned each movement individually, it is time to practice
        the complete form as one continuous flow. The entire 24-Form takes approximately
        5-6 minutes to perform. The challenge is no longer remembering postures — it is
        maintaining quality, continuity, and presence throughout the entire sequence.
      </p>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Complete 24-Form Tai Chi Demonstration" />

      <h3>Complete Movement List</h3>
      <MovementList movements={ALL_MOVEMENTS} startNumber={1} />

      <h3>Practice Strategy</h3>
      <ol>
        <li>First, practice the form in sections (1-6, 7-11, 12-17, 18-24)</li>
        <li>Run each section three times on its own before connecting to previous material</li>
        <li>Then link adjacent sections together, focusing on smooth transitions</li>
        <li>Finally, perform the complete form without stopping</li>
        <li>Use music or a timer to maintain a consistent 5-6 minute pace</li>
      </ol>

      <h3>Key Principles for the Complete Form</h3>
      <ul>
        <li>Maintain a consistent speed throughout — do not rush easy parts or slow on hard parts</li>
        <li>Breathing should remain natural and continuous, never held or forced</li>
        <li>The head stays at a constant height — no bobbing up and down between postures</li>
        <li>Every transition is part of the form — there are no empty moments between postures</li>
      </ul>

      <TipBlock variant="tip" title="Transitions Matter Most">
        The transitions between movements matter as much as the movements themselves.
        Every moment is Tai Chi — there are no resting points. The quality of your form
        is revealed in how smoothly one movement flows into the next.
      </TipBlock>
      <TipBlock variant="tip" title="Daily Practice Schedule">
        Aim to practice the complete form at least once daily. Many practitioners perform
        it two or three times in succession — each repetition deepens awareness and
        reveals new details to refine.
      </TipBlock>
    </SectionLayout>
  )
}
