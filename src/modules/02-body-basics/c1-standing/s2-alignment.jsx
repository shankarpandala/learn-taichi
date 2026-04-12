import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import BodyAlignmentDiagram from '../../../components/content/BodyAlignmentDiagram.jsx'

export default function Alignment() {
  return (
    <SectionLayout>
      <h2>Postural Alignment: The Ten Key Points</h2>

      <ChineseTermBlock
        title="Alignment Vocabulary"
        terms={[
          { chinese: '虚领顶劲', pinyin: 'Xu Ling Ding Jin', english: 'Head Suspended from Above' },
          { chinese: '含胸拔背', pinyin: 'Han Xiong Ba Bei', english: 'Hollow the Chest, Round the Back' },
          { chinese: '沉肩坠肘', pinyin: 'Chen Jian Zhui Zhou', english: 'Sink the Shoulders, Drop the Elbows' },
          { chinese: '松腰', pinyin: 'Song Yao', english: 'Relax the Waist' },
          { chinese: '尾闾中正', pinyin: 'Wei Lu Zhong Zheng', english: 'Tailbone Centered and Upright' },
        ]}
      />

      <BodyAlignmentDiagram
        title="The Alignment Checkpoints (Head to Feet)"
      />

      <h3>The Ten Points</h3>

      <ol>
        <li><strong>Crown lifts</strong> — imagine a thread pulling the top of your head skyward.</li>
        <li><strong>Chin tucks gently</strong> — a slight nod to straighten the cervical spine.</li>
        <li><strong>Shoulders sink</strong> — melt them down away from the ears on every exhale.</li>
        <li><strong>Elbows drop</strong> — always heavy, pointing downward regardless of arm position.</li>
        <li><strong>Chest softens inward</strong> — a subtle release, not a slump.</li>
        <li><strong>Upper back rounds</strong> — the space between the shoulder blades opens.</li>
        <li><strong>Lower back relaxes</strong> — supple and ready to turn freely.</li>
        <li><strong>Tailbone drops</strong> — straight down, preventing the lower back from arching.</li>
        <li><strong>Knees track over toes</strong> — kneecap aims the same direction as the foot.</li>
        <li><strong>Weight roots through the feet</strong> — feel the full sole pressing the ground.</li>
      </ol>

      <TipBlock variant="warning" title="Never Lock Your Knees">
        Locked knees cut structural connection and place shear force on the joint.
        Always keep a soft bend. If your knees ache, check alignment and reduce depth.
      </TipBlock>
    </SectionLayout>
  )
}
