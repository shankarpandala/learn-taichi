import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S2WildHorse() {
  return (
    <SectionLayout>
      <h2>Movement 2: Part Wild Horse's Mane (Ye Ma Fen Zong)</h2>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '野马分鬃', pinyin: 'Yě Mǎ Fēn Zōng', english: 'Part Wild Horse\'s Mane' },
          { chinese: '弓步', pinyin: 'Gōng Bù', english: 'Bow Stance (front knee bent, back leg straight)' },
          { chinese: '抱球', pinyin: 'Bào Qiú', english: 'Hold Ball — transitional hand position' },
        ]}
      />

      <MovementSequence
        title="Wild Horse's Mane Sequence"
        steps={[
          { pose: 'embrace', label: 'Hold Ball', note: 'Weight on right' },
          { pose: 'bow', label: 'Part Mane', note: 'Step and separate' },
          { pose: 'bow', label: 'Complete', note: 'Left bow stance' },
        ]}
      />

      <PoseIllustration
        pose="bow"
        label="Wild Horse Parts Mane"
        caption="Bow stance — one hand rises diagonally, the other presses down"
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Step first, then separate hands</strong> — foot lands heel-first, hands part as weight shifts.</li>
        <li><strong>Bow stance alignment</strong> — front knee over toes, back leg straight, rear foot at 45 degrees.</li>
        <li><strong>Waist drives the arms</strong> — separation comes from torso rotation, not arm effort.</li>
        <li><strong>Shoulder-width gap</strong> — avoid a tightrope stance between feet.</li>
      </ul>

      <TipBlock variant="tip" title="The Hold-Ball Feeling">
        Imagine gentle resistance between your palms — a real ball of energy. This keeps arms rounded and transitions smooth.
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        Practice the bow stance stepping without arms first. Add hand separation once stable. Repeat each side 10 times.
      </TipBlock>
    </SectionLayout>
  )
}
