import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function HighPatOnHorse() {
  return (
    <SectionLayout>
      <h2>Movement 12: High Pat on Horse</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '高探马', pinyin: 'Gāo Tàn Mǎ', english: 'High Pat on Horse' },
          { chinese: '虚步', pinyin: 'Xū Bù', english: 'Empty Stance' },
          { chinese: '探掌', pinyin: 'Tàn Zhǎng', english: 'Extending Palm (probing)' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Gao Tan Ma is an important transitional posture that connects the Single Whip
        and Cloud Hands section to the kicks that follow. The name evokes a rider
        reaching up to pat the neck of a tall horse. In practice, this movement involves
        shifting into an empty stance while extending one palm forward at face height —
        a probing, reaching gesture that tests the space ahead before committing to the
        more aggressive kicking techniques.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '跟步收手', pinyin: 'Gēn Bù Shōu Shǒu', english: 'Follow Step, Gather Hands', description: 'From Single Whip, release the hook hand and half-step the right foot forward. Both hands begin drawing toward the body.' },
          { chinese: '虚步探掌', pinyin: 'Xū Bù Tàn Zhǎng', english: 'Empty Stance, Extend Palm', description: 'Shift weight fully onto the right leg. The left foot slides forward to rest on its toes in an empty stance. The right palm extends forward at face height (palm down), while the left hand withdraws to the hip (palm up).' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>The right palm extends forward with a slight downward angle — palm facing down, fingers forward.</li>
        <li>The empty stance places the left foot lightly on the ground with no weight on it.</li>
        <li>The extending hand is a probing, exploring gesture, not an aggressive strike.</li>
        <li>Keep the right elbow slightly bent. A fully locked arm creates tension and poor structure.</li>
        <li>The body should feel tall and centered over the back leg, not leaning forward toward the hand.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="High Pat on Horse" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Reaching Too Far Forward">
        Extending the palm too far pulls you off balance. The hand should arrive at a
        comfortable distance where your structure remains intact. If you feel strain in
        the shoulder, you have reached too far.
      </TipBlock>
      <TipBlock variant="warning" title="Weight on the Front Foot">
        This is an empty stance — the front foot carries almost no weight. Many students
        unconsciously put weight forward because the extending hand draws their attention
        ahead. Keep your center anchored over the back leg.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Use as a Balance Drill">
        High Pat on Horse is excellent for single-leg balance training. Hold the final
        posture for 30 seconds on each side. This builds the stability you will need
        for the heel kicks that follow in the form.
      </TipBlock>
      <TipBlock variant="tip" title="Connect to What Comes Next">
        Think of High Pat on Horse as preparation for kicking. The empty stance is
        already freeing your front leg. The extending palm is already testing the
        distance. Practice the transition into the right heel kick until it feels
        like one continuous thought.
      </TipBlock>
      <TipBlock variant="note" title="Martial Application">
        The extending palm can be used to intercept or redirect an incoming strike.
        The withdrawn hand at the hip is ready to follow up with a counterstrike.
        This two-hand coordination is fundamental to Tai Chi combat strategy.
      </TipBlock>
    </SectionLayout>
  )
}
