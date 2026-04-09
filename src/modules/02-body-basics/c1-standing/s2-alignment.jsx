import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseCard from '../../../components/content/PoseCard.jsx'

export default function Alignment() {
  return (
    <SectionLayout>
      <h2>Postural Alignment: The Ten Key Points</h2>

      <p>
        Correct alignment is the invisible architecture of Tai Chi. Without it,
        movement becomes muscular effort rather than effortless flow. Traditional
        teachers distill alignment into a series of checkpoints that run from the
        crown of the head to the soles of the feet. Master these principles in
        standing practice and they will carry into every form and application.
      </p>

      <ChineseTermBlock
        title="Alignment Vocabulary"
        terms={[
          { chinese: '虚领顶劲', pinyin: 'Xu Ling Ding Jin', english: 'Head Suspended from Above' },
          { chinese: '含胸拔背', pinyin: 'Han Xiong Ba Bei', english: 'Hollow the Chest, Round the Back' },
          { chinese: '沉肩坠肘', pinyin: 'Chen Jian Zhui Zhou', english: 'Sink the Shoulders, Drop the Elbows' },
          { chinese: '松腰', pinyin: 'Song Yao', english: 'Relax the Waist' },
          { chinese: '尾闾中正', pinyin: 'Wei Lu Zhong Zheng', english: 'Tailbone Centered and Upright' },
        ]}
      />

      <h3>The Alignment Checklist (Top to Bottom)</h3>

      <p>
        Work through these points sequentially. Over time the corrections become
        automatic, but in the beginning, run through this ordered checklist each
        time you stand or begin a form.
      </p>

      <ol>
        <li>
          <strong>Head suspended from above (Xu Ling Ding Jin):</strong> Imagine a
          golden thread lifting the crown of the head toward the sky. The neck
          lengthens naturally without straining upward.
        </li>
        <li>
          <strong>Chin gently tucked:</strong> Draw the chin slightly back and
          down, as if nodding in quiet agreement. This straightens the cervical
          spine and opens the back of the neck.
        </li>
        <li>
          <strong>Shoulders relaxed and sunk (Chen Jian):</strong> Let the
          shoulders melt downward away from the ears. Most people carry chronic
          tension here -- consciously release it on every exhale.
        </li>
        <li>
          <strong>Elbows dropped (Zhui Zhou):</strong> Regardless of arm
          position, the elbows always carry a sense of heaviness, pointing
          downward. This connects the arm structure to the body.
        </li>
        <li>
          <strong>Chest slightly hollowed (Han Xiong):</strong> Soften the
          sternum inward just a fraction. This is not a slump -- it is a subtle
          release that allows the upper back to gently round and open.
        </li>
        <li>
          <strong>Upper back slightly rounded (Ba Bei):</strong> As the chest
          hollows, the area between the shoulder blades opens and fills. This
          creates the connected "turtle shell" back prized in Tai Chi.
        </li>
        <li>
          <strong>Lower back relaxed (Song Yao):</strong> Release the lumbar
          curve without flattening it entirely. The waist should feel supple and
          ready to turn freely in any direction.
        </li>
        <li>
          <strong>Tailbone tucked and centered (Wei Lu Zhong Zheng):</strong> Drop
          the tailbone straight down as if a small weight hangs from it. This
          prevents the lower back from arching excessively.
        </li>
        <li>
          <strong>Knees tracking over toes:</strong> In any bent-knee position,
          the kneecap should aim in the same direction as the toes. This
          protects the knee joint from twisting forces.
        </li>
        <li>
          <strong>Weight rooted through the feet:</strong> Feel the entire sole
          of each foot pressing into the ground. The weight settles slightly
          forward of the heel, into the center of the foot, creating a stable
          and lively root.
        </li>
      </ol>

      <TipBlock variant="warning" title="Never Lock Your Knees">
        <p>
          Locked knees cut off the flow of energy and structural connection
          between the upper and lower body. They also place dangerous shear
          force on the joint. Always maintain a soft, slight bend -- even when
          the leg appears straight. If your knees ache during practice, you are
          likely either locking them or bending too deeply.
        </p>
      </TipBlock>

      <h3>How to Practice Alignment</h3>

      <p>
        Stand in Zhan Zhuang and slowly scan from head to feet using the
        checklist above. Spend 3-5 breaths on each point, noticing what needs to
        adjust. Over weeks of repetition the scan becomes faster and more
        intuitive.
      </p>

      <PoseCard
        chinese="中正安舒"
        pinyin="Zhong Zheng An Shu"
        english="Centered, Upright, Calm, and Comfortable"
        description="The goal of alignment is captured in this classical phrase. When every joint is correctly placed, the body feels centered and upright without rigidity, calm without collapse, and comfortable without laziness. It is a dynamic equilibrium, not a static pose."
      />

      <TipBlock variant="note" title="Alignment Is a Lifelong Practice">
        <p>
          Even advanced practitioners refine their alignment daily. Each layer of
          tension you release reveals a subtler layer beneath. Do not expect
          perfection -- aim for gradual, honest improvement. A mirror or a
          partner's eyes can reveal habits you cannot feel.
        </p>
      </TipBlock>

      <blockquote>
        "When one part moves, every part moves. When one part is still, every
        part is still." Alignment is what makes this whole-body unity possible.
      </blockquote>
    </SectionLayout>
  )
}
