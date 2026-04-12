import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function NeedleFlash() {
  return (
    <SectionLayout>
      <h2>Movements 19-20: Needle at Sea Bottom and Flash Arms</h2>

      <PoseIllustration
        pose="empty"
        label="Needle at Sea Bottom"
        caption="Deep reach downward, empty stance"
      />

      <p>
        A natural pair — downward plunge followed by upward expansion. Contracting
        (yin) then expanding (yang). The transition should be smooth, like a ball
        bouncing off the ground.
      </p>

      <h3>Needle at Sea Bottom</h3>
      <p>
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">海底针</span>{' '}
        <em>Hǎidǐ Zhēn</em> — Weight on back leg, one hand plunges down. Lower by
        bending the back leg, not rounding the spine. Hip hinge, straight spine.
      </p>

      <h3>Flash Arms</h3>
      <p>
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">闪通臂</span>{' '}
        <em>Shǎn Tōng Bì</em> — Rise and step forward into bow stance. Arms open
        expansively: one pushes forward, one presses up above the forehead.
      </p>

      <h3>Key Points</h3>
      <ul>
        <li><strong>Needle</strong> — lowering comes from bending legs, not rounding the back.</li>
        <li><strong>Flash Arms</strong> — expansion driven by stepping forward through the waist.</li>
        <li><strong>These are a pair</strong> — contracting then expanding with no pause between.</li>
        <li>The downward energy of Needle fuels the upward rise of Flash Arms.</li>
      </ul>

      <TipBlock variant="warning" title="Rounding the Back">
        Forward lean must come from hip hinge, not curling the upper back. A rounded spine strains the lower back.
      </TipBlock>

      <TipBlock variant="safety" title="Lower Back Protection">
        If you have lower back issues, reduce the forward lean. A shallower angle with correct spinal alignment is always preferable.
      </TipBlock>
    </SectionLayout>
  )
}
