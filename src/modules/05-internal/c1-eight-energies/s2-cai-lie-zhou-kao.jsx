import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S2CaiLieZhouKao() {
  return (
    <SectionLayout>
      <h2>The Four Secondary Energies</h2>

      <p>
        While the four primary energies operate along the cardinal directions,
        the four secondary energies — Cai, Lie, Zhou, and Kao — work along the
        diagonal corners. They represent close-range techniques that come into
        play when the primary energies are neutralized or when distance closes
        unexpectedly. Together, the eight energies form a complete system of
        martial response.
      </p>

      <ChineseTermBlock
        title="The Four Secondary Energies"
        terms={[
          { chinese: '采', pinyin: 'Cǎi', english: 'Pluck', extra: 'A sharp, downward seizing energy — like picking fruit from a branch', extraLabel: 'Quality' },
          { chinese: '挒', pinyin: 'Liè', english: 'Split', extra: 'A twisting, spiraling energy that separates in two opposing directions', extraLabel: 'Quality' },
          { chinese: '肘', pinyin: 'Zhǒu', english: 'Elbow', extra: 'Medium-range striking energy using the elbow as the point of contact', extraLabel: 'Quality' },
          { chinese: '靠', pinyin: 'Kào', english: 'Shoulder / Lean', extra: 'Close-range whole-body energy delivered through the shoulder or back', extraLabel: 'Quality' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="The Four Secondary Energies" />

      <h3>Understanding Each Energy</h3>

      <p>
        <strong>Cai (Pluck)</strong> is a sudden, sharp pull that disrupts the
        opponent's root. It often targets the wrist or elbow, jerking downward
        and to the side. Timing is critical — Cai works best when the opponent
        is extending forward.
      </p>

      <p>
        <strong>Lie (Split)</strong> uses two opposing forces simultaneously,
        like wringing a towel. One hand pulls while the other pushes in the
        opposite direction, creating a spiraling break in the opponent's
        structure.
      </p>

      <p>
        <strong>Zhou (Elbow)</strong> engages when the opponent is too close for
        hand techniques. The elbow becomes the striking surface, powered by
        waist rotation rather than arm strength. It appears in forms such as
        Fist Under Elbow.
      </p>

      <p>
        <strong>Kao (Shoulder)</strong> is the closest-range energy. The entire
        body weight delivers force through the shoulder, hip, or back. It
        requires excellent root and timing, and appears when all other distances
        have collapsed.
      </p>

      <h3>The Eight Energies as a Complete System</h3>

      <ul>
        <li>The four primary energies cover the cardinal directions: north, south, east, west.</li>
        <li>The four secondary energies cover the diagonal corners: northeast, northwest, southeast, southwest.</li>
        <li>Together they form the <strong>Ba Jin</strong> (八劲) — eight forces that address every possible angle of engagement.</li>
      </ul>

      <TipBlock variant="warning" title="Close-Range Caution">
        <p>
          Zhou and Kao techniques involve significant force at short range.
          When practicing with a partner, use slow speed and light contact
          until both practitioners have developed adequate sensitivity and
          control.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Finding Secondary Energies in Forms">
        <p>
          Look for Cai in any movement where the hands seize and pull downward.
          Lie appears wherever the arms move in opposite directions. Zhou and
          Kao are often hidden inside transitions between named postures.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
