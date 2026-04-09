import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1Overview() {
  return (
    <SectionLayout>
      <h2>Tai Chi Weapons: An Overview</h2>

      <p>
        Weapons training is a traditional and deeply rewarding branch of
        Tai Chi practice. In the classical curriculum, weapons are not
        separate arts but direct extensions of the empty-hand principles
        you have already been developing. The weapon becomes part of your
        body, and the same requirements of relaxation, root, waist-driven
        movement, and intent apply — amplified and clarified by the tool
        in your hands.
      </p>

      <h3>Why Train with Weapons?</h3>

      <p>
        Adding a weapon to your practice accelerates your understanding of
        body mechanics in ways that empty-hand training alone cannot:
      </p>

      <ul>
        <li>
          <strong>Extended awareness:</strong> A sword or staff forces you
          to project your intent and energy beyond your fingertips to the
          tip of the weapon, developing a longer and more refined sense of
          reach and spatial awareness.
        </li>
        <li>
          <strong>Structural feedback:</strong> Any misalignment in your
          posture is immediately amplified by the weight and length of the
          weapon. You will feel errors you could previously hide.
        </li>
        <li>
          <strong>Wrist and grip development:</strong> Weapons training
          builds strength and dexterity in the hands, wrists, and forearms
          while maintaining the relaxed quality essential to Tai Chi.
        </li>
      </ul>

      <h3>Where to Begin</h3>

      <p>
        Most teachers recommend starting weapons training only after you
        have a solid foundation in at least one empty-hand form. The
        traditional starting weapon is the <strong>straight sword</strong>{' '}
        (剑, jiàn), though some schools begin with a simple wooden stick
        or staff (棍, gùn) because it is symmetrical and forgiving of
        beginner mistakes.
      </p>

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
        Begin with a lightweight wooden or foam practice weapon before
        progressing to metal. This protects you and your training
        environment while you develop basic control and coordination.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Tai Chi Weapons Introduction"
      />
    </SectionLayout>
  )
}
