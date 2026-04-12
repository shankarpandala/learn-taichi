import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

const MOVEMENTS = [
  { chinese: '转身搬拦捶', pinyin: 'Zhuǎnshēn Bān Lán Chuí', english: 'Turn, Deflect, Parry, and Punch', description: 'Turn the body, block with one arm, parry with the other, then punch forward.' },
  { chinese: '如封似闭', pinyin: 'Rúfēng Sìbì', english: 'Apparent Close', description: 'Withdraw both hands and push forward — as if closing a door.' },
  { chinese: '十字手', pinyin: 'Shízì Shǒu', english: 'Cross Hands', description: 'Bring both hands together crossed at the wrists at chest height.' },
  { chinese: '收势', pinyin: 'Shōu Shì', english: 'Closing Form', description: 'Separate hands, lower to sides, bring feet together. Return to stillness.' },
]

export default function PunchClose() {
  return (
    <SectionLayout>
      <h2>Movements 21-24: Closing Sequence</h2>

      <MovementSequence
        title="Closing Sequence"
        steps={[
          { pose: 'bow', label: 'Punch', note: 'Step and punch' },
          { pose: 'bow', label: 'Apparent Close', note: 'Withdraw and push' },
          { pose: 'wuji', label: 'Cross Hands', note: 'Equal weight' },
          { pose: 'wuji', label: 'Closing', note: 'Return to wuji' },
        ]}
      />

      <MovementList movements={MOVEMENTS} startNumber={21} />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Punch (21)</strong> — the only fist in the 24-form. Keep fist vertical and relaxed until moment of arrival.</li>
        <li><strong>Apparent Close (22)</strong> — whole body withdraws and pushes, not just the arms.</li>
        <li><strong>Cross Hands (23)</strong> — stable, centered, equal weight in wide parallel stance.</li>
        <li><strong>Closing (24)</strong> — actively settle qi to dantian. Arms lower at the same mindful speed as the Commencing Form.</li>
      </ul>

      <TipBlock variant="warning" title="Rushing the Closing">
        The Closing Form deserves the same attention as the Commencing Form. A rushed ending dissipates the energy you cultivated.
      </TipBlock>

      <TipBlock variant="tip" title="Stand in Stillness After Closing">
        After closing, stand still for a few breaths. Feel the energy settling. This quiet moment is part of the practice.
      </TipBlock>
    </SectionLayout>
  )
}
