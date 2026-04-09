import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1FiveRegulations() {
  return (
    <SectionLayout>
      <h2>The Five Stages of Internal Cultivation</h2>

      <p>
        Traditional Tai Chi training follows a progressive path of internal
        refinement known as the Five Regulations (Wu Tiao). Each stage builds
        upon the previous one, guiding the practitioner from external physical
        mechanics toward increasingly subtle layers of awareness. This framework
        applies to all internal arts and provides a roadmap for lifelong
        development.
      </p>

      <ChineseTermBlock
        title="The Five Regulations"
        terms={[
          { chinese: '调身', pinyin: 'Tiáo Shēn', english: 'Regulating the Body', extra: 'Correct posture, alignment, and relaxation of the physical structure', extraLabel: 'Focus' },
          { chinese: '调息', pinyin: 'Tiáo Xī', english: 'Regulating the Breath', extra: 'Smooth, deep, natural breathing coordinated with movement', extraLabel: 'Focus' },
          { chinese: '调心', pinyin: 'Tiáo Xīn', english: 'Regulating the Mind', extra: 'Calming the thoughts and directing intention (Yi) through the body', extraLabel: 'Focus' },
          { chinese: '调气', pinyin: 'Tiáo Qì', english: 'Regulating the Qi', extra: 'Sensing and guiding the flow of vital energy through the meridians', extraLabel: 'Focus' },
          { chinese: '调神', pinyin: 'Tiáo Shén', english: 'Regulating the Spirit', extra: 'Unifying body, breath, mind, and Qi into a state of effortless presence', extraLabel: 'Focus' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Stages of Internal Cultivation" />

      <h3>A Progressive Path</h3>

      <p>
        <strong>Regulating the Body</strong> comes first. Without proper
        alignment, relaxation, and structural integrity, deeper work is
        impossible. This stage may take months or years to refine.
      </p>

      <p>
        <strong>Regulating the Breath</strong> begins once posture becomes
        natural. The breath deepens, slows, and synchronizes with movement.
        Forced breathing is avoided — the goal is natural, abdominal respiration.
      </p>

      <p>
        <strong>Regulating the Mind</strong> addresses the constant chatter of
        thought. Through focused intention (Yi), the practitioner learns to
        direct awareness through the body without distraction.
      </p>

      <p>
        <strong>Regulating the Qi</strong> emerges when body, breath, and mind
        are harmonized. The practitioner begins to perceive and guide internal
        energy. This cannot be forced or rushed.
      </p>

      <p>
        <strong>Regulating the Spirit</strong> is the highest stage, where all
        previous layers merge into a unified, luminous awareness. Movement
        becomes spontaneous and effortless.
      </p>

      <TipBlock variant="note" title="Patience Is Essential">
        <p>
          These stages are not checkboxes to tick off. Most practitioners
          spend years working primarily at the first two stages. Attempting
          to skip ahead — especially to Qi cultivation — without a solid
          foundation in body and breath leads to frustration or self-deception.
          Trust the process and let each stage arise naturally.
        </p>
      </TipBlock>

      <blockquote>
        "First in the mind, then in the body. Relax the abdomen, and let the
        Qi sink to the Dantian." — Yang Chengfu's Ten Important Points
      </blockquote>
    </SectionLayout>
  )
}
