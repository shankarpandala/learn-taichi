import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function GraspSparrowRight() {
  return (
    <SectionLayout>
      <h2>Movement 8: Right Grasp the Sparrow's Tail</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '右揽雀尾', pinyin: 'Yòu Lán Què Wěi', english: "Right Grasp the Sparrow's Tail" },
          { chinese: '转体', pinyin: 'Zhuǎn Tǐ', english: 'Turn the Body' },
          { chinese: '抱球过渡', pinyin: 'Bào Qiú Guò Dù', english: 'Transitional Ball-Holding' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        You Lan Que Wei mirrors the left side, performing the same four energies —
        Peng, Lu, Ji, An — on the right. The critical challenge here is the transition:
        turning from the left Grasp the Sparrow's Tail into the right side requires a
        smooth pivot, weight shift, and direction change. The four energies themselves
        are identical in principle but reversed in orientation.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '后坐转体', pinyin: 'Hòu Zuò Zhuǎn Tǐ', english: 'Sit Back, Turn Body', description: 'From the final An of the left side, sit back and turn the waist to the right. The left foot pivots on the heel to adjust the angle. Form a ball with the right hand on top.' },
          { chinese: '右掤', pinyin: 'Yòu Péng', english: 'Right Ward Off', description: 'Step the right foot forward into a bow stance. Raise the right forearm to chest height in the Peng position, palm facing inward.' },
          { chinese: '右捋', pinyin: 'Yòu Lǚ', english: 'Right Roll Back', description: 'Turn the waist to the left, drawing both hands in a downward arc to the left side. Weight shifts to the back (left) leg.' },
          { chinese: '右挤', pinyin: 'Yòu Jǐ', english: 'Right Press', description: 'Shift weight forward into the bow stance. The left palm presses against the inside of the right wrist as both arms press forward together.' },
          { chinese: '右按', pinyin: 'Yòu Àn', english: 'Right Push', description: 'Separate hands, sit back, then push both palms forward with the weight shift. Complete the four energies on the right side.' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>The transition between left and right sides is where the form often breaks down. Keep it smooth.</li>
        <li>When pivoting, the foot turns on the heel — do not lift and replace the foot.</li>
        <li>All four energies follow the same principles as the left side, simply mirrored.</li>
        <li>Maintain consistent speed. Students often rush through the right side because it feels like repetition.</li>
        <li>The ball-holding transition is a brief but important moment of gathering energy before releasing into Peng.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Right Grasp Sparrow's Tail" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Sloppy Transition">
        The pivot from left to right is often performed carelessly. Each degree of
        rotation matters. If the pivot is incomplete, the right bow stance will be
        angled incorrectly and all four energies will be misaligned.
      </TipBlock>
      <TipBlock variant="warning" title="Asymmetric Quality">
        Most people have a dominant side. The right-side energies should be performed with
        the same precision and depth as the left. If your right Peng feels weaker or
        less structured, give it extra practice time.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Practice Both Sides Equally">
        Dedicate the same number of repetitions to the right side as the left. In fact,
        if one side feels weaker, give it additional repetitions until both sides feel
        equally natural and powerful.
      </TipBlock>
      <TipBlock variant="tip" title="Focus on the Pivot">
        Isolate the transition: practice going from the final An on the left into Peng
        on the right, over and over. The pivot, weight shift, and ball-holding should
        become one seamless action.
      </TipBlock>
      <TipBlock variant="note" title="Why Both Sides Matter">
        In push hands and self-defense, attacks can come from either direction. Training
        both sides equally ensures you can respond to any angle. Symmetry in your form
        reflects balance in your practice.
      </TipBlock>
    </SectionLayout>
  )
}
