import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1Dao() {
  return (
    <SectionLayout>
      <h2>Tai Chi Saber: The Broadsword</h2>

      <p>
        The Tai Chi saber (太极刀, tàijí dāo) is a single-edged, slightly
        curved blade that contrasts sharply with the refined straight sword.
        Where the jian whispers, the dao roars. Its techniques emphasize
        powerful chopping, slashing, and wrapping movements that harness
        the full momentum of the body and the weight of the blade.
      </p>

      <h3>Characteristics of the Dao</h3>

      <p>
        The saber is sometimes called the "marshal's weapon" because of
        its bold, decisive character. Key features include:
      </p>

      <ul>
        <li>
          <strong>Single cutting edge:</strong> Only one side of the blade
          is sharpened, with the spine used for blocking and deflecting.
          This simplifies technique compared to the double-edged sword.
        </li>
        <li>
          <strong>Curved blade:</strong> The curvature adds slicing power
          to chopping motions and allows the blade to wrap around the body
          in close-quarters techniques.
        </li>
        <li>
          <strong>Powerful movements:</strong> Dao techniques use larger,
          more expansive motions than the sword, generating power through
          centrifugal force and whole-body coordination.
        </li>
      </ul>

      <h3>The Yang 13-Saber Form</h3>

      <p>
        The Yang 13-Saber Form (杨式十三刀, yáng shì shísān dāo) is the
        traditional Yang-family saber routine. Despite having only thirteen
        named movements, the form is vigorous and demanding. It includes
        explosive chopping sequences, spinning cuts, and techniques where
        the blade wraps behind the back and around the body. The 13-Saber
        Form develops a different kind of power than the sword forms and
        is an excellent complement to jian practice.
      </p>

      <ChineseTermBlock
        title="Key Saber Techniques"
        terms={[
          { chinese: '砍', pinyin: 'kǎn', english: 'Chop — a powerful downward or diagonal cut' },
          { chinese: '劈', pinyin: 'pī', english: 'Split — a cleaving cut using the full blade' },
          { chinese: '缠头', pinyin: 'chán tóu', english: 'Wrap head — blade circles around the head' },
          { chinese: '裹脑', pinyin: 'guǒ nǎo', english: 'Wrap brain — blade wraps behind the neck' },
          { chinese: '斩', pinyin: 'zhǎn', english: 'Slash — a horizontal cutting motion' },
        ]}
      />

      <TipBlock variant="safety" title="Respect the Blade">
        Even practice sabers can cause injury due to their weight and the
        power of the techniques. Always ensure you have adequate space
        around you, and never practice saber forms near other people or
        fragile objects. The wrapping techniques are especially dangerous
        to bystanders.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Tai Chi Saber"
      />
    </SectionLayout>
  )
}
