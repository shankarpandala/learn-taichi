import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseCard from '../../../components/content/PoseCard.jsx'

export default function ZhanZhuang() {
  return (
    <SectionLayout>
      <h2>Zhan Zhuang: Standing Like a Tree</h2>

      <p>
        <strong>Zhan Zhuang</strong> (站桩, "standing stake") is the foundational
        standing meditation of Tai Chi and many internal martial arts. Often
        described as "standing like a tree," this deceptively simple practice
        develops integrated whole-body strength, deep rooting, and refined body
        awareness. Practitioners of all levels return to Zhan Zhuang throughout
        their journey -- it is both the first exercise you learn and one you
        never outgrow.
      </p>

      <ChineseTermBlock
        title="Key Vocabulary"
        terms={[
          { chinese: '站桩', pinyin: 'Zhan Zhuang', english: 'Standing Stake / Standing Meditation' },
          { chinese: '抱球', pinyin: 'Bao Qiu', english: 'Embracing the Ball' },
          { chinese: '松', pinyin: 'Song', english: 'Relax / Release / Let Go' },
          { chinese: '根', pinyin: 'Gen', english: 'Root' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Standing Meditation Practice" />

      <h3>The Basic Posture</h3>

      <PoseCard
        chinese="站桩"
        pinyin="Zhan Zhuang"
        english="Standing Stake Posture"
        description="Stand with feet shoulder-width apart, toes pointing forward or slightly outward. Bend the knees gently so they track over the toes. Raise both arms in front of the chest as if embracing a large tree trunk, fingers spread softly with palms facing inward. Relax the shoulders down and let the elbows sink. The crown of the head lifts gently upward while the tailbone drops."
      />

      <h3>Step-by-Step Setup</h3>

      <ol>
        <li>Stand with feet parallel, shoulder-width apart. Feel the floor with the entire sole of each foot.</li>
        <li>Soften the knees, letting them bend just enough that you could not lock them straight.</li>
        <li>Tuck the tailbone slightly, as if sitting on the edge of a tall stool.</li>
        <li>Let the shoulders drop completely. Imagine heavy weights hanging from your elbows.</li>
        <li>Raise the arms to chest height, rounding them as though embracing a large tree or ball.</li>
        <li>Relax the fingers -- they should be gently spread, alive but not rigid.</li>
        <li>Soften the gaze and breathe naturally through the nose.</li>
      </ol>

      <TipBlock variant="tip" title="Start Small, Grow Steadily">
        <p>
          Begin with just <strong>2 minutes</strong> of standing and add roughly
          1 minute per week. Rushing to longer durations often leads to excessive
          tension. Consistent short sessions are far more valuable than
          occasional marathon stands. Over several months you will comfortably
          reach 10 minutes and beyond.
        </p>
      </TipBlock>

      <h3>Benefits of Regular Practice</h3>

      <ul>
        <li>
          <strong>Integrated strength (Zheng Ti Jin):</strong> The body learns to
          connect as a single unit rather than relying on isolated muscles.
        </li>
        <li>
          <strong>Rooting:</strong> You develop a tangible sense of connection to
          the ground, making your stances stable and your movements grounded.
        </li>
        <li>
          <strong>Body awareness:</strong> Standing still exposes habitual tension
          patterns. Over time you learn to release them and stand with effortless
          alignment.
        </li>
        <li>
          <strong>Calm mind:</strong> The simplicity of the practice naturally
          quiets mental chatter, building a meditative foundation for all Tai Chi
          movement.
        </li>
        <li>
          <strong>Endurance:</strong> Your legs, back, and postural muscles gain
          quiet endurance that directly supports longer form practice.
        </li>
      </ul>

      <TipBlock variant="note" title="What to Do with Your Mind">
        <p>
          While standing, let your attention rest gently on the body. Notice the
          breath, the weight in the feet, the space between the arms. When the
          mind wanders, simply return your attention without judgment. This mental
          aspect is what transforms a physical exercise into a meditation.
        </p>
      </TipBlock>

      <h3>Common Sensations</h3>

      <p>
        During and after practice you may notice warmth, tingling, gentle
        shaking, or a feeling of fullness in the hands and arms. These are
        normal signs that circulation is improving and the body is releasing
        tension. If you feel sharp pain in the knees or lower back, check your
        alignment and reduce the depth of your knee bend.
      </p>

      <blockquote>
        "Stand like a tree: rooted below, open above, alive in every fiber."
      </blockquote>
    </SectionLayout>
  )
}
