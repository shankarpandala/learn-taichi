import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S2CaiLieZhouKao() {
  return (
    <SectionLayout>
      <h2>The Four Secondary Energies</h2>

      <p>
        The secondary energies cover the diagonal corners. They are close-range
        techniques used when the primary energies are neutralized or distance collapses.
      </p>

      <ChineseTermBlock
        title="The Four Secondary Energies"
        terms={[
          { chinese: '采', pinyin: 'Cǎi', english: 'Pluck', extra: 'Sharp, downward seizing — like picking fruit', extraLabel: 'Quality' },
          { chinese: '挒', pinyin: 'Liè', english: 'Split', extra: 'Twisting, spiraling energy in two opposing directions', extraLabel: 'Quality' },
          { chinese: '肘', pinyin: 'Zhǒu', english: 'Elbow', extra: 'Medium-range striking with the elbow', extraLabel: 'Quality' },
          { chinese: '靠', pinyin: 'Kào', english: 'Shoulder / Lean', extra: 'Close-range whole-body energy through shoulder or back', extraLabel: 'Quality' },
        ]}
      />

      <PoseIllustration
        pose="wardOff"
        pose2="embrace"
        label="Cai (Pluck)"
        label2="Lie (Split)"
        caption="Pluck seizes downward; Split twists in two opposing directions"
        color="emerald"
      />

      <PoseIllustration
        pose="bow"
        pose2="horse"
        label="Zhou (Elbow)"
        label2="Kao (Shoulder)"
        caption="Elbow strikes at medium range; Shoulder delivers whole-body force at close range"
        color="emerald"
      />

      <h3>The Complete System</h3>

      <ul>
        <li>Four primary energies cover cardinal directions (N, S, E, W).</li>
        <li>Four secondary energies cover diagonal corners (NE, NW, SE, SW).</li>
        <li>Together they form <strong>Ba Jin</strong> (八劲) — eight forces for every angle.</li>
      </ul>

      <TipBlock variant="warning" title="Close-Range Caution">
        Zhou and Kao involve significant force at short range. Practice with
        a partner at slow speed and light contact until both have adequate
        sensitivity and control.
      </TipBlock>

      <TipBlock variant="note" title="Finding Secondary Energies in Forms">
        Cai appears where hands seize and pull downward. Lie appears where
        arms move in opposite directions. Zhou and Kao hide inside transitions.
      </TipBlock>
    </SectionLayout>
  )
}
