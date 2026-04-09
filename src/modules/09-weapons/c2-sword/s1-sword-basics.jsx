import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1SwordBasics() {
  return (
    <SectionLayout>
      <h2>Taijijian: Straight Sword Fundamentals</h2>

      <p>
        The Tai Chi straight sword (太极剑, tàijí jiàn) is the most
        celebrated weapon in the Tai Chi arsenal. Known as the "gentleman's
        weapon," the double-edged straight sword demands precision,
        subtlety, and lightness rather than brute power. Where the saber
        chops and hacks, the straight sword pierces, slices, and flicks
        with surgical accuracy.
      </p>

      <h3>Anatomy of the Jian</h3>

      <p>
        The traditional jian is a double-edged sword roughly 75–85 cm in
        blade length, with a tassel attached at the pommel. Both edges are
        sharpened, meaning every angle of the blade can be used for cutting.
        The tip is the primary offensive point for thrusting techniques.
      </p>

      <h3>The Sword Grip</h3>

      <p>
        Hold the sword with a relaxed grip, primarily between the thumb,
        index, and middle fingers. The ring and little fingers provide
        gentle support. The grip must be alive — firm enough to control the
        blade, loose enough to allow wrist articulation. A death grip on
        the handle will make every technique stiff and slow.
      </p>

      <h3>The Sword Finger</h3>

      <p>
        The non-sword hand forms the <strong>sword finger</strong>{' '}
        (剑指, jiàn zhǐ): index and middle fingers extended together,
        ring and little fingers curled into the palm with the thumb
        pressing over them. The sword finger serves as a counterbalance,
        a directional guide for intent, and in application, a secondary
        striking tool targeting pressure points.
      </p>

      <ChineseTermBlock
        title="Basic Sword Techniques"
        terms={[
          { chinese: '刺', pinyin: 'cì', english: 'Thrust — stabbing forward with the tip' },
          { chinese: '劈', pinyin: 'pī', english: 'Chop — cutting downward with the blade edge' },
          { chinese: '撩', pinyin: 'liáo', english: 'Upward cut — slicing upward with either edge' },
          { chinese: '点', pinyin: 'diǎn', english: 'Dot/Flick — a quick, small movement with the tip' },
          { chinese: '崩', pinyin: 'bēng', english: 'Snap — a sharp upward flick of the blade' },
          { chinese: '剑指', pinyin: 'jiàn zhǐ', english: 'Sword finger — the non-sword hand formation' },
        ]}
      />

      <TipBlock variant="note" title="Lead with the Body, Not the Arm">
        Every sword technique must originate from the waist and legs, just
        like your empty-hand form. The sword is simply an extension of
        your arm, which is an extension of your torso, which is driven by
        your legs and root. If you swing the sword with arm strength alone,
        you have lost the Tai Chi principle.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Tai Chi Sword Basics"
      />
    </SectionLayout>
  )
}
