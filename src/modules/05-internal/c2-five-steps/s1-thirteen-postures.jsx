import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function S1ThirteenPostures() {
  return (
    <SectionLayout>
      <h2>The Five Steps and Thirteen Postures</h2>

      <p>
        The Thirteen Postures (Shi San Shi) form the theoretical foundation of
        all Tai Chi Chuan. They combine the eight energies of the hands with
        five methods of footwork. Every technique in every form — regardless of
        style — can be analyzed as a combination of these thirteen elements. To
        understand them is to hold the blueprint of the entire art.
      </p>

      <ChineseTermBlock
        title="The Five Steps (Wu Bu)"
        terms={[
          { chinese: '进步', pinyin: 'Jìn Bù', english: 'Advance (Step Forward)', extra: 'Corresponds to Metal element and the south direction', extraLabel: 'Association' },
          { chinese: '退步', pinyin: 'Tuì Bù', english: 'Retreat (Step Backward)', extra: 'Corresponds to Wood element and the north direction', extraLabel: 'Association' },
          { chinese: '左顾', pinyin: 'Zuǒ Gù', english: 'Look Left (Step Left)', extra: 'Corresponds to Water element and the east direction', extraLabel: 'Association' },
          { chinese: '右盼', pinyin: 'Yòu Pàn', english: 'Gaze Right (Step Right)', extra: 'Corresponds to Fire element and the west direction', extraLabel: 'Association' },
          { chinese: '中定', pinyin: 'Zhōng Dìng', english: 'Central Equilibrium', extra: 'Corresponds to Earth element and the center', extraLabel: 'Association' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="The Thirteen Postures" />

      <h3>Eight Energies Plus Five Steps</h3>

      <p>
        The formula is simple: <strong>8 hand energies + 5 footwork methods = 13
        postures</strong>. The eight energies (Peng, Lu, Ji, An, Cai, Lie, Zhou,
        Kao) govern the upper body and arms. The five steps govern the lower
        body and spatial positioning. When both operate in harmony, the
        practitioner can respond to any situation from any angle.
      </p>

      <h3>Central Equilibrium: The Heart of the Five Steps</h3>

      <p>
        Among the five steps, Central Equilibrium (Zhong Ding) holds a special
        place. It is not merely standing still — it is the ability to maintain
        perfect balance and rooting while in motion. Advance, retreat, and
        lateral steps all pass through Central Equilibrium. Without it, movement
        becomes ungrounded and vulnerable.
      </p>

      <ul>
        <li><strong>Advance</strong> is assertive but never overcommitted. The rear foot drives the body forward while the center remains stable.</li>
        <li><strong>Retreat</strong> is strategic withdrawal, not flight. Weight shifts smoothly backward while maintaining the ability to counterattack.</li>
        <li><strong>Look Left and Gaze Right</strong> involve lateral shifting and turning. The eyes lead the intention, and the body follows.</li>
        <li><strong>Central Equilibrium</strong> underlies all four directional steps and can be practiced through standing meditation (Zhan Zhuang).</li>
      </ul>

      <TipBlock variant="tip" title="Practicing the Thirteen Postures">
        <p>
          Walk through your form and identify which of the thirteen postures
          each movement embodies. For example, Brush Knee and Twist Step
          combines An (Push) with Jin Bu (Advance). This kind of analysis
          deepens your practice beyond imitation into true understanding.
        </p>
      </TipBlock>

      <blockquote>
        "The Thirteen Postures should not be taken lightly. The source of
        meaning is at the waist. Pay attention to the changes between full
        and empty." — Tai Chi Classics
      </blockquote>
    </SectionLayout>
  )
}
