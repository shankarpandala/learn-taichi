import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Origins() {
  return (
    <SectionLayout>
      <h2>The Origins of Tai Chi Chuan</h2>

      <p>
        <strong>Chen Wangting</strong> (c. 1580–1660), a retired military officer
        in Henan Province, fused battlefield martial arts with Daoist breathing
        and Chinese medical theory to create Tai Chi. The art remained in the
        Chen family for six generations until <strong>Yang Luchan</strong> (1799–1872)
        brought it to Beijing, softening the movements into what became Yang style.
      </p>

      <ChineseTermBlock
        title="Key Historical Figures"
        terms={[
          { chinese: '陈王廷', pinyin: 'Chén Wángtíng', english: 'Chen Wangting — creator of Chen-style Tai Chi' },
          { chinese: '杨露禅', pinyin: 'Yáng Lùchán', english: 'Yang Luchan — founder of Yang-style Tai Chi' },
          { chinese: '陈家沟', pinyin: 'Chénjiāgōu', english: 'Chen Village — birthplace of Tai Chi' },
        ]}
      />

      <p>
        In <strong>1956</strong>, China created the <strong>Simplified 24-Form</strong> —
        a distillation of Yang-style essentials into a 5–8 minute routine. It
        remains the world's most practiced form, and the one taught in this course.
      </p>

      <PoseIllustration
        pose="wuji"
        caption="Wuji — the starting posture of every Tai Chi form"
        color="#4A7C6F"
      />

      <h3>Three Dimensions of Tai Chi</h3>

      <ul>
        <li><strong>Martial art</strong> — every posture encodes a block, strike, lock, or throw.</li>
        <li><strong>Moving meditation</strong> — slow, continuous movement creates calm alertness.</li>
        <li><strong>Health system</strong> — documented benefits for balance, cardiovascular health, and stress.</li>
      </ul>

      <TipBlock variant="tip" title="Keep All Three in Mind">
        Understanding the martial intent behind each movement improves your
        posture and structure, even if health is your primary goal.
      </TipBlock>

      <blockquote>
        "Tai Chi does not mean oriental wisdom or something exotic. It is the
        wisdom of your own senses, your own mind and body together as one
        process." — Chungliang Al Huang
      </blockquote>
    </SectionLayout>
  )
}
