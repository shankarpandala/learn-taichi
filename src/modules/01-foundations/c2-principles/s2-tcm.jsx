import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2Tcm() {
  return (
    <SectionLayout>
      <h2>Tai Chi and Traditional Chinese Medicine</h2>

      <p>
        Tai Chi and TCM share the same roots: Qi, meridians, and organ theory.
        Arm spirals stimulate the six hand meridians; weight shifts and stepping
        engage the six foot meridians. Over 500 clinical trials validate many
        traditional health claims.
      </p>

      <ChineseTermBlock
        title="Key TCM Concepts"
        terms={[
          { chinese: '经络', pinyin: 'Jīngluò', english: 'Meridians — energy channels in the body' },
          { chinese: '气血', pinyin: 'Qì Xuè', english: 'Qi and Blood — the two vital substances' },
          { chinese: '脏腑', pinyin: 'Zàng Fǔ', english: 'Organ systems (Yin and Yang organs)' },
          { chinese: '任脉', pinyin: 'Rèn Mài', english: 'Conception Vessel — front midline' },
          { chinese: '督脉', pinyin: 'Dū Mài', english: 'Governing Vessel — spine and over head' },
        ]}
      />

      <TipBlock variant="note" title="The Tongue Bridge">
        Rest the tongue tip on the ridge behind your upper front teeth during
        practice. This connects the Ren and Du meridians (小周天).
      </TipBlock>

      <h3>Evidence-Based Benefits</h3>

      <ul>
        <li><strong>Falls</strong> — reduces risk 20–45% in older adults (CDC-recommended).</li>
        <li><strong>Arthritis</strong> — less pain, better range of motion (Arthritis Foundation-endorsed).</li>
        <li><strong>Parkinson's</strong> — improves balance, gait, and slows motor decline.</li>
        <li><strong>COPD</strong> — improves lung capacity; as effective as pulmonary rehab.</li>
        <li><strong>Cognition</strong> — enhances executive function and working memory.</li>
        <li><strong>Mental health</strong> — reduces depression, anxiety, and stress.</li>
        <li><strong>Cardiovascular</strong> — lowers blood pressure and resting heart rate.</li>
      </ul>

      <TipBlock variant="tip" title="Effective Dose">
        30 min, 3x/week for 8–12 weeks. Daily 15-minute sessions
        outperform a single weekly hour.
      </TipBlock>

      <TipBlock variant="safety" title="Health Disclaimer">
        Tai Chi is generally safe for all ages but is not a substitute
        for medical care. Consult your physician if you have a serious
        condition. Never push through sharp pain.
      </TipBlock>
    </SectionLayout>
  )
}
