import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function PlayingTheLute() {
  return (
    <SectionLayout>
      <h2>Movement 5: Playing the Lute</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '手挥琵琶', pinyin: 'Shǒu Huī Pí Pa', english: 'Playing the Lute (Pipa)' },
          { chinese: '琵琶', pinyin: 'Pí Pa', english: 'Chinese lute (pear-shaped stringed instrument)' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Shou Hui Pi Pa is a compact, elegant posture that transitions between Brush Knee
        and the next sequence. The hands frame an imaginary lute — one held high near the
        face, the other at elbow height — while the body settles into an empty stance.
        This movement develops sensitivity to weight shifts and the ability to create
        clear, balanced structure with minimal effort.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '跟步', pinyin: 'Gēn Bù', english: 'Follow Step', description: 'From the last Brush Knee bow stance, bring the right foot a half-step forward, shifting weight onto it.' },
          { chinese: '虚步挥琵琶', pinyin: 'Xū Bù Huī Pí Pa', english: 'Empty Stance, Play the Lute', description: 'Lift the left foot slightly and set it down on the heel with toes raised. The left hand rises to nose height (palm facing right), and the right hand draws back to face the left elbow (palm facing left).' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>The weight is almost entirely on the back (right) leg — the left heel barely touches the ground.</li>
        <li>The two hands face each other as if cradling a lute between them.</li>
        <li>Keep the shoulders relaxed and both elbows slightly sunk downward.</li>
        <li>The body faces forward with a slight angle — not rigidly squared to the front.</li>
        <li>This is a moment of stillness between active sequences. Embrace the pause.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Playing the Lute" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Hands Too Far Apart">
        The lute shape requires the hands to relate to each other. If they drift too far
        apart, the posture loses its structure. Imagine you are actually holding a round
        instrument between your palms.
      </TipBlock>
      <TipBlock variant="warning" title="Rushing Through the Posture">
        Because Playing the Lute is a transitional movement, many students hurry past it.
        Give it the same attention as any other posture. Pause briefly in the final
        position and check your alignment.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Feel the Connection Between Hands">
        Imagine a soft, elastic cord connecting your two palms. As one moves, the other
        responds. This develops the internal connection that distinguishes Tai Chi from
        mere choreography.
      </TipBlock>
      <TipBlock variant="tip" title="Use It as a Balance Check">
        Playing the Lute is an excellent posture for testing your balance. Hold the empty
        stance for 10 seconds. If you sway or need to put weight on the front foot, your
        root needs more development.
      </TipBlock>
      <TipBlock variant="note" title="Martial Application">
        In application, this posture intercepts an incoming arm with the left hand while
        the right hand controls the opponent's elbow. Understanding the martial meaning
        helps you find the correct structural alignment.
      </TipBlock>
    </SectionLayout>
  )
}
