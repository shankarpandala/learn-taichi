import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S3WhiteCrane() {
  return (
    <SectionLayout>
      <h2>Movement 3: White Crane Spreads Wings (Bai He Liang Chi)</h2>

      <p>
        White Crane Spreads Wings is one of the most recognizable postures in
        Tai Chi. It captures the elegant image of a crane opening its wings —
        one hand rising high beside the temple while the other sinks to rest
        near the hip. This movement teaches the critical skill of weight
        shifting and introduces the empty stance, where one foot bears almost
        no weight and touches the ground lightly.
      </p>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '白鹤亮翅', pinyin: 'Bái Hè Liàng Chì', english: 'White Crane Spreads Wings' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance — front foot touches lightly' },
          { chinese: '分', pinyin: 'Fēn', english: 'Separate / Divide' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="White Crane Spreads Wings" />

      <h3>Movement Description</h3>

      <p>
        From the final bow stance of Part Wild Horse's Mane, bring the right
        foot a half-step closer to the left foot, shifting all your weight onto
        the right leg. As the weight settles, the right hand rises past the
        face to the right temple with the palm turning outward, while the left
        hand sinks to rest beside the left hip with the palm facing down. The
        left foot adjusts forward so that only the ball of the foot touches the
        ground — this is the <strong>empty stance</strong>. The torso remains
        upright, and the gaze looks straight ahead through the space between
        the hands.
      </p>

      <h3>Key Points</h3>

      <ul>
        <li><strong>Shift weight completely:</strong> In the final posture, roughly 90% of your weight should be on the back (right) leg. If your front foot cannot be lifted easily, you have not shifted far enough.</li>
        <li><strong>Vertical spine:</strong> As the weight shifts back, resist the temptation to lean backward. The spine should remain as upright as a plumb line from crown to tailbone.</li>
        <li><strong>Shoulder stays low:</strong> The rising hand goes high, but the shoulder on that side must not hike up. Imagine the elbow is heavy even as the hand floats upward.</li>
        <li><strong>Distinct separation:</strong> The two hands should clearly express opposition — one rising, one sinking — like two ends of a seesaw.</li>
      </ul>

      <h3>Common Mistakes</h3>

      <ul>
        <li><strong>Weight stuck in the middle:</strong> Failing to fully commit the weight to the back leg leaves the posture unstable and robs it of its characteristic empty-full distinction.</li>
        <li><strong>Rising shoulder:</strong> When the right hand lifts, the right shoulder often follows. Consciously press the shoulder down even as the hand ascends.</li>
        <li><strong>Collapsing the chest:</strong> Some practitioners cave the chest inward while sinking the left hand. Keep the chest open and relaxed — concave enough to feel natural, but not hunched.</li>
        <li><strong>Front foot pressing into the floor:</strong> The left foot in the empty stance should be feather-light. If you find yourself pressing it down for balance, re-check your alignment over the right leg.</li>
      </ul>

      <TipBlock variant="tip" title="Feel the Crane's Wings">
        <p>
          Imagine a thread attached to the right wrist, gently pulling it
          upward, and another thread on the left wrist pulling it downward. The
          body is simply the axis between these two forces. This visualization
          creates effortless separation and a feeling of expansive openness.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        <p>
          Hold the final White Crane posture for 30 seconds to a minute. Focus
          on breathing naturally while maintaining perfect stillness. This static
          hold will quickly reveal any imbalances in your weight distribution or
          alignment. Practice on both sides for symmetry.
        </p>
      </TipBlock>

      <blockquote>
        "The crane stands on one leg not through effort, but through perfect
        balance. Seek the stillness within the shape."
      </blockquote>
    </SectionLayout>
  )
}
