import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Overview() {
  return (
    <SectionLayout>
      <h2>Tai Chi Weapons: An Overview</h2>

      <p>
        Weapons are direct extensions of empty-hand principles. The same
        requirements of relaxation, root, waist-driven movement, and intent
        apply — amplified by the tool in your hands.
      </p>

      <PoseIllustration
        pose="swordStance"
        label="Sword Stance"
        caption="The weapon becomes part of your body — extending awareness beyond your fingertips"
        color="indigo"
      />

      <h3>Why Train with Weapons?</h3>

      <ul>
        <li><strong>Extended awareness:</strong> Project intent to the weapon's tip.</li>
        <li><strong>Structural feedback:</strong> Misalignment is immediately amplified by weight and length.</li>
        <li><strong>Wrist development:</strong> Builds strength while maintaining relaxed quality.</li>
      </ul>

      <ChineseTermBlock
        title="Common Tai Chi Weapons"
        terms={[
          { chinese: '剑', pinyin: 'jiàn', english: 'Straight sword — double-edged, the "gentleman\'s weapon"' },
          { chinese: '刀', pinyin: 'dāo', english: 'Saber/Broadsword — single-edged, curved blade' },
          { chinese: '扇', pinyin: 'shàn', english: 'Fan — folding fan used as a weapon' },
          { chinese: '棍', pinyin: 'gùn', english: 'Staff — long wooden pole' },
          { chinese: '枪', pinyin: 'qiāng', english: 'Spear — the "king of weapons"' },
        ]}
      />

      <TipBlock variant="tip" title="Start with a Practice Weapon">
        Begin with a lightweight wooden or foam practice weapon. This
        protects you and your environment while you develop basic control.
      </TipBlock>
    </SectionLayout>
  )
}
