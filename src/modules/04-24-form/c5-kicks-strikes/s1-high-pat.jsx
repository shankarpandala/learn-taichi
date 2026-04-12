import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function HighPatOnHorse() {
  return (
    <SectionLayout>
      <h2>Movement 12: High Pat on Horse</h2>

      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '高探马', pinyin: 'Gāo Tàn Mǎ', english: 'High Pat on Horse' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance' },
          { chinese: '探掌', pinyin: 'Tàn Zhǎng', english: 'Extending Palm (probing)' },
        ]}
      />

      <PoseIllustration
        pose="empty"
        label="High Pat on Horse"
        caption="Empty stance — probing palm extends forward at face height"
      />

      <h3>Key Points</h3>
      <ul>
        <li><strong>Right palm extends</strong> — face height, palm down, slight downward angle. Elbow stays soft.</li>
        <li><strong>Empty stance</strong> — left foot light on its toes, no weight.</li>
        <li><strong>Probing gesture</strong> — exploratory, not aggressive.</li>
        <li><strong>Centered over back leg</strong> — do not lean toward the extending hand.</li>
      </ul>

      <TipBlock variant="warning" title="Reaching Too Far">
        Extending too far pulls you off balance. Keep structure intact — if the shoulder strains, you have overreached.
      </TipBlock>

      <TipBlock variant="tip" title="Preparation for Kicks">
        This posture already frees your front leg and tests distance. Practice the transition into heel kick until it feels like one continuous thought.
      </TipBlock>
    </SectionLayout>
  )
}
