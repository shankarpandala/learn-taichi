import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1ChenFundamentals() {
  return (
    <SectionLayout>
      <h2>Chen Style Fundamentals</h2>

      <p>
        The oldest and original Tai Chi, developed by the Chen family in
        Chenjiagou village, 17th century. All other styles trace back to
        Chen family teachings.
      </p>

      <PoseIllustration
        pose="horse"
        pose2="bow"
        label="Yang Style"
        label2="Chen Style"
        caption="Chen style is lower, more explosive, with dramatic tempo changes"
        color="red"
      />

      <h3>What Makes Chen Style Different</h3>

      <ul>
        <li><strong>Dynamic tempo:</strong> Slow flowing passages alternate with sudden explosive bursts.</li>
        <li><strong>Fajin (发劲):</strong> Open expression of explosive power — stamps, strikes, audible releases.</li>
        <li><strong>Low stances and jumps:</strong> Deep stances, jumping kicks, aerial techniques.</li>
      </ul>

      <h3>Silk Reeling as Foundation</h3>

      <MovementSequence
        title="Silk Reeling Energy — The Spiraling Core"
        color="red"
        steps={[
          { pose: 'wuji', label: 'Dantian', note: 'Spiral originates from center' },
          { pose: 'horse', label: 'Single Arm', note: 'Coiling through one arm' },
          { pose: 'embrace', label: 'Double Arm', note: 'Both arms spiral together' },
          { pose: 'bow', label: 'Full Body', note: 'Entire kinetic chain spirals' },
        ]}
      />

      <ChineseTermBlock
        title="Key Chen Style Terms"
        terms={[
          { chinese: '发劲', pinyin: 'fājìn', english: 'Explosive power release' },
          { chinese: '缠丝劲', pinyin: 'chán sī jìn', english: 'Silk reeling energy — spiraling, coiling force' },
          { chinese: '丹田', pinyin: 'dāntián', english: 'Elixir field — energetic center below the navel' },
          { chinese: '震脚', pinyin: 'zhèn jiǎo', english: 'Stomping foot — grounding stamp with fajin' },
          { chinese: '陈家沟', pinyin: 'chénjiāgōu', english: 'Chen Village — birthplace of Tai Chi' },
        ]}
      />

      <TipBlock variant="warning" title="Build Gradually">
        Low stances and explosions place heavy demands on knees, hips, and
        lower back. Do not attempt deep stances or fajin until your
        instructor confirms your alignment.
      </TipBlock>
    </SectionLayout>
  )
}
