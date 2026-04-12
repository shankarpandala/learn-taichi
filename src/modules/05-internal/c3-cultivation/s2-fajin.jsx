import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Fajin() {
  return (
    <SectionLayout>
      <h2>Fajin: Explosive Power in Tai Chi</h2>

      <p>
        Fajin (发劲) is the sudden, whole-body power release that distinguishes
        Tai Chi as a martial art. It originates from the ground, travels through
        the legs, is directed by the waist, and expressed through the hands —
        like a whip crack.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '发劲', pinyin: 'Fā Jìn', english: 'Issuing Power / Explosive Release' },
          { chinese: '松', pinyin: 'Sōng', english: 'Deep relaxation — the prerequisite for Fajin' },
          { chinese: '丹田', pinyin: 'Dān Tián', english: 'Energy center below the navel — the power source' },
          { chinese: '整劲', pinyin: 'Zhěng Jìn', english: 'Whole-body unified power' },
        ]}
      />

      <MovementSequence
        title="The Fajin Release Chain"
        color="red"
        steps={[
          { pose: 'wuji', label: 'Root', note: 'Feet press into the ground' },
          { pose: 'horse', label: 'Load', note: 'Legs act as springs' },
          { pose: 'bow', label: 'Direct', note: 'Waist rotates and amplifies' },
          { pose: 'pushHands', label: 'Release', note: 'Arms release like a whip tip' },
        ]}
      />

      <h3>Prerequisites</h3>

      <ul>
        <li>Years of daily slow form practice</li>
        <li>Deep Song (relaxation) in every joint</li>
        <li>Established root and Central Equilibrium</li>
        <li>Push hands experience for sensitivity and timing</li>
      </ul>

      <TipBlock variant="safety" title="Important Safety Warning">
        Never attempt Fajin without a qualified instructor. Incorrect
        practice can injure the lower back, knees, and shoulders. Always
        warm up thoroughly.
      </TipBlock>

      <TipBlock variant="tip" title="The Paradox of Softness">
        The greatest Fajin comes from the deepest relaxation. To develop
        explosive power, focus on becoming softer.
      </TipBlock>
    </SectionLayout>
  )
}
