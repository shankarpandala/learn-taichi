import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function S1Dao() {
  return (
    <SectionLayout>
      <h2>Tai Chi Saber: The Broadsword</h2>

      <p>
        Where the jian whispers, the dao roars. The single-edged, curved
        saber emphasizes powerful chopping, slashing, and wrapping movements
        using full body momentum.
      </p>

      <PoseIllustration
        pose="swordStance"
        pose2="bow"
        label="Sword (Jian)"
        label2="Saber (Dao)"
        caption="Jian is refined and precise; Dao is bold and decisive"
        color="amber"
      />

      <h3>Characteristics</h3>

      <ul>
        <li><strong>Single cutting edge:</strong> Spine used for blocking. Simpler than double-edged sword.</li>
        <li><strong>Curved blade:</strong> Adds slicing power, allows wrapping around the body.</li>
        <li><strong>Powerful movements:</strong> Larger, more expansive motions with centrifugal force.</li>
      </ul>

      <h3>The Yang 13-Saber Form</h3>

      <p>
        Only thirteen named movements, but vigorous and demanding. Includes
        explosive chopping, spinning cuts, and blade wrapping behind the back.
        An excellent complement to jian practice.
      </p>

      <ChineseTermBlock
        title="Key Saber Techniques"
        terms={[
          { chinese: '砍', pinyin: 'kǎn', english: 'Chop — powerful downward or diagonal cut' },
          { chinese: '劈', pinyin: 'pī', english: 'Split — cleaving cut using the full blade' },
          { chinese: '缠头', pinyin: 'chán tóu', english: 'Wrap head — blade circles around the head' },
          { chinese: '裹脑', pinyin: 'guǒ nǎo', english: 'Wrap brain — blade wraps behind the neck' },
          { chinese: '斩', pinyin: 'zhǎn', english: 'Slash — horizontal cutting motion' },
        ]}
      />

      <TipBlock variant="safety" title="Respect the Blade">
        Ensure adequate space. Never practice near people or fragile objects.
        Wrapping techniques are especially dangerous to bystanders.
      </TipBlock>
    </SectionLayout>
  )
}
