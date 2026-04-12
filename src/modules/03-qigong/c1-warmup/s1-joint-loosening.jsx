import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1JointLoosening() {
  return (
    <SectionLayout>
      <h2>Joint Loosening Warm-Up Sequence</h2>

      <PoseIllustration
        pose="wuji"
        label="Starting Position"
        caption="Stand in Wuji. Feet shoulder-width, knees soft, arms relaxed."
      />

      <p>
        Begin every session with joint loosening (<strong>huodong guanjie</strong>, 活动关节).
        Work head to feet, 6-8 reps per direction, gentle and slow.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '活动关节', pinyin: 'huódòng guānjié', english: 'Joint mobilization' },
          { chinese: '热身', pinyin: 'rèshēn', english: 'Warm-up' },
          { chinese: '放松', pinyin: 'fàngsōng', english: 'Relaxation / release tension' },
        ]}
      />

      <h3>The Head-to-Feet Sequence</h3>

      <ol>
        <li>
          <strong>Neck rotations:</strong> Half-circles chin to shoulder.
          Avoid full backward circles.
        </li>
        <li>
          <strong>Shoulder rolls:</strong> Up, back, down, forward. Reverse after several reps.
        </li>
        <li>
          <strong>Arm swings:</strong> Pendulum forward/back, then side to side. Stay loose.
        </li>
        <li>
          <strong>Wrist circles:</strong> Interlace fingers, rotate both wrists. Shake hands to finish.
        </li>
        <li>
          <strong>Waist rotations:</strong> Hands on hips, slow circles. Feet rooted, knees bent.
        </li>
        <li>
          <strong>Hip circles:</strong> Large pelvic circles. Opens the kua (hip joints).
        </li>
        <li>
          <strong>Knee circles:</strong> Feet together, palms on kneecaps, small circles both ways.
        </li>
        <li>
          <strong>Ankle rotations:</strong> One foot lifted, draw circles with toes. Switch sides.
        </li>
      </ol>

      <TipBlock variant="safety" title="Protect Your Knees">
        Keep knee circles small. Never force past your comfortable range.
        Pain means stop.
      </TipBlock>
    </SectionLayout>
  )
}
