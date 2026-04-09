import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1Overview() {
  return (
    <SectionLayout>
      <h2>Introduction to the 48-Form Tai Chi</h2>

      <p>
        The 48-Form Tai Chi Chuan was created in 1976 by the Chinese National
        Sports Commission under the direction of Master Men Hui Feng. It was
        designed as an intermediate-level form that bridges the simplified 24-Form
        and the traditional long forms. Drawing movements from Yang, Chen, Wu, and
        Sun styles, the 48-Form offers a richer vocabulary of technique while
        remaining accessible to dedicated students.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '四十八式', pinyin: 'Sì Shí Bā Shì', english: '48-Form Tai Chi Chuan' },
          { chinese: '综合太极拳', pinyin: 'Zōng Hé Tài Jí Quán', english: 'Combined / Comprehensive Tai Chi', extra: 'Reflects the multi-style origin of the form', extraLabel: 'Note' },
          { chinese: '套路', pinyin: 'Tào Lù', english: 'Form / Routine', extra: 'The choreographed sequence of movements', extraLabel: 'Note' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Introduction" />

      <h3>How It Differs from the 24-Form</h3>

      <p>
        The 24-Form draws exclusively from Yang style and takes roughly four to
        six minutes to perform. The 48-Form expands on this foundation in several
        important ways:
      </p>

      <ul>
        <li><strong>Duration:</strong> A complete performance of the 48-Form takes approximately 10 to 12 minutes, more than doubling the practice time.</li>
        <li><strong>Multi-style vocabulary:</strong> Movements borrowed from Chen, Wu, and Sun styles introduce spiraling energy, compact stepping, and agile follow-steps not found in the 24-Form.</li>
        <li><strong>Greater technical demand:</strong> The 48-Form includes kicks at multiple heights, deeper stances, and more complex weight transfers.</li>
        <li><strong>Six sections:</strong> The form is organized into six distinct sections, each with its own character and training emphasis.</li>
      </ul>

      <h3>Structure of the 48-Form</h3>

      <p>
        The 48 movements are divided into six sections of roughly equal length.
        Sections one through three establish foundational patterns and introduce
        multi-style techniques. Sections four through six build in complexity,
        incorporating lower stances, spinning movements, and dynamic kicks. The
        form begins and ends facing the same direction, making it well-suited for
        limited practice spaces.
      </p>

      <TipBlock variant="tip" title="Prerequisite: Know the 24-Form First">
        <p>
          The 48-Form assumes familiarity with the 24-Form. Many movements share
          names but include additional details or variations. If you have not yet
          mastered the 24-Form, return to that module before proceeding. A strong
          foundation will make learning the 48-Form significantly smoother.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Learning Strategy">
        <p>
          Learn one section at a time, practicing it daily for at least a week
          before adding the next. After learning all six sections, spend several
          weeks connecting them into a continuous flow. Rushing through the entire
          form leads to shallow understanding and poor retention.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
