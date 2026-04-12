import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1ThirteenPostures() {
  return (
    <SectionLayout>
      <h2>The Five Steps and Thirteen Postures</h2>

      <p>
        The Thirteen Postures (Shi San Shi) combine eight hand energies with
        five footwork methods. Every technique in every form can be analyzed
        as a combination of these thirteen elements.
      </p>

      <ChineseTermBlock
        title="The Five Steps (Wu Bu)"
        terms={[
          { chinese: '进步', pinyin: 'Jìn Bù', english: 'Advance (Step Forward)', extra: 'Metal element, south direction', extraLabel: 'Association' },
          { chinese: '退步', pinyin: 'Tuì Bù', english: 'Retreat (Step Backward)', extra: 'Wood element, north direction', extraLabel: 'Association' },
          { chinese: '左顾', pinyin: 'Zuǒ Gù', english: 'Look Left (Step Left)', extra: 'Water element, east direction', extraLabel: 'Association' },
          { chinese: '右盼', pinyin: 'Yòu Pàn', english: 'Gaze Right (Step Right)', extra: 'Fire element, west direction', extraLabel: 'Association' },
          { chinese: '中定', pinyin: 'Zhōng Dìng', english: 'Central Equilibrium', extra: 'Earth element, the center', extraLabel: 'Association' },
        ]}
      />

      <MovementSequence
        title="The Five Directions"
        color="blue"
        steps={[
          { pose: 'bow', label: 'Advance', note: 'Jin Bu — step forward assertively' },
          { pose: 'empty', label: 'Retreat', note: 'Tui Bu — strategic withdrawal' },
          { pose: 'wardOff', label: 'Look Left', note: 'Zuo Gu — lateral shift left' },
          { pose: 'embrace', label: 'Gaze Right', note: 'You Pan — lateral shift right' },
          { pose: 'wuji', label: 'Center', note: 'Zhong Ding — central equilibrium' },
        ]}
      />

      <p>
        <strong>8 hand energies + 5 footwork methods = 13 postures.</strong> Central
        Equilibrium (Zhong Ding) underlies all four directional steps. Without
        it, movement becomes ungrounded.
      </p>

      <TipBlock variant="tip" title="Practice Tip">
        Walk through your form and label each movement. For example, Brush
        Knee and Twist Step combines An (Push) with Jin Bu (Advance).
      </TipBlock>

      <blockquote>
        "The Thirteen Postures should not be taken lightly. The source of
        meaning is at the waist." — Tai Chi Classics
      </blockquote>
    </SectionLayout>
  )
}
