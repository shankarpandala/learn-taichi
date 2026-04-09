import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1Introduction() {
  return (
    <SectionLayout>
      <h2>The Yang 108-Form: Traditional Long Form</h2>

      <p>
        The 108-Form is the crown jewel of Yang-style Tai Chi Chuan. Codified by
        Yang Chengfu (1883-1936), the third-generation master of the Yang family,
        it represents the complete transmission of the art as it was refined over
        more than a century. A full performance takes approximately 20 to 30
        minutes, offering a deep, meditative practice that cultivates internal
        energy, martial awareness, and physical conditioning far beyond what
        shorter forms can achieve.
      </p>

      <ChineseTermBlock
        title="Historical Context"
        terms={[
          { chinese: '杨澄甫', pinyin: 'Yáng Chéng Fǔ', english: 'Yang Chengfu', extra: 'Standardized the large-frame Yang style practiced worldwide today', extraLabel: 'Legacy' },
          { chinese: '一百零八式', pinyin: 'Yī Bǎi Líng Bā Shì', english: '108-Form / Long Form' },
          { chinese: '大架', pinyin: 'Dà Jià', english: 'Large Frame', extra: 'Yang Chengfu\'s open, expansive style of practice', extraLabel: 'Character' },
          { chinese: '太极拳体用全书', pinyin: 'Tài Jí Quán Tǐ Yòng Quán Shū', english: 'Complete Principles and Applications of Tai Chi Chuan', extra: 'Yang Chengfu\'s seminal book documenting the form', extraLabel: 'Reference' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="108-Form Introduction" />

      <h3>Why Learn the Long Form?</h3>

      <p>
        The 24-Form and 48-Form are valuable introductions, but they are
        abbreviations. The 108-Form contains the full depth of Yang-style
        technique, with movements repeated on both sides, extended sequences that
        develop endurance, and subtle variations that deepen martial understanding.
        The longer practice duration also creates a powerful meditative experience
        that shorter forms cannot replicate.
      </p>

      <ul>
        <li><strong>Complete technique:</strong> Every posture in the Yang system appears in its traditional context, with natural transitions preserved.</li>
        <li><strong>Repetition with refinement:</strong> Key movements appear multiple times, each iteration inviting deeper awareness and more subtle execution.</li>
        <li><strong>Endurance and stamina:</strong> Twenty to thirty minutes of continuous, low-stance movement builds extraordinary leg strength and cardiovascular fitness.</li>
        <li><strong>Meditative depth:</strong> The extended duration allows the mind to settle fully, reaching states of moving meditation that shorter forms only hint at.</li>
      </ul>

      <h3>Structure of the Form</h3>

      <p>
        The 108-Form is traditionally divided into three sections (or thirds),
        each containing roughly 36 movements. The first third establishes
        fundamental techniques. The second third introduces more challenging
        postures including kicks and deep stances. The final third integrates
        everything and brings the form to its close.
      </p>

      <TipBlock variant="note" title="Counting Variations">
        <p>
          Different lineages count the movements differently. Some teachers list
          85, 88, 103, or 108 movements depending on how they group repeated
          postures and transitions. The content is essentially the same. This
          course follows the widely used 108-count system.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
