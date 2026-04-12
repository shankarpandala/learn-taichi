import SectionLayout from '../../../components/content/SectionLayout.jsx'
import TipBlock from '../../../components/content/TipBlock.jsx'
import ChineseTermBlock from '../../../components/content/ChineseTermBlock.jsx'
import PoseIllustration from '../../../components/content/PoseIllustration.jsx'

export default function ZhanZhuang() {
  return (
    <SectionLayout>
      <h2>Zhan Zhuang: Standing Like a Tree</h2>

      <p>
        Zhan Zhuang (站桩, "standing stake") is the foundational standing meditation
        of Tai Chi. Deceptively simple, it builds whole-body strength, deep rooting,
        and refined awareness.
      </p>

      <ChineseTermBlock
        title="Key Vocabulary"
        terms={[
          { chinese: '站桩', pinyin: 'Zhan Zhuang', english: 'Standing Stake / Standing Meditation' },
          { chinese: '抱球', pinyin: 'Bao Qiu', english: 'Embracing the Ball' },
          { chinese: '松', pinyin: 'Song', english: 'Relax / Release / Let Go' },
          { chinese: '根', pinyin: 'Gen', english: 'Root' },
        ]}
      />

      <PoseIllustration
        pose="embrace"
        label="Zhan Zhuang — Embrace the Tree"
        annotations={[
          { x: 120, y: 120, tx: 40, ty: 120, label: 'Arms round' },
          { x: 150, y: 200, tx: 50, ty: 200, label: 'Knees soft' },
          { x: 150, y: 40, tx: 230, ty: 40, label: 'Crown lifts' },
        ]}
        caption="Hold this posture and simply breathe"
      />

      <h3>Setup</h3>

      <ol>
        <li>Feet parallel, shoulder-width apart. Feel the full sole on the floor.</li>
        <li>Soften the knees — just enough that they cannot lock straight.</li>
        <li>Tuck the tailbone slightly, as if perching on a tall stool.</li>
        <li>Drop the shoulders. Imagine weights hanging from your elbows.</li>
        <li>Raise arms to chest height, rounding them as if embracing a large tree.</li>
        <li>Fingers gently spread — alive but not rigid.</li>
        <li>Soften the gaze and breathe naturally through the nose.</li>
      </ol>

      <TipBlock variant="tip" title="Start Small">
        Begin with 2 minutes and add about 1 minute per week. Consistent short
        sessions beat occasional marathon stands.
      </TipBlock>

      <h3>Benefits</h3>

      <ul>
        <li>Connects the body as a single integrated unit</li>
        <li>Develops a tangible sense of rooting to the ground</li>
        <li>Exposes and releases habitual tension patterns</li>
        <li>Quiets mental chatter — standing meditation</li>
        <li>Builds quiet endurance for longer form practice</li>
      </ul>
    </SectionLayout>
  )
}
