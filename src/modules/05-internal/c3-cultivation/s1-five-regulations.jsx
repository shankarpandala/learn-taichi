import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import BodyAlignmentDiagram from '../../../components/content/BodyAlignmentDiagram.jsx'

export default function S1FiveRegulations() {
  return (
    <SectionLayout>
      <h2>The Five Stages of Internal Cultivation</h2>

      <p>
        The Five Regulations (Wu Tiao) guide the practitioner from external
        mechanics toward increasingly subtle layers of awareness. Each stage
        builds on the previous one.
      </p>

      <ChineseTermBlock
        title="The Five Regulations"
        terms={[
          { chinese: '调身', pinyin: 'Tiáo Shēn', english: 'Regulating the Body', extra: 'Posture, alignment, relaxation', extraLabel: 'Focus' },
          { chinese: '调息', pinyin: 'Tiáo Xī', english: 'Regulating the Breath', extra: 'Smooth, deep breathing coordinated with movement', extraLabel: 'Focus' },
          { chinese: '调心', pinyin: 'Tiáo Xīn', english: 'Regulating the Mind', extra: 'Calming thoughts, directing intention (Yi)', extraLabel: 'Focus' },
          { chinese: '调气', pinyin: 'Tiáo Qì', english: 'Regulating the Qi', extra: 'Sensing and guiding vital energy flow', extraLabel: 'Focus' },
          { chinese: '调神', pinyin: 'Tiáo Shén', english: 'Regulating the Spirit', extra: 'Unifying body, breath, mind, Qi into effortless presence', extraLabel: 'Focus' },
        ]}
      />

      <BodyAlignmentDiagram
        title="The Five Regulations — Progressive Refinement"
        color="purple"
        points={[
          { y: 10, side: 'left', label: 'Spirit (Shen) — luminous awareness' },
          { y: 25, side: 'right', label: 'Qi — vital energy flow' },
          { y: 45, side: 'left', label: 'Mind (Xin) — calm intention' },
          { y: 65, side: 'right', label: 'Breath (Xi) — deep, natural' },
          { y: 85, side: 'left', label: 'Body (Shen) — aligned, relaxed' },
        ]}
      />

      <h3>The Progressive Path</h3>

      <ul>
        <li><strong>Body</strong> comes first. Alignment and relaxation may take months or years.</li>
        <li><strong>Breath</strong> deepens naturally once posture is stable. No forced breathing.</li>
        <li><strong>Mind</strong> quiets through focused intention (Yi) directed through the body.</li>
        <li><strong>Qi</strong> emerges when body, breath, and mind harmonize. Cannot be rushed.</li>
        <li><strong>Spirit</strong> is the highest stage — all layers merge into unified awareness.</li>
      </ul>

      <TipBlock variant="note" title="Patience Is Essential">
        Most practitioners spend years at the first two stages. Skipping
        ahead leads to frustration. Trust the process.
      </TipBlock>

      <blockquote>
        "First in the mind, then in the body. Relax the abdomen, and let the
        Qi sink to the Dantian." — Yang Chengfu
      </blockquote>
    </SectionLayout>
  )
}
