import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseCard from '../../../components/content/PoseCard.jsx'

export default function Walking() {
  return (
    <SectionLayout>
      <h2>Tai Chi Walking: The Art of Mindful Movement</h2>

      <p>
        Tai Chi walking (太极步) is radically different from ordinary walking. In
        everyday life, you fall forward and catch yourself with each step. In Tai Chi,
        you shift your weight completely before placing the stepping foot, maintaining
        perfect balance throughout the entire process. This deliberate, controlled way
        of moving is the foundation for every transition in the Tai Chi form and is
        one of the most valuable exercises a practitioner can train.
      </p>

      <ChineseTermBlock
        title="Walking Vocabulary"
        terms={[
          { chinese: '太极步', pinyin: 'Tài Jí Bù', english: 'Tai Chi Walking / Tai Chi Step' },
          { chinese: '迈步如猫行', pinyin: 'Mài Bù Rú Māo Xíng', english: 'Step like a cat walking' },
          { chinese: '虚实分明', pinyin: 'Xū Shí Fēn Míng', english: 'Clearly distinguish empty and full' },
          { chinese: '上步', pinyin: 'Shàng Bù', english: 'Step forward' },
          { chinese: '退步', pinyin: 'Tuì Bù', english: 'Step backward' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Tai Chi Walking Practice" />

      <h3>The Core Principle: Shift Before You Step</h3>

      <p>
        The single most important rule of Tai Chi walking is this: <strong>shift your
        weight completely onto the standing leg before you move the stepping foot.</strong> The
        foot that is about to step must be entirely empty — carrying zero weight — so
        that it can be placed with precision and control. At no point during the step
        should you be caught between two feet with your balance compromised.
      </p>

      <PoseCard
        chinese="太极步"
        pinyin="Tài Jí Bù"
        english="Tai Chi Walk"
        description="Begin in a natural standing posture. Shift all your weight onto the right leg until the left foot is completely empty and can be lifted without any wobble. Slowly extend the left foot forward, touching the heel to the ground first. Gradually roll the foot down and begin shifting your weight forward onto the left leg. Once the weight is fully on the left leg, the right foot becomes empty and the cycle repeats."
      />

      <h3>Forward Walking: Heel First</h3>

      <ol>
        <li>Stand with all weight on the rear leg. The front foot is completely empty.</li>
        <li>Lift the empty foot and extend it forward in a gentle arc.</li>
        <li>Place the heel on the ground first, toes raised slightly off the floor.</li>
        <li>Slowly roll the foot down from heel to ball as you begin to shift weight forward.</li>
        <li>Continue the weight shift until the front leg carries 70% and the rear carries 30% (bow stance).</li>
        <li>To take the next step, shift all weight onto the front leg, empty the rear foot, and repeat.</li>
      </ol>

      <h3>Backward Walking: Toe First</h3>

      <ol>
        <li>Stand with all weight on the front leg. The rear foot is completely empty.</li>
        <li>Lift the empty foot and reach it backward.</li>
        <li>Place the ball of the foot (toes) on the ground first, heel raised.</li>
        <li>Slowly lower the heel as you shift weight onto the rear leg.</li>
        <li>Continue until the rear leg carries the majority of the weight.</li>
        <li>Empty the front foot and repeat the process for the next step backward.</li>
      </ol>

      <TipBlock variant="tip" title="Daily Walking Practice">
        Practice Tai Chi walking slowly back and forth for 10 minutes daily. Choose
        a straight path of about 10 to 15 feet. Walk forward to one end, pause, then
        walk backward to the other. This simple exercise will dramatically improve
        your balance, leg strength, and the quality of your form transitions. It is
        one of the highest-value training methods you can do on your own.
      </TipBlock>

      <h3>Key Points to Remember</h3>

      <ul>
        <li>
          <strong>Step like a cat:</strong> Place each foot silently and deliberately,
          as though walking on thin ice. A cat never commits its weight until the paw
          has tested the ground.
        </li>
        <li>
          <strong>Maintain your height:</strong> Do not bob up and down as you walk.
          Keep your head at a consistent level by bending the supporting knee evenly
          throughout the weight transfer.
        </li>
        <li>
          <strong>Keep the hips level:</strong> Avoid swaying side to side. The hips
          should remain square and stable, moving forward or backward as a unit.
        </li>
        <li>
          <strong>Smooth and continuous:</strong> There should be no jerky stops or
          sudden starts. The weight transfer flows like water — constant, even, and
          unbroken from beginning to end.
        </li>
      </ul>

      <TipBlock variant="warning" title="Common Mistakes to Avoid">
        Do not lean your torso forward or backward to initiate the weight shift. The
        shift comes from the legs and hips while the spine remains upright. Also avoid
        stepping too wide or too narrow — keep the feet on parallel tracks roughly
        shoulder-width apart, just as in normal walking width.
      </TipBlock>

      <blockquote>
        "Step like a cat walking — light, silent, and always in perfect balance.
        Each step should be so controlled that you could stop at any point and
        remain completely stable." — Traditional Tai Chi teaching
      </blockquote>

      <p>
        Tai Chi walking is a complete practice in itself. Many masters consider it
        the single best exercise for developing the body mechanics that underlie all
        Tai Chi skill. Give it the time and attention it deserves, and you will notice
        the benefits not only in your form practice but in the way you carry yourself
        through everyday life.
      </p>
    </SectionLayout>
  )
}
