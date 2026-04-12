import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S2Philosophy() {
  return (
    <SectionLayout>
      <h2>The Philosophical Roots of Tai Chi</h2>

      <p>
        Every Tai Chi movement reflects Daoist principles. Understanding
        them transforms practice from exercise into cultivation.
      </p>

      <h3>Wuji to Taiji</h3>

      <p>
        Standing still at the start of the form, you embody <strong>Wuji</strong> (无极)
        — primordial stillness. As your arms rise, stillness gives birth to motion:
        Wuji becomes <strong>Taiji</strong> (太极).
      </p>

      <MovementSequence
        title="Wuji → Taiji"
        steps={[
          { pose: 'wuji', label: 'Wuji (Stillness)', note: 'Feet together, arms at sides, mind calm' },
          { pose: 'embrace', label: 'Taiji (Movement)', note: 'Polarity emerges — weight shifts, arms rise' },
        ]}
        color="#4A7C6F"
      />

      <h3>Yin and Yang in Practice</h3>

      <p>Opposites alternate constantly in every movement:</p>

      <ul>
        <li><strong>Full and empty</strong> — weight clearly on one leg, the other light.</li>
        <li><strong>Open and close</strong> — the body expands outward, then gathers inward.</li>
        <li><strong>Rise and sink</strong> — upward energy through the crown, downward root through the feet.</li>
      </ul>

      <PoseIllustration
        pose="bow"
        pose2="empty"
        label="Full (Shi)"
        label2="Empty (Xu)"
        caption="Weight distinction: one leg full and rooted, the other empty and light"
        color="#4A7C6F"
      />

      <ChineseTermBlock
        title="Core Philosophical Concepts"
        terms={[
          { chinese: '道', pinyin: 'Dào', english: 'The Way — the ultimate source and principle of reality' },
          { chinese: '无极', pinyin: 'Wújí', english: 'Without Ridgepole — primordial emptiness before polarity' },
          { chinese: '太极', pinyin: 'Tàijí', english: 'Supreme Ultimate — the emergence of polarity from stillness' },
          { chinese: '阴阳', pinyin: 'Yīn Yáng', english: 'Yin and Yang — complementary opposites (soft/hard, yielding/active)' },
          { chinese: '气', pinyin: 'Qì', english: 'Vital energy — the life force flowing through all living things' },
          { chinese: '丹田', pinyin: 'Dāntián', english: 'Elixir Field — energy center below the navel' },
          { chinese: '五行', pinyin: 'Wǔ Xíng', english: 'Five Elements — Wood, Fire, Earth, Metal, Water' },
        ]}
      />

      <TipBlock variant="note" title="Philosophy as Practice">
        You don't need to master these concepts before moving. For now:
        Tai Chi is a dance of opposites, guided by balance, not force.
      </TipBlock>

      <blockquote>
        "The Tao that can be told is not the eternal Tao. The name that can be
        named is not the eternal name." — Laozi, <em>Dao De Jing</em>,
        Chapter 1
      </blockquote>
    </SectionLayout>
  )
}
