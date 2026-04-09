import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1Brocade1To4() {
  return (
    <SectionLayout>
      <h2>Eight Pieces of Brocade: Pieces 1 through 4</h2>

      <p>
        The <strong>Baduanjin</strong> (八段锦), or Eight Pieces of Brocade, is
        one of the oldest and most widely practiced Qigong sets in China, with
        a documented history spanning over 800 years. Each piece targets a
        specific organ system according to traditional Chinese medicine, and
        together they form a complete health-maintenance routine that can be
        performed in ten to fifteen minutes.
      </p>

      <ChineseTermBlock
        title="Pieces 1 through 4"
        terms={[
          {
            chinese: '两手托天理三焦',
            pinyin: 'Liǎng shǒu tuō tiān lǐ sānjiāo',
            english: 'Two Hands Hold Up the Sky',
            extra: 'Regulates the Sanjiao (Triple Burner)',
          },
          {
            chinese: '左右开弓似射雕',
            pinyin: 'Zuǒ yòu kāi gōng sì shè diāo',
            english: 'Drawing the Bow to Shoot the Eagle',
            extra: 'Strengthens the Lungs and chest',
          },
          {
            chinese: '调理脾胃须单举',
            pinyin: 'Tiáolǐ pí wèi xū dān jǔ',
            english: 'Separate Heaven and Earth',
            extra: 'Harmonizes the Spleen and Stomach',
          },
          {
            chinese: '五劳七伤往后瞧',
            pinyin: 'Wǔ láo qī shāng wǎng hòu qiáo',
            english: 'Wise Owl Gazes Backward',
            extra: 'Calms the Heart and relieves tension',
          },
        ]}
      />

      <h3>Piece 1: Two Hands Hold Up the Sky</h3>

      <p>
        Stand in Wuji posture with feet shoulder-width apart. Interlace your
        fingers in front of your lower abdomen, palms facing up. On an inhale,
        slowly raise your hands overhead, turning the palms to face the sky as
        your arms straighten. Stretch gently upward through your fingertips
        while pressing your feet into the ground. Hold for a breath, then
        exhale as you lower the hands back to the starting position. This
        movement stretches the entire torso and regulates the{' '}
        <strong>Sanjiao</strong> (Triple Burner), which in TCM governs fluid
        metabolism across the upper, middle, and lower body cavities.
      </p>

      <h3>Piece 2: Drawing the Bow to Shoot the Eagle</h3>

      <p>
        Step out into a wide horse stance. Cross your arms in front of your
        chest with the left arm on the outside. Extend the left hand outward
        as though pushing a bow, with the index finger and thumb extended and
        the other fingers curled. Simultaneously draw the right hand back to
        the right as if pulling a bowstring, elbow driving backward. Your gaze
        follows the extended left hand. Return to center and repeat on the
        opposite side. This piece opens the chest and stretches the muscles
        between the ribs, directly benefiting the <strong>Lungs</strong> and
        improving respiratory capacity.
      </p>

      <h3>Piece 3: Separate Heaven and Earth</h3>

      <p>
        Begin with both hands at the level of your stomach, palms facing up.
        On an inhale, press one hand upward above your head with the palm
        facing the sky, while pressing the other hand downward beside your hip
        with the palm facing the earth. Stretch in both directions as though
        gently pulling taffy between your hands. Return both hands to the
        center and repeat on the other side. This opposing stretch massages
        the internal organs and is said to harmonize the{' '}
        <strong>Spleen and Stomach</strong>, improving digestion and nutrient
        absorption.
      </p>

      <h3>Piece 4: Wise Owl Gazes Backward</h3>

      <p>
        Stand in Wuji posture with arms relaxed at your sides. On a slow
        exhale, turn your head to look behind you over one shoulder while
        simultaneously rotating your torso slightly. Keep your hips facing
        forward and your weight evenly distributed. Turn only as far as is
        comfortable, then inhale as you return to center. Repeat on the other
        side. This piece addresses the <strong>five fatigues and seven
        injuries</strong> mentioned in TCM, calming the Heart and releasing
        tension accumulated in the neck, shoulders, and upper back.
      </p>

      <TipBlock variant="warning" title="Do Not Force the Turn">
        In Piece 4, the rotation should come primarily from the cervical and
        thoracic spine. Never jerk your head or force the twist beyond your
        natural range. Over time, your range of motion will increase
        naturally as the muscles and fascia release.
      </TipBlock>

      <TipBlock variant="tip" title="Breathing Rhythm">
        For all eight pieces, synchronize your breath with the movement.
        Generally, inhale during the expanding or rising phase and exhale
        during the contracting or lowering phase. If coordinating breath
        and movement feels difficult at first, simply breathe naturally and
        let the synchronization develop over weeks of practice.
      </TipBlock>

      <VideoEmbed
        videoId="3G-ZwMFM2Yk"
        title="Baduanjin - Eight Brocades Part 1"
      />
    </SectionLayout>
  )
}
