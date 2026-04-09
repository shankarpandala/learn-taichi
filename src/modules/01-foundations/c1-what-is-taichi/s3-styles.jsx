import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S3Styles() {
  return (
    <SectionLayout>
      <h2>The Major Styles of Tai Chi</h2>

      <p>
        Over the centuries, Tai Chi Chuan has branched into several distinct
        family styles, each developed by a master who adapted the art to
        emphasize different qualities. While all styles share the same
        underlying principles — relaxation, continuity, rootedness, and the
        interplay of Yin and Yang — they differ significantly in tempo,
        frame size, and expression. Understanding these differences helps you
        appreciate where the 24-form sits in the broader Tai Chi landscape and
        may guide your exploration after completing this course.
      </p>

      <ChineseTermBlock
        title="The Four Major Tai Chi Styles"
        terms={[
          { chinese: '陈式太极拳', pinyin: 'Chén Shì Tàijí Quán', english: 'Chen Style — the oldest style, featuring silk-reeling and explosive power' },
          { chinese: '杨式太极拳', pinyin: 'Yáng Shì Tàijí Quán', english: 'Yang Style — the most popular style, known for slow, expansive movements' },
          { chinese: '吴式太极拳', pinyin: 'Wú Shì Tàijí Quán', english: 'Wu Style — compact frame with a distinctive forward lean' },
          { chinese: '孙式太极拳', pinyin: 'Sūn Shì Tàijí Quán', english: 'Sun Style — highest stance, agile stepping, influenced by Bagua and Xingyi' },
        ]}
      />

      <h3>Chen Style (陈式)</h3>

      <p>
        As the original style created by Chen Wangting in the 17th century,
        Chen-style Tai Chi retains the most overtly martial character. Its
        hallmark is <strong>silk-reeling energy</strong> (缠丝劲, chánsī jìn)
        — spiraling movements that wind through the entire body like thread
        being drawn from a cocoon. Chen style alternates between slow, flowing
        sequences and sudden explosive releases of power called{' '}
        <strong>fajin</strong> (发劲). Practitioners often stamp their feet
        and issue audible exhalations during these bursts. The stances are low,
        demanding considerable leg strength and flexibility.
      </p>

      <h3>Yang Style (杨式)</h3>

      <p>
        Founded by Yang Luchan and refined by his grandson{' '}
        <strong>Yang Chengfu</strong> (杨澄甫, 1883–1936), Yang style is the
        most widely practiced Tai Chi style in the world. Yang Chengfu removed
        most of the explosive movements and standardized the form into the
        slow, even-paced, large-frame practice recognized today. The movements
        are expansive, upright, and flowing, performed at a uniform tempo
        without the fast-slow contrasts of Chen style. The{' '}
        <strong>Simplified 24-Form</strong> taught in this course is derived
        primarily from Yang style.
      </p>

      <TipBlock variant="tip" title="Why We Start with Yang">
        Yang style's even tempo and upright posture make it the most forgiving
        style for beginners. The slow, uniform pace allows you to focus on
        alignment, breathing, and weight transfer without the added complexity
        of explosive power or very low stances.
      </TipBlock>

      <h3>Wu Style (吴式)</h3>

      <p>
        Developed by <strong>Wu Quanyou</strong> (吴全佑, 1834–1902) and
        refined by his son <strong>Wu Jianquan</strong> (吴鉴泉, 1870–1942),
        Wu style is characterized by its <strong>compact frame</strong> and a
        distinctive forward lean of the torso. Rather than keeping the spine
        perfectly vertical as in Yang style, Wu practitioners incline the body
        forward or backward as a single integrated unit, never breaking at the
        waist. This creates unique angles for deflection and redirection. Wu
        style is the second most popular style worldwide and is especially
        valued for its subtle, internalized approach to push hands.
      </p>

      <h3>Sun Style (孙式)</h3>

      <p>
        The youngest of the four major styles, Sun style was created by{' '}
        <strong>Sun Lutang</strong> (孙禄堂, 1860–1933), who was already a
        master of both Xingyi Quan (形意拳) and Bagua Zhang (八卦掌) before
        studying Tai Chi under Hao Weizhen. Sun style reflects these
        influences: it features <strong>agile, nimble footwork</strong>{' '}
        borrowed from Bagua, with a follow-step pattern where the rear foot
        always follows the front foot. The stances are the highest of any major
        style, making it especially accessible for older practitioners or those
        with knee concerns. Movements are lively and compact, with frequent
        opening and closing of the hands.
      </p>

      <TipBlock variant="note" title="Beyond the Big Four">
        Several other Tai Chi lineages exist, including Hao (Wu/Hao) style,
        Zhaobao style, and various modern competition forms standardized by the
        Chinese Wushu Association. Each preserves distinct training methods and
        insights. After building a solid foundation with the 24-form, exploring
        these traditions can greatly enrich your understanding.
      </TipBlock>

      <h3>Style Comparison at a Glance</h3>

      <p>
        The following summary highlights the key characteristics that
        distinguish each style. Remember that these are generalizations — within
        every style, individual teachers may emphasize different qualities.
      </p>

      <ul>
        <li>
          <strong>Chen:</strong> Low stances, silk-reeling spirals, explosive
          fajin, fast-slow tempo changes. Best for those interested in martial
          application and athletic challenge.
        </li>
        <li>
          <strong>Yang:</strong> Medium-to-large frame, slow and even tempo,
          upright posture, gentle and expansive. Best for general health,
          relaxation, and the broadest range of practitioners.
        </li>
        <li>
          <strong>Wu:</strong> Compact frame, forward-lean alignment, subtle
          internal mechanics, refined push-hands skill. Best for those drawn to
          precision and the internal dimensions of the art.
        </li>
        <li>
          <strong>Sun:</strong> High stances, agile follow-stepping, lively
          rhythm, open-close hand movements. Best for older adults, those with
          joint limitations, or practitioners of other internal arts.
        </li>
      </ul>

      <TipBlock variant="safety" title="Choosing a Style for Your Body">
        If you have knee issues, avoid starting with Chen style's low stances.
        Sun style and Yang style performed at a higher stance are typically the
        most joint-friendly options. Always consult your healthcare provider
        before beginning any new exercise program.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Tai Chi Styles Overview"
      />

      <blockquote>
        "All styles drink from the same well. The water is the same — only the
        cups differ." — Traditional saying
      </blockquote>
    </SectionLayout>
  )
}
