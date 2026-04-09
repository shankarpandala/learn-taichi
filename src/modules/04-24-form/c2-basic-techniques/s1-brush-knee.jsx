import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1BrushKnee() {
  return (
    <SectionLayout>
      <h2>Movement 4: Brush Knee and Step Forward (Lou Xi Ao Bu)</h2>

      <p>
        Brush Knee and Step Forward is one of the most frequently repeated
        movements in Yang-style Tai Chi. It combines a defensive sweeping
        action at the knee with an offensive push from the opposite hand,
        all while stepping forward into a bow stance. This movement builds
        coordination between opposite limbs and teaches the fundamental
        principle of simultaneous defense and attack.
      </p>

      <ChineseTermBlock
        title="Movement Vocabulary"
        terms={[
          { chinese: '搂膝拗步', pinyin: 'Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step' },
          { chinese: '搂', pinyin: 'Lōu', english: 'To brush / to sweep aside' },
          { chinese: '推掌', pinyin: 'Tuī Zhǎng', english: 'Push palm — the forward pressing hand' },
        ]}
      />

      <VideoEmbed videoId="mDwAf0mBPNc" title="Brush Knee and Step Forward" />

      <h3>Movement Description</h3>

      <p>
        From the White Crane posture, the right hand circles past the ear and
        pushes forward at chest height while the left hand sweeps downward
        across the left knee in a protective arc. Simultaneously, the left foot
        steps forward into a bow stance. The brushing hand finishes beside the
        hip, and the pushing hand extends forward with the palm facing out. The
        movement is then repeated on the opposite side, stepping forward with
        the right foot. Three repetitions total — left, right, left.
      </p>

      <h3>Key Points</h3>

      <ul>
        <li><strong>Opposite hand, opposite foot:</strong> The pushing hand is always on the opposite side from the stepping foot. Left foot steps, right hand pushes. This cross-body coordination is fundamental to Tai Chi.</li>
        <li><strong>The brush is a real technique:</strong> The sweeping hand beside the knee is deflecting a kick or low strike. Do not let it become a limp, decorative gesture — keep the palm active and the sweep deliberate.</li>
        <li><strong>Push from the back foot:</strong> The power of the forward push originates in the rear leg pressing into the ground, travels through the waist rotation, and expresses through the palm. The arm alone does very little.</li>
        <li><strong>Stepping heel first:</strong> As with all forward steps in the 24-form, the foot lands heel first and then rolls down to full contact as the weight shifts forward.</li>
      </ul>

      <h3>Common Mistakes</h3>

      <ul>
        <li><strong>Pushing hand too high or too low:</strong> The pushing palm should arrive at chest height, not at the face or the belly. Aim for the solar plexus level of an imaginary opponent.</li>
        <li><strong>Brush hand stops short:</strong> The sweeping hand should travel all the way past the knee to rest beside the hip. Stopping at the knee leaves the deflection incomplete.</li>
        <li><strong>Body rising during the step:</strong> The head should remain at the same height throughout. Rising up and sinking down wastes energy and breaks the smooth flow of the form.</li>
        <li><strong>Stiff wrist on the push:</strong> The pushing hand should be alive — wrist settled, fingers slightly spread, palm gently rounded. A rigid, flat hand transmits force poorly.</li>
      </ul>

      <TipBlock variant="tip" title="Martial Application">
        <p>
          Imagine an opponent throwing a low kick at your front leg. Your
          brushing hand sweeps the kick aside while your pushing hand
          simultaneously strikes their chest. Visualizing this application gives
          the movement purpose and correct timing.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Practice Drill">
        <p>
          Walk across the room doing only Brush Knee steps — left, right, left,
          right — without stopping. Focus on maintaining a consistent height and
          tempo. When you reach the wall, turn around and walk back. Ten lengths
          of a room will give you excellent repetition for this essential movement.
        </p>
      </TipBlock>

      <blockquote>
        "One hand guards the gate below while the other strikes the fortress
        above. This is the unity of yin and yang in a single gesture."
      </blockquote>
    </SectionLayout>
  )
}
