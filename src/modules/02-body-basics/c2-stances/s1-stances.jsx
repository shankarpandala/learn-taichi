import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseCard from '../../../components/content/PoseCard.jsx'

export default function Stances() {
  return (
    <SectionLayout>
      <h2>Fundamental Tai Chi Stances</h2>

      <p>
        Stances are the foundation of every Tai Chi movement. Each stance
        defines how weight is distributed between the legs, how the hips are
        oriented, and what transitions are possible. Mastering these seven key
        stances gives you the vocabulary to perform any form or application with
        stability and grace.
      </p>

      <ChineseTermBlock
        title="Stance Vocabulary"
        terms={[
          { chinese: '步', pinyin: 'Bu', english: 'Step / Stance' },
          { chinese: '虚', pinyin: 'Xu', english: 'Empty / Insubstantial' },
          { chinese: '实', pinyin: 'Shi', english: 'Full / Substantial' },
          { chinese: '重心', pinyin: 'Zhong Xin', english: 'Center of Gravity' },
        ]}
      />

      <VideoEmbed videoId="bcpelNJTDbY" title="Fundamental Tai Chi Stances" />

      <h3>The Seven Key Stances</h3>

      <p>
        Weight distribution is shown as front/back (or left/right for symmetric
        stances). These ratios are approximate guides -- the exact distribution
        shifts fluidly during form practice.
      </p>

      <PoseCard
        chinese="无极桩"
        pinyin="Wuji Zhuang"
        english="Wuji Stance (50/50)"
        description="The primordial neutral stance. Feet shoulder-width and parallel, weight evenly distributed. Arms hang naturally at the sides. This is the starting and ending position for most forms. It embodies stillness before movement, potential before action."
      />

      <PoseCard
        chinese="弓步"
        pinyin="Gong Bu"
        english="Bow Stance (70/30)"
        description="The most common moving stance in Tai Chi. The front knee bends deeply, tracking over the toes, carrying about 70% of the weight. The rear leg extends back with a straight but not locked knee. Feet are shoulder-width apart laterally (not on a tightrope). This stance powers most forward attacks and ward-off movements."
      />

      <PoseCard
        chinese="马步"
        pinyin="Ma Bu"
        english="Horse Stance (50/50)"
        description="Feet are wider than shoulder-width, toes pointing slightly outward. Both knees bend equally, as if sitting on a horse. Weight is evenly split. The spine remains vertical. This stance builds leg endurance and appears in movements requiring lateral stability."
      />

      <PoseCard
        chinese="虚步"
        pinyin="Xu Bu"
        english="Empty / Cat Stance (10/90)"
        description="Nearly all weight sits on the back leg, which bends deeply. The front foot touches the ground lightly with just the toe or ball of the foot, carrying only about 10% of the weight. This stance allows the front leg to kick, step, or retreat instantly without weight transfer. It appears in movements like 'Play the Lute' and 'White Crane Spreads Wings.'"
      />

      <PoseCard
        chinese="独立步"
        pinyin="Du Li Bu"
        english="Crane / Single-Leg Stance (0/100)"
        description="All weight rests on one leg while the other knee lifts in front of the body. The standing leg maintains a soft knee and the raised thigh is roughly parallel to the ground. This stance develops balance and appears in 'Golden Rooster Stands on One Leg.' Root deeply through the standing foot and keep the hips level."
      />

      <PoseCard
        chinese="叉步"
        pinyin="Cha Bu"
        english="Cross Stance"
        description="One foot crosses behind the other, with the rear foot on its toes. Weight distribution varies by context. This transitional stance appears when changing direction or in spinning movements. It requires careful knee alignment to avoid twisting the joints."
      />

      <PoseCard
        chinese="仆步"
        pinyin="Pu Bu"
        english="Drop Stance"
        description="A deep, low stance where one leg bends fully while the other extends straight to the side with the foot flat on the ground. Most weight loads the bent leg. This stance appears in 'Snake Creeps Down' and demands considerable flexibility in the hips and inner thighs. Approach it gradually over weeks of practice."
      />

      <TipBlock variant="tip" title="Train Stances Separately">
        <p>
          Before embedding stances into forms, practice holding each one
          individually for 30-60 seconds. Focus on correct knee alignment,
          weight distribution, and a relaxed upper body. This builds the leg
          strength and body awareness needed for smooth transitions.
        </p>
      </TipBlock>

      <TipBlock variant="safety" title="Protect Your Knees">
        <p>
          In all bent-knee stances, ensure the knee does not extend past the
          toes and always points in the same direction as the foot. If you feel
          sharp pain in any stance, rise slightly to reduce depth. Depth comes
          with time and should never be forced.
        </p>
      </TipBlock>

      <blockquote>
        "The legs are the root, the waist is the commander, and the hands
        express the intent." Without solid stances, neither waist nor hands
        can do their work.
      </blockquote>
    </SectionLayout>
  )
}
