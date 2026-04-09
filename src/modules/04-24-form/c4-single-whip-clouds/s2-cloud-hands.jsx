import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function CloudHands() {
  return (
    <SectionLayout>
      <h2>Movement 10: Cloud Hands</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '云手', pinyin: 'Yún Shǒu', english: 'Cloud Hands' },
          { chinese: '侧行步', pinyin: 'Cè Xíng Bù', english: 'Side-Stepping' },
          { chinese: '划圆', pinyin: 'Huà Yuán', english: 'Drawing Circles' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Yun Shou is one of the most meditative and flowing movements in the entire
        24-Form. The hands trace continuous vertical circles in front of the body while
        the feet perform a rhythmic side-stepping pattern. The name evokes clouds
        drifting across the sky — effortless, continuous, and without beginning or end.
        This movement develops waist flexibility, coordination, and the ability to
        maintain calm focus during repetitive motion.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '左云', pinyin: 'Zuǒ Yún', english: 'Left Cloud', description: 'Turn the waist to the left. The left hand rises to face height (palm inward) while the right hand sinks to hip level (palm down). The gaze follows the upper hand.' },
          { chinese: '侧步', pinyin: 'Cè Bù', english: 'Side Step', description: 'As the waist turns left, step the left foot to the left. Then draw the right foot in to return to shoulder-width stance.' },
          { chinese: '右云', pinyin: 'Yòu Yún', english: 'Right Cloud', description: 'Turn the waist to the right. The right hand rises to face height while the left hand sinks. The hands exchange positions in a smooth, circular path.' },
          { chinese: '重复', pinyin: 'Chóng Fù', english: 'Repeat', description: 'Continue the side-stepping cloud hand pattern three times, travelling to the left. The hands never stop moving — each circle flows into the next.' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>The waist drives everything. The hands do not move independently — they follow the waist rotation.</li>
        <li>The hand circles are vertical ovals traced in front of the body, not horizontal sweeps.</li>
        <li>Steps are small and precise. The feet move parallel to each other, maintaining consistent width.</li>
        <li>Keep the weight low throughout. The head should stay at the same height with no bobbing.</li>
        <li>The transition between left and right clouds should be seamless, like the hands of a clock.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Cloud Hands" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Bobbing Up and Down">
        When stepping to the side, many students rise and sink with each step. The head
        and torso should glide at a constant height. Bend the knees slightly more and
        focus on smooth, level transitions.
      </TipBlock>
      <TipBlock variant="warning" title="Arms Moving Independently">
        If the hands circle without the waist turning, the movement becomes disconnected
        arm waving. Every inch of hand movement should be driven by waist rotation.
        If the waist stops, the hands stop.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Practice as a Standalone Exercise">
        Cloud Hands can be extracted from the form and practiced as a continuous exercise.
        Perform it back and forth across the room for five minutes. It becomes deeply
        meditative and is excellent for developing waist flexibility.
      </TipBlock>
      <TipBlock variant="tip" title="Use a Mirror">
        A mirror is especially valuable for Cloud Hands. Watch that your hands trace
        symmetrical circles, your steps are even, and your head maintains a constant
        height. Visual feedback accelerates improvement dramatically.
      </TipBlock>
    </SectionLayout>
  )
}
