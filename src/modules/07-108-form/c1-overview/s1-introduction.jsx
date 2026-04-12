import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1Introduction() {
  return (
    <SectionLayout>
      <h2>The Yang 108-Form: Traditional Long Form</h2>

      <p>
        The 108-Form is the crown jewel of Yang-style Tai Chi, codified by
        Yang Chengfu (1883-1936). A full performance takes 20-30 minutes,
        offering deep meditative practice far beyond shorter forms.
      </p>

      <ChineseTermBlock
        title="Historical Context"
        terms={[
          { chinese: '杨澄甫', pinyin: 'Yáng Chéng Fǔ', english: 'Yang Chengfu', extra: 'Standardized the large-frame Yang style', extraLabel: 'Legacy' },
          { chinese: '一百零八式', pinyin: 'Yī Bǎi Líng Bā Shì', english: '108-Form / Long Form' },
          { chinese: '大架', pinyin: 'Dà Jià', english: 'Large Frame', extra: 'Yang Chengfu\'s open, expansive style', extraLabel: 'Character' },
        ]}
      />

      <MovementSequence
        title="The Three Thirds of the 108-Form"
        color="emerald"
        steps={[
          { pose: 'wuji', label: 'First Third', note: 'Fundamental techniques' },
          { pose: 'crane', label: 'Second Third', note: 'Kicks, deep stances' },
          { pose: 'bow', label: 'Final Third', note: 'Integration and closing' },
        ]}
      />

      <h3>Why Learn the Long Form?</h3>

      <ul>
        <li><strong>Complete technique:</strong> Every Yang-system posture in its traditional context.</li>
        <li><strong>Repetition with refinement:</strong> Key movements appear multiple times, each inviting deeper awareness.</li>
        <li><strong>Endurance:</strong> 20-30 minutes of continuous movement builds extraordinary strength.</li>
        <li><strong>Meditative depth:</strong> Extended duration allows the mind to settle fully.</li>
      </ul>

      <TipBlock variant="note" title="Counting Variations">
        Different lineages count 85, 88, 103, or 108 movements. The content
        is essentially the same. This course follows the 108-count system.
      </TipBlock>
    </SectionLayout>
  )
}
