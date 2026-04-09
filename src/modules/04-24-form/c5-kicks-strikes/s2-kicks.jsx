import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

const MOVEMENTS = [
  { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'Cross hands, separate arms, kick with the right heel.' },
  { chinese: '双峰贯耳', pinyin: 'Shuāng Fēng Guàn Ěr', english: 'Strike to Ears with Both Fists', description: 'Both fists arc toward the temples simultaneously.' },
  { chinese: '转身左蹬脚', pinyin: 'Zhuǎnshēn Zuǒ Dēng Jiǎo', english: 'Turn Body and Left Heel Kick', description: 'Pivot 180 degrees, then kick with the left heel.' },
]

export default function Kicks() {
  return (
    <SectionLayout>
      <h2>Movements 13-15: Kicks and Double Strike</h2>
      <p>
        This section challenges your balance significantly. Each kick requires
        stable rooting on the standing leg while extending the kicking leg with
        control. These are the most dynamic movements in the 24-Form and represent
        Tai Chi's martial capabilities — controlled power delivered with precision.
      </p>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Kicks and Strikes - Movements 13-15" />

      <MovementList movements={MOVEMENTS} startNumber={13} />

      <h3>Key Points</h3>
      <ul>
        <li>Kick with the heel, toes pulled back — do not kick higher than waist level at first</li>
        <li>The standing leg keeps a soft bend — never lock the knee</li>
        <li>In Double Strike, power comes from waist rotation and settling, not the arms</li>
        <li>The 180-degree turn must be smooth and controlled — do not spin</li>
        <li>Arms and legs coordinate as one unit — the hands separate at the same moment the heel extends</li>
        <li>The kicking leg retracts with the same control used to extend it</li>
      </ul>

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Kicking Too High">
        A low, controlled kick is far better than a high, wobbly one. Many beginners
        sacrifice balance for height. Kick only as high as you can while keeping the
        torso upright and the standing leg stable. Height improves naturally over months
        of consistent practice.
      </TipBlock>
      <TipBlock variant="warning" title="Leaning Away from the Kick">
        When the leg extends forward, the upper body must stay vertical. Leaning backward
        to counterbalance means you are kicking beyond your current ability. Lower the
        kick height until you can remain upright.
      </TipBlock>
      <TipBlock variant="warning" title="Snapping the Knee">
        The heel kick is a slow, deliberate push — not a snapping motion. Extending the
        knee rapidly under load risks injury. Maintain a micro-bend even at full extension.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Chair-Supported Practice">
        Place a chair to your side and lightly rest one hand on it while practicing
        the heel kick. This allows you to focus on correct mechanics without worrying
        about falling. Remove the support as balance improves.
      </TipBlock>
      <TipBlock variant="tip" title="Standing Balance Drills">
        Practice kicks separately as standing exercises. Hold each knee raised for 30
        seconds before adding the heel extension. Focus on balance and control before
        worrying about height.
      </TipBlock>
      <TipBlock variant="safety" title="Knee Safety">
        Never lock or hyperextend the kicking knee. If you feel sharp pain in the knee
        or hip, reduce the kick height immediately and consult an instructor.
      </TipBlock>
    </SectionLayout>
  )
}
