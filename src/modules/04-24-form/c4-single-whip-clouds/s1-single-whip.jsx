import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function SingleWhip() {
  return (
    <SectionLayout>
      <h2>Movement 9: Single Whip</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '单鞭', pinyin: 'Dān Biān', english: 'Single Whip' },
          { chinese: '勾手', pinyin: 'Gōu Shǒu', english: 'Hook Hand' },
          { chinese: '弓步', pinyin: 'Gōng Bù', english: 'Bow Stance' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Dan Bian is one of the most iconic and expansive postures in Tai Chi. It features
        the hook hand — a unique hand shape where all five fingertips come together and
        point downward — extended to one side while the opposite palm pushes out into a
        wide bow stance. The posture stretches the body open like the crack of a whip,
        with energy flowing from the hook hand through the spine and out the open palm.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '转体勾手', pinyin: 'Zhuǎn Tǐ Gōu Shǒu', english: 'Turn Body, Form Hook Hand', description: 'From the end of Right Grasp the Sparrow\'s Tail, shift weight onto the right leg and turn the body to the right. Form a hook hand with the right hand by bringing all fingertips together, pointing down.' },
          { chinese: '上步转体', pinyin: 'Shàng Bù Zhuǎn Tǐ', english: 'Step Forward, Turn Body', description: 'Draw the left foot in and then step it out to the left. Begin turning the waist toward the left as the left hand passes in front of the chest.' },
          { chinese: '弓步推掌', pinyin: 'Gōng Bù Tuī Zhǎng', english: 'Bow Stance, Push Palm', description: 'Settle into a wide left bow stance. The left palm turns outward and pushes to the left at shoulder height. The right hook hand remains extended to the right. The body faces forward between the two arms.' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>The hook hand should dangle naturally from a relaxed wrist — do not grip or create tension.</li>
        <li>The stance is wider than a typical bow stance. Both feet should be firmly grounded.</li>
        <li>Energy extends outward in both directions simultaneously: through the hook and through the open palm.</li>
        <li>The body faces roughly forward, halfway between the two hands. Do not over-rotate toward either side.</li>
        <li>Keep the shoulders level and dropped. The wide posture tends to pull one shoulder up.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Single Whip" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Tense Hook Hand">
        The hook hand should be light and relaxed. Beginners often squeeze the fingertips
        together tightly, which creates tension that travels up the arm and into the
        shoulder. Let the fingers gather softly, as if holding a small bead.
      </TipBlock>
      <TipBlock variant="warning" title="Collapsing the Chest">
        The wide, open posture of Single Whip can cause the chest to cave inward. Maintain
        an open chest with the sternum slightly lifted. The sensation should be expansive
        and proud, not contracted.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Hold the Posture">
        Single Whip is an excellent posture for static standing practice. Hold the final
        position for 30 seconds to two minutes. This builds leg strength, tests your
        alignment, and develops the ability to maintain relaxation under effort.
      </TipBlock>
      <TipBlock variant="tip" title="Feel the Whip Line">
        Imagine a line of energy running from the tip of your right hook hand, through
        your right arm, across your back, through the left arm, and out the left palm.
        This connected line is the "whip" — practice until you can feel it as one
        continuous thread.
      </TipBlock>
    </SectionLayout>
  )
}
