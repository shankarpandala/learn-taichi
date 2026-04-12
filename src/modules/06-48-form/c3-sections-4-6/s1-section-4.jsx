import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1Section4() {
  return (
    <SectionLayout>
      <h2>48-Form Section 4: Movements 24-31</h2>

      <p>
        The second half opens with high kicks, spinning movements, and deep
        stances. Chen-style spiraling and Sun-style agile footwork appear
        alongside Yang-style expansiveness.
      </p>

      <MovementList
        startNumber={24}
        movements={[
          { chinese: '右高探马', pinyin: 'Yòu Gāo Tàn Mǎ', english: 'High Pat on Horse (Right)', description: 'Weight back, right palm forward at face height.' },
          { chinese: '右分脚', pinyin: 'Yòu Fēn Jiǎo', english: 'Right Toe Kick', description: 'Hands separate outward as right foot kicks with instep.' },
          { chinese: '左分脚', pinyin: 'Zuǒ Fēn Jiǎo', english: 'Left Toe Kick', description: 'Mirror on the left, maintaining upright posture.' },
          { chinese: '转身拍脚', pinyin: 'Zhuǎn Shēn Pāi Jiǎo', english: 'Turn Body and Slap Foot', description: 'Pivot and slap the rising foot with opposite hand.' },
          { chinese: '进步栽捶', pinyin: 'Jìn Bù Zāi Chuí', english: 'Advance and Punch Downward', description: 'Step forward into bow stance, descending fist strike.' },
          { chinese: '左右穿梭', pinyin: 'Zuǒ Yòu Chuān Suō', english: 'Fair Lady Works at Shuttles (Both Sides)', description: 'Diagonal step with upward block and forward push, alternating.' },
          { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'Second appearance, performed with greater depth.' },
          { chinese: '左搂膝拗步', pinyin: 'Zuǒ Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Left)', description: 'Familiar anchor movement to settle after dynamic kicks.' },
        ]}
      />

      <MovementSequence
        title="Section 4 Key Poses"
        color="rose"
        steps={[
          { pose: 'empty', label: 'High Pat', note: 'Weight back, palm forward' },
          { pose: 'crane', label: 'Toe Kicks', note: 'Three kicks in succession' },
          { pose: 'bow', label: 'Fair Lady', note: 'Diagonal block and push' },
          { pose: 'bow', label: 'Brush Knee', note: 'Settle and anchor' },
        ]}
      />

      <h3>Technical Challenges</h3>

      <ul>
        <li><strong>Consecutive kicks (25-27):</strong> Maintain root on standing leg. Do not lean back.</li>
        <li><strong>Turn and Slap:</strong> Complete the turn before the kick, not during.</li>
        <li><strong>Fair Lady:</strong> Practice each side separately before combining.</li>
      </ul>

      <TipBlock variant="warning" title="Kicking Safety">
        Never sacrifice balance for height. A controlled waist-level kick
        is far more valuable. Warm up hip flexors and hamstrings thoroughly.
      </TipBlock>
    </SectionLayout>
  )
}
