import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function EmbraceTiger() {
  return (
    <SectionLayout>
      <h2>Embrace Tiger, Return to Mountain</h2>

      <p className="text-lg">
        <span className="font-chinese text-emerald-700 dark:text-emerald-300">抱虎归山</span>{' '}
        <em>Bào Hǔ Guī Shān</em>
      </p>

      <p>
        Unique to the long form. After Cross Hands, you turn diagonally and
        perform Grasp Sparrow's Tail facing the corner — as if gathering a
        tiger and returning it to the mountain.
      </p>

      <PoseIllustration
        pose="embrace"
        label="Embrace Tiger"
        caption="Gather energy diagonally — powerful yet gentle"
        color="amber"
        annotations={[
          { x: 50, y: 30, tx: 75, ty: 15, label: 'Turn opens to diagonal direction' },
          { x: 50, y: 70, tx: 75, ty: 80, label: 'Root must hold through the turn' },
        ]}
      />

      <h3>Key Points</h3>

      <ul>
        <li>Opens the form to diagonal directions for the first time</li>
        <li>Grasp Sparrow's Tail at the diagonal feels different due to angle</li>
        <li>The imagery is powerful yet gentle — "embracing"</li>
        <li>Followed by more Single Whip variations</li>
      </ul>

      <TipBlock variant="note">
        The name evokes the Daoist idea of returning to nature. The tiger
        represents vital energy — gather it and return to your center.
      </TipBlock>
    </SectionLayout>
  )
}
