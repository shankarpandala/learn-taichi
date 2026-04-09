import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2SelfMassage() {
  return (
    <SectionLayout>
      <h2>Self-Massage: Zi Wo An Mo</h2>

      <p>
        Self-massage, or <strong>Zi Wo An Mo</strong> (自我按摩), is a
        traditional warm-up and cool-down practice used in Chinese martial
        arts and Qigong for centuries. By stimulating the skin, muscles, and
        acupressure points with your own hands, you encourage the smooth flow
        of Qi and blood throughout the body. This practice sharpens body
        awareness and gently wakes up the nervous system before training.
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

      <p>
        Begin by rubbing your palms together briskly until they feel warm.
        This activates the <strong>Laogong</strong> point (劳宫, PC-8) in the
        center of each palm. Then apply the warm palms to different areas of
        the head and face:
      </p>

      <ul>
        <li>
          <strong>Face rubbing:</strong> Place your warm palms over your face
          and stroke upward from the chin, across the cheeks, and over the
          forehead. Repeat eight to ten times. This stimulates circulation in
          the facial tissues and helps relieve tension around the jaw and eyes.
        </li>
        <li>
          <strong>Ear pulling:</strong> Grasp the outer rim of each ear between
          thumb and index finger. Gently pull upward, outward, and downward
          along the entire ear. In traditional Chinese medicine, the ear is a
          microsystem of the whole body, so stimulating it benefits overall
          vitality.
        </li>
        <li>
          <strong>Scalp tapping:</strong> Using your fingertips, lightly tap
          all over the scalp as though playing a gentle rain pattern on a drum.
          Move from the forehead to the crown and down to the base of the
          skull. This invigorates the many meridian points on the head.
        </li>
      </ul>

      <h3>Arms and Legs: Meridian Patting</h3>

      <p>
        Traditional Chinese medicine identifies twelve primary meridians that
        run along the arms and legs. By patting along these pathways, you
        encourage Qi and blood circulation through the channels. Use a relaxed,
        cupped hand to create a gentle slapping contact:
      </p>

      <ul>
        <li>
          <strong>Arms:</strong> Starting from the shoulder, pat down the
          inside of one arm (the yin channels) all the way to the fingertips.
          Then turn the arm and pat back up along the outside (the yang
          channels) from the hand to the shoulder. Repeat three times on
          each arm.
        </li>
        <li>
          <strong>Legs:</strong> Pat down the outside and front of each leg
          from hip to ankle, then pat back up the inside of the leg from ankle
          to groin. The inside of the leg carries the yin meridians (kidney,
          liver, spleen), while the outside carries the yang meridians
          (gallbladder, stomach, bladder).
        </li>
      </ul>

      <TipBlock variant="note" title="Patting Pressure">
        The patting should feel pleasantly stimulating, never painful. Use
        enough force to feel a slight warmth or tingling in the area. If you
        have bruises, varicose veins, or skin conditions, pat more lightly or
        skip those areas entirely.
      </TipBlock>

      <h3>Shaking the Hands and Wrists</h3>

      <p>
        To finish the self-massage sequence, hold your arms out in front of
        you and shake your hands and wrists vigorously for approximately
        thirty seconds. Let the fingers flap loosely and the wrists go
        completely limp. This releases accumulated tension in the forearms and
        hands, which tend to hold stress from daily activities like typing or
        gripping. You should feel a pleasant tingling sensation in your
        fingertips when you stop.
      </p>

      <TipBlock variant="tip" title="Use Self-Massage as a Cool-Down Too">
        Self-massage is equally valuable at the end of practice. After your
        form or standing meditation, a few minutes of patting and rubbing
        helps distribute Qi evenly and returns the body to a calm, balanced
        state before you resume daily activities.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Self-Massage Techniques"
      />
    </SectionLayout>
  )
}
