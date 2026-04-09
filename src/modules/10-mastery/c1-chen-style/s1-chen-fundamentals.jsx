import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1ChenFundamentals() {
  return (
    <SectionLayout>
      <h2>Chen Style Fundamentals</h2>

      <p>
        Chen style (陈式太极拳, chén shì tàijí quán) is the oldest and
        original form of Tai Chi Chuan, developed by the Chen family in
        Chenjiagou village, Henan province, during the 17th century. All
        other major Tai Chi styles — Yang, Wu, Wu/Hao, and Sun — trace
        their lineage directly back to Chen family teachings. Studying Chen
        style reveals the martial roots that underlie all Tai Chi practice.
      </p>

      <h3>What Makes Chen Style Different</h3>

      <p>
        If you have been practicing Yang or other styles, Chen will feel
        dramatically different. Its defining characteristics include:
      </p>

      <ul>
        <li>
          <strong>Dynamic tempo:</strong> Chen forms alternate between slow,
          flowing passages and sudden explosive bursts. This contrast is
          deliberate — it trains the ability to shift instantly from
          stillness to maximum power output.
        </li>
        <li>
          <strong>Explosive power (发劲, fājìn):</strong> Chen style openly
          expresses fajin in its forms with audible force releases, foot
          stamps, and rapid strikes that are absent from most Yang practice.
        </li>
        <li>
          <strong>Low stances and jumps:</strong> Chen forms demand deep,
          powerful stances and include jumping kicks and aerial techniques
          that test leg strength and balance.
        </li>
      </ul>

      <h3>Silk Reeling as Foundation</h3>

      <p>
        The cornerstone of Chen-style training is silk reeling (缠丝劲,
        chán sī jìn). Every movement in Chen Tai Chi follows a spiraling,
        coiling pathway that originates in the dantian and threads through
        the entire body. Before learning any form, Chen practitioners
        spend months drilling individual silk reeling exercises to embed
        these spirals into their fundamental movement patterns.
      </p>

      <ChineseTermBlock
        title="Key Chen Style Terms"
        terms={[
          { chinese: '发劲', pinyin: 'fājìn', english: 'Explosive power release — sudden discharge of stored energy' },
          { chinese: '缠丝劲', pinyin: 'chán sī jìn', english: 'Silk reeling energy — spiraling, coiling force' },
          { chinese: '丹田', pinyin: 'dāntián', english: 'Elixir field — the body\'s energetic center below the navel' },
          { chinese: '震脚', pinyin: 'zhèn jiǎo', english: 'Stomping foot — a grounding stamp that accompanies fajin' },
          { chinese: '陈家沟', pinyin: 'chénjiāgōu', english: 'Chen Village — birthplace of Tai Chi Chuan' },
        ]}
      />

      <TipBlock variant="warning" title="Build Gradually">
        Chen style's low stances and explosive movements place significant
        demands on the knees, hips, and lower back. Do not attempt deep
        stances or fajin until your instructor confirms your alignment is
        correct. Rushing into advanced Chen practice with poor structure
        is a common cause of knee injuries.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Chen Style Fundamentals"
      />
    </SectionLayout>
  )
}
