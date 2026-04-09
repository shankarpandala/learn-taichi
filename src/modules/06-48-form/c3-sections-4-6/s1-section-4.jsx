import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1Section4() {
  return (
    <SectionLayout>
      <h2>48-Form Section 4: Movements 24-31</h2>

      <p>
        Section four opens the second half of the 48-Form with increasingly
        complex techniques. You will encounter high kicks, spinning movements,
        and deep stances that test both physical conditioning and mental focus.
        The multi-style character of the form becomes especially evident here,
        with Chen-style spiraling and Sun-style agile footwork appearing alongside
        Yang-style expansiveness.
      </p>

      <MovementList
        startNumber={24}
        movements={[
          { chinese: '右高探马', pinyin: 'Yòu Gāo Tàn Mǎ', english: 'High Pat on Horse (Right)', description: 'Shift weight back and extend the right palm forward at face height, left hand guarding the waist.' },
          { chinese: '右分脚', pinyin: 'Yòu Fēn Jiǎo', english: 'Right Toe Kick', description: 'Separate the hands outward as the right foot kicks forward with the instep.' },
          { chinese: '左分脚', pinyin: 'Zuǒ Fēn Jiǎo', english: 'Left Toe Kick', description: 'Mirror the right toe kick on the opposite side, maintaining upright posture.' },
          { chinese: '转身拍脚', pinyin: 'Zhuǎn Shēn Pāi Jiǎo', english: 'Turn Body and Slap Foot', description: 'Pivot the body and slap the top of the rising foot with the opposite hand.' },
          { chinese: '进步栽捶', pinyin: 'Jìn Bù Zāi Chuí', english: 'Advance and Punch Downward', description: 'Step forward into a bow stance and deliver a descending fist strike.' },
          { chinese: '左右穿梭', pinyin: 'Zuǒ Yòu Chuān Suō', english: 'Fair Lady Works at Shuttles (Both Sides)', description: 'Step diagonally with an upward block and forward push, alternating left and right.' },
          { chinese: '右蹬脚', pinyin: 'Yòu Dēng Jiǎo', english: 'Right Heel Kick', description: 'A second appearance of the heel kick, now performed with greater confidence and depth.' },
          { chinese: '左搂膝拗步', pinyin: 'Zuǒ Lōu Xī Ào Bù', english: 'Brush Knee and Twist Step (Left)', description: 'A familiar movement that anchors the section, allowing the body to settle after dynamic kicks.' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="48-Form Section 4" />

      <h3>Technical Challenges</h3>

      <ul>
        <li><strong>Consecutive kicks:</strong> Three kicking techniques appear in rapid succession (movements 25-27). Maintain your root on the standing leg and avoid leaning backward.</li>
        <li><strong>Turn Body and Slap Foot:</strong> This movement combines a rotation with a high slap. The turn must be completed before the kick, not during it.</li>
        <li><strong>Fair Lady Works at Shuttles:</strong> The diagonal stepping and simultaneous block-and-push require clear coordination. Practice each side separately before combining them.</li>
      </ul>

      <TipBlock variant="warning" title="Kicking Safety">
        <p>
          Never sacrifice balance for height when kicking. A controlled kick at
          waist level is far more valuable than a wobbly kick to the head. Warm
          up thoroughly before practicing this section, paying special attention
          to hip flexors and hamstrings.
        </p>
      </TipBlock>
    </SectionLayout>
  )
}
