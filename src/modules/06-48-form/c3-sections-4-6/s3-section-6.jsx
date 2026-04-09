import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S3Section6() {
  return (
    <SectionLayout>
      <h2>48-Form Section 6: Movements 39-48</h2>

      <p>
        The final section of the 48-Form brings the routine to its conclusion
        with a blend of dynamic techniques and progressively calming movements.
        It opens with spirited actions — Cloud Hands, kicks, and strikes — before
        gradually winding down toward the Closing Form. This arc mirrors the
        structure of a complete practice: building energy, expressing it fully,
        then gathering it inward to close.
      </p>

      <MovementList
        startNumber={39}
        movements={[
          { chinese: '左云手', pinyin: 'Zuǒ Yún Shǒu', english: 'Cloud Hands (Left)', description: 'Flowing circular hand patterns with lateral steps to the left, settling the body.' },
          { chinese: '右撇身捶', pinyin: 'Yòu Piē Shēn Chuí', english: 'Turn Body and Strike with Back Fist', description: 'Rotate the torso and deliver a sweeping back-fist strike.' },
          { chinese: '左高探马穿掌', pinyin: 'Zuǒ Gāo Tàn Mǎ Chuān Zhǎng', english: 'High Pat on Horse with Threading Palm', description: 'Combine the exploratory posture with a piercing palm that threads past the guard hand.' },
          { chinese: '十字腿', pinyin: 'Shí Zì Tuǐ', english: 'Cross Kick', description: 'Kick across the body while the arms form an X-shaped cross at chest height.' },
          { chinese: '搂膝打捶', pinyin: 'Lōu Xī Dǎ Chuí', english: 'Brush Knee and Punch', description: 'Sweep past the knee and deliver a forward fist strike at the middle level.' },
          { chinese: '右棚捋挤按', pinyin: 'Yòu Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Right)', description: 'A final expression of the four primary energies, performed with accumulated refinement.' },
          { chinese: '左单鞭', pinyin: 'Zuǒ Dān Biān', english: 'Single Whip (Left)', description: 'The iconic wide posture with hook hand and pressing palm, near the form\'s end.' },
          { chinese: '左云手', pinyin: 'Zuǒ Yún Shǒu', english: 'Cloud Hands (Left)', description: 'A second round of Cloud Hands that calms the rhythm and gathers energy inward.' },
          { chinese: '左右落步开合', pinyin: 'Zuǒ Yòu Luò Bù Kāi Hé', english: 'Step Down, Open and Close', description: 'Settle into a centered stance with gentle opening and closing of the arms.' },
          { chinese: '收势', pinyin: 'Shōu Shì', english: 'Closing Form', description: 'Return to stillness: the arms descend, the weight centers, the breath quiets.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 6" />

      <h3>Bringing the Form to a Close</h3>

      <ul>
        <li><strong>Energy arc:</strong> The section begins with vigorous movements and gradually softens. Match your breathing and intention to this arc — do not maintain peak intensity through the closing.</li>
        <li><strong>Closing Form awareness:</strong> The final Shou Shi should mirror the calm presence of the Commencing Form. Stand quietly for several breaths after the last movement, allowing the energy to settle.</li>
        <li><strong>Repetition of key postures:</strong> Cloud Hands, Single Whip, and Grasp the Bird's Tail all reappear. Each repetition should feel more refined than the previous occurrence in the form.</li>
      </ul>

      <TipBlock variant="tip" title="Do Not Rush the Ending">
        <p>
          Many practitioners accelerate through the final section because the
          end is in sight. Resist this impulse. The closing movements deserve the
          same care and presence as the opening. The quality of your Closing Form
          reveals the quality of your entire practice.
        </p>
      </TipBlock>

      <blockquote>
        "The form begins in stillness, passes through movement, and returns to
        stillness. This is the complete cycle of Tai Chi."
      </blockquote>
    </SectionLayout>
  )
}
