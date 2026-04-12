import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Overview() {
  return (
    <SectionLayout>
      <h2>Introduction to the 48-Form Tai Chi</h2>

      <p>
        Created in 1976 under Master Men Hui Feng, the 48-Form bridges the
        simplified 24-Form and the traditional long forms. It draws from Yang,
        Chen, Wu, and Sun styles.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '四十八式', pinyin: 'Sì Shí Bā Shì', english: '48-Form Tai Chi Chuan' },
          { chinese: '综合太极拳', pinyin: 'Zōng Hé Tài Jí Quán', english: 'Combined / Comprehensive Tai Chi', extra: 'Reflects the multi-style origin', extraLabel: 'Note' },
          { chinese: '套路', pinyin: 'Tào Lù', english: 'Form / Routine', extra: 'The choreographed sequence of movements', extraLabel: 'Note' },
        ]}
      />

      <PoseIllustration
        pose="bow"
        pose2="horse"
        label="24-Form (Yang only)"
        label2="48-Form (Multi-style)"
        caption="The 48-Form expands beyond Yang style, adding Chen spiraling, Wu compactness, and Sun agility"
        color="blue"
      />

      <h3>How It Differs from the 24-Form</h3>

      <ul>
        <li><strong>Duration:</strong> 10-12 minutes vs. 4-6 minutes.</li>
        <li><strong>Multi-style vocabulary:</strong> Spiraling energy, compact stepping, agile follow-steps.</li>
        <li><strong>Greater demand:</strong> Kicks at multiple heights, deeper stances, complex weight transfers.</li>
        <li><strong>Six sections:</strong> Each with its own character and training emphasis.</li>
      </ul>

      <TipBlock variant="tip" title="Prerequisite">
        Master the 24-Form first. Many movements share names but include
        additional details or variations.
      </TipBlock>

      <TipBlock variant="note" title="Learning Strategy">
        Learn one section at a time. Practice it daily for at least a week
        before adding the next.
      </TipBlock>
    </SectionLayout>
  )
}
