import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function RepulseMonkey() {
  return (
    <SectionLayout>
      <h2>Movement 6: Repulse Monkey</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '倒卷肱', pinyin: 'Dào Juǎn Gōng', english: 'Reverse Reeling Forearm (Repulse Monkey)' },
          { chinese: '退步', pinyin: 'Tuì Bù', english: 'Step Backward' },
          { chinese: '推掌', pinyin: 'Tuī Zhǎng', english: 'Push Palm' },
        ]}
      />

      <MovementSequence
        title="Repulse Monkey Sequence"
        steps={[
          { pose: 'bow', label: 'Start', note: 'Forward stance' },
          { pose: 'empty', label: 'Step Back', note: 'Shift weight rear' },
          { pose: 'empty', label: 'Push', note: 'Rear hand pushes forward' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Step straight back</strong> — not diagonally. Maintain a stable base.</li>
        <li><strong>Simultaneous hands</strong> — pushing palm and withdrawing hand move together via waist rotation.</li>
        <li><strong>Gaze follows the push</strong> — look at the extending hand, not behind you.</li>
        <li><strong>Toes first</strong> — when stepping back, place toes then settle the whole foot.</li>
        <li><strong>Torso upright</strong> — do not lean forward while retreating.</li>
      </ul>

      <TipBlock variant="warning" title="Stepping Diagonally">
        Step straight back along your original line. Diagonal steps create a zigzag that breaks your center.
      </TipBlock>

      <TipBlock variant="tip" title="Practice Against a Wall">
        Retreat toward a wall for straight-line reference. Isolate the arm circle first (10 reps each side) before adding footwork.
      </TipBlock>
    </SectionLayout>
  )
}
