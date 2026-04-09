import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'

export default function S1SilkReelingBasics() {
  return (
    <SectionLayout>
      <h2>Silk Reeling: The Foundations of Spiral Energy</h2>

      <p>
        Silk Reeling, or <strong>Chan Si Gong</strong> (缠丝功), is the
        signature training method of Chen-style Tai Chi and one of the most
        valuable exercises for practitioners of any style. The name comes
        from the image of drawing silk from a cocoon: if you pull too fast
        or jerk the thread, it snaps; if you pull too slowly or unevenly,
        it tangles. The movement must be continuous, smooth, and spiraling
        — just like the energy pathways cultivated in this practice.
      </p>

      <ChineseTermBlock
        title="Silk Reeling Vocabulary"
        terms={[
          { chinese: '缠丝功', pinyin: 'chán sī gōng', english: 'Silk Reeling Exercises' },
          { chinese: '缠丝劲', pinyin: 'chán sī jìn', english: 'Silk Reeling Energy / spiral force' },
          { chinese: '丹田', pinyin: 'dāntián', english: 'Elixir field (energy center below the navel)' },
          { chinese: '顺缠', pinyin: 'shùn chán', english: 'Forward reeling (outward spiral)' },
          { chinese: '逆缠', pinyin: 'nì chán', english: 'Reverse reeling (inward spiral)' },
        ]}
      />

      <h3>Why Silk Reeling Matters</h3>

      <p>
        In Chen-style Tai Chi, every movement contains a spiraling quality.
        The punch spirals, the block spirals, even weight shifts involve a
        subtle rotational component. Silk Reeling exercises isolate and
        develop this spiral so it becomes second nature. Practitioners of
        Yang, Wu, and Sun styles also benefit, as silk reeling deepens the
        connection between the <strong>dantian</strong> and the extremities,
        making every movement more coordinated and internally connected.
      </p>

      <h3>The Core Principle: Movement from the Waist and Dantian</h3>

      <p>
        The defining characteristic of silk reeling is that all movement
        originates from the waist and dantian, not from the arms or legs
        acting independently. The waist rotates, and that rotation propagates
        outward through the torso, into the shoulders, down the arms, and
        into the fingertips as a continuous spiral. Simultaneously, the
        rotation travels downward through the hips, legs, and into the feet.
        Nothing moves in isolation. The classics describe this as{' '}
        <strong>"one part moves, all parts move"</strong> (一动无有不动).
      </p>

      <h3>Three Essential Silk Reeling Exercises</h3>

      <ol>
        <li>
          <strong>Single-hand reeling:</strong> Stand in a comfortable
          shoulder-width stance with knees slightly bent. Extend one arm in
          front of you at chest height. Begin rotating your waist slowly from
          side to side. Let the rotation travel through the shoulder and arm,
          causing the hand to trace smooth, continuous circles in the air.
          The palm rotates between facing up (forward reeling, shun chan) and
          facing down (reverse reeling, ni chan). Practice five minutes on
          each side. This is the foundational exercise and should be
          mastered before moving on.
        </li>
        <li>
          <strong>Double-hand reeling:</strong> Extend both arms and perform
          the same waist-driven spiral with both hands in coordinated
          patterns. The hands can mirror each other or move in opposition
          (one forward, one reverse). This develops bilateral coordination
          and strengthens the connection between both sides of the body.
        </li>
        <li>
          <strong>Full-body coiling:</strong> Add weight shifting and
          stepping to the upper-body reeling. As the waist turns, shift your
          weight from one leg to the other, allowing the spiral to travel
          all the way down into the feet. The entire body becomes one
          connected coil of movement, from the fingertips through the core
          and into the ground. This is the most advanced exercise and
          directly prepares you for the spiraling movements in the Chen
          forms.
        </li>
      </ol>

      <TipBlock variant="tip" title="Slow Down and Feel the Spiral">
        Move slowly and pay close attention to the sensation of the spiral
        traveling through your whole body. If you can feel the rotation
        connecting your fingertips to your feet through the dantian, you
        are on the right track. Speed is the enemy of awareness in silk
        reeling practice.
      </TipBlock>

      <TipBlock variant="warning" title="Common Mistakes">
        The most common error is moving the arms independently of the waist.
        If your hands are circling but your waist is still, you are waving
        your arms, not reeling silk. The spirals should feel effortless
        once the coordination is correct — use relaxation, not tension.
      </TipBlock>

      <h3>Integrating Silk Reeling into Your Practice</h3>

      <p>
        Silk reeling can serve as a warm-up, a standalone practice, or a
        supplementary drill. Ten to fifteen minutes before any Tai Chi form
        will noticeably improve movement quality. Over months of practice,
        the spiral energy becomes embedded in your body mechanics and appears
        naturally in everything you do.
      </p>

      <VideoEmbed
        videoId="bcpelNJTDbY"
        title="Silk Reeling Exercises"
      />
    </SectionLayout>
  )
}
