import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1Origins() {
  return (
    <SectionLayout>
      <h2>The Origins of Tai Chi Chuan</h2>

      <p>
        Tai Chi Chuan (太极拳), often shortened to Tai Chi, is one of the most
        widely practiced movement arts in the world today. Its roots stretch back
        over four centuries to a small village in Henan Province, China, where a
        retired military officer synthesized centuries of martial knowledge,
        Daoist philosophy, and traditional Chinese medicine into a single,
        coherent system of combat and self-cultivation.
      </p>

      <h3>Chen Village: The Birthplace</h3>

      <p>
        The story begins in Chenjiagou (陈家沟), or Chen Village, nestled in
        Wen County, Henan Province. <strong>Chen Wangting</strong> (陈王廷,
        c. 1580–1660), a garrison commander at the end of the Ming Dynasty,
        retired to his ancestral village after the dynasty's collapse. Drawing
        on his battlefield experience, the classical military text{' '}
        <em>Ji Xiao Xin Shu</em> by General Qi Jiguang, Daoist breathing
        practices (导引, dǎoyǐn), and the theory of meridian circulation from
        traditional Chinese medicine, Chen Wangting created several routines of
        boxing that would become the foundation of all Tai Chi styles practiced
        today.
      </p>

      <p>
        Chen-style Tai Chi remained a closely guarded family art for roughly
        six generations. It was not until the early 19th century that{' '}
        <strong>Yang Luchan</strong> (杨露禅, 1799–1872) — an outsider who
        studied under Chen Changxing — brought the art to Beijing and began
        teaching it publicly. Yang's adaptations softened some of the more
        explosive movements, giving rise to the Yang style and opening Tai Chi
        to the wider world.
      </p>

      <ChineseTermBlock
        title="Key Historical Figures"
        terms={[
          { chinese: '陈王廷', pinyin: 'Chén Wángtíng', english: 'Chen Wangting — creator of Chen-style Tai Chi' },
          { chinese: '杨露禅', pinyin: 'Yáng Lùchán', english: 'Yang Luchan — founder of Yang-style Tai Chi' },
          { chinese: '陈家沟', pinyin: 'Chénjiāgōu', english: 'Chen Village — birthplace of Tai Chi' },
        ]}
      />

      <h3>The 1956 Simplification: Birth of the 24-Form</h3>

      <p>
        By the mid-20th century, Tai Chi had branched into numerous family
        styles, each with long and complex routines that could take years to
        learn. In <strong>1956</strong>, the Chinese National Sports Commission
        assembled a committee of martial arts experts to create a standardized,
        accessible form that could be taught nationwide as a public health
        exercise. The result was the <strong>Simplified 24-Form</strong>{' '}
        (简化二十四式太极拳), derived primarily from Yang-style Tai Chi.
      </p>

      <p>
        The 24-form distilled the essential postures and principles of
        traditional Yang-style into a routine that takes roughly five to eight
        minutes to perform. It removed repetitions, reduced the number of
        movements, and standardized the sequence so that it could be taught
        consistently across schools, parks, and community centers. Today, it
        remains the most widely practiced Tai Chi form on the planet, and it
        is the form we will learn in this course.
      </p>

      <TipBlock variant="note" title="Why the 24-Form?">
        The 24-form is universally recommended as the best starting point for
        beginners. It teaches all the core movement principles of Tai Chi in a
        manageable sequence. Once you are comfortable with it, transitioning to
        the traditional 108-form Yang style or exploring other family styles
        becomes much easier.
      </TipBlock>

      <h3>Tai Chi as Martial Art, Meditation, and Health System</h3>

      <p>
        One of the most remarkable aspects of Tai Chi is that it functions
        simultaneously on three levels:
      </p>

      <ul>
        <li>
          <strong>Martial art (武术, wǔshù):</strong> Every posture in Tai Chi
          encodes a practical self-defense application — a block, a strike, a
          joint lock, or a throw. The slow practice trains sensitivity,
          structure, and timing that can be applied at full speed.
        </li>
        <li>
          <strong>Moving meditation (冥想, míngxiǎng):</strong> The slow,
          continuous movement combined with deep breathing and mental focus
          creates a meditative state. Practitioners often describe a calm
          alertness that carries into daily life.
        </li>
        <li>
          <strong>Health system (养生, yǎngshēng):</strong> Clinical research
          has documented benefits for balance, cardiovascular health, joint
          mobility, stress reduction, and cognitive function. Many hospitals
          and rehabilitation centers now prescribe Tai Chi as complementary
          therapy.
        </li>
      </ul>

      <TipBlock variant="tip" title="Your Journey Begins Here">
        As you begin learning Tai Chi, try to keep all three dimensions in
        mind. Even if your primary goal is health or relaxation, understanding
        the martial intent behind each movement will help you perform the
        postures with correct structure and purpose.
      </TipBlock>

      <VideoEmbed
        videoId="hIOHGrYCEJ4"
        title="Tai Chi for Beginners - Introduction"
      />

      <blockquote>
        "Tai Chi does not mean oriental wisdom or something exotic. It is the
        wisdom of your own senses, your own mind and body together as one
        process." — Chungliang Al Huang
      </blockquote>
    </SectionLayout>
  )
}
