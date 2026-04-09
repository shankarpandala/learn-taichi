import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function RepulseMonkey() {
  return (
    <SectionLayout>
      <h2>Movement 6: Repulse Monkey</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '倒卷肱', pinyin: 'Dào Juǎn Gōng', english: 'Reverse Reeling Forearm (Repulse Monkey)' },
          { chinese: '退步', pinyin: 'Tuì Bù', english: 'Step Backward' },
          { chinese: '推掌', pinyin: 'Tuī Zhǎng', english: 'Push Palm' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Dao Juan Gong is the first backward-stepping movement in the 24-Form. You
        retreat while simultaneously pushing one palm forward and withdrawing the other
        to the hip. This creates a paradox central to Tai Chi philosophy: retreating is
        not weakness but a strategic repositioning. The name "Repulse Monkey" refers to
        the application of fending off a quick, grabbing opponent.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '翻掌转腰', pinyin: 'Fān Zhǎng Zhuǎn Yāo', english: 'Turn Palm, Rotate Waist', description: 'Turn the right palm face-up and circle the right arm back and up to ear height. The waist turns to the right to guide the arm.' },
          { chinese: '退步推掌', pinyin: 'Tuì Bù Tuī Zhǎng', english: 'Step Back, Push Palm', description: 'Step the right foot straight back. As the weight shifts onto it, push the right palm forward past the ear while drawing the left hand back to the hip, palm up.' },
          { chinese: '交替重复', pinyin: 'Jiāo Tì Chóng Fù', english: 'Alternate and Repeat', description: 'Repeat on the opposite side: left arm circles back, left foot steps back, left palm pushes forward. Perform four total repetitions.' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>Step directly behind you — not diagonally. Keep the path straight to maintain a stable base.</li>
        <li>The pushing palm and the withdrawing hand move simultaneously, powered by waist rotation.</li>
        <li>Look at the pushing hand as it extends. The gaze follows the forward intention.</li>
        <li>When stepping back, place the toes first, then settle the whole foot. This is the reverse of forward stepping.</li>
        <li>Keep the torso upright. Leaning forward while retreating is a very common error.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Repulse Monkey" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Stepping Diagonally">
        When stepping backward, many students angle the foot outward, creating a zigzag
        path. Step straight back along your original line. This preserves your center and
        keeps your hips square.
      </TipBlock>
      <TipBlock variant="warning" title="Looking Behind You">
        It is natural to want to see where you are stepping. Resist this urge — the gaze
        should stay forward, following the pushing hand. Trust your spatial awareness and
        practice in a clear space.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Practice Against a Wall">
        Stand about six feet from a wall and retreat toward it. The wall gives you a
        reference for straight-line stepping and lets you know when you have completed
        the correct number of repetitions.
      </TipBlock>
      <TipBlock variant="tip" title="Isolate the Arm Circle">
        Before combining with footwork, practice just the arm circle: palm turns up,
        swings back, rises to the ear, then pushes forward. Repeat 10 times on each
        side until the path is smooth and natural.
      </TipBlock>
    </SectionLayout>
  )
}
