import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S2Section5() {
  return (
    <SectionLayout>
      <h2>48-Form Section 5: Movements 32-38</h2>

      <p>
        Section five is often considered the most physically demanding portion of
        the 48-Form. It features Snake Creeps Down, which requires deep leg
        strength, and transitions through several postures that challenge both
        flexibility and endurance. The movements here reward the patient
        practitioner who has built a solid foundation in the earlier sections.
      </p>

      <MovementList
        startNumber={32}
        movements={[
          { chinese: '右下势', pinyin: 'Yòu Xià Shì', english: 'Snake Creeps Down (Right)', description: 'Drop low on the right leg while extending the left leg and sweeping the hand along the ground.' },
          { chinese: '左右独立', pinyin: 'Zuǒ Yòu Dú Lì', english: 'Stand on One Leg (Both Sides)', description: 'Rise from the low posture into Golden Rooster stance, alternating left and right.' },
          { chinese: '左右倒卷肱', pinyin: 'Zuǒ Yòu Dào Juǎn Gōng', english: 'Repulse Monkey (Both Sides)', description: 'Step backward with alternating retreat and palm push, resettling the rhythm.' },
          { chinese: '右搂膝拗步', pinyin: 'Yòu Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Right)', description: 'The familiar brush knee performed on the right side, traveling forward.' },
          { chinese: '擦脚', pinyin: 'Cā Jiǎo', english: 'Lotus Sweep Kick', description: 'Swing the straightened leg in a horizontal arc while both hands slap the foot.' },
          { chinese: '搂膝栽捶', pinyin: 'Lōu Xī Zāi Chuí', english: 'Brush Knee and Punch Downward', description: 'Brush past the knee and deliver a descending fist to the lower level.' },
          { chinese: '右棚捋挤按', pinyin: 'Yòu Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Right)', description: 'The complete four-energy sequence on the right side: Ward Off, Roll Back, Press, Push.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 5" />

      <h3>Training Notes</h3>

      <ul>
        <li><strong>Snake Creeps Down:</strong> This posture demands significant leg strength and hip flexibility. Keep the extended leg straight with the toes pointing upward. Only descend as low as you can while maintaining an upright torso.</li>
        <li><strong>Low-to-high transition:</strong> Rising from Snake Creeps Down directly into a one-leg stance (movement 33) is one of the most challenging transitions in the form. Use the momentum of the rising body smoothly rather than muscling through it.</li>
        <li><strong>Lotus Sweep Kick:</strong> The horizontal leg swing requires loose hips and controlled speed. The slap is a timing exercise, not a forceful strike.</li>
      </ul>

      <TipBlock variant="tip" title="Building Up to Snake Creeps Down">
        <p>
          If the full depth of Snake Creeps Down is beyond your current ability,
          practice a half-depth version for several weeks. Gradually lower your
          stance by one inch per week. Supporting yourself lightly against a wall
          during solo drills helps build the necessary leg strength safely.
        </p>
      </TipBlock>

      <TipBlock variant="note" title="Grasp the Bird's Tail Returns">
        <p>
          Movement 38 revisits the foundational four-energy sequence on the right
          side. By this point in the form, your Peng, Lu, Ji, and An should feel
          more refined than when you first learned them. Use this repetition as
          a measure of your progress.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
