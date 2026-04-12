import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S3Section6() {
  return (
    <SectionLayout>
      <h2>48-Form Section 6: Movements 39-48</h2>

      <p>
        The final section opens with spirited techniques and gradually calms
        toward the Closing Form — building energy, expressing it, then
        gathering inward.
      </p>

      <MovementList
        startNumber={39}
        movements={[
          { chinese: '左云手', pinyin: 'Zuǒ Yún Shǒu', english: 'Cloud Hands (Left)', description: 'Flowing circular hands with lateral steps left.' },
          { chinese: '右撇身捶', pinyin: 'Yòu Piē Shēn Chuí', english: 'Turn Body and Strike with Back Fist', description: 'Rotate torso, deliver a sweeping back-fist.' },
          { chinese: '左高探马穿掌', pinyin: 'Zuǒ Gāo Tàn Mǎ Chuān Zhǎng', english: 'High Pat on Horse with Threading Palm', description: 'Exploratory posture with piercing palm.' },
          { chinese: '十字腿', pinyin: 'Shí Zì Tuǐ', english: 'Cross Kick', description: 'Kick across body, arms form X at chest.' },
          { chinese: '搂膝打捶', pinyin: 'Lōu Xī Dǎ Chuí', english: 'Brush Knee and Punch', description: 'Sweep past knee, forward fist strike.' },
          { chinese: '右棚捋挤按', pinyin: 'Yòu Péng Lǚ Jǐ Àn', english: 'Grasp the Bird\'s Tail (Right)', description: 'Final four-energy expression with accumulated refinement.' },
          { chinese: '左单鞭', pinyin: 'Zuǒ Dān Biān', english: 'Single Whip (Left)', description: 'Iconic wide posture near the form\'s end.' },
          { chinese: '左云手', pinyin: 'Zuǒ Yún Shǒu', english: 'Cloud Hands (Left)', description: 'Second round — calms rhythm, gathers energy inward.' },
          { chinese: '左右落步开合', pinyin: 'Zuǒ Yòu Luò Bù Kāi Hé', english: 'Step Down, Open and Close', description: 'Centered stance with gentle arm opening and closing.' },
          { chinese: '收势', pinyin: 'Shōu Shì', english: 'Closing Form', description: 'Return to stillness. Arms descend, weight centers, breath quiets.' },
        ]}
      />

      <MovementSequence
        title="Section 6 — Energy Arc"
        color="indigo"
        steps={[
          { pose: 'wardOff', label: 'Cloud Hands', note: 'Flowing, lateral' },
          { pose: 'bow', label: 'Back Fist', note: 'Peak intensity' },
          { pose: 'wardOff', label: "Bird's Tail", note: 'Refined four energies' },
          { pose: 'wuji', label: 'Closing', note: 'Return to stillness' },
        ]}
      />

      <h3>Bringing It to a Close</h3>

      <ul>
        <li><strong>Energy arc:</strong> Begin vigorous, gradually soften. Match breathing to this arc.</li>
        <li><strong>Closing Form:</strong> Mirror the calm of the Commencing Form. Stand quietly for several breaths.</li>
        <li><strong>Repetition:</strong> Each returning posture should feel more refined than before.</li>
      </ul>

      <TipBlock variant="tip" title="Do Not Rush the Ending">
        The closing movements deserve the same care as the opening. The
        quality of your Closing Form reveals the quality of your entire practice.
      </TipBlock>

      <blockquote>
        "The form begins in stillness, passes through movement, and returns to
        stillness. This is the complete cycle of Tai Chi."
      </blockquote>
    </SectionLayout>
  )
}
