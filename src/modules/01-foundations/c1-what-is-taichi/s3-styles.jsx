import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S3Styles() {
  return (
    <SectionLayout>
      <h2>The Major Styles of Tai Chi</h2>

      <p>
        All styles share the same core principles but differ in tempo, frame,
        and expression.
      </p>

      <ChineseTermBlock
        title="The Four Major Tai Chi Styles"
        terms={[
          { chinese: '陈式太极拳', pinyin: 'Chén Shì Tàijí Quán', english: 'Chen Style — oldest style, silk-reeling and explosive power' },
          { chinese: '杨式太极拳', pinyin: 'Yáng Shì Tàijí Quán', english: 'Yang Style — most popular, slow and expansive movements' },
          { chinese: '吴式太极拳', pinyin: 'Wú Shì Tàijí Quán', english: 'Wu Style — compact frame with forward lean' },
          { chinese: '孙式太极拳', pinyin: 'Sūn Shì Tàijí Quán', english: 'Sun Style — highest stance, agile stepping' },
        ]}
      />

      <PoseIllustration
        pose="snakeCreeps"
        pose2="wardOff"
        label="Chen — low, spiraling"
        label2="Yang — upright, expansive"
        caption="Chen style uses deep stances; Yang style stays upright and flowing"
        color="#4A7C6F"
      />

      <h3>At a Glance</h3>

      <ul>
        <li><strong>Chen:</strong> Low stances, silk-reeling spirals, explosive fajin. The most overtly martial style.</li>
        <li><strong>Yang:</strong> Slow, even-paced, large-frame. The <strong>24-Form in this course is Yang-derived</strong>. Best starting point for most people.</li>
        <li><strong>Wu:</strong> Compact frame with distinctive forward lean. Valued for subtle internal mechanics.</li>
        <li><strong>Sun:</strong> Highest stances, agile follow-stepping. Most joint-friendly for older adults.</li>
      </ul>

      <PoseIllustration
        pose="embrace"
        caption="Yang Style — upright, relaxed, flowing"
        color="#4A7C6F"
      />

      <TipBlock variant="safety" title="Choosing a Style for Your Body">
        Knee issues? Avoid Chen's low stances. Sun style and high-stance
        Yang are the most joint-friendly options.
      </TipBlock>

      <blockquote>
        "All styles drink from the same well. The water is the same — only the
        cups differ." — Traditional saying
      </blockquote>
    </SectionLayout>
  )
}
