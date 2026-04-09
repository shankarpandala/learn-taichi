import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1Section1() {
  return (
    <SectionLayout>
      <h2>48-Form Section 1: Movements 1-7</h2>

      <p>
        The first section of the 48-Form establishes the rhythm and character of
        the entire routine. It opens with familiar Yang-style postures before
        introducing elements from other lineages. These seven movements build a
        foundation of balanced stepping, clear weight shifts, and coordinated
        arm work that carries through all subsequent sections.
      </p>

      <MovementList
        startNumber={1}
        movements={[
          { chinese: '白鹤亮翅', pinyin: 'Bái Hè Liàng Chì', english: 'White Crane Spreads Its Wings', description: 'Open the arms wide with a subtle lift of the right hand, weight settling into the rear leg.' },
          { chinese: '左搂膝拗步', pinyin: 'Zuǒ Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Left)', description: 'Sweep the left hand past the knee while the right palm pushes forward.' },
          { chinese: '左单鞭', pinyin: 'Zuǒ Dān Biān', english: 'Single Whip (Left)', description: 'Extend into a wide stance with the hook hand trailing and the left palm pressing outward.' },
          { chinese: '左琵琶势', pinyin: 'Zuǒ Pí Pa Shì', english: 'Strum the Lute (Left)', description: 'Shift weight back and frame the hands as though holding a lute vertically.' },
          { chinese: '捋挤势', pinyin: 'Lǚ Jǐ Shì', english: 'Roll Back and Press', description: 'A two-part technique combining Lu (Roll Back) into Ji (Press) in a smooth cycle.' },
          { chinese: '左搬拦捶', pinyin: 'Zuǒ Bān Lán Chuí', english: 'Deflect, Parry, and Punch (Left)', description: 'Block with the forearm, intercept with the palm, then deliver a straight punch.' },
          { chinese: '左棚捋挤按', pinyin: 'Zuǒ Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Left)', description: 'The complete four-energy sequence: Ward Off, Roll Back, Press, and Push on the left side.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 1" />

      <h3>Key Points for Section 1</h3>

      <ul>
        <li><strong>Smooth transitions:</strong> Each movement should flow into the next without pauses or jerky resets. The end of one posture is the beginning of the next.</li>
        <li><strong>Consistent height:</strong> Maintain a uniform stance depth throughout the section. Bobbing up and down wastes energy and breaks continuity.</li>
        <li><strong>Left-side emphasis:</strong> Several movements are performed on the left side, which may feel unfamiliar if you have trained only the 24-Form. Give extra attention to your non-dominant side.</li>
      </ul>

      <TipBlock variant="tip" title="Roll Back and Press Cycle">
        <p>
          Movement 5 (Roll Back and Press) introduces the continuous cycling of
          Lu and Ji energies. Practice this movement repeatedly on its own until
          the transition between yielding and advancing becomes seamless. This
          two-energy drill is also excellent push hands preparation.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
