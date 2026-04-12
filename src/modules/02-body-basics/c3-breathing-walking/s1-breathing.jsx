import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function Breathing() {
  return (
    <SectionLayout>
      <h2>Breathing in Tai Chi</h2>

      <p>
        Breath connects every Tai Chi movement. Slow, deep, natural breathing
        calms the nervous system and provides the rhythm for rising and sinking.
      </p>

      <ChineseTermBlock
        title="Breathing Terminology"
        terms={[
          { chinese: '腹式呼吸', pinyin: 'Fù Shì Hūxī', english: 'Abdominal breathing' },
          { chinese: '吸', pinyin: 'Xī', english: 'Inhale' },
          { chinese: '呼', pinyin: 'Hū', english: 'Exhale' },
          { chinese: '丹田', pinyin: 'Dān Tián', english: 'Energy center (lower abdomen)' },
        ]}
      />

      <MovementSequence
        title="The Breath Cycle"
        steps={[
          { pose: 'wuji', label: 'Stand Still', note: 'Center yourself' },
          { pose: 'embrace', label: 'Inhale', note: 'Belly expands' },
          { pose: 'wuji', label: 'Exhale', note: 'Belly draws in' },
        ]}
      />

      <h3>Practice Steps</h3>

      <ol>
        <li>Stand in Wuji or sit with an upright spine. Place one hand on your lower belly.</li>
        <li>Inhale through the nose for a count of four — belly rises, chest stays still.</li>
        <li>Exhale through the nose for a count of six — belly gently contracts.</li>
        <li>Keep each breath slow, smooth, and continuous. Repeat for 5-10 minutes.</li>
      </ol>

      <TipBlock variant="tip" title="Breathe Through the Nose">
        Both inhale and exhale pass through the nose. Tongue rests lightly on the
        roof of the mouth, just behind the upper teeth.
      </TipBlock>

      <h3>Coordinating Breath with Movement</h3>

      <ul>
        <li><strong>Inhale</strong> — rising, opening, drawing inward, retreating</li>
        <li><strong>Exhale</strong> — sinking, closing, extending outward, advancing</li>
      </ul>

      <TipBlock variant="note" title="Natural Breathing First">
        As a beginner, breathe naturally and let synchronization develop over time.
        Forcing breath to match movement creates tension.
      </TipBlock>
    </SectionLayout>
  )
}
