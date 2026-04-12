import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1Section1() {
  return (
    <SectionLayout>
      <h2>48-Form Section 1: Movements 1-7</h2>

      <p>
        The opening section establishes the form's rhythm with familiar Yang-style
        postures before introducing multi-lineage elements.
      </p>

      <MovementList
        startNumber={1}
        movements={[
          { chinese: '白鹤亮翅', pinyin: 'Bái Hè Liàng Chì', english: 'White Crane Spreads Its Wings', description: 'Arms open wide, weight settles into rear leg.' },
          { chinese: '左搂膝拗步', pinyin: 'Zuǒ Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Left)', description: 'Sweep left hand past knee, right palm pushes forward.' },
          { chinese: '左单鞭', pinyin: 'Zuǒ Dān Biān', english: 'Single Whip (Left)', description: 'Wide stance with hook hand trailing, left palm pressing outward.' },
          { chinese: '左琵琶势', pinyin: 'Zuǒ Pí Pa Shì', english: 'Strum the Lute (Left)', description: 'Weight shifts back, hands frame like holding a lute.' },
          { chinese: '捋挤势', pinyin: 'Lǚ Jǐ Shì', english: 'Roll Back and Press', description: 'Two-part technique: Lu into Ji in a smooth cycle.' },
          { chinese: '左搬拦捶', pinyin: 'Zuǒ Bān Lán Chuí', english: 'Deflect, Parry, and Punch (Left)', description: 'Block, intercept, then deliver a straight punch.' },
          { chinese: '左棚捋挤按', pinyin: 'Zuǒ Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Left)', description: 'Complete four-energy sequence on the left side.' },
        ]}
      />

      <MovementSequence
        title="Section 1 Key Poses"
        color="emerald"
        steps={[
          { pose: 'crane', label: 'White Crane', note: 'Open, balanced' },
          { pose: 'bow', label: 'Brush Knee', note: 'Forward push' },
          { pose: 'wardOff', label: 'Single Whip', note: 'Wide extension' },
          { pose: 'embrace', label: 'Roll Back & Press', note: 'Lu-Ji cycle' },
        ]}
      />

      <h3>Key Points</h3>

      <ul>
        <li><strong>Smooth transitions:</strong> Each movement flows into the next without pauses.</li>
        <li><strong>Consistent height:</strong> No bobbing up and down between postures.</li>
        <li><strong>Left-side emphasis:</strong> Give extra attention to your non-dominant side.</li>
      </ul>

      <TipBlock variant="tip" title="Roll Back and Press Cycle">
        Drill movement 5 on its own until the Lu-Ji transition is seamless.
        Excellent push hands preparation.
      </TipBlock>
    </SectionLayout>
  )
}
