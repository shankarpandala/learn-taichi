import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S2Brocade5To8() {
  return (
    <SectionLayout>
      <h2>Eight Pieces of Brocade: Pieces 5 through 8</h2>

      <p>
        The second half of the <strong>Baduanjin</strong> (八段锦) shifts focus
        toward the lower body, the kidneys, and the overall consolidation of
        Qi. These four pieces complement the first four by addressing deeper
        organ systems and building internal strength.
      </p>

      <ChineseTermBlock
        title="Pieces 5 through 8"
        terms={[
          {
            chinese: '摇头摆尾去心火',
            pinyin: 'Yáo tóu bǎi wěi qù xīn huǒ',
            english: 'Sway the Head and Shake the Tail',
            extra: 'Dispels excess Heart fire',
          },
          {
            chinese: '两手攀足固肾腰',
            pinyin: 'Liǎng shǒu pān zú gù shèn yāo',
            english: 'Two Hands Hold the Feet',
            extra: 'Strengthens the Kidneys and lower back',
          },
          {
            chinese: '攒拳怒目增气力',
            pinyin: 'Cuán quán nù mù zēng qì lì',
            english: 'Clench the Fists and Glare Fiercely',
            extra: 'Increases Qi and muscular strength',
          },
          {
            chinese: '背后七颠百病消',
            pinyin: 'Bèi hòu qī diān bǎi bìng xiāo',
            english: 'Bouncing on the Toes',
            extra: 'Eliminates the hundred illnesses',
          },
        ]}
      />

      <h3>Piece 5: Sway the Head and Shake the Tail</h3>

      <p>
        Sink into a wide horse stance with hands on your thighs above the
        knees. On an exhale, lean your torso to one side and tilt your head
        in the opposite direction, stretching laterally through the spine.
        Push your tailbone out as though wagging a tail. Return to center
        on the inhale and repeat on the other side. This swaying motion
        clears excess <strong>Heart fire</strong> — a TCM pattern linked to
        anxiety and restlessness — by activating the kidney water element.
      </p>

      <h3>Piece 6: Two Hands Hold the Feet</h3>

      <p>
        Stand with feet together and place both hands on the small of your
        back. On an inhale, lean gently backward. Then exhale and fold
        forward from the hips, sliding your hands down the backs of your
        legs toward your feet. Grasp your toes or ankles if you can, but
        do not force the stretch. Inhale as you rise, running the hands
        back up to the lower back. This piece stretches the entire posterior
        chain and directly nourishes the <strong>Kidneys</strong>, which in
        TCM are the root of vitality and longevity.
      </p>

      <TipBlock variant="safety" title="Protect Your Lower Back">
        If you have lower back issues, bend your knees slightly during the
        forward fold and limit the depth of the stretch. Never bounce at the
        bottom. The backward lean should also remain gentle — a slight arch
        is sufficient.
      </TipBlock>

      <h3>Piece 7: Clench the Fists and Glare Fiercely</h3>

      <p>
        Return to a wide horse stance with loose fists at your waist, palms
        up. On an exhale, punch one fist forward slowly, rotating it palm
        down at full extension. Simultaneously open your eyes wide and glare
        at an imaginary target. Draw the fist back on the inhale and repeat
        with the other hand. The fierce gaze is not merely dramatic; in
        TCM the eyes connect to the Liver, and the intentional glare
        stimulates <strong>Qi and muscular strength</strong> throughout the
        body. This is the most overtly martial of the eight pieces.
      </p>

      <h3>Piece 8: Bouncing on the Toes</h3>

      <p>
        Stand in Wuji posture with feet together and arms relaxed. Rise up
        onto your toes as you inhale, then exhale and drop your heels back
        to the ground with a gentle but definite impact. Allow the vibration
        to travel up through your entire skeleton. Repeat seven times. This
        deceptively simple closing piece is said to{' '}
        <strong>shake off the hundred illnesses</strong>. The gentle impact
        stimulates the Kidney meridian at the Yongquan point (涌泉, KI-1)
        on the sole of each foot and settles Qi stirred during the set.
      </p>

      <TipBlock variant="tip" title="Closing the Set">
        After the final bounce, stand quietly in Wuji for one to two minutes
        with your hands over the lower dantian. This rest allows the Qi to
        settle and consolidate, completing the full cycle of the Baduanjin.
      </TipBlock>

      <TipBlock variant="note" title="Daily Practice Suggestion">
        The complete Baduanjin takes only ten to fifteen minutes. Practicing
        all eight pieces every morning is one of the most time-efficient
        ways to maintain health and internal energy.
      </TipBlock>

      <VideoEmbed
        videoId="3G-ZwMFM2Yk"
        title="Baduanjin - Eight Brocades Part 2"
      />
    </SectionLayout>
  )
}
