import SectionLayout from '../../../components/content/SectionLayout.jsx'
import VideoEmbed from '../../../components/content/VideoEmbed.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import MovementList from '../../../components/content/MovementList.jsx'

export default function GraspSparrowLeft() {
  return (
    <SectionLayout>
      <h2>Movement 7: Left Grasp the Sparrow's Tail</h2>
      <ChineseTermBlock
        title="Key Terminology"
        terms={[
          { chinese: '左揽雀尾', pinyin: 'Zuǒ Lán Què Wěi', english: "Left Grasp the Sparrow's Tail" },
          { chinese: '掤', pinyin: 'Péng', english: 'Ward Off (expanding energy)' },
          { chinese: '捋', pinyin: 'Lǚ', english: 'Roll Back (yielding energy)' },
          { chinese: '挤', pinyin: 'Jǐ', english: 'Press (squeezing energy)' },
          { chinese: '按', pinyin: 'Àn', english: 'Push (downward-forward energy)' },
        ]}
      />

      <h3>Overview</h3>
      <p>
        Zuo Lan Que Wei is the single most important movement in the 24-Form. It
        contains the four primary energies of Tai Chi — Peng, Lu, Ji, and An — which
        form the foundation of push hands practice and all martial applications. This
        left-side version introduces each energy in sequence. Mastering this movement
        means understanding the core vocabulary of Tai Chi.
      </p>

      <h3>Step-by-Step Description</h3>
      <MovementList
        movements={[
          { chinese: '掤', pinyin: 'Péng', english: 'Ward Off', description: 'Step left into a bow stance while raising the left forearm to chest height, palm facing inward. The arm creates a rounded, expansive structure like holding a large ball against your chest.' },
          { chinese: '捋', pinyin: 'Lǚ', english: 'Roll Back', description: 'Turn the waist to the right, drawing both hands in a downward arc to the right side. The weight shifts to the back leg. You are redirecting incoming force to the side.' },
          { chinese: '挤', pinyin: 'Jǐ', english: 'Press', description: 'Shift the weight forward again into the bow stance. The right palm presses against the inside of the left wrist, and both arms press forward together at chest height.' },
          { chinese: '按', pinyin: 'Àn', english: 'Push', description: 'Separate the hands to shoulder width, sit back, then push both palms forward and slightly downward as the weight shifts into the bow stance. Palms face forward.' },
        ]}
      />

      <h3>Key Points</h3>
      <ul>
        <li>Peng is an outward, expanding energy — the arm should feel buoyant, not rigid.</li>
        <li>Lu redirects force to the side. Turn the whole body, not just the arms.</li>
        <li>Ji combines both hands pressing forward as a single unit. Maintain roundness in the arms.</li>
        <li>An uses gravity and body weight shifting forward. Do not push with shoulder tension.</li>
        <li>Each transition should flow seamlessly. There are no sharp breaks between the four energies.</li>
      </ul>

      <VideoEmbed videoId="mDwAf0mBPNc" title="Left Grasp Sparrow's Tail" />

      <h3>Common Mistakes</h3>
      <TipBlock variant="warning" title="Collapsing Peng Structure">
        The Peng arm must maintain its rounded shape. If the elbow drops or the arm
        flattens, you lose the ward-off energy. Imagine your forearm resting on a
        large inflated ball that supports it from below.
      </TipBlock>
      <TipBlock variant="warning" title="Using Force in An (Push)">
        The push in An should come from the legs and waist, not from shoving with the
        arms. If your shoulders tense during the push, you are using local force instead
        of whole-body power.
      </TipBlock>

      <h3>Practice Tips</h3>
      <TipBlock variant="tip" title="Drill Each Energy Separately">
        Spend dedicated practice time on each of the four energies individually. Repeat
        Peng 20 times, then Lu 20 times, and so on. Once each feels natural, link them
        together as a flowing sequence.
      </TipBlock>
      <TipBlock variant="tip" title="Practice With a Partner">
        Grasp the Sparrow's Tail maps directly to push hands practice. If possible,
        practice with a partner to feel the four energies against real resistance. This
        deepens understanding far beyond solo practice.
      </TipBlock>
    </SectionLayout>
  )
}
