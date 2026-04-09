import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1JointLoosening() {
  return (
    <SectionLayout>
      <h2>Joint Loosening Warm-Up Sequence</h2>

      <p>
        Every Tai Chi or Qigong session should begin with a systematic warm-up
        that opens and mobilizes every major joint in the body. Known in Chinese
        as <strong>huodong guanjie</strong> (活动关节), joint loosening prepares
        your tendons, ligaments, and synovial fluid for the slow, controlled
        movements ahead. The sequence proceeds from head to feet, ensuring
        nothing is overlooked.
      </p>

      <ChineseTermBlock
        title="Key Terms"
        terms={[
          { chinese: '活动关节', pinyin: 'huódòng guānjié', english: 'Joint mobilization' },
          { chinese: '热身', pinyin: 'rèshēn', english: 'Warm-up' },
          { chinese: '放松', pinyin: 'fàngsōng', english: 'Relaxation / release tension' },
        ]}
      />

      <h3>The Head-to-Feet Sequence</h3>

      <p>
        Perform each movement gently and slowly. The goal is not to stretch to
        your maximum range but to wake up each joint with smooth, circular
        motion. Repeat each movement six to eight times in each direction.
      </p>

      <ol>
        <li>
          <strong>Neck rotations:</strong> Drop your chin toward your chest
          and slowly roll your head in a half-circle from shoulder to shoulder.
          Avoid full backward circles to protect the cervical spine. Breathe
          naturally and let gravity do most of the work.
        </li>
        <li>
          <strong>Shoulder rolls:</strong> Lift both shoulders toward your ears,
          roll them backward and down, then forward and up. Feel the shoulder
          blades glide across your back. Reverse direction after several reps.
        </li>
        <li>
          <strong>Arm swings:</strong> Let your arms hang loosely and swing them
          forward and backward like pendulums, then side to side across your
          body. Keep the shoulders relaxed and let momentum carry the arms.
        </li>
        <li>
          <strong>Wrist circles:</strong> Interlace your fingers and rotate
          both wrists together in smooth circles. Then shake your hands loosely
          for a few seconds to release any remaining stiffness.
        </li>
        <li>
          <strong>Waist rotations:</strong> Place your hands on your hips and
          rotate your torso in large, slow circles. Keep your feet rooted and
          knees slightly bent. This warms up the lumbar spine and the muscles
          of the lower back.
        </li>
        <li>
          <strong>Hip circles:</strong> With hands still on hips, draw large
          circles with your pelvis as if hula-hooping. This opens the hip
          joints (kua) which are essential for every Tai Chi posture.
        </li>
        <li>
          <strong>Knee circles:</strong> Bring your feet together, bend your
          knees slightly, and place your palms on your kneecaps. Rotate both
          knees together in small circles, then reverse. Keep the movements
          small and controlled.
        </li>
        <li>
          <strong>Ankle rotations:</strong> Shift your weight to one foot and
          lift the other slightly off the ground. Draw circles with your toes,
          rotating the ankle joint fully. Switch feet and repeat.
        </li>
      </ol>

      <TipBlock variant="safety" title="Protect Your Knees">
        When performing knee circles, keep the range of motion small and
        never force the joint past its comfortable limit. If you have a
        pre-existing knee condition, reduce the bend and move even more
        gently. Pain is a signal to stop, not push through.
      </TipBlock>

      <h3>Why Warming Up Matters</h3>

      <p>
        Cold muscles and stiff joints cannot execute Tai Chi movements with
        the fluidity and relaxation the art demands. A proper warm-up
        increases blood flow to the muscles, raises your core temperature
        slightly, and signals to your nervous system that it is time to
        transition from daily activity into mindful practice. Skipping the
        warm-up is one of the most common mistakes beginners make.
      </p>

      <TipBlock variant="tip" title="Make It a Ritual">
        Treat the warm-up as the first chapter of your practice, not an
        obstacle before the real thing. Use this time to quiet your mind,
        deepen your breath, and arrive fully in the present moment.
      </TipBlock>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Joint Loosening Warm-Up Routine"
      />
    </SectionLayout>
  )
}
