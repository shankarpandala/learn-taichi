import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S2WildHorse() {
  return (
    <SectionLayout>
      <h2>Movement 2: Part Wild Horse's Mane (Ye Ma Fen Zong)</h2>

      <p>
        Part Wild Horse's Mane is the first traveling movement in the 24-form.
        It teaches you to coordinate upper and lower body while stepping forward
        into a bow stance. The name evokes the image of a galloping horse with
        its mane parting in the wind — one hand rises diagonally while the other
        presses down, creating an expansive, spiraling energy. This movement is
        performed three times, alternating left and right.
      </p>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '野马分鬃', pinyin: 'Yě Mǎ Fēn Zōng', english: 'Part Wild Horse\'s Mane' },
          { chinese: '弓步', pinyin: 'Gōng Bù', english: 'Bow Stance (front knee bent, back leg straight)' },
          { chinese: '抱球', pinyin: 'Bào Qiú', english: 'Hold Ball — transitional hand position' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Part Wild Horse's Mane" />

      <h3>Movement Description</h3>

      <p>
        From the closing position of the Commencing Form, shift your weight to
        the right foot and turn the waist slightly right. Bring both hands into
        the <strong>"hold ball"</strong> position — right hand on top, left hand
        below, as if cradling a large beach ball in front of the right hip. Step
        forward with the left foot into a bow stance while the left arm rises
        diagonally to shoulder height (palm up) and the right hand presses down
        beside the right hip (palm down). The movement is then repeated to the
        right side and once more to the left, for three repetitions total.
      </p>

      <h3>Key Points</h3>

      <ul>
        <li><strong>Step first, then separate the hands:</strong> The foot lands heel-first, and only as you shift weight forward do the hands part. This ensures coordination between upper and lower body.</li>
        <li><strong>Bow stance alignment:</strong> The front knee should track over the toes without extending past them. The back leg is straight but not locked, with the rear foot turned out 45 degrees.</li>
        <li><strong>Waist drives the arms:</strong> The separation of the hands comes from waist rotation, not from muscular effort in the arms. Let the torso turn and the arms will follow naturally.</li>
        <li><strong>Rising hand stays relaxed:</strong> The upper arm should feel as though it is floating upward on a wave, palm face-up, fingers pointing forward.</li>
      </ul>

      <h3>Common Mistakes</h3>

      <ul>
        <li><strong>Leaning forward:</strong> The torso must remain upright throughout the bow stance. Leaning forward shifts your center of gravity ahead of your base and compromises balance.</li>
        <li><strong>Narrow stance:</strong> Many beginners step directly in front of the rear foot, creating a tightrope stance. Keep a shoulder-width gap between the feet for stability.</li>
        <li><strong>Arms moving independently:</strong> If the hands separate before the weight shifts, the movement loses its integrated, whole-body quality. Synchronize everything through the waist.</li>
        <li><strong>Forgetting the hold-ball transition:</strong> Each repetition should pass through the "hold ball" position. Skipping it makes the movement feel choppy and disconnected.</li>
      </ul>

      <TipBlock variant="tip" title="The Hold-Ball Feeling">
        <p>
          When forming the "hold ball" position, imagine you can feel gentle
          resistance between your palms — as if there is a real ball of energy
          between them. Maintaining this sensation helps keep your arms rounded
          and your transitions smooth.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        <p>
          Practice stepping forward into bow stance without the arm movements
          first. Once you feel stable and balanced in the stance, add the hand
          separation. Finally, combine stepping and hand movements into one
          continuous flow. Repeat each side ten times.
        </p>
      </TipBlock>

      <blockquote>
        "The horse runs forward with unstoppable momentum, yet its mane flows
        softly in the wind. Power and gentleness are not opposites."
      </blockquote>
    </SectionLayout>
  )
}
