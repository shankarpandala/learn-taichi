import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import BodyAlignmentDiagram from '../../../components/content/BodyAlignmentDiagram.jsx'

export default function S1TenPrinciples() {
  return (
    <SectionLayout>
      <h2>Yang Chengfu&rsquo;s Ten Essential Principles</h2>

      <p>
        Yang Chengfu (1883–1936) distilled Tai Chi into ten principles — your
        checklist for correct practice across all styles.
      </p>

      <ChineseTermBlock
        title="The Ten Essential Principles (十要)"
        terms={[
          { chinese: '虚灵顶劲', pinyin: 'Xū Líng Dǐng Jìn', english: '1. Lift the head to raise the spirit' },
          { chinese: '含胸拔背', pinyin: 'Hán Xiōng Bá Bèi', english: '2. Hollow the chest and raise the back' },
          { chinese: '松腰', pinyin: 'Sōng Yāo', english: '3. Relax the waist' },
          { chinese: '分虚实', pinyin: 'Fēn Xū Shí', english: '4. Distinguish empty and full' },
          { chinese: '沉肩坠肘', pinyin: 'Chén Jiān Zhuì Zhǒu', english: '5. Sink the shoulders and drop the elbows' },
          { chinese: '用意不用力', pinyin: 'Yòng Yì Bù Yòng Lì', english: '6. Use intention, not muscular force' },
          { chinese: '上下相随', pinyin: 'Shàng Xià Xiāng Suí', english: '7. Upper and lower body move together' },
          { chinese: '内外相合', pinyin: 'Nèi Wài Xiāng Hé', english: '8. Internal and external harmonize' },
          { chinese: '相连不断', pinyin: 'Xiāng Lián Bù Duàn', english: '9. Continuity without interruption' },
          { chinese: '动中求静', pinyin: 'Dòng Zhōng Qiú Jìng', english: '10. Seek stillness within movement' },
        ]}
      />

      <BodyAlignmentDiagram
        title="Alignment Checkpoints"
        points={[
          { y: 5, side: 'left', label: 'Crown lifts gently upward (#1)' },
          { y: 25, side: 'right', label: 'Chest relaxed inward, back gently rounded (#2)' },
          { y: 35, side: 'left', label: 'Shoulders sunk, elbows dropped (#5)' },
          { y: 50, side: 'right', label: 'Waist relaxed and supple (#3)' },
        ]}
        color="#4A7C6F"
      />

      <PoseIllustration
        pose="wuji"
        caption="Wuji standing — check your alignment here"
        color="#4A7C6F"
        annotations={[
          { x: 50, y: 5, tx: 75, ty: 5, label: 'Crown lifts' },
          { x: 50, y: 30, tx: 80, ty: 30, label: 'Chest hollows' },
          { x: 50, y: 50, tx: 80, ty: 50, label: 'Waist relaxes' },
          { x: 50, y: 65, tx: 80, ty: 65, label: 'Weight clear: full vs empty' },
          { x: 35, y: 25, tx: 10, ty: 25, label: 'Shoulders sink' },
        ]}
      />

      <h3>Quick Reference</h3>

      <ol>
        <li><strong>Lift the head</strong> — thread draws crown up, chin tucks slightly.</li>
        <li><strong>Hollow the chest</strong> — chest relaxes inward, sinks Qi to Dantian.</li>
        <li><strong>Relax the waist</strong> — the commander; all rotation originates here.</li>
        <li><strong>Distinguish empty/full</strong> — weight clearly on one leg at all times.</li>
        <li><strong>Sink shoulders, drop elbows</strong> — shoulders down, elbows point to ground.</li>
        <li><strong>Use intention, not force</strong> — mind leads Qi, Qi leads body.</li>
        <li><strong>Upper/lower move together</strong> — waist connects hands and feet.</li>
        <li><strong>Internal/external harmonize</strong> — mind, Qi, body act as one.</li>
        <li><strong>Continuity</strong> — the form flows like a river, no dead spots.</li>
        <li><strong>Stillness in movement</strong> — body moves, mind stays calm.</li>
      </ol>

      <TipBlock variant="tip" title="Practice Gradually">
        Start with #1 and #3. Layer in the others over weeks.
      </TipBlock>
    </SectionLayout>
  )
}
