import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2Philosophy() {
  return (
    <SectionLayout>
      <h2>The Philosophical Roots of Tai Chi</h2>

      <p>
        Tai Chi is far more than a physical exercise — it is a living expression
        of some of the oldest and most profound ideas in Chinese philosophy.
        Understanding these concepts will transform your practice from mere
        movement into a genuine cultivation of body, mind, and spirit. Every
        posture, every transition, and every breath in Tai Chi reflects the
        principles described below.
      </p>

      <h3>From Nothingness to Movement: Wuji, Taiji, and the Dao</h3>

      <p>
        In Daoist cosmology, the universe begins with <strong>Dao</strong>{' '}
        (道) — the indescribable, all-encompassing source of reality. The Dao
        gives rise to <strong>Wuji</strong> (无极), the state of primordial
        emptiness, a boundless stillness before differentiation. From Wuji
        emerges <strong>Taiji</strong> (太极), the "Supreme Ultimate," the
        first stirring of polarity. Taiji then divides into{' '}
        <strong>Yin and Yang</strong> (阴阳), the complementary opposites
        whose ceaseless interplay generates all phenomena in the universe.
      </p>

      <p>
        When you stand in the opening posture of the Tai Chi form — feet
        together, arms at your sides, mind calm — you are embodying Wuji. As
        your weight shifts and your arms begin to rise, you transition into
        Taiji: stillness gives birth to motion, emptiness gives birth to form.
        This is not metaphor; it is the fundamental structure of every Tai Chi
        practice session.
      </p>

      <ChineseTermBlock
        title="Core Philosophical Concepts"
        terms={[
          { chinese: '道', pinyin: 'Dào', english: 'The Way — the ultimate source and principle of reality' },
          { chinese: '无极', pinyin: 'Wújí', english: 'Without Ridgepole — primordial emptiness, the state before polarity' },
          { chinese: '太极', pinyin: 'Tàijí', english: 'Supreme Ultimate — the emergence of polarity from stillness' },
          { chinese: '阴阳', pinyin: 'Yīn Yáng', english: 'Yin and Yang — complementary opposites (dark/light, soft/hard, yielding/active)' },
          { chinese: '气', pinyin: 'Qì', english: 'Vital energy — the life force that flows through all living things' },
          { chinese: '丹田', pinyin: 'Dāntián', english: 'Elixir Field — the energy center located below the navel' },
          { chinese: '五行', pinyin: 'Wǔ Xíng', english: 'Five Elements — Wood, Fire, Earth, Metal, Water' },
        ]}
      />

      <h3>Yin and Yang in Practice</h3>

      <p>
        The Yin-Yang symbol (太极图, Tàijí Tú) is not just a logo for Tai Chi
        — it is a map of every movement you will learn. In Tai Chi practice,
        Yin and Yang manifest in countless pairs of opposites:
      </p>

      <ul>
        <li><strong>Full and empty</strong> — weight shifts between legs so that one is always "full" (weighted) and one "empty" (unweighted).</li>
        <li><strong>Open and close</strong> — the body expands outward (Peng) and gathers inward (Lu) in rhythmic alternation.</li>
        <li><strong>Rise and sink</strong> — upward energy through the crown of the head, downward rootedness through the soles of the feet.</li>
        <li><strong>Hard and soft</strong> — yielding to incoming force, then redirecting it with structure.</li>
        <li><strong>Inhale and exhale</strong> — breathing coordinates with the opening and closing of movements.</li>
      </ul>

      <TipBlock variant="tip" title="Feeling Yin and Yang">
        In your very first practice session, try this: stand with your weight
        evenly distributed on both feet. Slowly shift all your weight to your
        right foot. Notice how the right leg becomes full, heavy, and rooted
        while the left leg becomes empty and light. This simple shift is your
        first direct experience of Yin and Yang in the body.
      </TipBlock>

      <h3>Qi and the Dantian</h3>

      <p>
        <strong>Qi</strong> (气) is the concept of vital energy that permeates
        all living things. In Tai Chi, we cultivate Qi through coordinated
        movement, breathing, and mental intention. The primary reservoir of Qi
        in the body is the <strong>lower Dantian</strong> (下丹田), located
        approximately three finger-widths below the navel and inward toward the
        center of the body. Tai Chi practitioners learn to initiate all movement
        from this center, creating an integrated, whole-body power that is both
        relaxed and structurally strong.
      </p>

      <h3>Wu Xing: The Five Elements</h3>

      <p>
        The <strong>Five Elements</strong> (五行, Wǔ Xíng) — Wood, Fire, Earth,
        Metal, and Water — represent five phases of transformation in nature.
        In Tai Chi, they correspond to five directional movements: advancing
        (Metal), retreating (Wood), looking left (Water), gazing right (Fire),
        and central equilibrium (Earth). These five directions, combined with
        the eight basic energies (八门, Bā Mén), form the{' '}
        <strong>Thirteen Postures</strong> (十三势) that are the foundation of
        all Tai Chi movement.
      </p>

      <ol>
        <li><strong>Metal (金, Jīn)</strong> — Advancing forward with decisive energy</li>
        <li><strong>Wood (木, Mù)</strong> — Retreating, yielding, and regrouping</li>
        <li><strong>Water (水, Shuǐ)</strong> — Stepping left, flowing around obstacles</li>
        <li><strong>Fire (火, Huǒ)</strong> — Stepping right, expanding outward</li>
        <li><strong>Earth (土, Tǔ)</strong> — Holding the center, stable equilibrium</li>
      </ol>

      <TipBlock variant="note" title="Philosophy as Practice">
        You do not need to master Chinese philosophy before you start moving.
        These concepts will deepen naturally as your practice matures. For now,
        simply hold the idea that Tai Chi is a dance of opposites — and that
        balance, not force, is the guiding principle.
      </TipBlock>

      <VideoEmbed
        videoId="SFr2tDnmcoo"
        title="Understanding Yin Yang Philosophy"
      />

      <blockquote>
        "The Tao that can be told is not the eternal Tao. The name that can be
        named is not the eternal name." — Laozi, <em>Dao De Jing</em>,
        Chapter 1
      </blockquote>
    </SectionLayout>
  )
}
