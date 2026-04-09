import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S3Section3() {
  return (
    <SectionLayout>
      <h2>48-Form Section 3: Movements 16-23</h2>

      <p>
        Section three marks the midpoint of the 48-Form. It opens with dynamic
        kicking techniques and progresses through a series of movements that
        emphasize balance, coordination, and directional changes. This is where
        the form begins to demand more from your legs, core stability, and
        ability to maintain composure during challenging transitions.
      </p>

      <MovementList
        startNumber={16}
        movements={[
          { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'Extend the right leg forward with a pushing kick, arms opening outward for balance.' },
          { chinese: '左蹬脚', pinyin: 'Zuǒ Dēng Jiǎo', english: 'Left Heel Kick', description: 'Mirror the right heel kick on the opposite side without setting the right foot down first.' },
          { chinese: '左右搂膝拗步', pinyin: 'Zuǒ Yòu Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Both Sides)', description: 'Alternating brush knee on left and right, traveling forward with each step.' },
          { chinese: '穿掌下势', pinyin: 'Chuān Zhǎng Xià Shì', english: 'Thread Palm and Lower Body', description: 'Thread one hand past the other as the body drops into a low crouching stance.' },
          { chinese: '金鸡独立', pinyin: 'Jīn Jī Dú Lì', english: 'Golden Rooster Stands on One Leg', description: 'Rise onto one leg while lifting the opposite knee and hand together.' },
          { chinese: '右单鞭', pinyin: 'Yòu Dān Biān', english: 'Single Whip (Right)', description: 'A right-side variation of the classic Single Whip posture.' },
          { chinese: '右云手', pinyin: 'Yòu Yún Shǒu', english: 'Cloud Hands (Right)', description: 'Circular hand movements coordinated with lateral stepping to the right.' },
          { chinese: '左右分鬃', pinyin: 'Zuǒ Yòu Fēn Zōng', english: 'Part the Wild Horse\'s Mane (Both Sides)', description: 'Alternating diagonal separations of the arms with forward bow steps.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 3" />

      <h3>Practice Guidance</h3>

      <ul>
        <li><strong>Consecutive kicks:</strong> Movements 16 and 17 require kicking on both sides in succession. Focus on controlled retraction rather than height. A low, stable kick is better than a high, wobbling one.</li>
        <li><strong>Golden Rooster balance:</strong> Stand on one leg only as long as you can maintain stillness. Use a wall for support during early practice if needed.</li>
        <li><strong>Cloud Hands rhythm:</strong> The hands and feet must move in unison. Count a slow, steady rhythm to synchronize the lateral steps with the circular arm patterns.</li>
      </ul>

      <TipBlock variant="tip" title="Building Kicking Stability">
        <p>
          Before practicing the kicks in context, drill each heel kick on its
          own ten times per side. Hold the extended position for two to three
          seconds before retracting. This builds the leg strength and balance
          needed for a smooth performance within the form.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Halfway Checkpoint">
        <p>
          After learning Section 3, you have reached the midpoint of the 48-Form.
          This is an excellent time to review Sections 1 through 3 as a continuous
          sequence before advancing to the second half.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
