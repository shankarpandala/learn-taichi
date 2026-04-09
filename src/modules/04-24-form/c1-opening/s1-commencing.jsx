import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1Commencing() {
  return (
    <SectionLayout>
      <h2>Movement 1: Commencing Form (Qi Shi)</h2>

      <p>
        The Commencing Form is the gateway to every Tai Chi practice. Though it
        appears to be nothing more than raising and lowering the arms, this
        movement establishes the mental stillness, structural alignment, and
        breath coordination that will carry through all 24 movements. Treat it
        as a transition from ordinary activity into the meditative state of Tai
        Chi practice.
      </p>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '起势', pinyin: 'Qǐ Shì', english: 'Commencing Form / Opening Posture' },
          { chinese: '无极', pinyin: 'Wú Jí', english: 'Wuji — the state of stillness before movement' },
          { chinese: '气', pinyin: 'Qì', english: 'Vital energy / breath' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Commencing Form - Qi Shi" />

      <h3>Movement Description</h3>

      <p>
        Begin by standing in <strong>Wuji posture</strong>: feet shoulder-width
        apart, arms hanging naturally at the sides, weight evenly distributed.
        Allow the mind to settle and the breath to deepen. When you are ready,
        slowly raise both arms forward to shoulder height with the palms facing
        down, fingers relaxed. Then gently press the palms downward as you bend
        the knees slightly, sinking your weight into the ground. The arms return
        to rest at your sides as the body settles into a soft, rooted stance.
      </p>

      <h3>Key Points</h3>

      <ul>
        <li><strong>Relax the shoulders</strong> — they must not rise as the arms lift. Imagine the shoulders are heavy stones while the arms float upward like feathers.</li>
        <li><strong>Coordinate breath and movement</strong> — inhale as the arms rise, exhale as they sink. The breath leads the body.</li>
        <li><strong>Wrists stay relaxed</strong> — the hands rise as though resting on the surface of gently rising water.</li>
        <li><strong>Sink the weight</strong> — as the arms descend, feel your body root into the earth through the soles of the feet.</li>
      </ul>

      <h3>Common Mistakes</h3>

      <ul>
        <li><strong>Shrugging the shoulders:</strong> The most frequent error. Keep the shoulders dropped and the elbows slightly heavy throughout the lift.</li>
        <li><strong>Locking the knees:</strong> Both the starting Wuji stance and the final settled position require softly bent knees. Locked knees block energy flow and reduce stability.</li>
        <li><strong>Rushing:</strong> This movement sets the tempo for the entire form. If you rush the Commencing Form, everything that follows will be hurried. Take at least four to six seconds for each phase.</li>
        <li><strong>Stiff fingers:</strong> The fingers should be gently extended, not clenched or rigidly splayed. Think of holding a delicate soap bubble.</li>
      </ul>

      <TipBlock variant="tip" title="Finding Wuji Before You Begin">
        <p>
          Before you raise your arms, stand quietly for at least 10 seconds.
          Scan your body from head to toe: release the jaw, soften the chest,
          relax the belly, unlock the knees. This brief internal check transforms
          the Commencing Form from a mechanical gesture into a genuine act of
          centering.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        <p>
          Repeat the Commencing Form five to ten times on its own. Each
          repetition, try to move more slowly and with greater awareness. Notice
          how the quality of the movement changes when you give yourself
          permission to be unhurried.
        </p>
      </TipBlock>

      <blockquote>
        "Every journey of a thousand miles begins with a single breath. The
        Commencing Form is that breath."
      </blockquote>
    </SectionLayout>
  )
}
