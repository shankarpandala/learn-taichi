import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S2SelfMassage() {
  return (
    <SectionLayout>
      <h2>Self-Massage: Zi Wo An Mo</h2>

      <PoseIllustration
        pose="wuji"
        label="Standing Position for Self-Massage"
        caption="Stand naturally. Rub palms together until warm before starting."
      />

      <p>
        <strong>Zi Wo An Mo</strong> (自我按摩) stimulates Qi and blood flow
        through patting and rubbing. Use before or after practice.
      </p>

      <ChineseTermBlock
        title="Self-Massage Vocabulary"
        terms={[
          { chinese: '自我按摩', pinyin: 'zì wǒ ān mó', english: 'Self-massage' },
          { chinese: '经络', pinyin: 'jīngluò', english: 'Meridian pathways' },
          { chinese: '拍打', pinyin: 'pāi dǎ', english: 'Patting / tapping' },
          { chinese: '搓', pinyin: 'cuō', english: 'Rubbing / friction' },
        ]}
      />

      <h3>Face and Head</h3>

      <ul>
        <li>
          <strong>Face rubbing:</strong> Warm palms over face, stroke upward chin to forehead. 8-10 times.
        </li>
        <li>
          <strong>Ear pulling:</strong> Thumb and index finger along the outer rim — up, out, down.
        </li>
        <li>
          <strong>Scalp tapping:</strong> Fingertips rain-tapping from forehead to base of skull.
        </li>
      </ul>

      <h3>Arms and Legs: Meridian Patting</h3>

      <ul>
        <li>
          <strong>Arms:</strong> Pat down the inside (yin) from shoulder to fingertips,
          back up the outside (yang). 3 times each arm.
        </li>
        <li>
          <strong>Legs:</strong> Pat down the outside from hip to ankle,
          back up the inside. 3 times each leg.
        </li>
      </ul>

      <TipBlock variant="note" title="Patting Pressure">
        Pleasantly stimulating, never painful. Skip bruises or varicose veins.
      </TipBlock>

      <h3>Finish: Shake Hands and Wrists</h3>

      <p>
        Arms out, shake hands and wrists vigorously for 30 seconds.
        Let fingers flap loose. You should feel tingling when you stop.
      </p>

      <TipBlock variant="tip" title="Also Works as a Cool-Down">
        A few minutes of patting after practice distributes Qi and settles the body.
      </TipBlock>
    </SectionLayout>
  )
}
