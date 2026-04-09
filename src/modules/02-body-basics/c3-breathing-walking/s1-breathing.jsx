import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseCard from '../../../components/content/PoseCard.jsx'

export default function Breathing() {
  return (
    <SectionLayout>
      <h2>Breathing in Tai Chi: The Bridge Between Body and Mind</h2>

      <p>
        Breath is the invisible thread that connects every Tai Chi movement. Unlike
        vigorous exercise where breathing is forced and heavy, Tai Chi cultivates
        slow, deep, natural breathing that calms the nervous system, oxygenates the
        body thoroughly, and provides the rhythm that guides every rising and sinking
        motion. Proper breathing transforms Tai Chi from gentle exercise into a
        profound mind-body practice.
      </p>

      <ChineseTermBlock
        title="Breathing Terminology"
        terms={[
          { chinese: '腹式呼吸', pinyin: 'Fù Shì Hūxī', english: 'Abdominal breathing' },
          { chinese: '吸', pinyin: 'Xī', english: 'Inhale' },
          { chinese: '呼', pinyin: 'Hū', english: 'Exhale' },
          { chinese: '丹田', pinyin: 'Dān Tián', english: 'Energy center (lower abdomen)' },
          { chinese: '逆腹式呼吸', pinyin: 'Nì Fù Shì Hūxī', english: 'Reverse abdominal breathing' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Tai Chi Breathing Techniques" />

      <h3>Abdominal Breathing: The Foundation</h3>

      <p>
        Abdominal breathing (腹式呼吸) is the primary breathing method in Tai Chi.
        Unlike shallow chest breathing that most people default to in daily life,
        abdominal breathing engages the diaphragm fully, drawing air deep into the
        lungs while the belly expands outward naturally.
      </p>

      <PoseCard
        chinese="腹式呼吸"
        pinyin="Fù Shì Hūxī"
        english="Abdominal Breathing"
        description="Place one hand on your chest and one on your lower abdomen, just below the navel. As you inhale through the nose, the lower hand should rise as the belly expands. The upper hand on the chest should remain relatively still. As you exhale through the nose, the belly draws gently inward. Each breath should be slow, smooth, quiet, and continuous."
      />

      <h3>How to Practice</h3>

      <ol>
        <li>Stand in Wuji posture or sit comfortably with an upright spine.</li>
        <li>Close your eyes and bring your attention to your lower abdomen.</li>
        <li>Inhale slowly through the nose, allowing the belly to expand naturally for a count of four.</li>
        <li>Pause briefly at the top of the inhale without holding tension.</li>
        <li>Exhale slowly through the nose, letting the belly contract gently for a count of six.</li>
        <li>Pause briefly at the bottom of the exhale before beginning the next breath.</li>
        <li>Repeat for 5 to 10 minutes, maintaining a calm and steady rhythm.</li>
      </ol>

      <TipBlock variant="tip" title="Always Breathe Through the Nose">
        In Tai Chi, both inhale and exhale pass through the nose. Nose breathing
        warms and filters the air, activates the parasympathetic nervous system,
        and produces nitric oxide that improves oxygen absorption. Keep the mouth
        gently closed with the tongue resting lightly on the roof of the mouth,
        just behind the upper teeth.
      </TipBlock>

      <h3>Coordinating Breath with Movement</h3>

      <p>
        One of the most important principles in Tai Chi is synchronizing your breath
        with your movements. The general rule is straightforward:
      </p>

      <ul>
        <li><strong>Inhale</strong> when rising, opening, drawing inward, or storing energy.</li>
        <li><strong>Exhale</strong> when sinking, closing, extending outward, or releasing energy.</li>
        <li><strong>Inhale</strong> when pulling or retreating.</li>
        <li><strong>Exhale</strong> when pushing or advancing.</li>
      </ul>

      <TipBlock variant="note" title="Natural Breathing First">
        As a beginner, do not force the coordination between breath and movement.
        Simply breathe naturally and let the synchronization develop organically
        over time. Forcing the breath to match movements often creates tension and
        stiffness — the opposite of what Tai Chi cultivates. Trust that with
        consistent practice, breath and movement will naturally begin to harmonize.
      </TipBlock>

      <h3>Advanced: Reverse Abdominal Breathing</h3>

      <p>
        Once you have thoroughly mastered natural abdominal breathing, you may
        encounter reverse abdominal breathing (逆腹式呼吸) in more advanced training.
        In this method, the pattern is inverted: the abdomen draws inward on the
        inhale and expands outward on the exhale. This creates internal pressure
        changes that are used in martial applications and advanced Qigong practices.
      </p>

      <TipBlock variant="warning" title="Do Not Rush to Advanced Methods">
        Reverse abdominal breathing should only be practiced under the guidance of
        a qualified teacher and only after natural abdominal breathing has become
        completely effortless. Practicing it prematurely can create tension, dizziness,
        and counterproductive habits. Most practitioners need at least one to two
        years of regular abdominal breathing practice before exploring the reverse
        method.
      </TipBlock>

      <blockquote>
        "The breath should be fine, long, calm, and slow — like a silk thread being
        drawn from a cocoon, continuous and unbroken." — Traditional Tai Chi instruction
      </blockquote>

      <p>
        Remember that breathing in Tai Chi is never forced, never strained, and never
        held rigidly. It should always feel comfortable and natural. With patience and
        daily practice, your breath will deepen, lengthen, and become the quiet engine
        that powers your entire Tai Chi journey.
      </p>
    </SectionLayout>
  )
}
