import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function Walking() {
  return (
    <SectionLayout>
      <h2>Tai Chi Walking</h2>

      <p>
        Unlike ordinary walking, Tai Chi walking shifts weight completely
        before placing the stepping foot. You never fall forward into a step.
      </p>

      <ChineseTermBlock
        title="Walking Vocabulary"
        terms={[
          { chinese: '太极步', pinyin: 'Tài Jí Bù', english: 'Tai Chi Walking / Tai Chi Step' },
          { chinese: '迈步如猫行', pinyin: 'Mài Bù Rú Māo Xíng', english: 'Step like a cat walking' },
          { chinese: '虚实分明', pinyin: 'Xū Shí Fēn Míng', english: 'Clearly distinguish empty and full' },
        ]}
      />

      <MovementSequence
        title="The Walking Cycle"
        steps={[
          { pose: 'wuji', label: 'Stand', note: 'All weight on rear leg' },
          { pose: 'empty', label: 'Step', note: 'Heel touches first' },
          { pose: 'bow', label: 'Shift', note: 'Weight flows forward' },
        ]}
      />

      <h3>Forward Walking (Heel First)</h3>

      <ol>
        <li>All weight on the rear leg — front foot completely empty.</li>
        <li>Extend the empty foot forward, place the heel down first.</li>
        <li>Roll heel to ball, gradually shifting weight forward into bow stance.</li>
        <li>Shift fully onto the front leg, empty the rear foot, and repeat.</li>
      </ol>

      <h3>Backward Walking (Toe First)</h3>

      <ol>
        <li>All weight on the front leg — rear foot completely empty.</li>
        <li>Reach the empty foot backward, place the ball of the foot first.</li>
        <li>Lower the heel as you shift weight onto the rear leg.</li>
        <li>Empty the front foot and repeat.</li>
      </ol>

      <h3>Step Like a Cat</h3>

      <ul>
        <li>Place each foot silently and deliberately</li>
        <li>Maintain a consistent head height — no bobbing</li>
        <li>Keep hips level and square, no side-to-side sway</li>
        <li>Smooth and continuous — weight flows like water</li>
      </ul>

      <TipBlock variant="warning" title="Common Mistakes">
        Do not lean your torso to initiate weight shifts — the shift comes from
        legs and hips while the spine stays upright. Keep feet on parallel tracks,
        roughly shoulder-width apart.
      </TipBlock>
    </SectionLayout>
  )
}
