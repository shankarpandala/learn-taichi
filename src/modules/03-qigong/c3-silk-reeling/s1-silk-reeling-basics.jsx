import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementSequence from '../../../components/content/MovementSequence.jsx'

export default function S1SilkReelingBasics() {
  return (
    <SectionLayout>
      <h2>Silk Reeling: The Foundations of Spiral Energy</h2>

      <p>
        <strong>Chan Si Gong</strong> (缠丝功) is Chen-style Tai Chi's signature training method.
        Like drawing silk from a cocoon — too fast and it snaps, too slow and it tangles.
        Movement must be continuous, smooth, and spiraling.
      </p>

      <MovementSequence
        title="Silk Reeling Basics"
        steps={[
          { pose: 'wuji', label: 'Center', note: 'Ground yourself' },
          { pose: 'wardOff', label: 'Spiral Out', note: 'Single-hand reel' },
          { pose: 'embrace', label: 'Return', note: 'Circle back to center' },
        ]}
      />

      <ChineseTermBlock
        title="Silk Reeling Vocabulary"
        terms={[
          { chinese: '缠丝功', pinyin: 'chán sī gōng', english: 'Silk Reeling Exercises' },
          { chinese: '缠丝劲', pinyin: 'chán sī jìn', english: 'Silk Reeling Energy / spiral force' },
          { chinese: '丹田', pinyin: 'dāntián', english: 'Elixir field (energy center below the navel)' },
          { chinese: '顺缠', pinyin: 'shùn chán', english: 'Forward reeling (outward spiral)' },
          { chinese: '逆缠', pinyin: 'nì chán', english: 'Reverse reeling (inward spiral)' },
        ]}
      />

      <h3>Core Principle</h3>

      <p>
        All movement originates from the waist and dantian. The waist rotates, and that
        rotation spirals outward through the arms and downward through the legs.
        Nothing moves in isolation: "one part moves, all parts move."
      </p>

      <h3>Three Essential Exercises</h3>

      <ol>
        <li>
          <strong>Single-hand reeling:</strong> Shoulder-width stance, one arm extended.
          Rotate from the waist — the hand traces smooth circles. Palm alternates between
          up (shun chan) and down (ni chan). 5 minutes each side.
        </li>
        <li>
          <strong>Double-hand reeling:</strong> Both arms extended, waist-driven spirals.
          Hands mirror each other or move in opposition.
        </li>
        <li>
          <strong>Full-body coiling:</strong> Add weight shifting and stepping. The spiral
          travels from fingertips through the core into the ground.
        </li>
      </ol>

      <TipBlock variant="tip" title="Slow Down">
        If you can feel the rotation connecting fingertips to feet through the dantian,
        you are on the right track. Speed kills awareness.
      </TipBlock>

      <TipBlock variant="warning" title="Common Mistake">
        If your hands circle but your waist is still, you are waving arms, not reeling silk.
        All spirals originate from the center.
      </TipBlock>
    </SectionLayout>
  )
}
